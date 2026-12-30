import { describe, expect, it } from 'vitest'
import { GEAR_SIZES, MODULE } from '../../config'
import { meshDistance, meshPhaseAngle, outerRadius } from '../../model/meshing'
import { gearGeometry, gearOutline, pulleyGeometry } from '../GearGeometry'

interface Point {
  x: number
  y: number
}

function place(points: Point[], angle: number, dx: number): Point[] {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return points.map((p) => ({ x: p.x * c - p.y * s + dx, y: p.x * s + p.y * c }))
}

/** Quanto o ponto entrou no polígono (0 se está fora). */
function depth(p: Point, polygon: Point[]): number {
  let inside = false
  let nearest = Infinity
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[j]
    const b = polygon[i]
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside
    const dx = b.x - a.x
    const dy = b.y - a.y
    const t = Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)))
    nearest = Math.min(nearest, Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy))
  }
  return inside ? nearest : 0
}

describe('dentes', () => {
  const pairs = GEAR_SIZES.flatMap((a, i) => GEAR_SIZES.slice(i).map((b) => [a, b] as const))

  it.each(pairs)('%i × %i giram um passo inteiro sem um dente entrar no outro', (a, b) => {
    const distance = meshDistance(a, b)
    let worst = 0
    for (let step = 0; step < 20; step++) {
      const angle = ((step / 20) * Math.PI * 2) / a
      const other = meshPhaseAngle(a, angle, b, { x: 0, z: 0 }, { x: distance, z: 0 })
      const near = (p: Point) => Math.abs(p.x - distance * (a / (a + b))) < 0.6 && Math.abs(p.y) < 1.6
      const first = place(gearOutline(a, 10), angle, 0)
      const second = place(gearOutline(b, 10), other, distance)
      for (const p of first.filter(near)) worst = Math.max(worst, depth(p, second))
      for (const p of second.filter(near)) worst = Math.max(worst, depth(p, first))
    }
    // 2% do módulo: menos de um pixel com a câmera no ponto mais próximo.
    expect(worst / MODULE).toBeLessThan(0.02)
  })

  it('o contorno chega até o raio externo que a colisão usa', () => {
    for (const teeth of GEAR_SIZES) {
      const reach = Math.max(...gearOutline(teeth).map((p) => p.length()))
      expect(reach).toBeCloseTo(outerRadius(teeth), 6)
    }
  })
})

it('as malhas saem inteiras, sem coordenada inválida', () => {
  for (const geometry of [...GEAR_SIZES.map((n) => gearGeometry(n)), pulleyGeometry(1.2), pulleyGeometry(3)]) {
    const { position, normal } = geometry.attributes
    expect(position.count).toBeGreaterThan(100)
    expect([...position.array, ...normal.array].every(Number.isFinite)).toBe(true)
  }
})
