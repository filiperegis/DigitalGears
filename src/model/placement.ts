import {
  BELT_LANES,
  BELT_RADIUS,
  CLEARANCE,
  MESH_TOLERANCE,
  POST_RADIUS,
  SNAP_TOLERANCE,
  TABLE_HALF,
} from '../config'
import { addBelt, beltsOf, findBelt, levelOfWheel, movePart, pulleyWheel } from './assembly'
import { beltPath, meshDistance, wheelRim } from './meshing'
import type { Assembly, PartId, PlacedPart, Wheel } from './types'
import { dist2, type Vec2 } from './vec'

/*
 * O que cabe onde. As peças são corpos sólidos:
 *   - rodas no mesmo andar ou engrenam na distância exata, ou nem se tocam;
 *   - toda peça tem uma haste até a mesa, que não atravessa roda nenhuma;
 *   - correia não atravessa roda, haste nem outra correia no mesmo sulco.
 */

export interface SnapResult {
  position: Vec2
  /** Andar em que a peça deve ficar (o encaixe é que decide a altura). */
  level: number
  /** true quando encostou numa engrenagem e vai engrenar. */
  snapped: boolean
  /** false quando a posição sobrepõe outra peça — não pode soltar aí. */
  valid: boolean
}

/** Uma peça reduzida ao que importa para colisão. */
interface Solid {
  id: PartId | null
  position: Vec2
  wheels: { wheel: Wheel; rim: number; level: number }[]
  top: number
}

/** Restrição de distância entre a peça que se move e o centro de outra. */
interface Ring {
  center: Vec2
  /** Distância a partir da qual não se tocam. */
  clear: number
  /** Distância exata de engrenamento, quando existe. */
  mesh?: number
}

function solidOf(id: PartId | null, wheels: Wheel[], position: Vec2, level: number): Solid {
  const base = wheels.length > 0 ? levelOfWheel(wheels[0]) : 0
  const flat = wheels
    // A saída da cônica fica de pé, deslocada do eixo: não é um disco deitado.
    .filter((wheel) => wheel.kind !== 'bevelOut')
    // O andar de cada roda é relativo ao da primeira. Usar a altura absoluta
    // fazia uma peça já levantada descer e subir a cada movimento do dedo.
    .map((wheel) => ({ wheel, rim: wheelRim(wheel), level: level + levelOfWheel(wheel) - base }))
  return { id, position, wheels: flat, top: Math.max(level, ...flat.map((w) => w.level)) }
}

function solidsExcept(assembly: Assembly, id: PartId | null): Solid[] {
  return [...assembly.parts.values()]
    .filter((part) => part.id !== id && part.kind !== 'belt' && part.kind !== 'crank')
    .map((part) => solidOf(part.id, part.wheels, part.position, levelOfWheel(part.wheels[0])))
}

function ringsBetween(own: Solid, other: Solid): Ring[] {
  const rings: Ring[] = []
  for (const a of own.wheels) {
    for (const b of other.wheels) {
      if (a.level !== b.level) continue
      rings.push({
        center: other.position,
        clear: a.rim + b.rim + CLEARANCE,
        mesh:
          a.wheel.kind === 'gear' && b.wheel.kind === 'gear'
            ? meshDistance(a.wheel.teeth, b.wheel.teeth)
            : undefined,
      })
    }
  }
  const postAgainst = (wheels: Solid['wheels'], top: number) => {
    for (const w of wheels) {
      if (w.level < top) rings.push({ center: other.position, clear: w.rim + POST_RADIUS + CLEARANCE })
    }
  }
  postAgainst(own.wheels, other.top)
  postAgainst(other.wheels, own.top)
  return rings
}

function respects(ring: Ring, position: Vec2): boolean {
  const d = dist2(ring.center, position)
  if (d >= ring.clear - 1e-6) return true
  return ring.mesh !== undefined && Math.abs(d - ring.mesh) <= MESH_TOLERANCE
}

function meshes(ring: Ring, position: Vec2): boolean {
  return ring.mesh !== undefined && Math.abs(dist2(ring.center, position) - ring.mesh) <= MESH_TOLERANCE
}

function onTable(solid: Solid): boolean {
  const reach = Math.max(0, ...solid.wheels.map((w) => w.rim))
  const limit = TABLE_HALF - reach + 1e-6
  return Math.abs(solid.position.x) <= limit && Math.abs(solid.position.z) <= limit
}

// ---------------------------------------------------------------------------
// Correias
// ---------------------------------------------------------------------------

interface BeltRun {
  ends: [PartId | null, PartId | null]
  level: number
  lane: number
  strands: [Vec2, Vec2][]
}

/** Percurso da correia, ou null se as polias estão encostadas demais. */
function runBetween(a: Solid, b: Solid, lane: number): BeltRun | null {
  const wa = a.wheels.find((w) => w.wheel.kind === 'pulley')
  const wb = b.wheels.find((w) => w.wheel.kind === 'pulley')
  if (!wa || !wb || dist2(a.position, b.position) < wa.rim + wb.rim) return null
  const path = beltPath(a.position, wa.wheel.radius, b.position, wb.wheel.radius)
  if (!path) return null
  const p = path.points
  const half = p.length / 2
  return {
    ends: [a.id, b.id],
    level: wa.level,
    lane,
    strands: [
      [p[half - 1], p[half]],
      [p[p.length - 1], p[0]],
    ],
  }
}

function runHitsSolid(run: BeltRun, solid: Solid): boolean {
  if (run.ends.includes(solid.id)) return false
  const same = solid.wheels.filter((w) => w.level === run.level).map((w) => w.rim)
  const reach = Math.max(0, ...same, solid.top > run.level ? POST_RADIUS : 0)
  if (reach === 0) return false
  return run.strands.some(([p, q]) => distanceToSegment(solid.position, p, q) < reach + BELT_RADIUS)
}

function runsCross(a: BeltRun, b: BeltRun): boolean {
  if (a.level !== b.level || a.lane !== b.lane) return false
  return a.strands.some(([p, q]) => b.strands.some(([r, s]) => segmentsCross(p, q, r, s)))
}

/** Com esta peça aqui, todas as correias continuam livres? */
function beltsStayClear(assembly: Assembly, moving: Solid, others: Solid[]): boolean {
  const solids = new Map<PartId | null, Solid>(others.map((s) => [s.id, s]))
  solids.set(moving.id, moving)

  const runs: BeltRun[] = []
  for (const part of assembly.parts.values()) {
    if (part.kind !== 'belt' || !part.ends) continue
    const [a, b] = part.ends.map((id) => solids.get(id))
    if (!a || !b) continue
    const run = runBetween(a, b, part.lane ?? 0)
    const mine = run?.ends.includes(moving.id) ?? part.ends.includes(moving.id ?? '')
    if (!run) {
      if (mine) return false
      continue
    }
    if (mine ? others.some((s) => runHitsSolid(run, s)) : runHitsSolid(run, moving)) return false
    if (runs.some((r) => (mine || r.ends.includes(moving.id)) && runsCross(r, run))) return false
    runs.push(run)
  }
  return true
}

export type BeltProblem = 'semPolia' | 'repetida' | 'cheia' | 'altura' | 'atravessa'

/**
 * Liga duas polias como na vida real: na mesma altura, num sulco livre e sem
 * nada no caminho. Uma polia solta sobe sozinha até a altura da outra.
 */
export function tryBelt(assembly: Assembly, aId: PartId, bId: PartId): PlacedPart | BeltProblem {
  const a = assembly.parts.get(aId)
  const b = assembly.parts.get(bId)
  const wa = a && pulleyWheel(a)
  const wb = b && pulleyWheel(b)
  if (!a || !b || a === b || !wa || !wb) return 'semPolia'
  if (findBelt(assembly, aId, bId)) return 'repetida'

  const usedLanes = new Set([...beltsOf(assembly, aId), ...beltsOf(assembly, bId)].map((p) => p.lane))
  const lanes = BELT_LANES.map((_, lane) => lane).filter((lane) => !usedLanes.has(lane))
  if (lanes.length === 0) return 'cheia'

  const la = levelOfWheel(wa)
  const lb = levelOfWheel(wb)
  let restore: (() => void) | null = null
  if (la !== lb) {
    const lift = (part: PlacedPart, level: number): boolean => {
      if (part.kind !== 'pulley' || part.locked || beltsOf(assembly, part.id).length > 0) return false
      if (!isPlacementValid(assembly, part.id, part.wheels, part.position, level)) return false
      const before = levelOfWheel(part.wheels[0])
      movePart(assembly, part.id, part.position, level)
      restore = () => movePart(assembly, part.id, part.position, before)
      return true
    }
    // A que está mais baixa sobe; se ela não puder, a mais alta desce.
    const [low, high, top, bottom] = la < lb ? [a, b, lb, la] : [b, a, la, lb]
    if (!lift(low, top) && !lift(high, bottom)) return 'altura'
  }

  const solids = solidsExcept(assembly, null)
  const find = (id: PartId) => solids.find((s) => s.id === id)!
  const existing = [...assembly.parts.values()]
    .filter((p) => p.kind === 'belt' && p.ends)
    .map((p) => runBetween(find(p.ends![0]), find(p.ends![1]), p.lane ?? 0))
    .filter((run) => run !== null)

  for (const lane of lanes) {
    const run = runBetween(find(aId), find(bId), lane)
    if (!run) break
    if (solids.some((s) => runHitsSolid(run, s)) || existing.some((r) => runsCross(r, run))) continue
    const belt = addBelt(assembly, aId, bId, lane)
    if (belt) return belt
  }
  ;(restore as (() => void) | null)?.()
  return 'atravessa'
}

// ---------------------------------------------------------------------------
// Encaixe
// ---------------------------------------------------------------------------

/** A peça cabe aqui sem atravessar nada? */
export function isPlacementValid(
  assembly: Assembly,
  movingPartId: PartId | null,
  movingWheels: Wheel[],
  position: Vec2,
  level: number,
): boolean {
  const own = solidOf(movingPartId, movingWheels, position, level)
  const others = solidsExcept(assembly, movingPartId)
  return (
    level >= 0 &&
    others.every((other) => ringsBetween(own, other).every((ring) => respects(ring, position))) &&
    beltsStayClear(assembly, own, others)
  )
}

/**
 * Dado o ponto onde o dedo está, decide onde a peça realmente fica.
 *
 * Em ordem de preferência:
 *   1. engrenada em duas vizinhas ao mesmo tempo (a peça do meio de um trem);
 *   2. engrenada em uma, deslizando em volta dela se houver algo no caminho;
 *   3. solta, encostada no obstáculo mais próximo.
 *
 * O encaixe também vale quando a peça é empurrada POR DENTRO da outra: empurrar
 * uma engrenagem contra a vizinha é o gesto natural de uma criança, e nesse caso
 * ela é expulsa até encostar em vez de a jogada ser recusada.
 *
 * O andar vem da roda alvo: arrastar uma engrenagem para perto da roda de cima
 * de um eixo duplo a levanta sozinha. Peça presa por correia não muda de andar.
 */
export function computeSnap(
  assembly: Assembly,
  movingPartId: PartId | null,
  movingWheels: Wheel[],
  desired: Vec2,
): SnapResult {
  const others = solidsExcept(assembly, movingPartId)
  const current = movingWheels.length > 0 ? levelOfWheel(movingWheels[0]) : 0
  const belted = movingPartId !== null && beltsOf(assembly, movingPartId).length > 0
  const resting = belted ? current : 0

  const levels = new Set([resting])
  if (!belted) {
    for (const own of solidOf(null, movingWheels, desired, 0).wheels) {
      if (own.wheel.kind !== 'gear') continue
      for (const other of others) {
        for (const target of other.wheels) {
          const level = target.level - own.level
          if (target.wheel.kind === 'gear' && level >= 0) levels.add(level)
        }
      }
    }
  }

  interface Candidate {
    position: Vec2
    level: number
    distance: number
    tier: 'dois' | 'um' | 'solta'
  }
  const candidates: Candidate[] = []

  for (const level of levels) {
    const own = solidOf(movingPartId, movingWheels, desired, level)
    const rings = others.flatMap((other) => ringsBetween(own, other))
    const near = rings.filter(
      (r) => r.mesh !== undefined && dist2(r.center, desired) - r.mesh <= SNAP_TOLERANCE,
    )
    const add = (position: Vec2 | null, tier: Candidate['tier']) => {
      if (position) candidates.push({ position, level, tier, distance: dist2(position, desired) })
    }

    near.forEach((ring, i) => {
      add(project(ring.center, ring.mesh!, desired), 'um')
      for (const other of near.slice(i + 1)) {
        for (const p of circleCrossings(ring.center, ring.mesh!, other.center, other.mesh!)) add(p, 'dois')
      }
      for (const other of rings) {
        if (other === ring) continue
        for (const p of circleCrossings(ring.center, ring.mesh!, other.center, other.clear)) add(p, 'um')
      }
    })

    if (level !== resting) continue
    add(desired, 'solta')
    const blocking = rings.filter((r) => dist2(r.center, desired) < r.clear + SNAP_TOLERANCE)
    blocking.forEach((ring, i) => {
      add(project(ring.center, ring.clear, desired), 'solta')
      for (const other of blocking.slice(i + 1)) {
        for (const p of circleCrossings(ring.center, ring.clear, other.center, other.clear)) add(p, 'solta')
      }
    })
  }

  candidates.sort((a, b) => a.distance - b.distance)
  const fits = (c: Candidate) =>
    onTable(solidOf(movingPartId, movingWheels, c.position, c.level)) &&
    isPlacementValid(assembly, movingPartId, movingWheels, c.position, c.level)
  const nearest = (tier: Candidate['tier']) => candidates.find((c) => c.tier === tier && fits(c))

  const one = nearest('um')
  const two = nearest('dois')
  const free = nearest('solta')
  let chosen = one
  // Fechar as duas junções compensa um desvio um pouco maior do dedo.
  if (two && (!one || two.distance <= one.distance + SNAP_TOLERANCE * 2)) chosen = two
  // Mas engrenar do outro lado da vizinha não é o que o dedo pediu.
  if (free && (!chosen || chosen.distance > free.distance + SNAP_TOLERANCE * 2)) chosen = free

  if (chosen) {
    return {
      position: chosen.position,
      level: chosen.level,
      snapped: chosen !== free,
      valid: true,
    }
  }
  return { position: desired, level: resting, snapped: false, valid: false }
}

/** Em quantas engrenagens a peça engrena nesta posição. */
export function countMeshes(
  assembly: Assembly,
  movingPartId: PartId | null,
  wheels: Wheel[],
  position: Vec2,
  level: number,
): number {
  const own = solidOf(movingPartId, wheels, position, level)
  return solidsExcept(assembly, movingPartId)
    .flatMap((other) => ringsBetween(own, other))
    .filter((ring) => meshes(ring, position)).length
}

// ---------------------------------------------------------------------------
// Geometria
// ---------------------------------------------------------------------------

function project(center: Vec2, radius: number, point: Vec2): Vec2 {
  const d = dist2(center, point)
  if (d < 1e-6) return { x: center.x + radius, z: center.z }
  return {
    x: center.x + ((point.x - center.x) / d) * radius,
    z: center.z + ((point.z - center.z) / d) * radius,
  }
}

/**
 * Onde dois círculos se cruzam. Quando quase se tocam sem cruzar (um trem quase
 * em linha reta), devolve o ponto do meio, que ainda está dentro da folga.
 */
function circleCrossings(a: Vec2, ra: number, b: Vec2, rb: number): Vec2[] {
  const d = dist2(a, b)
  if (d < 1e-9 || d > ra + rb + MESH_TOLERANCE * 2 || d < Math.abs(ra - rb)) return []
  const along = d > ra + rb ? (d * ra) / (ra + rb) : (ra * ra - rb * rb + d * d) / (2 * d)
  const h = Math.sqrt(Math.max(ra * ra - along * along, 0))
  const ux = (b.x - a.x) / d
  const uz = (b.z - a.z) / d
  const mx = a.x + ux * along
  const mz = a.z + uz * along
  if (d > ra + rb || h < 1e-9) return [{ x: mx, z: mz }]
  return [
    { x: mx - uz * h, z: mz + ux * h },
    { x: mx + uz * h, z: mz - ux * h },
  ]
}

function distanceToSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x
  const dz = b.z - a.z
  const t = ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1)
  const k = Math.min(1, Math.max(0, t))
  return Math.hypot(p.x - a.x - dx * k, p.z - a.z - dz * k)
}

function segmentsCross(p: Vec2, q: Vec2, r: Vec2, s: Vec2): boolean {
  const side = (a: Vec2, b: Vec2, c: Vec2) => (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x)
  return side(p, q, r) * side(p, q, s) < 0 && side(r, s, p) * side(r, s, q) < 0
}
