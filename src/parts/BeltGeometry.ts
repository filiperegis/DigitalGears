import * as THREE from 'three'
import { BELT_LANES, BELT_RADIUS } from '../config'
import { beltPath } from '../model/meshing'
import type { Vec2 } from '../model/vec'

/** Uma ponta da correia: a polia que ela abraça. */
export interface BeltEnd {
  center: Vec2
  radius: number
  height: number
}

/**
 * Correia de borracha: laço fechado em volta de duas polias, feito das duas
 * tangentes externas mais os arcos de abraçamento (ver `beltPath`).
 */
export interface BeltShape {
  geometry: THREE.BufferGeometry
  /** Tubo mais grosso e simples, só para o toque. */
  touchGeometry: THREE.BufferGeometry
  texture: THREE.Texture
  /** Faz a correia correr até ter andado esta distância. */
  run(distance: number): void
  dispose(): void
}

/** Distância entre as marcas da borracha. */
const MARK_SPACING = 0.6

/** Linha quebrada percorrida em velocidade constante, sem arredondar as retas. */
class Polyline extends THREE.Curve<THREE.Vector3> {
  private readonly reach: number[] = [0]
  readonly total: number

  constructor(private readonly points: THREE.Vector3[]) {
    super()
    for (let i = 1; i < points.length; i++) {
      this.reach.push(this.reach[i - 1] + points[i].distanceTo(points[i - 1]))
    }
    this.total = this.reach[this.reach.length - 1]
  }

  override getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const at = THREE.MathUtils.clamp(t, 0, 1) * this.total
    let i = 1
    while (i < this.reach.length - 1 && this.reach[i] < at) i++
    const span = this.reach[i] - this.reach[i - 1]
    return target.lerpVectors(this.points[i - 1], this.points[i], span > 0 ? (at - this.reach[i - 1]) / span : 0)
  }

  override getPointAt(u: number, target?: THREE.Vector3): THREE.Vector3 {
    return this.getPoint(u, target)
  }
}

/** Tubo grosso em volta do laço, só para o toque. */
export function loopTouchGeometry(points: Vec2[], height: number, radius: number): THREE.BufferGeometry {
  const loop = [...points, points[0]].map((p) => new THREE.Vector3(p.x, height, p.z))
  return new THREE.TubeGeometry(new Polyline(loop), 48, radius, 4, true)
}

export function buildBelt(a: BeltEnd, b: BeltEnd, lane: number): BeltShape | null {
  const path = beltPath(a.center, a.radius, b.center, b.radius, 32)
  if (!path) return null

  // A primeira metade dos pontos abraça a polia A e a segunda, a B. As alturas só
  // diferem em máquinas antigas, montadas antes de a correia exigir polias
  // alinhadas; nelas a correia desce de uma para a outra.
  const offset = BELT_LANES[lane] ?? 0
  const half = path.points.length / 2
  const points = path.points.map(
    (p, i) => new THREE.Vector3(p.x, (i < half ? a.height : b.height) + offset, p.z),
  )
  points.push(points[0].clone())
  const curve = new Polyline(points)

  const geometry = new THREE.TubeGeometry(curve, Math.ceil(curve.total / 0.12), BELT_RADIUS, 8, true)
  const touchGeometry = new THREE.TubeGeometry(curve, 48, 0.14, 4, true)

  const texture = markTexture().clone()
  const marks = Math.max(1, Math.round(curve.total / MARK_SPACING))
  texture.repeat.set(marks, 1)

  return {
    geometry,
    touchGeometry,
    texture,
    run(distance) {
      // O percurso dá a volta no sentido horário e o ângulo positivo é o
      // anti-horário: por isso o sinal da textura acompanha o da polia.
      texture.offset.x = ((distance / curve.total) * marks) % 1
    },
    dispose: () => texture.dispose(),
  }
}

let marks: THREE.CanvasTexture | null = null

/** Borracha preta com uma marca clara a cada passo, para ver a correia correr. */
function markTexture(): THREE.CanvasTexture {
  if (marks) return marks
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 8
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#2b2e33'
  ctx.fillRect(0, 0, 64, 8)
  ctx.fillStyle = '#8b929b'
  ctx.fillRect(28, 0, 7, 8)
  marks = new THREE.CanvasTexture(canvas)
  marks.wrapS = THREE.RepeatWrapping
  marks.colorSpace = THREE.SRGBColorSpace
  marks.anisotropy = 4
  return marks
}
