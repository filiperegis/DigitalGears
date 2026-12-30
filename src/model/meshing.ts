import { ADDENDUM, MODULE, PULLEY_LIP, RACK_END } from '../config'
import type { Wheel } from './types'
import { angleBetween, dist2, pointAtAngle, type Vec2 } from './vec'

const TAU = Math.PI * 2

/** Raio de passo: o círculo "efetivo" onde duas engrenagens rolam sem escorregar. */
export function pitchRadius(teeth: number, m = MODULE): number {
  return (m * teeth) / 2
}

/** Raio externo (ponta do dente). */
export function outerRadius(teeth: number, m = MODULE): number {
  return pitchRadius(teeth, m) + ADDENDUM * m
}

/** Até onde a roda chega: ponta do dente ou borda da polia. */
export function wheelRim(wheel: Wheel): number {
  return wheel.kind === 'pulley' ? wheel.radius + PULLEY_LIP : outerRadius(wheel.teeth)
}

/** Raio de raiz (fundo entre dentes). */
export function rootRadius(teeth: number, m = MODULE): number {
  return Math.max(pitchRadius(teeth, m) - 1.25 * m, m * 0.6)
}

/** Distância exata entre centros para duas engrenagens engrenarem. */
export function meshDistance(teethA: number, teethB: number, m = MODULE): number {
  return pitchRadius(teethA, m) + pitchRadius(teethB, m)
}

export function normalizeAngle(a: number): number {
  const r = a % TAU
  return r < 0 ? r + TAU : r
}

/** Diferença angular menor, em (−π, π]. */
export function angleDelta(from: number, to: number): number {
  let d = normalizeAngle(to - from)
  if (d > Math.PI) d -= TAU
  return d
}

/**
 * Ângulo em que a engrenagem B precisa estar para os dentes lerem como
 * encaixados com A, no instante em que a conexão é criada.
 *
 * Condição de rolamento sem escorregar, com meio passo de defasagem (um dente
 * de A cai na folga de B), medida na linha que liga os dois centros:
 *
 *     N_A·(φ_A − θ) + N_B·(φ_B − θ − π) ≡ π   (mod 2π)
 *
 * onde θ é o ângulo da direção do centro de A para o centro de B. Isolando φ_B:
 *
 *     φ_B = θ + π + (π − N_A·(φ_A − θ)) / N_B
 *
 * Como as duas giram na razão exata N_A·ω_A = −N_B·ω_B, essa defasagem inicial
 * se mantém para sempre — não é preciso simular contato de dentes.
 */
export function meshPhaseAngle(
  teethA: number,
  angleA: number,
  teethB: number,
  centerA: Vec2,
  centerB: Vec2,
): number {
  const theta = angleBetween(centerA, centerB)
  return theta + Math.PI + (Math.PI - teethA * (angleA - theta)) / teethB
}

/** Quanto a junção está fora da fase, com sinal, em ângulo de dente (−π a π). */
export function meshPhaseOffset(
  teethA: number,
  angleA: number,
  teethB: number,
  angleB: number,
  centerA: Vec2,
  centerB: Vec2,
): number {
  const theta = angleBetween(centerA, centerB)
  const lhs = teethA * (angleA - theta) + teethB * (angleB - theta - Math.PI)
  return angleDelta(Math.PI, lhs)
}

/** Verifica a condição de engrenamento. Usado nos testes. */
export function meshError(...args: Parameters<typeof meshPhaseOffset>): number {
  return Math.abs(meshPhaseOffset(...args))
}

// ---------------------------------------------------------------------------
// Cremalheira
// ---------------------------------------------------------------------------

/** Distância de um dente ao seguinte, medida na linha de passo. */
export const TOOTH_PITCH = Math.PI * MODULE

/** Metade do trecho com dentes. */
export function rackToothedHalf(teeth: number): number {
  return (teeth * TOOTH_PITCH) / 2
}

export function rackHalfLength(teeth: number): number {
  return rackToothedHalf(teeth) + RACK_END
}

/**
 * Até onde o pinhão corre a partir do meio da cremalheira. As pontas dela são
 * mais altas que o fundo dos dentes, então uma engrenagem grande para antes.
 */
export function rackReach(rackTeeth: number, gearTeeth: number): number {
  const shoulder = Math.sqrt(outerRadius(gearTeeth) ** 2 - pitchRadius(gearTeeth) ** 2) - 0.35
  return Math.max(rackToothedHalf(rackTeeth) - Math.max(shoulder, 0), 0)
}

/** Ponto da mesa no referencial da cremalheira: `u` ao longo dela, `v` para o lado dos dentes. */
export function toRackFrame(center: Vec2, angle: number, point: Vec2): { u: number; v: number } {
  const dx = point.x - center.x
  const dz = point.z - center.z
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return { u: dx * c - dz * s, v: -dx * s - dz * c }
}

export function fromRackFrame(center: Vec2, angle: number, u: number, v: number): Vec2 {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return { x: center.x + u * c - v * s, z: center.z - u * s - v * c }
}

/**
 * Quanto o pinhão está fora do vão da cremalheira, em ângulo de dente (−π a π).
 * A cremalheira é uma engrenagem de raio infinito: a condição de meio passo é a
 * mesma, com o ângulo trocado por `2/m × distância`.
 */
export function rackPhaseOffset(
  gearTeeth: number,
  gearAngle: number,
  gearCenter: Vec2,
  rackTeeth: number,
  rackAngle: number,
  rackCenter: Vec2,
): number {
  const towardsRack = rackAngle - Math.PI / 2
  const { u } = toRackFrame(rackCenter, rackAngle, gearCenter)
  // Com número par de dentes, o meio da cremalheira é um vão.
  const firstTooth = rackTeeth % 2 === 0 ? TOOTH_PITCH / 2 : 0
  return angleDelta(0, gearTeeth * (gearAngle - towardsRack) + ((u - firstTooth) * 2) / MODULE + Math.PI)
}

// ---------------------------------------------------------------------------
// Corrente
// ---------------------------------------------------------------------------

/**
 * Percurso de uma corrente em volta de duas engrenagens, no sentido anti-horário.
 *
 * O comprimento quase nunca dá um número inteiro de elos. A sobra é dividida
 * entre os dois trechos retos, onde alguns centésimos por elo não aparecem; em
 * cima das engrenagens o passo é exato e todo pino cai num vão.
 */
export interface ChainLayout {
  centerA: Vec2
  centerB: Vec2
  radiusA: number
  radiusB: number
  /** Direção em que a corrente sai de A e entra em B; `back` é a volta. */
  out: number
  back: number
  /** Comprimento de cada trecho reto. */
  strand: number
  links: number
  /** Fim de cada trecho (volta em A, reta, volta em B, reta), em ângulo de dente. */
  marks: [number, number, number, number]
}

export function chainLayout(centerA: Vec2, teethA: number, centerB: Vec2, teethB: number): ChainLayout | null {
  const radiusA = pitchRadius(teethA)
  const radiusB = pitchRadius(teethB)
  const d = dist2(centerA, centerB)
  if (d < outerRadius(teethA) + outerRadius(teethB)) return null

  const theta = angleBetween(centerA, centerB)
  const alpha = Math.acos(clamp((radiusA - radiusB) / d, -1, 1))
  const strand = Math.sqrt(d * d - (radiusA - radiusB) ** 2)
  const wrapA = teethA * (TAU - 2 * alpha)
  const wrapB = teethB * 2 * alpha
  const straight = (strand * 2) / MODULE
  const links = Math.round((wrapA + wrapB + 2 * straight) / TAU)
  const stretched = (links * TAU - wrapA - wrapB) / 2

  return {
    centerA,
    centerB,
    radiusA,
    radiusB,
    out: theta - alpha,
    back: theta + alpha,
    strand,
    links,
    marks: [wrapA, wrapA + stretched, wrapA + stretched + wrapB, links * TAU],
  }
}

/** Quanto a engrenagem B está fora dos vãos da corrente que A puxa, em ângulo de dente. */
export function chainPhaseOffset(
  layout: ChainLayout,
  teethA: number,
  angleA: number,
  teethB: number,
  angleB: number,
): number {
  const stretched = layout.marks[1] - layout.marks[0]
  return angleDelta(0, teethA * (layout.out - angleA) + stretched - teethB * (layout.out - angleB))
}

/** Onde está cada pino da corrente com a engrenagem A neste ângulo. */
export function chainPins(layout: ChainLayout, teethA: number, angleA: number): Vec2[] {
  const [endA, startB, endB, total] = layout.marks
  // Na saída de A os pinos estão nos vãos de A: daí vem a posição de todos.
  const first = endA - teethA * (layout.out - angleA) + Math.PI
  const teethB = (layout.radiusB * 2) / MODULE
  const leaveA = pointAtAngle(layout.centerA, layout.out, layout.radiusA)
  const enterB = pointAtAngle(layout.centerB, layout.out, layout.radiusB)
  const leaveB = pointAtAngle(layout.centerB, layout.back, layout.radiusB)
  const enterA = pointAtAngle(layout.centerA, layout.back, layout.radiusA)
  const between = (p: Vec2, q: Vec2, k: number): Vec2 => ({ x: p.x + (q.x - p.x) * k, z: p.z + (q.z - p.z) * k })

  return Array.from({ length: layout.links }, (_, i) => {
    const at = (((first + i * TAU) % total) + total) % total
    if (at < endA) return pointAtAngle(layout.centerA, layout.back + at / teethA, layout.radiusA)
    if (at < startB) return between(leaveA, enterB, (at - endA) / (startB - endA))
    if (at < endB) return pointAtAngle(layout.centerB, layout.out + (at - startB) / teethB, layout.radiusB)
    return between(leaveB, enterA, (at - endB) / (total - endB))
  })
}

export interface BeltPath {
  /** Polilinha fechada do laço, no plano da mesa. */
  points: Vec2[]
  /** Comprimento total da correia. */
  length: number
  /** Comprimento se as polias estivessem encostadas — base para o estiramento. */
  restLength: number
}

/**
 * Laço fechado de uma correia aberta em volta de duas polias: duas tangentes
 * externas + os dois arcos de abraçamento. Como as tangentes externas têm a
 * mesma normal nos dois círculos, as polias giram no MESMO sentido.
 */
export function beltPath(
  centerA: Vec2,
  radiusA: number,
  centerB: Vec2,
  radiusB: number,
  arcSegments = 24,
): BeltPath | null {
  const d = dist2(centerA, centerB)
  // Polias sobrepostas: não existe correia possível. (A tangente externa até
  // teria solução matemática para raios iguais, mas não é uma máquina real.)
  if (d < radiusA + radiusB) return null

  const theta = angleBetween(centerA, centerB)
  const alpha = Math.acos(clamp((radiusA - radiusB) / d, -1, 1))

  const points: Vec2[] = []

  // Arco na polia A: do lado oposto a B, de θ−α descendo até θ+α−2π.
  // Termina no ponto de tangência; o salto para a polia B é a reta da correia.
  pushArc(points, centerA, radiusA, theta - alpha, theta + alpha - TAU, arcSegments)
  // Arco na polia B, começando no outro ponto de tangência: o salto entre os
  // dois arcos é exatamente o trecho reto da correia.
  pushArc(points, centerB, radiusB, theta + alpha, theta - alpha, arcSegments)
  // A tangente B → A fecha o laço de volta no primeiro ponto.

  const straight = 2 * Math.sqrt(Math.max(d * d - (radiusA - radiusB) ** 2, 0))
  const wrapA = radiusA * (TAU - 2 * alpha)
  const wrapB = radiusB * (2 * alpha)

  return {
    points,
    length: straight + wrapA + wrapB,
    restLength: Math.PI * (radiusA + radiusB),
  }
}

function pushArc(
  out: Vec2[],
  center: Vec2,
  radius: number,
  fromAngle: number,
  toAngle: number,
  segments: number,
): void {
  for (let i = 0; i <= segments; i++) {
    const a = fromAngle + ((toAngle - fromAngle) * i) / segments
    out.push(pointAtAngle(center, a, radius))
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v))
}
