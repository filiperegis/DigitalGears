import {
  BELT_LANES,
  BELT_RADIUS,
  CHAIN_HALF_WIDTH,
  CLEARANCE,
  MESH_TOLERANCE,
  MODULE,
  ADDENDUM,
  POST_RADIUS,
  RACK_BACK,
  RACK_GUIDE,
  RACK_GUIDE_SPREAD,
  RACK_POST_OFFSET,
  SNAP_TOLERANCE,
  TABLE_HALF,
} from '../config'
import { addBelt, addChain, isLink, levelOfWheel, linkEnds, linksOf, movePart, racksOf } from './assembly'
import {
  angleDelta,
  beltPath,
  chainLayout,
  fromRackFrame,
  meshDistance,
  rackHalfLength,
  rackPhaseOffset,
  rackReach,
  rackToothedHalf,
  toRackFrame,
  wheelRim,
} from './meshing'
import type { Assembly, PartId, PlacedPart, Wheel } from './types'
import { angleBetween, dist2, type Vec2 } from './vec'

/*
 * O que cabe onde. As peças são corpos sólidos:
 *   - rodas no mesmo andar ou engrenam na distância exata, ou nem se tocam;
 *   - a cremalheira engrena com o pinhão na linha de passo, dentro dos dentes;
 *   - toda peça tem uma haste até a mesa, que não atravessa nada;
 *   - correia e corrente não atravessam roda, haste nem outra no mesmo sulco.
 */

export interface SnapResult {
  position: Vec2
  /** Andar em que a peça deve ficar (o encaixe é que decide a altura). */
  level: number
  /** Só na cremalheira: ela vira sozinha para mostrar os dentes à engrenagem. */
  angle?: number
  /** true quando encostou numa engrenagem e vai engrenar. */
  snapped: boolean
  /** false quando a posição sobrepõe outra peça — não pode soltar aí. */
  valid: boolean
}

/** Da linha de passo até a ponta do dente da cremalheira. */
const RACK_TIP = ADDENDUM * MODULE

interface Disc {
  type: 'disc'
  level: number
  center: Vec2
  rim: number
  /** Ausente nas hastes. */
  wheel?: Wheel
}

interface Bar {
  type: 'bar'
  level: number
  center: Vec2
  angle: number
  half: number
  wheel: Wheel
}

type Shape = Disc | Bar

/** Uma peça reduzida ao que importa para colisão. */
interface Solid {
  id: PartId | null
  position: Vec2
  shapes: Shape[]
}

function levelsOf(wheels: Wheel[], level: number): { wheel: Wheel; level: number }[] {
  const base = wheels.length > 0 ? levelOfWheel(wheels[0]) : 0
  return (
    wheels
      // A saída da cônica fica de pé, deslocada do eixo: não é um disco deitado.
      .filter((wheel) => wheel.kind !== 'bevelOut')
      // O andar de cada roda é relativo ao da primeira. Usar a altura absoluta
      // fazia uma peça já levantada descer e subir a cada movimento do dedo.
      .map((wheel) => ({ wheel, level: level + levelOfWheel(wheel) - base }))
  )
}

/** `rail` é o meio das guias da cremalheira, que não acompanham o deslize. */
function solidOf(id: PartId | null, wheels: Wheel[], position: Vec2, level: number, rail?: Vec2): Solid {
  const shapes: Shape[] = levelsOf(wheels, level).map((w) =>
    w.wheel.kind === 'rack'
      ? {
          type: 'bar',
          level: w.level,
          center: position,
          angle: w.wheel.angle ?? 0,
          half: rackHalfLength(w.wheel.teeth),
          wheel: w.wheel,
        }
      : { type: 'disc', level: w.level, center: position, rim: wheelRim(w.wheel), wheel: w.wheel },
  )

  const rack = shapes.find((shape) => shape.type === 'bar')
  const top = Math.max(level, ...shapes.map((shape) => shape.level))
  const feet = rack ? rackPosts(rail ?? position, rack.angle) : [position]
  for (let below = 0; below < top; below++) {
    if (shapes.some((shape) => shape.level === below)) continue
    for (const center of feet) shapes.push({ type: 'disc', level: below, center, rim: POST_RADIUS })
  }
  return { id, position, shapes }
}

/** Pés das guias de uma cremalheira num andar alto. */
export function rackPosts(rail: Vec2, angle: number): Vec2[] {
  return [-1, 1].map((side) =>
    fromRackFrame(rail, angle, side * RACK_GUIDE_SPREAD, -RACK_BACK - RACK_POST_OFFSET),
  )
}

function solidsExcept(assembly: Assembly, id: PartId | null): Solid[] {
  return [...assembly.parts.values()]
    .filter((part) => part.id !== id && part.wheels.length > 0)
    .map((part) => solidOf(part.id, part.wheels, part.position, levelOfWheel(part.wheels[0]), part.rail))
}

// ---------------------------------------------------------------------------
// Restrições entre a peça que se move e cada vizinha
// ---------------------------------------------------------------------------

type Path = { type: 'circle'; center: Vec2; radius: number } | { type: 'segment'; a: Vec2; b: Vec2 }

/** Onde o centro da peça que se move pode estar em relação a uma forma vizinha. */
interface Constraint {
  /** Longe o bastante para não se tocarem. */
  clear: (at: Vec2) => boolean
  /** Na posição exata de engrenar. */
  meshed: (at: Vec2) => boolean
  /** O dedo está perto (ou empurrando para dentro) o bastante para engrenar. */
  tempting: (at: Vec2) => boolean
  /** Lugares em que engrena e em que só encosta. */
  meshPath?: Path
  touchPaths: Path[]
}

const never = () => false

function discToDisc(own: Disc, other: Disc): Constraint {
  const center = other.center
  const reach = own.rim + other.rim + CLEARANCE
  const gears = own.wheel?.kind === 'gear' && other.wheel?.kind === 'gear'
  const mesh = gears ? meshDistance(own.wheel!.teeth, other.wheel!.teeth) : null
  return {
    clear: (at) => dist2(center, at) >= reach - 1e-6,
    meshed: mesh === null ? never : (at) => Math.abs(dist2(center, at) - mesh) <= MESH_TOLERANCE,
    tempting: mesh === null ? never : (at) => dist2(center, at) - mesh <= SNAP_TOLERANCE,
    meshPath: mesh === null ? undefined : { type: 'circle', center, radius: mesh },
    touchPaths: [{ type: 'circle', center, radius: reach }],
  }
}

/**
 * Disco contra cremalheira. Vale para os dois lados da jogada: se quem se move é a
 * cremalheira (`barMoves`), o centro dela é o do disco visto ao contrário.
 */
function discToBar(disc: Disc, bar: Bar, barMoves: boolean): Constraint {
  const frame = barMoves
    ? (at: Vec2) => toRackFrame(at, bar.angle, disc.center)
    : (at: Vec2) => toRackFrame(bar.center, bar.angle, at)
  const place = barMoves
    ? (u: number, v: number) => fromRackFrame(disc.center, bar.angle, -u, -v)
    : (u: number, v: number) => fromRackFrame(bar.center, bar.angle, u, v)

  const reach = disc.rim + CLEARANCE
  const back = -RACK_BACK - RACK_GUIDE
  const gear = disc.wheel?.kind === 'gear' ? disc.wheel : null
  const limit = gear ? rackReach(bar.wheel.teeth, gear.teeth) : 0

  const clear = (at: Vec2) => {
    const { u, v } = frame(at)
    const du = Math.max(Math.abs(u) - bar.half, 0)
    const dv = Math.max(v - RACK_TIP, back - v, 0)
    return Math.hypot(du, dv) >= reach - 1e-6
  }
  const edge = (u1: number, v1: number, u2: number, v2: number): Path => ({
    type: 'segment',
    a: place(u1, v1),
    b: place(u2, v2),
  })
  const { half } = bar
  return {
    clear,
    meshed: gear
      ? (at) => {
          const { u, v } = frame(at)
          return Math.abs(v - gear.radius) <= MESH_TOLERANCE && Math.abs(u) <= limit + 1e-6
        }
      : never,
    tempting: gear
      ? (at) => {
          const { u, v } = frame(at)
          return v > back && v - gear.radius <= SNAP_TOLERANCE && Math.abs(u) <= limit + SNAP_TOLERANCE
        }
      : never,
    meshPath: gear ? edge(-limit, gear.radius, limit, gear.radius) : undefined,
    touchPaths: [
      edge(-half, RACK_TIP + reach, half, RACK_TIP + reach),
      edge(-half, back - reach, half, back - reach),
      edge(-half - reach, back, -half - reach, RACK_TIP),
      edge(half + reach, back, half + reach, RACK_TIP),
      ...[-half, half].flatMap((u) =>
        [back, RACK_TIP].map((v): Path => ({ type: 'circle', center: place(u, v), radius: reach })),
      ),
    ],
  }
}

function barToBar(own: Bar, other: Bar): Constraint {
  // Eixos separadores: as quatro normais dos dois retângulos.
  const axes = [own.angle, own.angle + Math.PI / 2, other.angle, other.angle + Math.PI / 2]
  const along = (axis: number, p: Vec2) => p.x * Math.cos(axis) - p.z * Math.sin(axis)
  const range = (bar: Bar, center: Vec2, axis: number): [number, number] => {
    const values = barCorners({ ...bar, center }).map((corner) => along(axis, corner))
    return [Math.min(...values), Math.max(...values)]
  }
  return {
    clear: (at) =>
      axes.some((axis) => {
        const [lo, hi] = range(own, at, axis)
        const [otherLo, otherHi] = range(other, other.center, axis)
        return lo >= otherHi + CLEARANCE - 1e-6 || hi <= otherLo - CLEARANCE + 1e-6
      }),
    meshed: never,
    tempting: never,
    // Encostadas, o centro desliza numa paralela a cada lado.
    touchPaths: axes.flatMap((axis) => {
      const [lo, hi] = range(own, { x: 0, z: 0 }, axis)
      const [otherLo, otherHi] = range(other, other.center, axis)
      const middle = along(axis + Math.PI / 2, other.center)
      return [otherHi + CLEARANCE - lo, otherLo - CLEARANCE - hi].map((offset): Path => {
        const point = (side: number) => ({
          x: Math.cos(axis) * offset + Math.cos(axis + Math.PI / 2) * (middle + side),
          z: -Math.sin(axis) * offset - Math.sin(axis + Math.PI / 2) * (middle + side),
        })
        return { type: 'segment', a: point(-TABLE_HALF * 2), b: point(TABLE_HALF * 2) }
      })
    }),
  }
}

function barCorners(bar: Bar): Vec2[] {
  return [-1, 1].flatMap((side) =>
    [-RACK_BACK - RACK_GUIDE, RACK_TIP].map((v) => fromRackFrame(bar.center, bar.angle, side * bar.half, v)),
  )
}

function constraintsBetween(own: Solid, other: Solid): Constraint[] {
  const constraints: Constraint[] = []
  for (const a of own.shapes) {
    for (const b of other.shapes) {
      if (a.level !== b.level) continue
      if (a.type === 'disc' && b.type === 'disc') {
        // Duas hastes: quem impede são as rodas em cima delas.
        if (a.wheel || b.wheel) constraints.push(discToDisc(a, b))
      } else if (a.type === 'disc' && b.type === 'bar') constraints.push(discToBar(a, b, false))
      else if (a.type === 'bar' && b.type === 'disc') constraints.push(discToBar(b, a, true))
      else if (a.type === 'bar' && b.type === 'bar') constraints.push(barToBar(a, b))
    }
  }
  return constraints
}

/** Pés das guias não andam com a cremalheira: são conferidos à parte. */
function slidingShapes(solid: Solid): Solid {
  const bar = solid.shapes.find((shape) => shape.type === 'bar')
  return bar ? { ...solid, shapes: [bar] } : solid
}

/** Onde as guias ficam se a cremalheira parar aqui (ver `railFor`, em assembly.ts). */
function railAt(others: Solid[], bar: Bar): Vec2 {
  for (const other of others) {
    for (const shape of other.shapes) {
      if (shape.type !== 'disc' || shape.level !== bar.level) continue
      if (!discToBar(shape, bar, true).meshed(bar.center)) continue
      return fromRackFrame(bar.center, bar.angle, toRackFrame(bar.center, bar.angle, shape.center).u, 0)
    }
  }
  return bar.center
}

/** Os postes não atravessam nada, e a cremalheira continua dentro das duas guias. */
function guidesFit(own: Solid, rail: Vec2, others: Solid[]): boolean {
  const bar = own.shapes.find((shape) => shape.type === 'bar')
  if (!bar) return true
  const { u } = toRackFrame(bar.center, bar.angle, rail)
  if (Math.abs(u) > rackToothedHalf(bar.wheel.teeth) - 0.35) return false
  return own.shapes
    .filter((shape) => shape.type === 'disc')
    .every((post) =>
      others.every((other) =>
        constraintsBetween({ ...own, shapes: [post] }, other).every((c) => c.clear(post.center)),
      ),
    )
}

/** A peça inteira em cima da mesa. */
export function onTable(wheels: Wheel[], position: Vec2): boolean {
  const limit = TABLE_HALF + 1e-6
  return solidOf(null, wheels, position, 0).shapes.every((shape) => {
    const points = shape.type === 'bar' ? barCorners(shape) : [position]
    const reach = shape.type === 'bar' ? 0 : shape.rim
    return points.every((p) => Math.abs(p.x) + reach <= limit && Math.abs(p.z) + reach <= limit)
  })
}

// ---------------------------------------------------------------------------
// Correias e correntes
// ---------------------------------------------------------------------------

interface LinkRun {
  ends: [PartId | null, PartId | null]
  level: number
  /** Sulco da correia. A corrente ocupa a altura toda da roda. */
  lane: number | 'toda'
  halfWidth: number
  strands: [Vec2, Vec2][]
  /** Trechos em cima das engrenagens: a corrente ocupa o lugar dos dentes. */
  wraps: { center: Vec2; radius: number; from: number; sweep: number }[]
}

interface LinkEnd {
  id: PartId | null
  position: Vec2
  wheel: Wheel
  level: number
}

/** Percurso da correia ou corrente, ou null se as rodas estão encostadas demais. */
function runBetween(a: LinkEnd, b: LinkEnd, lane: number | 'toda'): LinkRun | null {
  if (dist2(a.position, b.position) < wheelRim(a.wheel) + wheelRim(b.wheel)) return null
  const path = beltPath(a.position, a.wheel.radius, b.position, b.wheel.radius)
  if (!path) return null
  const p = path.points
  const half = p.length / 2
  const chain = lane === 'toda' ? chainLayout(a.position, a.wheel.teeth, b.position, b.wheel.teeth) : null
  return {
    ends: [a.id, b.id],
    level: a.level,
    lane,
    halfWidth: chain ? CHAIN_HALF_WIDTH : BELT_RADIUS,
    strands: [
      [p[half - 1], p[half]],
      [p[p.length - 1], p[0]],
    ],
    wraps: chain
      ? [
          { center: a.position, radius: chain.radiusA, from: chain.back, sweep: Math.PI * 2 - (chain.back - chain.out) },
          { center: b.position, radius: chain.radiusB, from: chain.out, sweep: chain.back - chain.out },
        ]
      : [],
  }
}

function runHitsSolid(run: LinkRun, solid: Solid): boolean {
  if (run.ends.includes(solid.id)) return false
  return solid.shapes.some((shape) => {
    if (shape.level !== run.level) return false
    if (shape.type === 'disc') {
      const reach = shape.rim + run.halfWidth
      return (
        run.strands.some(([p, q]) => distanceToSegment(shape.center, p, q) < reach) ||
        run.wraps.some((wrap) => {
          const turn = angleBetween(wrap.center, shape.center) - wrap.from
          const inside = ((turn % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) < wrap.sweep
          return inside && Math.abs(dist2(wrap.center, shape.center) - wrap.radius) < reach
        })
      )
    }
    const wrapPoints = run.wraps.flatMap((wrap) =>
      Array.from({ length: 25 }, (_, i) => {
        const angle = wrap.from + (wrap.sweep * i) / 24
        return { x: wrap.center.x + Math.cos(angle) * wrap.radius, z: wrap.center.z - Math.sin(angle) * wrap.radius }
      }),
    )
    return (
      run.strands.some(([p, q]) => distanceToBar(shape, p, q) < run.halfWidth) ||
      wrapPoints.some((p) => distanceToBar(shape, p, p) < run.halfWidth)
    )
  })
}

function runsCross(a: LinkRun, b: LinkRun): boolean {
  if (a.level !== b.level) return false
  if (a.lane !== b.lane && a.lane !== 'toda' && b.lane !== 'toda') return false
  return a.strands.some(([p, q]) => b.strands.some(([r, s]) => segmentsCross(p, q, r, s)))
}

/** Percursos de todas as correias e correntes, com a peça que se move no lugar novo. */
function linkRuns(assembly: Assembly, moving?: { id: PartId | null; position: Vec2; level: number }) {
  return [...assembly.parts.values()].filter(isLink).flatMap((link) => {
    const ends = linkEnds(assembly, link)?.map(({ part, wheel }): LinkEnd => {
      if (!moving || part.id !== moving.id) {
        return { id: part.id, position: part.position, wheel, level: levelOfWheel(wheel) }
      }
      const shift = moving.level - levelOfWheel(part.wheels[0])
      return { id: part.id, position: moving.position, wheel, level: levelOfWheel(wheel) + shift }
    })
    if (!ends) return []
    return [{ ends: link.ends!, run: runBetween(ends[0], ends[1], link.kind === 'chain' ? 'toda' : (link.lane ?? 0)) }]
  })
}

/** Com esta peça aqui, todas as correias e correntes continuam livres? */
function linksStayClear(assembly: Assembly, moving: Solid, level: number, others: Solid[]): boolean {
  const runs: LinkRun[] = []
  for (const { ends, run } of linkRuns(assembly, { id: moving.id, position: moving.position, level })) {
    const mine = moving.id !== null && ends.includes(moving.id)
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

export type LinkKind = 'belt' | 'chain'
export type LinkProblem = 'semRoda' | 'repetida' | 'cheia' | 'altura' | 'perto' | 'atravessa'

/** Que rodas desta peça aceitam correia (polias) ou corrente (engrenagens). */
export function linkableWheels(part: PlacedPart, kind: LinkKind): number[] {
  const wanted = kind === 'belt' ? 'pulley' : 'gear'
  return part.wheels.flatMap((wheel, i) => (wheel.kind === wanted ? [i] : []))
}

/** Peça de uma roda só, sem nada preso nela: pode subir ou descer para alinhar. */
function canChangeLevel(assembly: Assembly, part: PlacedPart): boolean {
  return (
    part.wheels.length === 1 &&
    !part.locked &&
    linksOf(assembly, part.id).length === 0 &&
    countMeshes(assembly, part.id, part.wheels, part.position, levelOfWheel(part.wheels[0])) === 0
  )
}

/**
 * Liga duas peças como na vida real: rodas na mesma altura, lugar livre e nada no
 * caminho. Uma peça solta sobe sozinha até a altura da outra.
 *
 * `preferred` é a roda em que o dedo tocou em cada peça. Se nela não couber, tenta
 * as outras: num eixo duplo, a corrente vai para a roda que estiver livre.
 */
export function tryLink(
  assembly: Assembly,
  kind: LinkKind,
  aId: PartId,
  bId: PartId,
  preferred: [number?, number?] = [],
): PlacedPart | LinkProblem {
  const a = assembly.parts.get(aId)
  const b = assembly.parts.get(bId)
  if (!a || !b || a === b) return 'semRoda'
  const wheelsA = linkableWheels(a, kind)
  const wheelsB = linkableWheels(b, kind)
  if (wheelsA.length === 0 || wheelsB.length === 0) return 'semRoda'
  if (linksOf(assembly, aId).some((link) => link.kind === kind && link.ends!.includes(bId))) return 'repetida'

  const pairs = wheelsA
    .flatMap((i) => wheelsB.map((j): [number, number] => [i, j]))
    .map((pair) => ({
      pair,
      cost:
        pair.filter((wheel, end) => preferred[end] !== undefined && preferred[end] !== wheel).length * 2 +
        (levelOfWheel(a.wheels[pair[0]]) === levelOfWheel(b.wheels[pair[1]]) ? 0 : 1),
    }))
    .sort((x, y) => x.cost - y.cost)

  let problem: LinkProblem | null = null
  for (const { pair } of pairs) {
    const result = tryWheels(assembly, kind, a, b, pair)
    if (typeof result !== 'string') return result
    // A explicação que vale é a da primeira tentativa, a que o dedo pediu.
    problem ??= result
  }
  return problem ?? 'semRoda'
}

function tryWheels(
  assembly: Assembly,
  kind: LinkKind,
  a: PlacedPart,
  b: PlacedPart,
  pair: [number, number],
): PlacedPart | LinkProblem {
  const lanes = kind === 'belt' ? freeLanes(assembly, a, b) : freeForChain(assembly, a, b, pair) ? (['toda'] as const) : []
  if (lanes.length === 0) return 'cheia'

  const la = levelOfWheel(a.wheels[pair[0]])
  const lb = levelOfWheel(b.wheels[pair[1]])
  let restore: (() => void) | null = null
  if (la !== lb) {
    const lift = (part: PlacedPart, level: number): boolean => {
      if (!canChangeLevel(assembly, part)) return false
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
  const existing = linkRuns(assembly).flatMap(({ run }) => run ?? [])
  const end = (part: PlacedPart, wheel: Wheel): LinkEnd => ({
    id: part.id,
    position: part.position,
    wheel,
    level: levelOfWheel(wheel),
  })
  let problem: LinkProblem = 'perto'
  for (const lane of lanes) {
    const run = runBetween(end(a, a.wheels[pair[0]]), end(b, b.wheels[pair[1]]), lane)
    if (!run) break
    problem = 'atravessa'
    if (solids.some((s) => runHitsSolid(run, s)) || existing.some((r) => runsCross(r, run))) continue
    const link = lane === 'toda' ? addChain(assembly, a.id, b.id, pair) : addBelt(assembly, a.id, b.id, lane)
    if (link) return link
  }
  ;(restore as (() => void) | null)?.()
  return problem
}

function freeLanes(assembly: Assembly, a: PlacedPart, b: PlacedPart): number[] {
  const used = [a, b].flatMap((part) => linksOf(assembly, part.id).map((link) => link.lane))
  return BELT_LANES.map((_, lane) => lane).filter((lane) => !used.includes(lane))
}

/** Uma corrente por roda. */
function freeForChain(assembly: Assembly, a: PlacedPart, b: PlacedPart, pair: [number, number]): boolean {
  return [a, b].every((part, end) =>
    linksOf(assembly, part.id).every(
      (link) => link.kind !== 'chain' || link.endWheels![link.ends!.indexOf(part.id)] !== pair[end],
    ),
  )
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
  if (level < 0) return false
  const others = solidsExcept(assembly, movingPartId)
  let own = solidOf(movingPartId, movingWheels, position, level)
  const sliding = slidingShapes(own)
  const [bar] = sliding.shapes
  let rail = position
  if (bar?.type === 'bar') {
    // Já assentada, as guias estão onde estão; sendo posta agora, vão para o pinhão.
    const part = assembly.parts.get(movingPartId ?? '')
    rail = (part?.position === position && part.rail) || railAt(others, bar)
    own = solidOf(movingPartId, movingWheels, position, level, rail)
  }
  return (
    others.every((other) =>
      constraintsBetween(sliding, other).every((c) => c.clear(position) || c.meshed(position)),
    ) &&
    guidesFit(own, rail, others) &&
    linksStayClear(assembly, own, level, others)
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
 *
 * A cremalheira que não engrena do jeito que está vira de lado, se de lado engrenar.
 */
export function computeSnap(
  assembly: Assembly,
  movingPartId: PartId | null,
  movingWheels: Wheel[],
  desired: Vec2,
): SnapResult {
  const rack = movingWheels[0]?.kind === 'rack' ? movingWheels[0] : null
  if (!rack) return snapWheels(assembly, movingPartId, movingWheels, desired)

  const angle = rack.angle ?? 0
  const asIs = { ...snapWheels(assembly, movingPartId, movingWheels, desired), angle }
  if (asIs.snapped) return asIs
  const turned = [Math.PI / 2, -Math.PI / 2, Math.PI]
    .map((turn) => {
      const wheels = [{ ...rack, angle: angleDelta(0, angle + turn) }]
      return { ...snapWheels(assembly, movingPartId, wheels, desired), angle: wheels[0].angle }
    })
    .filter((snap) => snap.snapped && dist2(snap.position, desired) <= SNAP_TOLERANCE * 1.5)
    .sort((a, b) => dist2(a.position, desired) - dist2(b.position, desired))
  return turned[0] ?? asIs
}

function snapWheels(
  assembly: Assembly,
  movingPartId: PartId | null,
  movingWheels: Wheel[],
  desired: Vec2,
): SnapResult {
  const others = solidsExcept(assembly, movingPartId)
  const current = movingWheels.length > 0 ? levelOfWheel(movingWheels[0]) : 0
  const linked = movingPartId !== null && linksOf(assembly, movingPartId).length > 0
  const resting = linked ? current : 0
  const isRack = movingWheels[0]?.kind === 'rack'

  const levels = new Set([resting])
  if (!linked) {
    for (const own of levelsOf(movingWheels, 0)) {
      for (const target of others.flatMap((other) => other.shapes)) {
        const level = target.level - own.level
        const pair = [own.wheel.kind, target.wheel?.kind]
        const fits = pair.includes('gear') && (own.wheel.kind === target.wheel?.kind || pair.includes('rack'))
        if (fits && level >= 0) levels.add(level)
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
    const own = slidingShapes(solidOf(movingPartId, movingWheels, desired, level))
    const all = others.flatMap((other) => constraintsBetween(own, other))
    const near = all.filter((c) => c.meshPath && c.tempting(desired))
    const add = (position: Vec2, tier: Candidate['tier']) => {
      candidates.push({ position, level, tier, distance: dist2(position, desired) })
    }
    /** Engrenada: a cremalheira ainda corre até o dente cair no vão. */
    const addMeshed = (position: Vec2, tier: Candidate['tier']) => {
      if (!isRack) add(position, tier)
      else for (const aligned of alignRack(assembly, others, movingWheels[0], position, level)) add(aligned, tier)
    }

    near.forEach((c, i) => {
      addMeshed(project(c.meshPath!, desired), 'um')
      for (const other of near.slice(i + 1)) {
        for (const p of crossings(c.meshPath!, other.meshPath!)) addMeshed(p, 'dois')
      }
      for (const other of all) {
        if (other === c) continue
        for (const path of other.touchPaths) for (const p of crossings(c.meshPath!, path)) addMeshed(p, 'um')
      }
    })

    if (level !== resting) continue
    add(desired, 'solta')
    const blocking = all
      .filter((c) => !c.clear(desired) || c.touchPaths.some((p) => dist2(project(p, desired), desired) < SNAP_TOLERANCE))
      .map((c) => c.touchPaths)
    blocking.forEach((paths, i) => {
      for (const path of paths) add(project(path, desired), 'solta')
      for (const others of blocking.slice(i + 1)) {
        for (const p of paths) for (const q of others) for (const at of crossings(p, q)) add(at, 'solta')
      }
    })
  }

  candidates.sort((a, b) => a.distance - b.distance)
  const fits = (c: Candidate) =>
    onTable(movingWheels, c.position) &&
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

/** Os dois lugares mais próximos, um para cada lado, em que os dentes se encaixam. */
export function alignRack(
  assembly: Assembly,
  others: Solid[] | null,
  rack: Wheel,
  position: Vec2,
  level: number,
): Vec2[] {
  const angle = rack.angle ?? 0
  const [bar] = solidOf(null, [rack], position, level).shapes as [Bar]
  for (const other of others ?? solidsExcept(assembly, null)) {
    for (const shape of other.shapes) {
      if (shape.type !== 'disc' || !shape.wheel || shape.level !== level) continue
      if (!discToBar(shape, bar, true).meshed(position)) continue
      const gear = shape.wheel
      const turn = assembly.bodies.get(gear.bodyId)?.angle ?? 0
      const error = rackPhaseOffset(gear.teeth, turn, shape.center, rack.teeth, angle, position)
      const nearest = (error * MODULE) / 2
      const farther = nearest - Math.sign(nearest) * Math.PI * MODULE
      return [nearest, farther].map((distance) => fromRackFrame(position, angle, distance, 0))
    }
  }
  return [position]
}

/** Em quantas peças ela engrena nesta posição. */
export function countMeshes(
  assembly: Assembly,
  movingPartId: PartId | null,
  wheels: Wheel[],
  position: Vec2,
  level: number,
): number {
  const own = slidingShapes(solidOf(movingPartId, wheels, position, level))
  return solidsExcept(assembly, movingPartId)
    .flatMap((other) => constraintsBetween(own, other))
    .filter((c) => c.meshed(position)).length
}

// ---------------------------------------------------------------------------
// Curso das cremalheiras
// ---------------------------------------------------------------------------

/** Passo da procura pelo fim do curso: menor que qualquer obstáculo. */
const TRAVEL_STEP = 0.15

/**
 * Até onde a manivela pode ir, para trás e para a frente, antes de uma cremalheira
 * chegar ao fim dos dentes ou bater em outra peça. `null` = sem limite.
 *
 * Passar da borda da mesa pode: quem segura a cremalheira são as guias.
 */
export function crankRange(assembly: Assembly): { min: number; max: number } | null {
  const moving = racksOf(assembly).flatMap((part) => {
    const body = assembly.bodies.get(part.bodies[0])!
    return Math.abs(body.ratio) > 1e-9 ? [{ part, body, rest: part.position }] : []
  })
  if (moving.length === 0) return null

  const now = assembly.driverAngle
  const place = (driverAngle: number) => {
    for (const { part, body, rest } of moving) {
      const distance = body.ratio * (driverAngle - now)
      part.position = { x: rest.x + body.axis.x * distance, z: rest.z + body.axis.z * distance }
    }
  }
  const fits = (driverAngle: number): boolean => {
    place(driverAngle)
    return moving.every(({ part }) =>
      isPlacementValid(assembly, part.id, part.wheels, part.position, levelOfWheel(part.wheels[0])),
    )
  }

  const step = TRAVEL_STEP / Math.max(...moving.map(({ body }) => Math.abs(body.ratio)))
  const search = (direction: 1 | -1): number => {
    let good = now
    // Nenhuma cremalheira anda mais que o próprio comprimento sem perder o pinhão.
    for (let i = 1; i <= 400; i++) {
      const next = now + direction * step * i
      if (fits(next)) {
        good = next
        continue
      }
      let bad = next
      for (let k = 0; k < 14; k++) {
        const middle = (good + bad) / 2
        if (fits(middle)) good = middle
        else bad = middle
      }
      break
    }
    return good
  }

  const range = fits(now) ? { min: search(-1), max: search(1) } : { min: now, max: now }
  for (const { part, rest } of moving) part.position = rest
  return range
}

/** Uma peça posta aqui ficaria no caminho de uma cremalheira em movimento? */
export function blocksTravel(
  assembly: Assembly,
  range: { min: number; max: number } | null,
  wheels: Wheel[],
  position: Vec2,
  level: number,
): boolean {
  if (!range) return false
  const own = slidingShapes(solidOf(null, wheels, position, level))
  return racksOf(assembly).some((rack) => {
    const body = assembly.bodies.get(rack.bodies[0])!
    const from = body.ratio * (range.min - assembly.driverAngle)
    const to = body.ratio * (range.max - assembly.driverAngle)
    const angle = rack.wheels[0].angle ?? 0
    const swept = solidOf(rack.id, rack.wheels, fromRackFrame(rack.position, angle, (from + to) / 2, 0), levelOfWheel(rack.wheels[0]), rack.rail)
    for (const shape of swept.shapes) if (shape.type === 'bar') shape.half += Math.abs(to - from) / 2
    return constraintsBetween(own, swept).some((c) => !c.clear(position))
  })
}

// ---------------------------------------------------------------------------
// Geometria
// ---------------------------------------------------------------------------

function project(path: Path, point: Vec2): Vec2 {
  if (path.type === 'segment') {
    const k = nearestOnSegment(point, path.a, path.b)
    return { x: path.a.x + (path.b.x - path.a.x) * k, z: path.a.z + (path.b.z - path.a.z) * k }
  }
  const { center, radius } = path
  const d = dist2(center, point)
  if (d < 1e-6) return { x: center.x + radius, z: center.z }
  return {
    x: center.x + ((point.x - center.x) / d) * radius,
    z: center.z + ((point.z - center.z) / d) * radius,
  }
}

function crossings(p: Path, q: Path): Vec2[] {
  if (p.type === 'circle' && q.type === 'circle') return circleCrossings(p.center, p.radius, q.center, q.radius)
  if (p.type === 'segment' && q.type === 'segment') {
    const at = lineCrossing(p.a, p.b, q.a, q.b)
    return at ? [at] : []
  }
  const [circle, segment] = p.type === 'circle' ? [p, q as Path & { type: 'segment' }] : [q as Path & { type: 'circle' }, p]
  return segmentCircleCrossings(segment.a, segment.b, circle.center, circle.radius)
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

/** Como a de dois círculos: quase tangente também vale, dentro da folga. */
function segmentCircleCrossings(a: Vec2, b: Vec2, center: Vec2, radius: number): Vec2[] {
  const length = dist2(a, b)
  if (length < 1e-9) return []
  const ux = (b.x - a.x) / length
  const uz = (b.z - a.z) / length
  const along = (center.x - a.x) * ux + (center.z - a.z) * uz
  const away = Math.abs((center.x - a.x) * uz - (center.z - a.z) * ux)
  if (away > radius + MESH_TOLERANCE) return []
  const h = Math.sqrt(Math.max(radius * radius - away * away, 0))
  return [along - h, along + h]
    .filter((t) => t >= -1e-6 && t <= length + 1e-6)
    .map((t) => ({ x: a.x + ux * t, z: a.z + uz * t }))
}

function lineCrossing(a: Vec2, b: Vec2, c: Vec2, d: Vec2): Vec2 | null {
  const rx = b.x - a.x
  const rz = b.z - a.z
  const sx = d.x - c.x
  const sz = d.z - c.z
  const cross = rx * sz - rz * sx
  if (Math.abs(cross) < 1e-9) return null
  const t = ((c.x - a.x) * sz - (c.z - a.z) * sx) / cross
  const k = ((c.x - a.x) * rz - (c.z - a.z) * rx) / cross
  if (t < -1e-6 || t > 1 + 1e-6 || k < -1e-6 || k > 1 + 1e-6) return null
  return { x: a.x + rx * t, z: a.z + rz * t }
}

function nearestOnSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x
  const dz = b.z - a.z
  const t = ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1)
  return Math.min(1, Math.max(0, t))
}

function distanceToSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const k = nearestOnSegment(p, a, b)
  return Math.hypot(p.x - a.x - (b.x - a.x) * k, p.z - a.z - (b.z - a.z) * k)
}

/** Do trecho p–q até o retângulo da cremalheira. 0 = atravessa. */
function distanceToBar(bar: Bar, p: Vec2, q: Vec2): number {
  const corners = barCorners(bar)
  const inside = [p, q].some((point) => {
    const { u, v } = toRackFrame(bar.center, bar.angle, point)
    return Math.abs(u) <= bar.half && v <= RACK_TIP && v >= -RACK_BACK - RACK_GUIDE
  })
  if (inside) return 0
  // Cantos na ordem [−costas, −dentes, +costas, +dentes]: contorna o retângulo.
  const ring = [corners[0], corners[1], corners[3], corners[2]]
  let nearest = Infinity
  ring.forEach((c, i) => {
    const d = ring[(i + 1) % 4]
    if (segmentsCross(p, q, c, d)) nearest = 0
    nearest = Math.min(
      nearest,
      distanceToSegment(p, c, d),
      distanceToSegment(q, c, d),
      distanceToSegment(c, p, q),
      distanceToSegment(d, p, q),
    )
  })
  return nearest
}

function segmentsCross(p: Vec2, q: Vec2, r: Vec2, s: Vec2): boolean {
  const side = (a: Vec2, b: Vec2, c: Vec2) => (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x)
  return side(p, q, r) * side(p, q, s) < 0 && side(r, s, p) * side(r, s, q) < 0
}
