import * as THREE from 'three'
import type { ScreenPoint } from '../scene/CameraRig'
import { angleDelta } from '../model/meshing'
import type { PartId } from '../model/types'
import type { Vec2 } from '../model/vec'
import type { Pose, Workshop } from '../Workshop'

/** Distância em pixels a partir da qual o gesto vira arrasto, e não toque. */
const DRAG_THRESHOLD = { mouse: 5, touch: 10 }

/** Dentro deste tempo, um segundo dedo transforma o arrasto em gesto de câmera. */
const PINCH_GRACE_MS = 250

/** Giro mínimo dos dois dedos antes de a mesa começar a girar (evita giro sem querer). */
const TWIST_DEADZONE = THREE.MathUtils.degToRad(7)

/** Folga em volta do dedo quando ele não acerta nenhuma peça em cheio, em pixels. */
const TOUCH_SLOP = 16

interface Hit {
  partId: PartId
  role: string
  /** Qual roda da peça foi tocada. */
  wheel?: number
}

type Gesture =
  | { type: 'none' }
  /** Encostou, mas ainda não dá para saber se é toque ou arrasto. */
  | { type: 'pending'; pointerId: number; start: ScreenPoint; hit: Hit | null; threshold: number }
  | { type: 'orbit'; pointerId: number; last: ScreenPoint; velocity: ScreenPoint; time: number }
  | { type: 'pan'; pointerId: number; last: ScreenPoint }
  | {
      type: 'pinch'
      ids: [number, number]
      a: ScreenPoint
      b: ScreenPoint
      /** Giro acumulado até vencer a zona morta; depois disso, null. */
      heldTwist: number | null
    }
  | {
      type: 'part'
      pointerId: number
      partId: PartId
      startedAt: number
      /** Deslocamento entre o ponto tocado e o centro da peça. */
      grabOffset: Vec2
      origin: Pose
      planeY: number
    }
  | {
      type: 'crank'
      pointerId: number
      startedAt: number
      center: Vec2
      planeY: number
      lastPointerAngle: number
      angle: number
      /** Velocidade do punho, em rad/s, para o embalo ao soltar. */
      velocity: number
      time: number
    }

/**
 * Toque e mouse, numa máquina de estados só.
 *
 *   um dedo numa peça        arrasta a peça
 *   um dedo no punho         gira a manivela
 *   um dedo no resto         gira e inclina a mesa
 *   dois dedos               arrasta, aproxima e gira a mesa, tudo junto
 *   toque sem arrastar       usa a ferramenta atual na peça
 *
 * No mouse: roda aproxima; botão direito, do meio ou shift arrasta a mesa.
 *
 * Nada acontece no instante em que o dedo encosta: a ferramenta só age quando
 * ele levanta sem ter arrastado. Sem isso, começar uma pinça em cima de uma
 * peça com a lixeira ligada apagava a peça.
 */
export class PointerController {
  private readonly canvas: HTMLCanvasElement
  private readonly pointers = new Map<number, ScreenPoint>()
  private gesture: Gesture = { type: 'none' }

  constructor(private readonly workshop: Workshop) {
    this.canvas = workshop.scene.renderer.domElement
    this.canvas.addEventListener('pointerdown', this.onDown)
    this.canvas.addEventListener('pointermove', this.onMove)
    this.canvas.addEventListener('pointerup', this.onUp)
    this.canvas.addEventListener('pointercancel', this.onUp)
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false })
    this.canvas.addEventListener('contextmenu', preventDefault)
  }

  dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.onDown)
    this.canvas.removeEventListener('pointermove', this.onMove)
    this.canvas.removeEventListener('pointerup', this.onUp)
    this.canvas.removeEventListener('pointercancel', this.onUp)
    this.canvas.removeEventListener('wheel', this.onWheel)
    this.canvas.removeEventListener('contextmenu', preventDefault)
  }

  private get rig() {
    return this.workshop.scene.rig
  }

  // -- eventos -------------------------------------------------------------------

  private onDown = (event: PointerEvent): void => {
    const point = this.locate(event)
    this.pointers.set(event.pointerId, point)
    try {
      this.canvas.setPointerCapture(event.pointerId)
    } catch {
      // O ponteiro pode já ter ido embora; sem captura o gesto ainda funciona.
    }
    this.rig.stop()

    if (this.pointers.size === 2) {
      this.beginPinch()
      return
    }
    if (this.pointers.size > 2) return

    if (event.pointerType === 'mouse' && (event.button !== 0 || event.shiftKey)) {
      this.gesture = { type: 'pan', pointerId: event.pointerId, last: point }
      return
    }

    const kind = event.pointerType === 'mouse' ? 'mouse' : 'touch'
    this.gesture = {
      type: 'pending',
      pointerId: event.pointerId,
      start: point,
      hit: this.pick(point, kind === 'touch'),
      threshold: DRAG_THRESHOLD[kind],
    }
  }

  private onMove = (event: PointerEvent): void => {
    if (!this.pointers.has(event.pointerId)) return
    const point = this.locate(event)
    this.pointers.set(event.pointerId, point)

    if (this.gesture.type === 'pinch') {
      this.movePinch(this.gesture)
      return
    }
    if (this.gesture.type === 'none' || event.pointerId !== this.gesture.pointerId) return

    if (this.gesture.type === 'pending') {
      const { start, threshold } = this.gesture
      if (Math.hypot(point.x - start.x, point.y - start.y) < threshold) return
      this.beginDrag(this.gesture, event.timeStamp)
    }

    switch (this.gesture.type) {
      case 'orbit': {
        const g = this.gesture
        const dx = point.x - g.last.x
        const dy = point.y - g.last.y
        const dt = Math.max((event.timeStamp - g.time) / 1000, 0.001)
        // Média móvel: um único evento atrasado não pode lançar a mesa longe.
        g.velocity = {
          x: g.velocity.x * 0.6 + (dx / dt) * 0.4,
          y: g.velocity.y * 0.6 + (dy / dt) * 0.4,
        }
        g.last = point
        g.time = event.timeStamp
        this.moveCamera(() => this.rig.orbit(dx, dy))
        break
      }
      case 'pan': {
        const from = this.gesture.last
        this.gesture.last = point
        this.moveCamera(() => this.rig.pan(from, point))
        break
      }
      case 'part': {
        const target = this.dragTarget(this.gesture, point)
        if (target) this.workshop.dragTo(this.gesture.partId, target)
        break
      }
      case 'crank': {
        const g = this.gesture
        const angle = this.angleAround(g.center, g.planeY, point)
        if (angle === null) break
        // Desenrola a volta para o punho poder dar quantas voltas quiser.
        const turn = angleDelta(g.lastPointerAngle, angle)
        const dt = Math.max((event.timeStamp - g.time) / 1000, 0.001)
        g.velocity = g.velocity * 0.6 + (turn / dt) * 0.4
        g.time = event.timeStamp
        g.angle += turn
        g.lastPointerAngle = angle
        // No fim do curso a manivela não anda, e o dedo não acumula volta à toa.
        g.angle = this.workshop.setDriverAngle(g.angle)
        break
      }
    }
  }

  private onUp = (event: PointerEvent): void => {
    const known = this.pointers.get(event.pointerId)
    if (!known) return
    this.pointers.delete(event.pointerId)

    const gesture = this.gesture
    if (gesture.type === 'none') return
    if (gesture.type === 'pinch') {
      // O dedo que sobrou não vira giro: levantar os dois nunca é simultâneo, e
      // a mesa daria um tranco no fim de toda pinça.
      if (gesture.ids.includes(event.pointerId)) this.gesture = { type: 'none' }
      return
    }
    if (gesture.pointerId !== event.pointerId) return
    this.gesture = { type: 'none' }

    switch (gesture.type) {
      case 'pending':
        if (event.type === 'pointerup') this.tap(gesture.hit)
        break
      case 'orbit':
        // Dedo que parou antes de soltar não deixa inércia.
        if (event.timeStamp - gesture.time < 60) this.rig.fling(gesture.velocity.x, gesture.velocity.y)
        break
      case 'crank':
        this.workshop.releaseCrank(event.timeStamp - gesture.time < 60 ? gesture.velocity : 0)
        break
      case 'part': {
        // Num pointercancel as coordenadas do evento não valem: usa as últimas.
        const point = event.type === 'pointerup' ? this.locate(event) : known
        const target = this.dragTarget(gesture, point) ?? gesture.origin.position
        this.workshop.dropAt(gesture.partId, target, gesture.origin)
        break
      }
    }
  }

  private onWheel = (event: WheelEvent): void => {
    event.preventDefault()
    this.rig.stop()
    // Pinça de trackpad chega como roda + ctrl, com passos bem menores.
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1
    const delta = THREE.MathUtils.clamp(event.deltaY * unit, -120, 120)
    const scale = Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.0015))
    const point = this.locate(event)
    this.moveCamera(() => this.rig.transformAt(point, point, scale, 0))
  }

  // -- câmera ----------------------------------------------------------------------

  private moveCamera(move: () => void): void {
    this.workshop.scene.releaseFraming()
    move()
  }

  private beginPinch(): void {
    const g = this.gesture
    if (g.type === 'part' || g.type === 'crank') {
      // Já está no meio de um arrasto: o outro dedo é a mão apoiada na tela.
      if (performance.now() - g.startedAt > PINCH_GRACE_MS) return
      if (g.type === 'part') this.workshop.cancelDrag(g.partId, g.origin)
      else this.workshop.releaseCrank(0)
    }
    const [[idA, a], [idB, b]] = [...this.pointers.entries()]
    this.gesture = { type: 'pinch', ids: [idA, idB], a, b, heldTwist: 0 }
  }

  private movePinch(g: Extract<Gesture, { type: 'pinch' }>): void {
    const a = this.pointers.get(g.ids[0])
    const b = this.pointers.get(g.ids[1])
    if (!a || !b) return

    const spreadBefore = Math.max(Math.hypot(g.b.x - g.a.x, g.b.y - g.a.y), 1)
    const spread = Math.max(Math.hypot(b.x - a.x, b.y - a.y), 1)
    let twist = angleDelta(
      Math.atan2(g.b.y - g.a.y, g.b.x - g.a.x),
      Math.atan2(b.y - a.y, b.x - a.x),
    )
    if (g.heldTwist !== null) {
      g.heldTwist += twist
      twist = 0
      if (Math.abs(g.heldTwist) > TWIST_DEADZONE) g.heldTwist = null
    }

    const from = { x: (g.a.x + g.b.x) / 2, y: (g.a.y + g.b.y) / 2 }
    const to = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
    g.a = a
    g.b = b
    this.moveCamera(() => this.rig.transformAt(from, to, spread / spreadBefore, twist))
  }

  // -- peças -----------------------------------------------------------------------

  /** Passou do limiar: decide o que este arrasto faz. */
  private beginDrag(pending: Extract<Gesture, { type: 'pending' }>, time: number): void {
    const { pointerId, start, hit } = pending
    this.gesture = { type: 'orbit', pointerId, last: start, velocity: { x: 0, y: 0 }, time }

    if (!hit || this.workshop.getState().tool !== 'move') return
    const part = this.workshop.assembly.parts.get(hit.partId)
    if (!part) return

    if (hit.role === 'crankHandle') {
      const handle = this.workshop.views.crankHandle(part.id)
      const planeY = handle?.position.y ?? 0
      const angle = this.angleAround(part.position, planeY, start)
      if (angle === null) return
      // Pegar o punho é assumir o controle manual: o modo automático desliga.
      this.workshop.setPlaying(false)
      this.gesture = {
        type: 'crank',
        pointerId,
        startedAt: performance.now(),
        center: { ...part.position },
        planeY,
        lastPointerAngle: angle,
        angle: this.workshop.assembly.driverAngle,
        velocity: 0,
        time,
      }
      return
    }

    // Correia, corrente, manivela e peça travada da lição não se arrastam: giram a mesa.
    if (part.locked || part.wheels.length === 0) return

    // Tudo no plano da própria peça, para ela seguir o dedo sem escorregar.
    const planeY = part.wheels[0]?.height ?? 0
    const grabbed = this.rig.pointAtHeight(start, planeY)
    if (!grabbed) return
    this.gesture = {
      type: 'part',
      pointerId,
      partId: part.id,
      startedAt: performance.now(),
      grabOffset: { x: part.position.x - grabbed.x, z: part.position.z - grabbed.z },
      origin: this.workshop.poseOf(part),
      planeY,
    }
    this.workshop.beginDrag(part.id)
  }

  /** Toque sem arrastar: seleciona, ou usa a ferramenta atual na peça. */
  private tap(hit: Hit | null): void {
    const { tool } = this.workshop.getState()
    if (!hit) {
      this.workshop.select(null)
      return
    }
    switch (tool) {
      case 'delete':
        this.workshop.delete(hit.partId)
        return
      case 'crank':
        if (this.workshop.mountCrank(hit.partId)) this.workshop.setTool('move')
        return
      case 'belt':
      case 'chain':
        this.workshop.tapForLink(tool, hit.partId, hit.wheel)
        return
      case 'move': {
        const part = this.workshop.assembly.parts.get(hit.partId)
        this.workshop.select(part?.kind === 'crank' ? (part.mountedOn ?? null) : hit.partId)
      }
    }
  }

  private dragTarget(g: Extract<Gesture, { type: 'part' }>, point: ScreenPoint): Vec2 | null {
    const p = this.rig.pointAtHeight(point, g.planeY)
    return p && { x: p.x + g.grabOffset.x, z: p.z + g.grabOffset.z }
  }

  private angleAround(center: Vec2, height: number, point: ScreenPoint): number | null {
    const p = this.rig.pointAtHeight(point, height)
    return p && Math.atan2(-(p.z - center.z), p.x - center.x)
  }

  // -- mira ------------------------------------------------------------------------

  private locate(event: MouseEvent): ScreenPoint {
    const rect = this.canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  /** Peça sob o ponteiro. No toque há folga, porque o dedo é maior que as peças pequenas. */
  private pick(point: ScreenPoint, touch: boolean): Hit | null {
    if (this.workshop.getState().tool === 'move') {
      const handle = this.pickCrankHandle(point, touch)
      if (handle) return handle
    }

    const accepts = (partId: PartId) => this.workshop.toolFits(partId)
    const direct = this.workshop.views.pick(this.rig.rayAt(point), accepts)
    if (direct || !touch) return direct
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const near = {
        x: point.x + Math.cos(angle) * TOUCH_SLOP,
        y: point.y + Math.sin(angle) * TOUCH_SLOP,
      }
      const hit = this.workshop.views.pick(this.rig.rayAt(near), accepts)
      if (hit) return hit
    }
    return null
  }

  /**
   * O punho tem uma área de toque em pixels, porque de longe ele fica menor que
   * a ponta do dedo. A área encolhe junto com o braço para não cobrir a
   * engrenagem inteira, que ainda precisa poder ser arrastada.
   */
  private pickCrankHandle(point: ScreenPoint, touch: boolean): Hit | null {
    const crank = this.workshop.crank()
    const handle = crank && this.workshop.views.crankHandle(crank.id)
    if (!crank || !handle) return null
    const at = this.rig.toScreen(handle.position)
    const hub = this.rig.toScreen(new THREE.Vector3(crank.position.x, handle.position.y, crank.position.z))
    const arm = Math.hypot(at.x - hub.x, at.y - hub.y)
    const reach = Math.min(touch ? 32 : 16, Math.max(arm * 0.6, 12))
    if (Math.hypot(point.x - at.x, point.y - at.y) > reach) return null
    return { partId: crank.id, role: 'crankHandle' }
  }
}

function preventDefault(event: Event): void {
  event.preventDefault()
}
