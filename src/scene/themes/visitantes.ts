import * as THREE from 'three'
import { TABLE_HALF } from '../../config'
import { Clay, type Stage } from './kit'

export type VisitorId = 'cometa' | 'sputnik' | 'astronauta'

type Random = () => number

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
export function nextVisitor(last: VisitorId | null, random: Random = Math.random): VisitorId {
  const ids: VisitorId[] = ['cometa', 'sputnik', 'astronauta']
  const weight = (id: VisitorId) => (id === last ? 0.2 : 1)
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

interface Visitor {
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

/** Cauda azul de gás, reta e fina, e cauda clara de poeira, larga e curva. */
function comet(): Visitor {
  const tail = 13
  const geometry = new THREE.PlaneGeometry(1, 2)
  geometry.translate(0.5, 0, 0)
  const material = new THREE.ShaderMaterial({
    uniforms: { away: { value: new THREE.Vector3(-1, 0, 0) }, time: { value: 0 } },
    vertexShader: /* glsl */ `
      uniform vec3 away;
      varying vec2 at;
      varying float reach;
      void main() {
        // O desenho fica sempre de frente para a câmera, com a cauda para trás.
        vec4 head = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(modelMatrix[0].xyz);
        vec3 ray = normalize(head.xyz);
        vec3 back = (viewMatrix * vec4(away, 0.0)).xyz;
        vec3 flat_ = back - ray * dot(back, ray);
        float side = max(length(flat_), 0.001);
        vec3 x = flat_ / side;
        reach = ${tail.toFixed(1)} * mix(0.35, 1.0, side);
        at = vec2(mix(-2.4, reach, position.x), position.y * 3.0);
        gl_Position = projectionMatrix * vec4(head.xyz + (x * at.x + cross(x, ray) * at.y) * size, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float time;
      varying vec2 at;
      varying float reach;
      void main() {
        float r = length(at);
        float core = exp(-r * r * 5.0);
        float coma = exp(-r * r * 1.1) * 0.75;

        float x = max(at.x, 0.0);
        float left = 1.0 - clamp(at.x / reach, 0.0, 1.0);
        float born = smoothstep(-0.5, 0.7, at.x);
        float gasWidth = 0.3 + x * 0.035;
        float gas = exp(-pow((at.y + x * 0.05) / gasWidth, 2.0)) * pow(left, 0.8) * born;
        gas *= 0.85 + 0.15 * sin(x * 2.6 - time * 9.0);
        float dustWidth = 0.55 + x * 0.085;
        float across = (at.y - x * x * 0.011) / dustWidth;
        float dust = exp(-across * across) * pow(left, 1.3) * born * 0.85;
        dust *= 0.8 + 0.2 * sin(across * 7.0 + sin(x * 0.9 - time * 2.0));

        vec3 light = vec3(0.24, 0.62, 1.0) * gas + vec3(1.0, 0.95, 0.82) * dust
          + vec3(0.62, 0.95, 1.0) * coma + vec3(1.0) * core;
        float cover = clamp(gas + dust + coma + core, 0.0, 1.0);
        gl_FragColor = vec4(min(light, vec3(1.0)), cover * 0.92);
      }`,
    // Cobre em vez de só somar luz: somada, a cauda sumiria sobre o gelo claro da mesa.
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    depthWrite: false,
    transparent: true,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return {
    object: mesh,
    pixels: 10,
    tail,
    seconds: [6, 10],
    animate(t, velocity) {
      material.uniforms.time.value = t
      material.uniforms.away.value.copy(velocity).negate()
    },
  }
}

/** Esfera polida de 58 cm com quatro antenas compridas para trás, como a de 1957. */
function sputnik(): Visitor {
  const shell = new Clay()
    .add(new THREE.SphereGeometry(1, 32, 20), '#eef2f6')
    // A emenda das duas metades, presa por parafusos.
    .add(new THREE.TorusGeometry(1.0, 0.045, 8, 40), '#8d99a6', { turn: [0, Math.PI / 2, 0] })
  for (let i = 0; i < 4; i++) {
    const turn = Math.PI / 4 + (i * Math.PI) / 2
    const root = new THREE.Vector3(0.1, Math.sin(turn) * 0.95, Math.cos(turn) * 0.95)
    const tip = new THREE.Vector3(-4.6, Math.sin(turn) * 2.5, Math.cos(turn) * 2.5)
    rod(shell, root, root.clone().lerp(tip, 0.12), 0.17, '#a9b4bf')
    rod(shell, root, tip, 0.075, '#dfe5ea')
  }
  const mesh = new THREE.Mesh(
    shell.geometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.2, envMapIntensity: 3 }),
  )
  mesh.castShadow = true
  const forward = new THREE.Vector3(1, 0, 0)
  const roll = new THREE.Quaternion()
  return {
    object: mesh,
    pixels: 10,
    tail: 5,
    seconds: [11, 17],
    animate(t, velocity) {
      mesh.quaternion.setFromUnitVectors(forward, velocity).multiply(roll.setFromAxisAngle(forward, t * 0.7))
    },
  }
}

/** Traje branco, visor dourado e mochila. Vai girando devagar e acena. */
function astronaut(): Visitor {
  const [suit, grey, red] = ['#f4f5f7', '#8b95a1', '#d8342c']
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const body = new Clay()
    .add(new THREE.CapsuleGeometry(0.42, 0.42, 6, 16), suit, { scale: [1, 1, 0.8] })
    .add(new THREE.SphereGeometry(0.42, 24, 16), suit, { at: [0, 0.88, 0] })
    .add(new THREE.BoxGeometry(0.86, 1.05, 0.4), '#d5dae0', { at: [0, 0.2, -0.48] })
    .add(new THREE.BoxGeometry(0.42, 0.26, 0.14), grey, { at: [0, 0.14, 0.36] })
    .add(new THREE.BoxGeometry(0.1, 0.1, 0.06), red, { at: [-0.1, 0.16, 0.44] })
    .add(new THREE.BoxGeometry(0.1, 0.1, 0.06), '#2f7fd6', { at: [0.1, 0.16, 0.44] })
  const limb = (clay: Clay, a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, r: number, end: THREE.Vector3) => {
    rod(clay, a, b, r, suit)
    rod(clay, b, c, r * 0.92, suit)
    rod(clay, a.clone().lerp(b, 0.5), a.clone().lerp(b, 0.72), r * 1.1, red)
    rod(clay, c, end, r * 1.05, grey)
  }
  limb(body, v(-0.42, 0.42, 0), v(-0.92, 0.2, 0.12), v(-1.2, -0.12, 0.4), 0.17, v(-1.27, -0.24, 0.5))
  limb(body, v(-0.22, -0.5, 0), v(-0.42, -1.08, 0.3), v(-0.52, -1.62, 0.02), 0.22, v(-0.53, -1.76, 0.12))
  limb(body, v(0.22, -0.5, 0), v(0.36, -1.14, 0.12), v(0.58, -1.66, -0.22), 0.22, v(0.6, -1.8, -0.14))

  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, envMapIntensity: 2 })
  const mesh = new THREE.Mesh(body.geometry(), material)
  mesh.castShadow = true

  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 24, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf0a021,
      emissive: 0x5a3000,
      metalness: 0.8,
      roughness: 0.16,
      envMapIntensity: 2.4,
    }),
  )
  visor.scale.set(0.95, 0.78, 0.8)
  visor.position.set(0, 0.9, 0.17)

  const sleeve = new Clay()
  limb(sleeve, v(0, 0, 0), v(0.52, 0.12, 0.08), v(0.78, 0.62, 0.16), 0.17, v(0.82, 0.78, 0.18))
  const arm = new THREE.Mesh(sleeve.geometry(), material)
  arm.castShadow = true
  arm.position.set(0.4, 0.42, 0)

  const object = new THREE.Group()
  object.add(mesh, visor, arm)
  const base = new THREE.Quaternion()
  const drift = new THREE.Quaternion()
  const euler = new THREE.Euler()
  let [lean, spin] = [0, 0.1]
  return {
    object,
    pixels: 13,
    tail: 2,
    seconds: [18, 28],
    depart(_heading, camera, random) {
      // De frente para quem olha, para dar para ver o visor e o aceno.
      base.copy(camera.quaternion)
      lean = (random() - 0.5) * 0.9
      spin = (random() < 0.5 ? -1 : 1) * (0.05 + random() * 0.07)
    },
    animate(t) {
      euler.set(Math.sin(t * 0.31) * 0.3, Math.sin(t * 0.23 + 1) * 0.6, lean + spin * t)
      object.quaternion.copy(base).multiply(drift.setFromEuler(euler))
      // Acena um pouco, descansa, acena de novo.
      const waving = THREE.MathUtils.smoothstep(Math.sin(t * 0.9 - 1), 0, 0.4)
      arm.rotation.z = -0.35 + waving * (0.35 + Math.sin(t * 7) * 0.32)
    },
  }
}

/** Barra de pontas redondas de `a` até `b`. */
function rod(clay: Clay, a: THREE.Vector3, b: THREE.Vector3, radius: number, color: string): void {
  const line = b.clone().sub(a)
  const turn = new THREE.Euler().setFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), line.clone().normalize()),
  )
  clay.add(new THREE.CapsuleGeometry(radius, line.length(), 5, 12), color, {
    at: a.clone().add(b).divideScalar(2).toArray(),
    turn: [turn.x, turn.y, turn.z],
  })
}

// -- a visita ------------------------------------------------------------------------

interface Trip {
  visitor: Visitor
  flight: Flight
  speed: number
  size: number
  end: number
  t: number
}

/** Sem altura livre para passar, tenta de novo daqui a pouco. */
const RETRY = 20
/** Quadros em que todos são desenhados, minúsculos e atrás da mesa, ao abrir o tema. */
const WARM_UP = 3

/**
 * De vez em quando, alguém passa voando por cima da mesa. Ninguém avisa, nada na
 * tela fala disso, e os dedos não encostam nele: a graça é ser raro.
 */
export class Visitors {
  readonly group = new THREE.Group()
  private readonly visitors: Record<VisitorId, Visitor> = {
    cometa: comet(),
    sputnik: sputnik(),
    astronauta: astronaut(),
  }
  private wait: number
  private last: VisitorId | null = null
  private trip: Trip | null = null
  private clock: number | null = null
  private frames = 0
  private readonly velocity = new THREE.Vector3()

  constructor(private readonly random: Random = Math.random) {
    this.wait = nextWait(random)
    for (const { object } of Object.values(this.visitors)) {
      // Preparar os materiais custa um engasgo. Melhor na troca de tema que no meio do voo.
      object.position.set(0, -4, 0)
      object.scale.setScalar(0.001)
      this.group.add(object)
    }
  }

  get flying(): VisitorId | null {
    return this.trip ? this.last : null
  }

  update(time: number, stage: Stage): void {
    // Só conta o tempo com o app na tela: voltar de outra aba não adianta a visita.
    const dt = Math.min(time - (this.clock ?? time), 0.1)
    this.clock = time
    if (this.frames < WARM_UP && ++this.frames === WARM_UP) {
      for (const { object } of Object.values(this.visitors)) object.visible = false
    }

    if (this.trip) this.fly(this.trip, dt, stage)
    else if ((this.wait -= dt) <= 0) this.send(nextVisitor(this.last, this.random), stage)
  }

  /** Começa uma visita agora. Devolve false se não há por onde passar. */
  send(id: VisitorId, stage: Stage): boolean {
    if (this.trip) return false
    const flight = planFlight(stage, this.random)
    if (!flight) {
      this.wait = RETRY
      return false
    }
    const visitor = this.visitors[id]
    const { camera } = stage
    const size = visitor.pixels * pixelAt(camera, flight.top)
    const [fast, slow] = visitor.seconds
    this.trip = {
      visitor,
      flight,
      size,
      speed: (flight.end - flight.start) / (fast + (slow - fast) * this.random()),
      end: flight.end + visitor.tail * size,
      t: 0,
    }
    this.last = id
    this.frames = WARM_UP
    for (const other of Object.values(this.visitors)) other.object.visible = other === visitor
    visitor.depart?.(flight.heading, camera, this.random)
    this.fly(this.trip, 0, stage)
    return true
  }

  private fly(trip: Trip, dt: number, { camera }: Stage): void {
    const { visitor, flight, speed, size, end } = trip
    const { object } = visitor
    trip.t += dt
    const s = flight.start + trip.t * speed
    along(flight, s, object.position)

    // Se giraram a câmera e ele ainda aparece, segue viagem e some ao longe.
    const length = end - flight.start
    const fade = 1 - THREE.MathUtils.clamp((s - end) / length, 0, 1)
    if (fade === 0 || (s > end && !onScreen(camera, object.position, 0.06))) {
      object.visible = false
      this.trip = null
      this.wait = nextWait(this.random)
      return
    }

    // Se aproximarem a câmera dele, não vira um gigante na frente da máquina.
    object.scale.setScalar(Math.min(size, visitor.pixels * 1.5 * pixelAt(camera, object.position)) * fade)
    this.velocity.copy(flight.heading)
    this.velocity.y = -2 * flight.bend * s
    visitor.animate(trip.t, this.velocity.normalize())
  }
}

/** Quanto mede, no mundo, um pixel da tela na distância do ponto. */
function pixelAt(camera: THREE.PerspectiveCamera, point: THREE.Vector3): number {
  const width = camera.view?.fullWidth ?? 1133
  const height = camera.view?.fullHeight ?? 690
  // Telas menores pedem um visitante um pouco menor, mas não na mesma proporção.
  const zoom = THREE.MathUtils.clamp(Math.min(width, height) / 690, 0.75, 1.3)
  const distance = camera.getWorldPosition(probe).distanceTo(point)
  return (2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * zoom) / height
}
