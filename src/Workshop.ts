import * as THREE from 'three'
import { DEFAULT_SPEED, GEAR_THICKNESS, SAVE_FORMAT_VERSION, TABLE_HALF } from './config'
import {
  addBelt,
  addBevelGear,
  addCompoundGear,
  addGearPulley,
  addPulley,
  addSpurGear,
  attachCrank,
  findCrank,
  disconnectMeshes,
  levelHeight,
  levelOfWheel,
  movePart,
  removePart,
  resetIds,
  syncMeshes,
} from './model/assembly'
import { applyDriverAngle, solve, type SolveResult } from './model/KinematicSolver'
import { meshDistance, pitchRadius, wheelRim } from './model/meshing'
import { computeSnap, countMeshes, isPlacementValid, tryBelt } from './model/placement'
import { createAssembly, type Assembly, type PartId, type PlacedPart, type Wheel } from './model/types'
import type { Vec2 } from './model/vec'
import { specFootprint, type PartSpec } from './parts/partCatalog'
import { PartViews } from './scene/PartViews'
import { SceneManager } from './scene/SceneManager'
import { audio } from './services/audio'
import { t } from './i18n/pt'

export type Tool = 'move' | 'crank' | 'belt' | 'delete'

export interface WorkshopState {
  playing: boolean
  speed: number
  jammed: boolean
  tool: Tool
  selectedPartId: PartId | null
  /** Primeira polia tocada, enquanto se liga uma correia. */
  beltAnchor: PartId | null
  hasCrank: boolean
  partCount: number
  /** Uma peça está sendo arrastada: a interface se recolhe. */
  dragging: boolean
  /** Mensagem curta para o toast. */
  message: string | null
  messageKey: number
}

export interface SavedPart {
  id: PartId
  kind: PlacedPart['kind']
  x: number
  z: number
  level: number
  teeth?: number
  smallTeeth?: number
  outTeeth?: number
  radius?: number
  color?: string
  ends?: [PartId, PartId]
  mountedOn?: PartId
  outAxisAngle?: number
}

export interface SavedBuild {
  v: number
  name: string
  savedAt: number
  parts: SavedPart[]
  driverAngle: number
}

/** Com que rapidez a manivela chega à velocidade pedida (1/s). */
const MOTOR_RATE = 4
/** Atrito: com que rapidez ela para depois de ser solta girando (1/s). */
const FRICTION_RATE = 1.2
/** Velocidade máxima que um empurrão no punho consegue dar (rad/s). */
const MAX_PUSH = 9

type Listener = (state: WorkshopState) => void

/**
 * O motor do app: dono da montagem, da cena e do loop.
 *
 * Todo movimento sai de um único número — `assembly.driverAngle`. O solver
 * transforma a topologia em `ratio`/`phase` por corpo, e o loop só aplica
 * `angle = phase + ratio × driverAngle`. Nada é integrado por peça, então nada
 * deriva com o tempo.
 */
export class Workshop {
  readonly assembly: Assembly = createAssembly()
  readonly scene: SceneManager
  readonly views: PartViews

  private state: WorkshopState = {
    playing: false,
    speed: DEFAULT_SPEED,
    jammed: false,
    tool: 'move',
    selectedPartId: null,
    beltAnchor: null,
    hasCrank: false,
    partCount: 0,
    dragging: false,
    message: null,
    messageKey: 0,
  }

  private readonly listeners = new Set<Listener>()
  private jammedParts = new Set<PartId>()
  /** Já avisou deste travamento? Durante o arrasto ele pode ir e voltar. */
  private jamAnnounced = false
  /** Velocidade atual da manivela, que tem inércia. */
  private spin = 0
  private spinRate = MOTOR_RATE
  private crankHeld = false
  /** Chamado sempre que a montagem muda — as lições usam para testar o objetivo. */
  onAssemblyChanged: (() => void) | null = null

  constructor(container: HTMLElement) {
    this.scene = new SceneManager(container)
    this.views = new PartViews(this.scene.scene)
    this.scene.machinePoints = () => this.pointsOf(this.assembly.parts.values())
    this.scene.frameOn('maquina', false)
    this.scene.addFrameListener((dt) => this.tick(dt))
    this.scene.start()
  }

  // -- estado observável ------------------------------------------------------

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  getState(): WorkshopState {
    return this.state
  }

  private patch(changes: Partial<WorkshopState>): void {
    this.state = { ...this.state, ...changes }
    for (const listener of this.listeners) listener(this.state)
  }

  toast(message: string): void {
    this.patch({ message, messageKey: this.state.messageKey + 1 })
  }

  setTool(tool: Tool): void {
    this.patch({ tool, beltAnchor: null, selectedPartId: null })
    this.refreshHighlights()
  }

  setPlaying(playing: boolean): void {
    this.patch({ playing })
    this.spinRate = MOTOR_RATE
  }

  setSpeed(speed: number): void {
    this.patch({ speed })
  }

  select(partId: PartId | null): void {
    this.patch({ selectedPartId: partId })
    this.refreshHighlights()
  }

  // -- loop -------------------------------------------------------------------

  private tick(dt: number): void {
    const { playing, speed, jammed } = this.state
    if (jammed || !this.assembly.driverBodyId) {
      // Uma máquina travada não anda: é exatamente o que aconteceria de verdade.
      this.spin = 0
    } else if (!this.crankHeld) {
      const wanted = playing ? speed : 0
      this.spin += (wanted - this.spin) * (1 - Math.exp(-this.spinRate * dt))
      if (wanted === 0 && Math.abs(this.spin) < 0.02) this.spin = 0
      if (this.spin !== 0) {
        applyDriverAngle(this.assembly, this.assembly.driverAngle + this.spin * dt)
      }
    }
    this.views.updateAngles(this.assembly)
  }

  /**
   * Refaz engrenamentos, razões e a cena, sem encerrar a jogada. Roda também a
   * cada passo do arrasto: a peça puxada para longe para de girar na hora, e a
   * que encosta já entra no movimento.
   */
  private updateMotion(movingPartId?: PartId, touching = true): SolveResult {
    syncMeshes(this.assembly, movingPartId)
    if (movingPartId && !touching) disconnectMeshes(this.assembly, movingPartId)
    const result = solve(this.assembly)
    applyDriverAngle(this.assembly, this.assembly.driverAngle)
    this.jammedParts = new Set(
      [...this.assembly.parts.values()]
        .filter((p) => p.bodies.some((b) => result.jammedBodies.includes(b)))
        .map((p) => p.id),
    )
    this.views.sync(this.assembly)
    this.views.updateAngles(this.assembly)
    if (result.jammed !== this.state.jammed) this.patch({ jammed: result.jammed })
    return result
  }

  /** Recalcula a cinemática e sincroniza a cena. Chamar após mudar a montagem. */
  resolve(): void {
    const { jammed } = this.updateMotion()
    this.patch({
      hasCrank: findCrank(this.assembly) !== undefined,
      partCount: this.assembly.parts.size,
    })
    this.refreshHighlights()

    if (jammed && !this.jamAnnounced) audio.thud()
    this.jamAnnounced = jammed
    this.onAssemblyChanged?.()
  }

  private refreshHighlights(): void {
    this.views.clearHighlights()
    for (const partId of this.jammedParts) this.views.setHighlight(partId, 'jam')
    if (this.state.beltAnchor) this.views.setHighlight(this.state.beltAnchor, 'target')
    if (this.state.selectedPartId) this.views.setHighlight(this.state.selectedPartId, 'selected')
  }

  // -- criação de peças --------------------------------------------------------

  /** Cria a peça num lugar livre da mesa e a deixa selecionada. */
  spawn(spec: PartSpec, at?: Vec2): PlacedPart | null {
    if (spec.kind === 'belt' || spec.kind === 'crank') return null

    const wheels = previewWheels(spec, 0)
    const position =
      at ?? this.findSpotBesideGear(wheels) ?? this.findFreeSpot(wheels, specFootprint(spec))
    if (!position) {
      this.toast('A mesa está cheia!')
      return null
    }

    const part = this.createPart(spec, position, 0)
    this.resolve()
    this.select(part.id)
    // Com a câmera de perto, a peça nova podia nascer fora da tela.
    this.scene.reveal(this.pointsOf([part]))
    return part
  }

  /**
   * Cria a peça exatamente onde foi pedido, sem resolver a cinemática.
   * As lições usam para montar o cenário inteiro e resolver uma vez só no fim.
   */
  createPart(
    spec: PartSpec,
    position: Vec2,
    level = 0,
    options: { locked?: boolean; marker?: PlacedPart['marker'] } = {},
  ): PlacedPart {
    const part = (() => {
      switch (spec.kind) {
        case 'spur':
          return addSpurGear(this.assembly, position, spec.teeth, level)
        case 'compound':
          return addCompoundGear(this.assembly, position, spec.bottomTeeth, spec.topTeeth, level)
        case 'bevel':
          return addBevelGear(this.assembly, position, spec.inTeeth, spec.outTeeth)
        case 'pulley':
          return addPulley(this.assembly, position, spec.radius, level)
        case 'gearPulley':
          return addGearPulley(this.assembly, position, spec.teeth, spec.pulleyRadius, level)
        default:
          throw new Error(`peça sem construtor: ${spec.kind}`)
      }
    })()

    if (options.locked) part.locked = true
    if (options.marker) part.marker = options.marker
    return part
  }

  /**
   * Tenta pôr a peça nova já ENGRENADA numa que está na mesa.
   *
   * É o que a criança queria de qualquer jeito, poupa um arrasto, e ainda por
   * cima é o empacotamento mais apertado que existe — sem isso, duas
   * engrenagens grandes mal cabem na mesa.
   */
  private findSpotBesideGear(wheels: Wheel[]): Vec2 | null {
    const own = wheels.find((w) => w.kind === 'gear')
    if (!own) return null

    // Da peça mais nova para a mais antiga: o trem cresce na ponta.
    const alvos = [...this.assembly.parts.values()]
      .filter((p) => p.kind !== 'belt' && p.kind !== 'crank')
      .reverse()

    for (const alvo of alvos) {
      for (const roda of alvo.wheels) {
        if (roda.kind !== 'gear' || Math.abs(roda.height - own.height) > 1e-6) continue
        const distancia = meshDistance(own.teeth, roda.teeth)

        for (let i = 0; i < 24; i++) {
          const angulo = (i / 24) * Math.PI * 2
          const candidato = {
            x: alvo.position.x + Math.cos(angulo) * distancia,
            z: alvo.position.z - Math.sin(angulo) * distancia,
          }
          const margem = Math.max(...wheels.map(wheelRim)) + 0.05
          if (Math.abs(candidato.x) > TABLE_HALF - margem) continue
          if (Math.abs(candidato.z) > TABLE_HALF - margem) continue
          if (!isPlacementValid(this.assembly, null, wheels, candidato, 0)) continue
          // Encostar em duas de uma vez podia fechar um círculo e nascer travada.
          if (countMeshes(this.assembly, null, wheels, candidato, 0) !== 1) continue
          if (!this.isCovered(candidato, own.height)) return candidato
        }
      }
    }
    return null
  }

  /** Embaixo de uma roda de outro andar a peça nova nasceria escondida do dedo. */
  private isCovered(at: Vec2, height: number): boolean {
    return [...this.assembly.parts.values()].some((part) =>
      part.wheels.some(
        (w) =>
          w.height > height + 1e-6 &&
          Math.hypot(part.position.x - at.x, part.position.z - at.z) < wheelRim(w),
      ),
    )
  }

  /**
   * Procura onde a peça cabe sem sobrepor nada, do centro para fora.
   *
   * Varre uma grade fina em vez de anéis espaçados: com anéis, uma engrenagem
   * grande só tinha candidatos longe demais para caber na mesa e a peça
   * simplesmente não aparecia ao ser tocada na paleta. Varrer a grade inteira é
   * barato (algumas centenas de testes) e sempre acha uma vaga se ela existir.
   */
  private findFreeSpot(wheels: Wheel[], footprint: number): Vec2 | null {
    const limit = Math.max(TABLE_HALF - footprint - 0.4, 0)
    const step = 0.7

    const candidates: Vec2[] = []
    for (let x = -limit; x <= limit + 1e-9; x += step) {
      for (let z = -limit; z <= limit + 1e-9; z += step) candidates.push({ x, z })
    }
    // Do centro para fora: a peça nova aparece perto de onde a criança olha.
    candidates.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))

    for (const candidate of candidates) {
      if (!isPlacementValid(this.assembly, null, wheels, candidate, 0)) continue
      if (!this.isCovered(candidate, wheels[0].height)) return candidate
    }
    return null
  }

  delete(partId: PartId): void {
    if (this.assembly.parts.get(partId)?.locked) {
      this.toast('Essa peça faz parte do desafio.')
      return
    }
    removePart(this.assembly, partId)
    this.patch({ selectedPartId: null, beltAnchor: null })
    this.resolve()
  }

  clear(): void {
    for (const partId of [...this.assembly.parts.keys()]) removePart(this.assembly, partId)
    this.assembly.driverAngle = 0
    this.patch({ selectedPartId: null, beltAnchor: null, playing: false, tool: 'move' })
    this.resolve()
  }

  mountCrank(partId: PartId): boolean {
    const part = this.assembly.parts.get(partId)
    if (!part || part.kind === 'belt' || part.kind === 'crank') {
      this.toast('A manivela vai numa engrenagem ou polia.')
      return false
    }
    attachCrank(this.assembly, partId)
    this.resolve()
    this.toast('Manivela colocada! Gire o punho amarelo.')
    return true
  }

  /** Toque numa polia enquanto a ferramenta de correia está ativa. */
  tapForBelt(partId: PartId): void {
    const part = this.assembly.parts.get(partId)
    if (!part || !part.wheels.some((w) => w.kind === 'pulley')) {
      this.toast(t.correia.semPolia)
      return
    }
    const anchor = this.state.beltAnchor
    if (!anchor) {
      this.patch({ beltAnchor: partId })
      this.refreshHighlights()
      this.toast(t.correia.segunda)
      return
    }
    this.patch({ beltAnchor: null })
    if (anchor === partId) {
      this.refreshHighlights()
      return
    }
    const belt = tryBelt(this.assembly, anchor, partId)
    if (typeof belt === 'string') {
      this.refreshHighlights()
      this.toast(t.correia[belt])
      return
    }
    audio.click(480)
    this.resolve()
  }

  crank(): PlacedPart | undefined {
    return findCrank(this.assembly)
  }

  /** Contorno das peças no espaço, para a câmera enquadrar. */
  private pointsOf(parts: Iterable<PlacedPart>): THREE.Vector3[] {
    const points: THREE.Vector3[] = []
    for (const part of parts) {
      for (const wheel of part.wheels) {
        const radius = wheelRim(wheel)
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2
          const x = part.position.x + Math.cos(angle) * radius
          const z = part.position.z + Math.sin(angle) * radius
          points.push(new THREE.Vector3(x, 0, z))
          points.push(new THREE.Vector3(x, wheel.height + GEAR_THICKNESS, z))
        }
      }
    }
    return points
  }

  // -- arrasto -----------------------------------------------------------------

  beginDrag(partId: PartId): void {
    this.select(partId)
    this.patch({ dragging: true })
  }

  /** Desiste do arrasto e devolve a peça para onde ela estava. */
  cancelDrag(partId: PartId, origin: { position: Vec2; level: number }): void {
    movePart(this.assembly, partId, origin.position, origin.level)
    this.patch({ dragging: false })
    this.resolve()
  }

  /** Move a peça durante o arrasto, com encaixe e aviso de posição inválida. */
  dragTo(partId: PartId, desired: Vec2): void {
    const part = this.assembly.parts.get(partId)
    if (!part || part.kind === 'belt' || part.kind === 'crank' || part.locked) return

    const snap = computeSnap(this.assembly, partId, part.wheels, clampToTable(desired, part))
    movePart(this.assembly, partId, snap.position, snap.level)
    const { jammed } = this.updateMotion(partId, snap.valid)
    this.views.clearHighlights()
    if (jammed) for (const id of this.jammedParts) this.views.setHighlight(id, 'jam')
    this.views.setHighlight(partId, snap.valid ? (snap.snapped ? 'target' : 'selected') : 'invalid')
  }

  /** Fim do arrasto: aceita a posição ou desfaz se estiver inválida. */
  dropAt(partId: PartId, desired: Vec2, fallback: { position: Vec2; level: number }): void {
    this.patch({ dragging: false })
    const part = this.assembly.parts.get(partId)
    if (!part || part.locked) return

    const snap = computeSnap(this.assembly, partId, part.wheels, clampToTable(desired, part))
    if (snap.valid) {
      movePart(this.assembly, partId, snap.position, snap.level)
      if (snap.snapped) audio.click()
      // Acomoda pela última vez com ela na mão, para as vizinhas não se mexerem.
      this.updateMotion(partId)
    } else {
      movePart(this.assembly, partId, fallback.position, fallback.level)
      this.toast(t.mesa.naoCabe)
    }
    this.resolve()
    this.select(partId)
  }

  /** Ângulo atual da manivela — o arrasto circular escreve aqui. */
  setDriverAngle(angle: number): void {
    this.crankHeld = true
    this.spin = 0
    if (this.state.jammed) return
    applyDriverAngle(this.assembly, angle)
    this.views.updateAngles(this.assembly)
  }

  /** Soltou o punho: a máquina segue no embalo até o atrito parar. */
  releaseCrank(velocity: number): void {
    this.crankHeld = false
    this.spin = THREE.MathUtils.clamp(velocity, -MAX_PUSH, MAX_PUSH)
    this.spinRate = FRICTION_RATE
  }

  levelOf(part: PlacedPart): number {
    return levelOfWheel(part.wheels[0])
  }

  // -- persistência -------------------------------------------------------------

  serialize(name: string): SavedBuild {
    const parts: SavedPart[] = []
    for (const part of this.assembly.parts.values()) {
      const level = part.wheels.length > 0 ? this.levelOf(part) : 0
      const saved: SavedPart = {
        id: part.id,
        kind: part.kind,
        x: part.position.x,
        z: part.position.z,
        level,
        color: part.color,
      }
      if (part.kind === 'spur') saved.teeth = part.wheels[0].teeth
      if (part.kind === 'compound') {
        saved.teeth = part.wheels[0].teeth
        saved.smallTeeth = part.wheels[1].teeth
      }
      if (part.kind === 'bevel') {
        saved.teeth = part.wheels[0].teeth
        saved.outTeeth = part.wheels[1].teeth
        saved.outAxisAngle = part.outAxisAngle
      }
      if (part.kind === 'pulley') saved.radius = part.wheels[0].radius
      if (part.kind === 'gearPulley') {
        saved.teeth = part.wheels[0].teeth
        saved.radius = part.wheels[1].radius
      }
      if (part.kind === 'belt') saved.ends = part.ends
      if (part.kind === 'crank') saved.mountedOn = part.mountedOn
      parts.push(saved)
    }
    return {
      v: SAVE_FORMAT_VERSION,
      name,
      savedAt: Date.now(),
      parts,
      driverAngle: this.assembly.driverAngle,
    }
  }

  load(build: SavedBuild): void {
    for (const partId of [...this.assembly.parts.keys()]) removePart(this.assembly, partId)
    resetIds()
    this.assembly.driverAngle = build.driverAngle ?? 0

    // Ids antigos → ids novos, para as correias e a manivela reencontrarem as peças.
    const remap = new Map<PartId, PartId>()

    for (const saved of build.parts) {
      if (saved.kind === 'belt' || saved.kind === 'crank') continue
      const spec = specOf(saved)
      if (!spec) continue
      const part = this.createPart(spec, { x: saved.x, z: saved.z }, saved.level)
      if (saved.color) part.color = saved.color
      remap.set(saved.id, part.id)
    }

    for (const saved of build.parts) {
      if (saved.kind !== 'belt' || !saved.ends) continue
      const a = remap.get(saved.ends[0])
      const b = remap.get(saved.ends[1])
      if (!a || !b) continue
      // Máquinas antigas podem ter correias que hoje seriam recusadas: ficam como
      // foram montadas, em vez de a criança perder a peça.
      const belt = tryBelt(this.assembly, a, b)
      if (belt === 'altura' || belt === 'atravessa' || belt === 'cheia') addBelt(this.assembly, a, b)
    }

    for (const saved of build.parts) {
      if (saved.kind !== 'crank' || !saved.mountedOn) continue
      const target = remap.get(saved.mountedOn)
      if (target) attachCrank(this.assembly, target)
    }

    this.patch({ selectedPartId: null, beltAnchor: null, playing: false, tool: 'move' })
    this.resolve()
    this.scene.frameOn('maquina')
  }

  dispose(): void {
    this.views.dispose()
    this.scene.dispose()
    this.listeners.clear()
  }
}

function specOf(saved: SavedPart): PartSpec | null {
  switch (saved.kind) {
    case 'spur':
      return { kind: 'spur', teeth: saved.teeth ?? 12 }
    case 'compound':
      return { kind: 'compound', bottomTeeth: saved.teeth ?? 24, topTeeth: saved.smallTeeth ?? 8 }
    case 'bevel':
      return { kind: 'bevel', inTeeth: saved.teeth ?? 16, outTeeth: saved.outTeeth ?? 16 }
    case 'pulley':
      return { kind: 'pulley', radius: saved.radius ?? pitchRadius(12) }
    case 'gearPulley':
      return {
        kind: 'gearPulley',
        teeth: saved.teeth ?? 12,
        pulleyRadius: saved.radius ?? pitchRadius(8),
      }
    default:
      return null
  }
}

/** Rodas equivalentes de uma peça ainda não criada — para testar se cabe. */
export function previewWheels(spec: PartSpec, level: number): Wheel[] {
  const w = (kind: Wheel['kind'], teeth: number, radius: number, lvl: number): Wheel => ({
    bodyId: '',
    kind,
    teeth,
    radius,
    height: levelHeight(lvl),
  })
  switch (spec.kind) {
    case 'spur':
      return [w('gear', spec.teeth, pitchRadius(spec.teeth), level)]
    case 'compound':
      return [
        w('gear', spec.bottomTeeth, pitchRadius(spec.bottomTeeth), level),
        w('gear', spec.topTeeth, pitchRadius(spec.topTeeth), level + 1),
      ]
    case 'bevel':
      return [
        w('gear', spec.inTeeth, pitchRadius(spec.inTeeth), level),
        w('bevelOut', spec.outTeeth, pitchRadius(spec.outTeeth), level),
      ]
    case 'pulley':
      return [w('pulley', 0, spec.radius, level)]
    case 'gearPulley':
      return [
        w('gear', spec.teeth, pitchRadius(spec.teeth), level),
        w('pulley', 0, spec.pulleyRadius, level + 1),
      ]
    default:
      return []
  }
}

function clampToTable(position: Vec2, part: PlacedPart): Vec2 {
  const margin = Math.max(...part.wheels.map(wheelRim), 0.5)
  const limit = TABLE_HALF - margin
  return {
    x: THREE.MathUtils.clamp(position.x, -limit, limit),
    z: THREE.MathUtils.clamp(position.z, -limit, limit),
  }
}
