import * as THREE from 'three'
import { TABLE_HALF } from '../config'

/** Onde a câmera está, descrita a partir do ponto da mesa para onde ela olha. */
export interface CameraView {
  /** Ponto da mesa no centro da área livre da tela. */
  x: number
  z: number
  /** Giro em volta do eixo vertical. 0 = de frente. */
  azimuth: number
  /** Inclinação a partir da vertical. 0 = vista de cima. */
  polar: number
  distance: number
}

/** Faixas da tela cobertas por controles, em pixels CSS. */
export interface Insets {
  top: number
  right: number
  bottom: number
  left: number
}

export interface ScreenPoint {
  x: number
  y: number
}

const MIN_POLAR = 0.05
/** Não deixa a câmera descer até a altura da mesa: as peças somem atrás umas das outras. */
const MAX_POLAR = THREE.MathUtils.degToRad(80)
const MIN_DISTANCE = 5
const MAX_DISTANCE = 90
const HOME_POLAR = THREE.MathUtils.degToRad(38)

/** Radianos por pixel no giro de um dedo. */
const ORBIT_SPEED = 0.0055
const TILT_SPEED = 0.004

const TWEEN_SECONDS = 0.38
/** Respiro em volta do que foi enquadrado, em pixels. */
const FRAME_PADDING = 14

/**
 * A câmera da oficina, no lugar do OrbitControls.
 *
 * Existe por dois motivos que o OrbitControls não resolve:
 *   1. Com dois dedos, o ponto da mesa que está sob os dedos fica sob os dedos,
 *      e girar os dedos gira a mesa, como num aplicativo de mapas.
 *   2. O centro da cena é o centro da área LIVRE da tela, e não do canvas
 *      inteiro, que fica parcialmente debaixo dos controles.
 *
 * Não toca no DOM: recebe pixels e devolve uma câmera, por isso roda em teste.
 */
export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(45, 1, 0.1, 5000)

  private view: CameraView = { x: 0, z: 0, azimuth: 0, polar: HOME_POLAR, distance: 30 }
  private width = 1
  private height = 1
  private insets: Insets = { top: 0, right: 0, bottom: 0, left: 0 }

  private tween: { from: CameraView; to: CameraView; elapsed: number } | null = null
  private spin = { azimuth: 0, polar: 0 }

  private readonly raycaster = new THREE.Raycaster()
  private readonly ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)

  constructor() {
    this.apply()
  }

  getView(): CameraView {
    return { ...this.view }
  }

  // -- tela --------------------------------------------------------------------

  setViewport(width: number, height: number): void {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    this.applyProjection()
  }

  setInsets(insets: Insets): void {
    this.insets = insets
    this.applyProjection()
  }

  private applyProjection(): void {
    const shiftX = (this.insets.left - this.insets.right) / 2
    const shiftY = (this.insets.top - this.insets.bottom) / 2
    this.camera.setViewOffset(this.width, this.height, -shiftX, -shiftY, this.width, this.height)
    // setViewOffset só recalcula o aspecto na primeira chamada de algumas versões.
    this.camera.aspect = this.width / this.height
    this.camera.updateProjectionMatrix()
    this.apply()
  }

  private apply(): void {
    const { x, z, azimuth, polar, distance } = this.view
    const flat = Math.sin(polar) * distance
    this.camera.position.set(
      x + Math.sin(azimuth) * flat,
      Math.cos(polar) * distance,
      z + Math.cos(azimuth) * flat,
    )
    this.camera.lookAt(x, 0, z)
    this.camera.updateMatrixWorld(true)
  }

  /** Raio que sai da câmera pelo pixel dado. */
  rayAt(point: ScreenPoint): THREE.Raycaster {
    this.raycaster.setFromCamera(
      new THREE.Vector2((point.x / this.width) * 2 - 1, 1 - (point.y / this.height) * 2),
      this.camera,
    )
    return this.raycaster
  }

  /** Onde o pixel cruza o plano horizontal na altura dada. */
  pointAtHeight(point: ScreenPoint, height = 0): THREE.Vector3 | null {
    this.ground.constant = -height
    return this.rayAt(point).ray.intersectPlane(this.ground, new THREE.Vector3())
  }

  toScreen(world: THREE.Vector3): ScreenPoint {
    const p = world.clone().project(this.camera)
    return { x: ((p.x + 1) / 2) * this.width, y: ((1 - p.y) / 2) * this.height }
  }

  /** Centro da parte da tela que não está debaixo de controles. */
  freeCenter(): ScreenPoint {
    const { top, right, bottom, left } = this.insets
    return { x: (left + this.width - right) / 2, y: (top + this.height - bottom) / 2 }
  }

  // -- gestos --------------------------------------------------------------------

  /** Um dedo (ou o botão esquerdo): gira e inclina. */
  orbit(dx: number, dy: number): void {
    this.set({
      ...this.view,
      azimuth: this.view.azimuth - dx * ORBIT_SPEED,
      polar: this.view.polar - dy * TILT_SPEED,
    })
  }

  /** Arrasta a mesa: o ponto que estava em `from` vai parar em `to`. */
  pan(from: ScreenPoint, to: ScreenPoint): void {
    this.transformAt(from, to, 1, 0)
  }

  /**
   * Dois dedos, tudo junto: aproxima, gira e arrasta.
   * O ponto da mesa sob `from` termina exatamente sob `to`.
   *
   * @param scale quanto os dedos se afastaram (>1 aproxima)
   * @param twist giro dos dedos em radianos, positivo no sentido horário
   */
  transformAt(from: ScreenPoint, to: ScreenPoint, scale: number, twist: number): void {
    const before = this.nearGroundPoint(from)
    const next = {
      ...this.view,
      distance: this.view.distance / scale,
      azimuth: this.view.azimuth + twist,
    }
    this.set(next)
    const after = this.nearGroundPoint(to)
    if (!before || !after) return
    this.set({
      ...this.view,
      x: this.view.x + before.x - after.x,
      z: this.view.z + before.z - after.z,
    })
  }

  /** Perto do horizonte um pixel vale dezenas de unidades: melhor não ancorar lá. */
  private nearGroundPoint(point: ScreenPoint): THREE.Vector3 | null {
    const hit = this.pointAtHeight(point)
    if (!hit) return null
    const reach = Math.hypot(hit.x - this.view.x, hit.z - this.view.z)
    return reach > this.view.distance * 3 ? null : hit
  }

  /** Solta o giro com um resto de velocidade (radianos por segundo, via pixels por segundo). */
  fling(vx: number, vy: number): void {
    this.spin = { azimuth: -vx * ORBIT_SPEED, polar: -vy * TILT_SPEED }
  }

  /** Para animação e inércia. Chamar assim que um dedo encosta. */
  stop(): void {
    this.tween = null
    this.spin = { azimuth: 0, polar: 0 }
  }

  // -- enquadramento ---------------------------------------------------------------

  /** Vista de frente, o mais perto possível, com todos os pontos na área livre. */
  viewFitting(points: THREE.Vector3[]): CameraView {
    const saved = this.view
    let near = MIN_DISTANCE
    let far = MAX_DISTANCE
    for (let i = 0; i < 16; i++) {
      const middle = (near + far) / 2
      if (this.centerOn(points, middle)) far = middle
      else near = middle
    }
    this.centerOn(points, far)
    const result = this.view
    this.view = saved
    this.apply()
    return result
  }

  /** Centraliza os pontos na distância dada. Devolve se couberam. */
  private centerOn(points: THREE.Vector3[], distance: number): boolean {
    const middle = new THREE.Box3().setFromPoints(points).getCenter(new THREE.Vector3())
    this.view = { x: middle.x, z: middle.z, azimuth: 0, polar: HOME_POLAR, distance }
    this.apply()

    const center = this.freeCenter()
    for (let i = 0; i < 4; i++) {
      const box = this.screenBounds(points)
      if (!box) return false
      const seen = this.pointAtHeight({ x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2 })
      const wanted = this.pointAtHeight(center)
      if (!seen || !wanted) return false
      this.view.x += seen.x - wanted.x
      this.view.z += seen.z - wanted.z
      this.apply()
    }

    const box = this.screenBounds(points)
    if (!box) return false
    const { left, right, top, bottom } = this.insets
    return (
      box.right - box.left <= this.width - left - right - FRAME_PADDING * 2 &&
      box.bottom - box.top <= this.height - top - bottom - FRAME_PADDING * 2
    )
  }

  /** Retângulo ocupado na tela, ou null se algo ficou atrás da câmera. */
  private screenBounds(points: THREE.Vector3[]) {
    const box = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }
    const local = new THREE.Vector3()
    for (const point of points) {
      if (local.copy(point).applyMatrix4(this.camera.matrixWorldInverse).z > -this.camera.near) return null
      const p = this.toScreen(point)
      box.left = Math.min(box.left, p.x)
      box.right = Math.max(box.right, p.x)
      box.top = Math.min(box.top, p.y)
      box.bottom = Math.max(box.bottom, p.y)
    }
    return box
  }

  /** true quando todos os pontos estão na área livre da tela. */
  sees(points: THREE.Vector3[]): boolean {
    const box = this.screenBounds(points)
    if (!box) return false
    const { left, right, top, bottom } = this.insets
    return (
      box.left >= left &&
      box.right <= this.width - right &&
      box.top >= top &&
      box.bottom <= this.height - bottom
    )
  }

  /** Leva a câmera até a vista dada, animando ou de uma vez. */
  goTo(view: CameraView, animate = true): void {
    this.stop()
    if (!animate) {
      this.set(view)
      return
    }
    // Volta pelo lado mais curto, em vez de desfazer todas as voltas dadas.
    const turn = Math.PI * 2
    const from = { ...this.view }
    from.azimuth = view.azimuth + THREE.MathUtils.euclideanModulo(from.azimuth - view.azimuth + Math.PI, turn) - Math.PI
    this.tween = { from, to: view, elapsed: 0 }
  }

  update(dt: number): void {
    if (this.tween) {
      const { from, to } = this.tween
      this.tween.elapsed += dt
      const t = Math.min(this.tween.elapsed / TWEEN_SECONDS, 1)
      const k = 1 - (1 - t) ** 3
      const mix = (a: number, b: number) => a + (b - a) * k
      this.set({
        x: mix(from.x, to.x),
        z: mix(from.z, to.z),
        azimuth: mix(from.azimuth, to.azimuth),
        polar: mix(from.polar, to.polar),
        distance: mix(from.distance, to.distance),
      })
      if (t >= 1) this.tween = null
      return
    }

    if (Math.abs(this.spin.azimuth) + Math.abs(this.spin.polar) < 0.01) return
    this.set({
      ...this.view,
      azimuth: this.view.azimuth + this.spin.azimuth * dt,
      polar: this.view.polar + this.spin.polar * dt,
    })
    const decay = Math.exp(-dt * 6)
    this.spin.azimuth *= decay
    this.spin.polar *= decay
  }

  private set(view: CameraView): void {
    // O centro da tela nunca sai da mesa: não há como se perder no vazio.
    const clamp = THREE.MathUtils.clamp
    this.view = {
      x: clamp(view.x, -TABLE_HALF, TABLE_HALF),
      z: clamp(view.z, -TABLE_HALF, TABLE_HALF),
      azimuth: view.azimuth,
      polar: clamp(view.polar, MIN_POLAR, MAX_POLAR),
      distance: clamp(view.distance, MIN_DISTANCE, MAX_DISTANCE),
    }
    this.apply()
  }
}
