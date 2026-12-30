import * as THREE from 'three'
import {
  DEFAULT_SPEED,
  GEAR_THICKNESS,
  RACK_BACK,
  RACK_GUIDE,
  RACK_SIZES,
  SAVE_FORMAT_VERSION,
  TABLE_HALF,
} from './config'
import {
  addBelt,
  addBevelGear,
  addChain,
  addCompoundGear,
  addGearPulley,
  addPulley,
  addRack,
  addSpurGear,
  attachCrank,
  canHoldCrank,
  findCrank,
  disconnectMeshes,
  levelHeight,
  levelOfWheel,
  movePart,
  racksOf,
  removePart,
  resetIds,
  syncMeshes,
} from './model/assembly'
import { applyDriverAngle, solve, type SolveResult } from './model/KinematicSolver'
import {
  angleDelta,
  fromRackFrame,
  meshDistance,
  pitchRadius,
  rackHalfLength,
  toRackFrame,
  wheelRim,
} from './model/meshing'
import {
  alignRack,
  blocksTravel,
  computeSnap,
  countMeshes,
  crankRange,
  isPlacementValid,
  linkableWheels,
  onTable,
  tryLink,
  type LinkKind,
} from './model/placement'
import { createAssembly, type Assembly, type PartId, type PlacedPart, type Wheel } from './model/types'
import type { Vec2 } from './model/vec'
import { specFootprint, type PartSpec } from './parts/partCatalog'
import { PartViews } from './scene/PartViews'
import { SceneManager } from './scene/SceneManager'
import { audio } from './services/audio'
import { t } from './i18n/pt'

export type Tool = 'move' | 'crank' | LinkKind | 'delete'

export interface WorkshopState {
  playing: boolean
  speed: number
  jammed: boolean
  tool: Tool
  selectedPartId: PartId | null
  /** Primeira peça tocada, enquanto se liga uma correia ou corrente. */
  linkAnchor: PartId | null
  /** A peça selecionada pode ser virada (só a cremalheira tem lado). */
  canTurn: boolean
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
  endWheels?: [number, number]
  angle?: number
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

/** Curso menor que isto (rad): a cremalheira está presa, não adianta ir e voltar. */
const MIN_TRAVEL = 0.08

/** Lugar de uma peça na mesa. `angle` só existe na cremalheira. */
export interface Pose {
  position: Vec2
  level: number
  angle?: number
}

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
    linkAnchor: null,
    canTurn: false,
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
  /** Para que lado o motor empurra: inverte no fim do curso de uma cremalheira. */
  private direction: 1 | -1 = 1
  /** Curso da manivela, calculado só quando alguém vai girá-la. */
  private range: ReturnType<typeof crankRange> | undefined
  private stuckAnnounced = false
  private anchorWheel: number | undefined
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
    this.patch({ tool, linkAnchor: null, selectedPartId: null, canTurn: false })
    this.refreshHighlights()
  }

  /** A ferramenta atual serve para esta peça? */
  toolFits(partId: PartId): boolean {
    const { tool } = this.state
    const part = this.assembly.parts.get(partId)
    if (!part) return false
    if (tool === 'crank') return canHoldCrank(part)
    if (tool === 'belt' || tool === 'chain') return linkableWheels(part, tool).length > 0
    return true
  }

  setPlaying(playing: boolean): void {
    this.patch({ playing })
    this.spinRate = MOTOR_RATE
    this.stuckAnnounced = false
    // O curso inteiro da cremalheira na tela, antes de ela sair andando.
    if (playing && this.travel()) this.scene.reveal(this.pointsOf(racksOf(this.assembly)))
  }

  setSpeed(speed: number): void {
    this.patch({ speed })
  }

  select(partId: PartId | null): void {
    const part = partId ? this.assembly.parts.get(partId) : undefined
    this.patch({ selectedPartId: partId, canTurn: part?.kind === 'rack' && !part.locked })
    this.refreshHighlights()
  }

  // -- loop -------------------------------------------------------------------

  private tick(dt: number): void {
    const { playing, speed, jammed } = this.state
    if (jammed || !this.assembly.driverBodyId) {
      // Uma máquina travada não anda: é exatamente o que aconteceria de verdade.
      this.spin = 0
    } else if (!this.crankHeld) {
      const wanted = playing ? speed * this.direction : 0
      this.spin += (wanted - this.spin) * (1 - Math.exp(-this.spinRate * dt))
      if (wanted === 0 && Math.abs(this.spin) < 0.02) this.spin = 0
      if (this.spin !== 0) {
        const next = this.assembly.driverAngle + this.spin * dt
        const allowed = this.withinTravel(next)
        applyDriverAngle(this.assembly, allowed)
        if (allowed !== next) this.hitEndOfTravel()
      }
    }
    this.views.updateAngles(this.assembly)
  }

  private travel(): ReturnType<typeof crankRange> {
    if (this.range === undefined) this.range = crankRange(this.assembly)
    return this.range
  }

  private withinTravel(driverAngle: number): number {
    const range = this.travel()
    return range ? THREE.MathUtils.clamp(driverAngle, range.min, range.max) : driverAngle
  }

  /** A cremalheira chegou ao fim: a manivela para, e o motor volta para o outro lado. */
  private hitEndOfTravel(): void {
    const towards = Math.sign(this.spin) as 1 | -1
    this.spin = 0
    if (!this.state.playing) return
    const range = this.travel()!
    if (range.max - range.min < MIN_TRAVEL) {
      if (!this.stuckAnnounced) this.toast(t.cremalheira.presa)
      this.stuckAnnounced = true
      return
    }
    this.direction = towards === 1 ? -1 : 1
    audio.click(240)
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
    this.range = undefined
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
    if (!this.travel()) this.direction = 1
    this.stuckAnnounced = false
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
    if (this.state.linkAnchor) this.views.setHighlight(this.state.linkAnchor, 'target')
    if (this.state.selectedPartId) this.views.setHighlight(this.state.selectedPartId, 'selected')
  }

  // -- criação de peças --------------------------------------------------------

  /** Cria a peça num lugar livre da mesa e a deixa selecionada. */
  spawn(spec: PartSpec, at?: Vec2): PlacedPart | null {
    let wheels = previewWheels(spec, 0)
    let position = at ?? null
    if (!position && spec.kind === 'rack') {
      const spot = this.findSpotForRack(wheels[0])
      if (spot) {
        position = spot.position
        wheels = [{ ...wheels[0], angle: spot.angle }]
        spec = { ...spec, angle: spot.angle }
      }
    }
    position ??= this.findSpotBesideGear(wheels) ?? this.findFreeSpot(wheels, specFootprint(spec))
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
        case 'rack':
          return addRack(this.assembly, position, spec.teeth, spec.angle, level)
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
    const alvos = [...this.assembly.parts.values()].reverse()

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
          if (!onTable(wheels, candidato)) continue
          if (!isPlacementValid(this.assembly, null, wheels, candidato, 0)) continue
          if (blocksTravel(this.assembly, this.travel(), wheels, candidato, 0)) continue
          // Encostar em duas de uma vez podia fechar um círculo e nascer travada.
          if (countMeshes(this.assembly, null, wheels, candidato, 0) !== 1) continue
          if (!this.isCovered(candidato, own.height)) return candidato
        }
      }
    }
    return null
  }

  /**
   * Cremalheira nova nasce já engrenada, com o pinhão no meio dela: é onde sobra
   * curso para os dois lados.
   */
  private findSpotForRack(rack: Wheel): { position: Vec2; angle: number } | null {
    const gears = [...this.assembly.parts.values()].reverse().flatMap((part) =>
      part.wheels.filter((w) => w.kind === 'gear' && Math.abs(w.height - rack.height) < 1e-6).map((wheel) => ({ part, wheel })),
    )
    for (const { part, wheel } of gears) {
      // Na frente da engrenagem primeiro, com os dentes virados para o fundo.
      for (const angle of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
        const wheels = [{ ...rack, angle }]
        const beside = fromRackFrame(part.position, angle, 0, -wheel.radius)
        for (const position of alignRack(this.assembly, null, wheels[0], beside, 0)) {
          if (!onTable(wheels, position)) continue
          if (!isPlacementValid(this.assembly, null, wheels, position, 0)) continue
          if (countMeshes(this.assembly, null, wheels, position, 0) === 1) return { position, angle }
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
    // A cremalheira é comprida para um lado só: quem confere a borda é `onTable`.
    const limit = Math.max(TABLE_HALF - Math.min(footprint, 6) - 0.4, 0)
    const step = 0.7

    const candidates: Vec2[] = []
    for (let x = -limit; x <= limit + 1e-9; x += step) {
      for (let z = -limit; z <= limit + 1e-9; z += step) candidates.push({ x, z })
    }
    // Do centro para fora: a peça nova aparece perto de onde a criança olha.
    candidates.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))

    for (const candidate of candidates) {
      if (!onTable(wheels, candidate)) continue
      if (!isPlacementValid(this.assembly, null, wheels, candidate, 0)) continue
      if (blocksTravel(this.assembly, this.travel(), wheels, candidate, 0)) continue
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
    this.patch({ selectedPartId: null, canTurn: false, linkAnchor: null })
    this.resolve()
  }

  clear(): void {
    for (const partId of [...this.assembly.parts.keys()]) removePart(this.assembly, partId)
    this.assembly.driverAngle = 0
    this.patch({ selectedPartId: null, canTurn: false, linkAnchor: null, playing: false, tool: 'move' })
    this.resolve()
  }

  mountCrank(partId: PartId): boolean {
    const part = this.assembly.parts.get(partId)
    if (!part || !canHoldCrank(part)) {
      this.toast(t.mesa.manivelaOnde)
      return false
    }
    attachCrank(this.assembly, partId)
    this.resolve()
    this.toast('Manivela colocada! Gire o punho amarelo.')
    return true
  }

  /** Toque numa peça com a ferramenta de correia ou de corrente. `wheel` = roda tocada. */
  tapForLink(kind: LinkKind, partId: PartId, wheel?: number): void {
    const texts = kind === 'belt' ? t.correia : t.corrente
    const part = this.assembly.parts.get(partId)
    if (!part || linkableWheels(part, kind).length === 0) {
      this.toast(texts.semRoda)
      return
    }
    const anchor = this.state.linkAnchor
    if (!anchor) {
      this.anchorWheel = wheel
      this.patch({ linkAnchor: partId })
      this.refreshHighlights()
      this.toast(texts.segunda)
      return
    }
    this.patch({ linkAnchor: null, message: null })
    if (anchor === partId) {
      this.refreshHighlights()
      return
    }
    const link = tryLink(this.assembly, kind, anchor, partId, [this.anchorWheel, wheel])
    if (typeof link === 'string') {
      this.refreshHighlights()
      this.toast(texts[link])
      return
    }
    audio.click(480)
    this.resolve()
  }

  /**
   * Vira a cremalheira 45°. Engrenada, ela dá a volta em torno do pinhão e continua
   * engrenada; solta, gira no próprio meio. Pula as posições em que não cabe.
   */
  turnRack(partId: PartId): void {
    const part = this.assembly.parts.get(partId)
    if (part?.kind !== 'rack' || part.locked) return
    const [wheel] = part.wheels
    const level = levelOfWheel(wheel)
    const pinion = [...this.assembly.connections.values()].find((c) => c.kind === 'rack' && c.b === wheel.bodyId)
    const pivot = this.assembly.parts.get(pinion?.mesh?.aPart ?? '')?.position
    const from = wheel.angle ?? 0

    for (let i = 1; i < 8; i++) {
      const angle = angleDelta(0, from + (i * Math.PI) / 4)
      const wheels = [{ ...wheel, angle }]
      let spots = [part.position]
      if (pivot) {
        const { u, v } = toRackFrame(part.position, from, pivot)
        spots = alignRack(this.assembly, null, wheels[0], fromRackFrame(pivot, angle, -u, -v), level)
      }
      const spot = spots.find(
        (p) => onTable(wheels, p) && isPlacementValid(this.assembly, partId, wheels, p, level),
      )
      if (!spot) continue
      movePart(this.assembly, partId, spot, level, angle)
      this.updateMotion(partId)
      this.resolve()
      this.select(partId)
      audio.click(560)
      return
    }
    this.toast(t.cremalheira.semVolta)
  }

  crank(): PlacedPart | undefined {
    return findCrank(this.assembly)
  }

  /** Contorno das peças no espaço, para a câmera enquadrar. */
  private pointsOf(parts: Iterable<PlacedPart>): THREE.Vector3[] {
    const points: THREE.Vector3[] = []
    for (const part of parts) {
      if (part.kind === 'rack') {
        points.push(...this.rackPoints(part))
        continue
      }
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

  /** Os cantos da cremalheira nas duas pontas do curso, para ela não sair da tela. */
  private rackPoints(part: PlacedPart): THREE.Vector3[] {
    const [wheel] = part.wheels
    const ratio = this.assembly.bodies.get(wheel.bodyId)?.ratio ?? 0
    const range = this.travel()
    const slides = range
      ? [range.min, range.max].map((angle) => ratio * (angle - this.assembly.driverAngle))
      : [0]
    const half = rackHalfLength(wheel.teeth)
    return slides.flatMap((slide) =>
      [slide - half, slide + half].flatMap((u) =>
        [-RACK_BACK - RACK_GUIDE, 0].map((v) => {
          const p = fromRackFrame(part.position, wheel.angle ?? 0, u, v)
          return new THREE.Vector3(p.x, wheel.height, p.z)
        }),
      ),
    )
  }

  // -- arrasto -----------------------------------------------------------------

  beginDrag(partId: PartId): void {
    this.select(partId)
    this.patch({ dragging: true })
  }

  /** Desiste do arrasto e devolve a peça para onde ela estava. */
  cancelDrag(partId: PartId, origin: Pose): void {
    movePart(this.assembly, partId, origin.position, origin.level, origin.angle)
    this.patch({ dragging: false })
    this.resolve()
  }

  /** Move a peça durante o arrasto, com encaixe e aviso de posição inválida. */
  dragTo(partId: PartId, desired: Vec2): void {
    const part = this.assembly.parts.get(partId)
    if (!part || part.wheels.length === 0 || part.locked) return

    const snap = computeSnap(this.assembly, partId, part.wheels, clampToTable(desired, part))
    movePart(this.assembly, partId, snap.position, snap.level, snap.angle)
    const { jammed } = this.updateMotion(partId, snap.valid)
    this.views.clearHighlights()
    if (jammed) for (const id of this.jammedParts) this.views.setHighlight(id, 'jam')
    this.views.setHighlight(partId, snap.valid ? (snap.snapped ? 'target' : 'selected') : 'invalid')
  }

  /** Fim do arrasto: aceita a posição ou desfaz se estiver inválida. */
  dropAt(partId: PartId, desired: Vec2, fallback: Pose): void {
    this.patch({ dragging: false })
    const part = this.assembly.parts.get(partId)
    if (!part || part.locked) return

    const snap = computeSnap(this.assembly, partId, part.wheels, clampToTable(desired, part))
    if (snap.valid) {
      movePart(this.assembly, partId, snap.position, snap.level, snap.angle)
      if (snap.snapped) audio.click()
      // Acomoda pela última vez com ela na mão, para as vizinhas não se mexerem.
      this.updateMotion(partId)
    } else {
      movePart(this.assembly, partId, fallback.position, fallback.level, fallback.angle)
      this.toast(t.mesa.naoCabe)
    }
    this.resolve()
    this.select(partId)
  }

  /**
   * Ângulo atual da manivela — o arrasto circular escreve aqui. Devolve até onde
   * ela foi de verdade: no fim do curso de uma cremalheira, ela não passa.
   */
  setDriverAngle(angle: number): number {
    this.crankHeld = true
    this.spin = 0
    if (this.state.jammed) return angle
    applyDriverAngle(this.assembly, this.withinTravel(angle))
    this.views.updateAngles(this.assembly)
    return this.assembly.driverAngle
  }

  /** Soltou o punho: a máquina segue no embalo até o atrito parar. */
  releaseCrank(velocity: number): void {
    this.crankHeld = false
    this.spin = THREE.MathUtils.clamp(velocity, -MAX_PUSH, MAX_PUSH)
    this.spinRate = FRICTION_RATE
  }

  poseOf(part: PlacedPart): Pose {
    return { position: { ...part.position }, level: this.levelOf(part), angle: part.wheels[0].angle }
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
      if (part.kind === 'rack') {
        saved.teeth = part.wheels[0].teeth
        saved.angle = part.wheels[0].angle
      }
      if (part.kind === 'belt' || part.kind === 'chain') saved.ends = part.ends
      if (part.kind === 'chain') saved.endWheels = part.endWheels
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
      if ((saved.kind !== 'belt' && saved.kind !== 'chain') || !saved.ends) continue
      const a = remap.get(saved.ends[0])
      const b = remap.get(saved.ends[1])
      if (!a || !b) continue
      // Máquinas antigas podem ter correias que hoje seriam recusadas: ficam como
      // foram montadas, em vez de a criança perder a peça.
      const link = tryLink(this.assembly, saved.kind, a, b, saved.endWheels)
      if (typeof link !== 'string') continue
      if (saved.kind === 'chain') addChain(this.assembly, a, b, saved.endWheels)
      else addBelt(this.assembly, a, b)
    }

    for (const saved of build.parts) {
      if (saved.kind !== 'crank' || !saved.mountedOn) continue
      const target = remap.get(saved.mountedOn)
      if (target) attachCrank(this.assembly, target)
    }

    this.direction = 1
    this.patch({ selectedPartId: null, canTurn: false, linkAnchor: null, playing: false, tool: 'move' })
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
    case 'rack':
      return { kind: 'rack', teeth: saved.teeth ?? RACK_SIZES[0].teeth, angle: saved.angle }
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
    case 'rack':
      return [{ ...w('rack', spec.teeth, 0, level), angle: spec.angle ?? 0 }]
  }
}

function clampToTable(position: Vec2, part: PlacedPart): Vec2 {
  const [wheel] = part.wheels
  const long = part.kind === 'rack' ? rackHalfLength(wheel.teeth) : 0
  const margin = long ? RACK_BACK + RACK_GUIDE : Math.max(...part.wheels.map(wheelRim), 0.5)
  const fit = (value: number, along: number) => {
    const limit = Math.max(TABLE_HALF - Math.abs(along) * long - Math.sqrt(1 - along * along) * margin, 0)
    return THREE.MathUtils.clamp(value, -limit, limit)
  }
  // Roda: a mesma margem dos dois lados. Cremalheira: comprida num sentido só.
  const angle = wheel.angle ?? 0
  return long
    ? { x: fit(position.x, Math.cos(angle)), z: fit(position.z, Math.sin(angle)) }
    : { x: fit(position.x, 0), z: fit(position.z, 0) }
}
