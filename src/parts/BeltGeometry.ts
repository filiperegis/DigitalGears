import * as THREE from 'three'
import { beltPath, type BeltPath } from '../model/meshing'
import type { Vec2 } from '../model/vec'

/**
 * Correia: laço fechado em volta de duas polias, feito das duas tangentes
 * externas mais os arcos de abraçamento (ver `beltPath`).
 * Como as tangentes são externas, as duas polias giram no mesmo sentido.
 */

export interface BeltShape {
  geometry: THREE.TubeGeometry
  path: BeltPath
  /** Quanto a correia está esticada (1 = folgada). Só afeta a aparência. */
  stretch: number
}

const BELT_RADIUS = 0.09

/** Uma ponta da correia: a polia que ela abraça. */
export interface BeltEnd {
  center: Vec2
  radius: number
  height: number
}

export function buildBeltGeometry(a: BeltEnd, b: BeltEnd): BeltShape | null {
  const path = beltPath(a.center, a.radius, b.center, b.radius)
  if (!path) return null

  // A primeira metade dos pontos abraça a polia A e a segunda, a B. Cada arco
  // fica na altura da sua polia: uma polia comum e a de cima de uma engrenagem
  // com polia estão em andares diferentes, e a correia desce de uma para a outra.
  const half = path.points.length / 2
  const points = path.points.map(
    (p, i) => new THREE.Vector3(p.x, i < half ? a.height : b.height, p.z),
  )
  const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal', 0)

  const stretch = Math.max(1, path.length / path.restLength)
  const geometry = new THREE.TubeGeometry(curve, Math.max(64, points.length * 2), BELT_RADIUS, 6, true)

  return { geometry, path, stretch }
}
