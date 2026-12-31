import * as THREE from 'three'
import { TABLE_HALF } from '../../config'
import type { Stage } from './kit'

export type Random = () => number

// -- quando ----------------------------------------------------------------------

const MINUTE = 60
/** Nunca passam dois visitantes com menos que isto entre um e outro. */
export const MIN_WAIT = 3 * MINUTE
export const MAX_WAIT = 30 * MINUTE
const MEAN_EXTRA = 8 * MINUTE

/**
 * Segundos até a próxima visita: 11 minutos em média, muito espalhados.
 *
 * A distribuição é a exponencial, a mesma dos meteoros de verdade: ter esperado
 * muito não diz nada sobre quanto falta, então não há ritmo para descobrir. Também
 * por isso a espera pode recomeçar do zero a cada vez que o app abre.
 */
export function nextWait(random: Random = Math.random): number {
  return Math.min(MIN_WAIT - Math.log(1 - random()) * MEAN_EXTRA, MAX_WAIT)
}

/** Quem vem. Repetir o último é possível, mas raro. */
export function nextVisitor<Id extends string>(ids: Id[], last: Id | null, random: Random = Math.random): Id {
  const weight = (id: Id) => (id === last ? 0.2 : 1)
  let ticket = random() * ids.reduce((sum, id) => sum + weight(id), 0)
  return ids.find((id) => (ticket -= weight(id)) < 0) ?? ids[0]
}

// -- por onde ----------------------------------------------------------------------

/** Um arco por cima da mesa, como um pedaço de órbita. */
export interface Flight {
  /** Ponto mais alto, sobre a parte da mesa que a câmera está vendo. */
  top: THREE.Vector3
  heading: THREE.Vector3
  /** Quanto o arco desce, por unidade ao quadrado. */
  bend: number
  /** Trecho percorrido, medido a partir do ponto mais alto. */
  start: number
  end: number
}

export function along(flight: Flight, s: number, out = new THREE.Vector3()): THREE.Vector3 {
  out.copy(flight.top).addScaledVector(flight.heading, s)
  out.y -= flight.bend * s * s
  return out
}

const probe = new THREE.Vector3()

/** O ponto aparece na tela? `margin` é a folga além da borda, em fração da tela. */
export function onScreen(camera: THREE.PerspectiveCamera, point: THREE.Vector3, margin = 0): boolean {
  probe.copy(point).applyMatrix4(camera.matrixWorldInverse)
  if (probe.z > -camera.near) return false
  probe.applyMatrix4(camera.projectionMatrix)
  return Math.max(Math.abs(probe.x), Math.abs(probe.y)) < 1 + margin * 2
}

/**
 * Traça um voo que começa e termina fora da tela e cruza o que ela mostra agora,
 * de perto ou de longe. Devolve null se não sobra altura livre entre as peças e a
 * câmera (as peças são sólidas, então o visitante espera em vez de atravessá-las).
 */
export function planFlight(stage: Stage, random: Random = Math.random): Flight | null {
  const { camera } = stage
  const eye = camera.getWorldPosition(new THREE.Vector3())
  const look = camera.getWorldDirection(new THREE.Vector3())
  if (look.y > -0.05) return null
  const distance = eye.y / -look.y

  const spread = () => (random() - 0.5) * 0.4 * distance
  const clamp = (v: number) => THREE.MathUtils.clamp(v, -TABLE_HALF, TABLE_HALF)
  const target = eye.clone().addScaledVector(look, distance)
  target.set(clamp(target.x + spread()), 0, clamp(target.z + spread()))

  const ceiling = stage.ceiling()
  const clearance = ceiling + distance * 0.04
  const depth = Math.min(0.62 + random() * 0.18, 1 - clearance / eye.y)
  if (depth < 0.35) return null
  const top = eye.clone().lerp(target, depth)

  // Quase sempre de lado: vindo de frente, ele passaria raspando na câmera. Com a
  // câmera baixa, mais ainda: indo para o fundo, ele nunca sairia da tela.
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).setY(0).normalize()
  const ahead = new THREE.Vector3(right.z, 0, -right.x)
  const slant = THREE.MathUtils.lerp(12, 42, THREE.MathUtils.smoothstep(-look.y, 0.2, 0.8))
  const angle = (random() * 2 - 1) * THREE.MathUtils.degToRad(slant)
  const heading = right.multiplyScalar(Math.cos(angle)).addScaledVector(ahead, Math.sin(angle))
  if (random() < 0.5) heading.negate()

  const flight: Flight = { top, heading, bend: ((top.y - ceiling) * 0.5) / distance ** 2, start: 0, end: 0 }
  const leaveAt = (way: 1 | -1) => {
    const step = distance * 0.02
    let s = 0
    while (onScreen(camera, along(flight, s * way), 0.06)) {
      s += step
      // Surgir do nada no meio da tela estragaria o encanto.
      if (s > distance * 2) return null
    }
    return s * way
  }
  const start = leaveAt(-1)
  const end = leaveAt(1)
  return start === null || end === null ? null : { ...flight, start, end }
}

// -- quem --------------------------------------------------------------------------

/** Quem pode passar, a pé, nadando ou voando. */
export interface Visitor {
  object: THREE.Object3D
  /**
   * Põe o visitante no começo do caminho e devolve quem o move a cada quadro, até
   * responder `false`: foi embora. Devolve null se agora não há por onde passar.
   */
  enter(stage: Stage, random: Random): ((dt: number, stage: Stage) => boolean) | null
}

/** Um visitante que atravessa por cima da mesa, no arco de `planFlight`. */
export interface Flyer {
  object: THREE.Object3D
  /** Quantos pixels vale uma unidade do modelo. É o que o deixa pequeno. */
  pixels: number
  /** O que vem atrás dele, em unidades do modelo. */
  tail: number
  /** Segundos para atravessar a tela, do mais rápido ao mais lento. */
  seconds: [number, number]
  /** Vira o modelo no começo do voo. */
  depart?(heading: THREE.Vector3, camera: THREE.Camera, random: Random): void
  /** `t` em segundos desde o começo do voo. */
  animate(t: number, velocity: THREE.Vector3): void
}

export function flyer(model: Flyer): Visitor {
  const { object } = model
  const velocity = new THREE.Vector3()
  return {
    object,
    enter(stage, random) {
      const flight = planFlight(stage, random)
      if (!flight) return null
      const size = model.pixels * pixelAt(stage.camera, flight.top)
      const [fast, slow] = model.seconds
      const speed = (flight.end - flight.start) / (fast + (slow - fast) * random())
      const end = flight.end + model.tail * size
      const length = end - flight.start
      let t = 0
      model.depart?.(flight.heading, stage.camera, random)
      return (dt, { camera }) => {
        t += dt
        const s = flight.start + t * speed
        along(flight, s, object.position)

        // Se giraram a câmera e ele ainda aparece, segue viagem e some ao longe.
        const fade = 1 - THREE.MathUtils.clamp((s - end) / length, 0, 1)
        if (fade === 0 || (s > end && !onScreen(camera, object.position, 0.06))) return false

        // Se aproximarem a câmera dele, não vira um gigante na frente da máquina.
        object.scale.setScalar(Math.min(size, model.pixels * 1.5 * pixelAt(camera, object.position)) * fade)
        velocity.copy(flight.heading)
        velocity.y = -2 * flight.bend * s
        model.animate(t, velocity.normalize())
        return true
      }
    },
  }
}

const [ahead, above, aside, frame] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Matrix4()]

/** Vira um modelo que olha para +x na direção do voo, sem deixá-lo de barriga para cima. */
export function aim(object: THREE.Object3D, velocity: THREE.Vector3, roll = 0): void {
  ahead.copy(velocity)
  aside.set(0, 1, 0).cross(ahead).negate().normalize()
  above.copy(aside).cross(ahead)
  object.quaternion.setFromRotationMatrix(frame.makeBasis(ahead, above, aside))
  if (roll) object.rotateX(roll)
}

// -- a visita ------------------------------------------------------------------------

/** Sem lugar para passar, tenta de novo daqui a pouco. */
const RETRY = 20
/** Quadros em que todos são desenhados, minúsculos e atrás da mesa, ao abrir o tema. */
const WARM_UP = 3

/**
 * De vez em quando, alguém passa. Ninguém avisa, nada na tela fala disso, e os dedos
 * não encostam nele: a graça é ser raro.
 */
export class Visitors<Id extends string> {
  readonly group = new THREE.Group()
  private readonly ids: Id[]
  private wait: number
  private last: Id | null = null
  private move: ((dt: number, stage: Stage) => boolean) | null = null
  private clock: number | null = null
  private frames = 0

  constructor(
    private readonly visitors: Record<Id, Visitor>,
    private readonly random: Random = Math.random,
  ) {
    this.ids = Object.keys(visitors) as Id[]
    this.wait = nextWait(random)
    for (const id of this.ids) {
      // Preparar os materiais custa um engasgo. Melhor na troca de tema que no meio da visita.
      const { object } = visitors[id]
      object.position.set(0, -4, 0)
      object.scale.setScalar(0.001)
      this.group.add(object)
    }
  }

  /** Quem está passando agora. */
  get passing(): Id | null {
    return this.move ? this.last : null
  }

  update(time: number, stage: Stage): void {
    // Só conta o tempo com o app na tela: voltar de outra aba não adianta a visita.
    const dt = Math.min(time - (this.clock ?? time), 0.1)
    this.clock = time
    if (this.frames < WARM_UP && ++this.frames === WARM_UP) this.show(null)

    if (this.move) {
      if (this.move(dt, stage)) return
      this.move = null
      this.show(null)
      this.wait = nextWait(this.random)
    } else if ((this.wait -= dt) <= 0) {
      const first = nextVisitor(this.ids, this.last, this.random)
      // Se o sorteado não tem por onde passar nesta vista, outro pode ter.
      const sent = [first, ...this.ids.filter((id) => id !== first)].some((id) => this.send(id, stage))
      if (!sent) this.wait = RETRY
    }
  }

  /** Começa uma visita agora. Devolve false se não há por onde passar. */
  send(id: Id, stage: Stage): boolean {
    if (this.move || !this.visitors[id]) return false
    const move = this.visitors[id].enter(stage, this.random)
    if (!move) return false
    this.move = move
    this.last = id
    this.frames = WARM_UP
    this.show(id)
    move(0, stage)
    return true
  }

  private show(id: Id | null): void {
    for (const other of this.ids) this.visitors[other].object.visible = other === id
  }
}

/** Quanto mede, no mundo, um pixel da tela na distância do ponto. */
export function pixelAt(camera: THREE.PerspectiveCamera, point: THREE.Vector3): number {
  const width = camera.view?.fullWidth ?? 1133
  const height = camera.view?.fullHeight ?? 690
  // Telas menores pedem um visitante um pouco menor, mas não na mesma proporção.
  const zoom = THREE.MathUtils.clamp(Math.min(width, height) / 690, 0.75, 1.3)
  const distance = camera.getWorldPosition(probe).distanceTo(point)
  return (2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * zoom) / height
}
