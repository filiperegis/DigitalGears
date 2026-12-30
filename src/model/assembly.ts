import { BELT_LANES, COLORS, GEAR_THICKNESS, MESH_TOLERANCE, MODULE } from '../config'
import {
  chainLayout,
  chainPhaseOffset,
  meshDistance,
  meshPhaseOffset,
  pitchRadius,
  rackPhaseOffset,
  rackReach,
  toRackFrame,
} from './meshing'
import {
  createBody,
  type Assembly,
  type BodyId,
  type Connection,
  type PartId,
  type PlacedPart,
  type Wheel,
} from './types'
import { dist2, AXIS_UP, pointAtAngle, type Vec2, type Vec3 } from './vec'

/**
 * Altura de um "andar" de engrenagens. Compound liga o andar 0 ao andar 1.
 *
 * A folga entre andares é generosa de propósito: encostadas, as duas rodas de
 * um compound viram um borrão só, e uma engrenagem do andar de baixo passando
 * sob uma roda maior do andar de cima parece colisão. Com espaço, dá para ver
 * que uma passa por baixo da outra.
 */
export const LEVEL_HEIGHT = GEAR_THICKNESS + 1.1

/** Y do centro de uma engrenagem no andar dado. */
export function levelHeight(level: number): number {
  return GEAR_THICKNESS / 2 + level * LEVEL_HEIGHT
}

/** Andar em que a roda está. */
export function levelOfWheel(wheel: Wheel): number {
  return Math.round((wheel.height - GEAR_THICKNESS / 2) / LEVEL_HEIGHT)
}

let nextId = 1
function uid(prefix: string): string {
  return `${prefix}${nextId++}`
}

/** Reinicia o contador de ids. Só para testes determinísticos. */
export function resetIds(): void {
  nextId = 1
}

// ---------------------------------------------------------------------------
// Criação de peças
// ---------------------------------------------------------------------------

export function addSpurGear(
  assembly: Assembly,
  position: Vec2,
  teeth: number,
  level = 0,
  color?: string,
): PlacedPart {
  const body = createBody(uid('b'), AXIS_UP)
  assembly.bodies.set(body.id, body)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'spur',
    position,
    bodies: [body.id],
    wheels: [wheel(body.id, 'gear', teeth, level)],
    color: color ?? pickGearColor(assembly),
  }
  assembly.parts.set(part.id, part)
  return part
}

/**
 * Compound: DOIS números de dentes no MESMO corpo — logo, a mesma velocidade
 * angular. É isso que permite trocar de razão no meio do trem.
 *
 * Qual roda fica embaixo importa muito na prática: quem entra pela roda de
 * baixo (a que está no nível da mesa) e sai pela de cima multiplica
 * `N_baixo_entrada/N_baixo` por `N_cima/N_saída`. Por isso a paleta oferece as
 * duas montagens — uma acelera, a outra freia.
 */
export function addCompoundGear(
  assembly: Assembly,
  position: Vec2,
  bottomTeeth: number,
  topTeeth: number,
  level = 0,
): PlacedPart {
  const body = createBody(uid('b'), AXIS_UP)
  assembly.bodies.set(body.id, body)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'compound',
    position,
    bodies: [body.id],
    wheels: [wheel(body.id, 'gear', bottomTeeth, level), wheel(body.id, 'gear', topTeeth, level + 1)],
    color: COLORS.compound,
  }
  assembly.parts.set(part.id, part)
  return part
}

/**
 * Cônica: peça pré-montada com o par já casado. A entrada é uma engrenagem
 * deitada na mesa (eixo +Y) e a saída fica num eixo horizontal — o giro vira
 * a esquina de 90°.
 *
 * Vem como par pronto de propósito: posicionar duas cônicas soltas em 3D com o
 * dedo é frustrante, e o que a peça precisa ensinar é a mudança de direção.
 */
export function addBevelGear(
  assembly: Assembly,
  position: Vec2,
  inTeeth: number,
  outTeeth: number,
  outAxisAngle = 0,
): PlacedPart {
  const inBody = createBody(uid('b'), AXIS_UP)
  // Eixo de saída horizontal, apontando na direção `outAxisAngle` na mesa.
  const outAxis: Vec3 = { x: Math.cos(outAxisAngle), y: 0, z: -Math.sin(outAxisAngle) }
  const outBody = createBody(uid('b'), outAxis)
  assembly.bodies.set(inBody.id, inBody)
  assembly.bodies.set(outBody.id, outBody)

  connect(assembly, inBody.id, outBody.id, 'bevel', inTeeth / outTeeth)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'bevel',
    position,
    bodies: [inBody.id, outBody.id],
    wheels: [
      wheel(inBody.id, 'gear', inTeeth, 0),
      wheel(outBody.id, 'bevelOut', outTeeth, 0),
    ],
    color: COLORS.bevel,
    outAxisAngle,
  }
  assembly.parts.set(part.id, part)
  return part
}

export function addPulley(assembly: Assembly, position: Vec2, radius: number, level = 0): PlacedPart {
  const body = createBody(uid('b'), AXIS_UP)
  assembly.bodies.set(body.id, body)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'pulley',
    position,
    bodies: [body.id],
    wheels: [{ bodyId: body.id, kind: 'pulley', teeth: 0, radius, height: levelHeight(level) }],
    color: COLORS.pulley,
  }
  assembly.parts.set(part.id, part)
  return part
}

/**
 * Engrenagem com uma polia no mesmo eixo — mesma ideia do compound (dois
 * andares, mesmo corpo), só que o andar de cima não tem dente, tem correia.
 * É essa peça que deixa a correia entrar num trem de engrenagens: a roda de
 * baixo engrena normalmente, e a de cima leva o giro para uma polia distante.
 */
export function addGearPulley(
  assembly: Assembly,
  position: Vec2,
  teeth: number,
  pulleyRadius: number,
  level = 0,
): PlacedPart {
  const body = createBody(uid('b'), AXIS_UP)
  assembly.bodies.set(body.id, body)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'gearPulley',
    position,
    bodies: [body.id],
    wheels: [
      wheel(body.id, 'gear', teeth, level),
      { bodyId: body.id, kind: 'pulley', teeth: 0, radius: pulleyRadius, height: levelHeight(level + 1) },
    ],
    color: COLORS.pulley,
  }
  assembly.parts.set(part.id, part)
  return part
}

/**
 * Cremalheira: uma engrenagem esticada. O corpo dela desliza em vez de girar, e
 * `angle` guarda a distância andada desde `home`.
 */
export function addRack(
  assembly: Assembly,
  position: Vec2,
  teeth: number,
  angle = 0,
  level = 0,
): PlacedPart {
  const body = createBody(uid('b'), slideAxis(angle))
  body.linear = true
  assembly.bodies.set(body.id, body)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'rack',
    position,
    home: position,
    bodies: [body.id],
    wheels: [{ bodyId: body.id, kind: 'rack', teeth, radius: 0, height: levelHeight(level), angle }],
    color: COLORS.rack,
  }
  assembly.parts.set(part.id, part)
  return part
}

function slideAxis(angle: number): Vec3 {
  return { x: Math.cos(angle), y: 0, z: -Math.sin(angle) }
}

/** A roda de polia de uma peça — 'pulley' tem uma só, 'gearPulley' tem a de cima. */
export function pulleyWheel(part: PlacedPart): Wheel | undefined {
  return part.wheels.find((w) => w.kind === 'pulley')
}

/**
 * Correia entre duas polias (ou entre as polias de duas peças gear+polia).
 * Tangentes externas ⇒ as duas giram no MESMO sentido (ao contrário do
 * engrenamento, que sempre inverte).
 *
 * Não confere se a correia tem caminho livre: quem faz isso é `tryLink`.
 */
export function addBelt(
  assembly: Assembly,
  pulleyA: PartId,
  pulleyB: PartId,
  lane?: number,
): PlacedPart | null {
  const a = assembly.parts.get(pulleyA)
  const b = assembly.parts.get(pulleyB)
  if (!a || !b || a.id === b.id) return null
  const wa = pulleyWheel(a)
  const wb = pulleyWheel(b)
  if (!wa || !wb) return null
  if (findBelt(assembly, pulleyA, pulleyB)) return null

  const used = [...beltsOf(assembly, pulleyA), ...beltsOf(assembly, pulleyB)].map((p) => p.lane)
  const free = BELT_LANES.findIndex((_, i) => !used.includes(i))

  connect(assembly, wa.bodyId, wb.bodyId, 'belt', wa.radius / wb.radius)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'belt',
    position: { x: (a.position.x + b.position.x) / 2, z: (a.position.z + b.position.z) / 2 },
    bodies: [],
    wheels: [],
    color: COLORS.belt,
    ends: [pulleyA, pulleyB],
    lane: lane ?? Math.max(free, 0),
  }
  assembly.parts.set(part.id, part)
  return part
}

/**
 * Corrente entre duas engrenagens. Como a correia, mantém o sentido; como os
 * dentes, não escorrega. Não confere se há caminho livre: quem faz isso é `tryLink`.
 */
export function addChain(
  assembly: Assembly,
  aId: PartId,
  bId: PartId,
  endWheels: [number, number] = [0, 0],
): PlacedPart | null {
  const a = assembly.parts.get(aId)
  const b = assembly.parts.get(bId)
  const wa = a?.wheels[endWheels[0]]
  const wb = b?.wheels[endWheels[1]]
  if (!a || !b || a === b || wa?.kind !== 'gear' || wb?.kind !== 'gear') return null

  connect(assembly, wa.bodyId, wb.bodyId, 'chain', wa.teeth / wb.teeth, {
    aPart: aId,
    bPart: bId,
    aTeeth: wa.teeth,
    bTeeth: wb.teeth,
  })

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'chain',
    position: { x: (a.position.x + b.position.x) / 2, z: (a.position.z + b.position.z) / 2 },
    bodies: [],
    wheels: [],
    color: COLORS.chain,
    ends: [aId, bId],
    endWheels,
  }
  assembly.parts.set(part.id, part)
  return part
}

/** Correia ou corrente: liga duas peças e não tem lugar próprio na mesa. */
export function isLink(part: PlacedPart): boolean {
  return part.kind === 'belt' || part.kind === 'chain'
}

/** As duas rodas que a correia ou a corrente abraça. */
export function linkEnds(
  assembly: Assembly,
  link: PlacedPart,
): [{ part: PlacedPart; wheel: Wheel }, { part: PlacedPart; wheel: Wheel }] | null {
  const [a, b] = (link.ends ?? []).map((id, i) => {
    const part = assembly.parts.get(id)
    const wheel = part && (link.kind === 'belt' ? pulleyWheel(part) : part.wheels[link.endWheels?.[i] ?? 0])
    return part && wheel ? { part, wheel } : null
  })
  return a && b ? [a, b] : null
}

/** Correias presas a esta peça. */
export function beltsOf(assembly: Assembly, partId: PartId): PlacedPart[] {
  return linksOf(assembly, partId).filter((p) => p.kind === 'belt')
}

/** Correias e correntes presas a esta peça. */
export function linksOf(assembly: Assembly, partId: PartId): PlacedPart[] {
  return [...assembly.parts.values()].filter((p) => isLink(p) && p.ends?.includes(partId))
}

export function findBelt(assembly: Assembly, a: PartId, b: PartId): PlacedPart | undefined {
  return beltsOf(assembly, a).find((belt) => belt.ends!.includes(b))
}

/** Manivela vai em eixo que gira: correia, corrente e cremalheira não têm um. */
export function canHoldCrank(part: PlacedPart): boolean {
  return !isLink(part) && part.kind !== 'crank' && part.kind !== 'rack'
}

/**
 * Monta a manivela numa peça, tornando o corpo dela o driver do trem.
 * O ângulo da manivela é inicializado com o ângulo atual do corpo, para que
 * nada dê um salto visual no momento em que ela é colocada.
 */
export function attachCrank(assembly: Assembly, targetPartId: PartId): PlacedPart | null {
  const target = assembly.parts.get(targetPartId)
  if (!target || !canHoldCrank(target)) return null

  const bodyId = target.bodies[0]
  const body = assembly.bodies.get(bodyId)
  if (!body) return null

  removeCrank(assembly)

  const part: PlacedPart = {
    id: uid('p'),
    kind: 'crank',
    position: target.position,
    bodies: [],
    wheels: [],
    color: COLORS.crank,
    mountedOn: targetPartId,
  }
  assembly.parts.set(part.id, part)
  assembly.driverBodyId = bodyId
  assembly.driverAngle = body.angle
  return part
}

export function findCrank(assembly: Assembly): PlacedPart | undefined {
  for (const part of assembly.parts.values()) if (part.kind === 'crank') return part
  return undefined
}

export function removeCrank(assembly: Assembly): void {
  const crank = findCrank(assembly)
  if (crank) assembly.parts.delete(crank.id)
  assembly.driverBodyId = null
}

/** Remove uma peça e tudo que dependia dela (correias, manivela montada nela). */
export function removePart(assembly: Assembly, partId: PartId): void {
  const part = assembly.parts.get(partId)
  if (!part) return

  for (const other of [...assembly.parts.values()]) {
    const dependsOnIt =
      (isLink(other) && other.ends?.includes(partId)) ||
      (other.kind === 'crank' && other.mountedOn === partId)
    if (dependsOnIt) removePart(assembly, other.id)
  }

  // Correia e corrente não têm corpo próprio: sem isto elas sumiam da mesa, mas
  // continuavam transmitindo movimento.
  if (isLink(part)) {
    const bodies = linkEnds(assembly, part)?.map((end) => end.wheel.bodyId) ?? []
    for (const [cid, c] of assembly.connections) {
      if (c.kind === part.kind && bodies.includes(c.a) && bodies.includes(c.b)) assembly.connections.delete(cid)
    }
  }
  if (part.kind === 'crank') assembly.driverBodyId = null

  for (const bodyId of part.bodies) {
    assembly.bodies.delete(bodyId)
    for (const [cid, c] of assembly.connections) {
      if (c.a === bodyId || c.b === bodyId) assembly.connections.delete(cid)
    }
    if (assembly.driverBodyId === bodyId) {
      assembly.driverBodyId = null
      removeCrank(assembly)
    }
  }
  assembly.parts.delete(partId)
}

// ---------------------------------------------------------------------------
// Conexões
// ---------------------------------------------------------------------------

export function connect(
  assembly: Assembly,
  a: BodyId,
  b: BodyId,
  kind: Connection['kind'],
  f: number,
  mesh?: Connection['mesh'],
): Connection {
  const connection: Connection = { id: uid('c'), a, b, kind, f, mesh }
  assembly.connections.set(connection.id, connection)
  return connection
}

/** Remove todas as conexões de engrenamento que envolvem os corpos da peça. */
export function disconnectMeshes(assembly: Assembly, partId: PartId): void {
  const part = assembly.parts.get(partId)
  if (!part) return
  const own = new Set(part.bodies)
  for (const [cid, c] of assembly.connections) {
    if (c.kind !== 'mesh' && c.kind !== 'rack') continue
    if (own.has(c.a) || own.has(c.b)) assembly.connections.delete(cid)
  }
}

/**
 * Recalcula todo o engrenamento da montagem: refaz as arestas 'mesh' e depois
 * acerta a fase para os dentes lerem como encaixados.
 *
 * É o único caminho de engrenamento do app. Antes existiam dois — um ao
 * encaixar a peça e outro ao resolver a montagem — e só o primeiro aplicava a
 * fase, o que deixava dente contra dente sempre que a máquina era resolvida.
 *
 * `movingPartId` é a peça que está na mão: ela se acomoda às outras, e nunca o
 * contrário.
 */
export function syncMeshes(assembly: Assembly, movingPartId?: PartId): void {
  rebuildMeshConnections(assembly)
  phaseMeshes(assembly, movingPartId)
  for (const rack of racksOf(assembly)) rack.rail = railFor(assembly, rack)
}

function* meshableWheels(
  assembly: Assembly,
  excludePartId: PartId,
): Generator<{ part: PlacedPart; wheel: Wheel }> {
  for (const part of assembly.parts.values()) {
    if (part.id === excludePartId) continue
    for (const w of part.wheels) yield { part, wheel: w }
  }
}

// ---------------------------------------------------------------------------
// Cremalheiras
// ---------------------------------------------------------------------------

export function racksOf(assembly: Assembly): PlacedPart[] {
  return [...assembly.parts.values()].filter((part) => part.kind === 'rack')
}

/** O pinhão está engrenado nesta cremalheira? Devolve onde ele toca. */
export function rackContact(
  rack: Wheel,
  rackPosition: Vec2,
  gear: Wheel,
  gearPosition: Vec2,
): Vec2 | null {
  if (gear.kind !== 'gear' || Math.abs(gear.height - rack.height) > 1e-6) return null
  const { u, v } = toRackFrame(rackPosition, rack.angle ?? 0, gearPosition)
  if (Math.abs(v - gear.radius) > MESH_TOLERANCE) return null
  if (Math.abs(u) > rackReach(rack.teeth, gear.teeth) + 1e-6) return null
  return pointAtAngle(rackPosition, rack.angle ?? 0, u)
}

/**
 * Onde ficam as guias: de frente para o primeiro pinhão. Assim elas ficam paradas
 * enquanto a cremalheira desliza, e ela nunca escapa delas antes de acabar o dente.
 *
 * Num andar alto elas têm postes até a mesa. Depois de assentadas não mudam mais de
 * lugar, senão tirar o pinhão faria um poste nascer dentro de outra peça.
 */
function railFor(assembly: Assembly, rack: PlacedPart): Vec2 {
  if (rack.rail && levelOfWheel(rack.wheels[0]) > 0) return rack.rail
  for (const { part, wheel } of meshableWheels(assembly, rack.id)) {
    const contact = rackContact(rack.wheels[0], rack.position, wheel, part.position)
    if (contact) return contact
  }
  return rack.position
}

/** Desloca a cremalheira ao longo dela mesma, sem mudar o deslize acumulado. */
function shiftRack(assembly: Assembly, bodyId: BodyId, distance: number): void {
  const rack = racksOf(assembly).find((part) => part.bodies[0] === bodyId)
  if (!rack) return
  const angle = rack.wheels[0].angle ?? 0
  rack.home = pointAtAngle(rack.home!, angle, distance)
  rack.position = pointAtAngle(rack.position, angle, distance)
}

// ---------------------------------------------------------------------------
// Auxiliares
// ---------------------------------------------------------------------------

function wheel(bodyId: BodyId, kind: Wheel['kind'], teeth: number, level: number): Wheel {
  return { bodyId, kind, teeth, radius: pitchRadius(teeth), height: levelHeight(level) }
}

function pickGearColor(assembly: Assembly): string {
  const used = [...assembly.parts.values()].filter((p) => p.kind === 'spur').length
  return COLORS.gear[used % COLORS.gear.length]
}

/** Move a peça (e reposiciona a manivela montada nela). `angle` só vale para cremalheira. */
export function movePart(
  assembly: Assembly,
  partId: PartId,
  position: Vec2,
  level: number,
  angle?: number,
): void {
  const part = assembly.parts.get(partId)
  if (!part) return

  const delta = level - levelOfWheel(part.wheels[0])
  part.position = position
  if (delta !== 0) {
    for (const w of part.wheels) w.height += delta * LEVEL_HEIGHT
  }

  if (part.kind === 'rack') {
    const wheel = part.wheels[0]
    const body = assembly.bodies.get(wheel.bodyId)!
    wheel.angle = angle ?? wheel.angle
    body.axis = slideAxis(wheel.angle ?? 0)
    // Posta com a mão, o deslize recomeça do zero ali.
    body.angle = 0
    part.home = position
    part.rail = undefined
  }

  const crank = findCrank(assembly)
  if (crank?.mountedOn === partId) crank.position = position
}

/** Recria todas as conexões de engrenamento da montagem inteira. */
export function rebuildMeshConnections(assembly: Assembly): void {
  for (const [cid, c] of assembly.connections) {
    if (c.kind === 'mesh' || c.kind === 'rack') assembly.connections.delete(cid)
  }

  const seen = new Set<string>()
  for (const part of assembly.parts.values()) {
    for (const own of part.wheels) {
      if (own.kind !== 'gear') continue
      for (const { part: other, wheel: target } of meshableWheels(assembly, part.id)) {
        if (target.kind === 'rack' && rackContact(target, other.position, own, part.position)) {
          connect(assembly, own.bodyId, target.bodyId, 'rack', own.radius, {
            aPart: part.id,
            bPart: other.id,
            aTeeth: own.teeth,
            bTeeth: target.teeth,
          })
        }
        if (target.kind !== 'gear') continue
        // Só engrena quem está no mesmo andar e exatamente na distância certa.
        if (Math.abs(target.height - own.height) > 1e-6) continue
        const required = meshDistance(own.teeth, target.teeth)
        if (Math.abs(dist2(other.position, part.position) - required) > MESH_TOLERANCE) continue

        // O par é encontrado duas vezes, uma de cada lado: guarda só uma aresta.
        const key = [`${other.id}:${target.teeth}`, `${part.id}:${own.teeth}`].sort().join('|')
        if (seen.has(key)) continue
        seen.add(key)

        connect(assembly, target.bodyId, own.bodyId, 'mesh', -(target.teeth / own.teeth), {
          aPart: other.id,
          bPart: part.id,
          aTeeth: target.teeth,
          bTeeth: own.teeth,
        })
      }
    }
  }
}

/**
 * Uma junção com dentes, reduzida ao que importa para a fase: quanto ela está fora
 * (em ângulo de dente) e quanto esse erro muda quando cada lado anda um pouco.
 */
interface Joint {
  error: () => number
  rate: (bodyId: BodyId) => number
}

function jointOf(assembly: Assembly, edge: Connection): Joint | null {
  const info = edge.mesh
  const a = info && assembly.parts.get(info.aPart)
  const b = info && assembly.parts.get(info.bPart)
  const bodyA = assembly.bodies.get(edge.a)
  const bodyB = assembly.bodies.get(edge.b)
  if (!info || !a || !b || !bodyA || !bodyB) return null
  const joint = (rateA: number, rateB: number, error: () => number): Joint => ({
    error,
    rate: (bodyId) => (bodyId === edge.a ? rateA : rateB),
  })

  if (edge.kind === 'rack') {
    return joint(info.aTeeth, -2 / MODULE, () =>
      rackPhaseOffset(info.aTeeth, bodyA.angle, a.position, info.bTeeth, b.wheels[0].angle ?? 0, b.position),
    )
  }
  if (edge.kind === 'chain') {
    const layout = chainLayout(a.position, info.aTeeth, b.position, info.bTeeth)
    return (
      layout &&
      joint(-info.aTeeth, info.bTeeth, () =>
        chainPhaseOffset(layout, info.aTeeth, bodyA.angle, info.bTeeth, bodyB.angle),
      )
    )
  }
  return joint(info.aTeeth, info.bTeeth, () =>
    meshPhaseOffset(info.aTeeth, bodyA.angle, info.bTeeth, bodyB.angle, a.position, b.position),
  )
}

/** Gira o corpo, ou desliza se for cremalheira, sem passar pela manivela. */
function nudge(assembly: Assembly, bodyId: BodyId, amount: number): void {
  const body = assembly.bodies.get(bodyId)!
  if (body.linear) {
    shiftRack(assembly, bodyId, amount)
    return
  }
  body.angle += amount
  body.phase = body.angle
}

/**
 * Acerta o ângulo de cada engrenagem para os dentes lerem como encaixados.
 *
 * Percorre o grafo das junções com dentes a partir das peças que já estavam na
 * mesa e resolve a condição de meio passo em cada junção. Como as razões são
 * exatas, essa defasagem inicial se mantém para sempre — daí só ser preciso
 * acertar a fase quando a montagem muda.
 *
 * Uma engrenagem que fecha um círculo recebe a fase por dois caminhos, que em
 * geral não concordam. A diferença é dividida entre todas as junções do círculo:
 * cada uma absorve um pouquinho na folga entre os dentes, em vez de a última
 * ficar com meio dente atravessado.
 */
export function phaseMeshes(assembly: Assembly, movingPartId?: PartId): void {
  const neighbours = new Map<BodyId, { next: BodyId; joint: Joint }[]>()
  for (const edge of assembly.connections.values()) {
    const joint = jointOf(assembly, edge)
    if (!joint) continue
    for (const [from, next] of [
      [edge.a, edge.b],
      [edge.b, edge.a],
    ]) {
      const list = neighbours.get(from)
      if (list) list.push({ next, joint })
      else neighbours.set(from, [{ next, joint }])
    }
  }
  if (neighbours.size === 0) return

  // Ordem das raízes, isto é, de quem fica parado: as cremalheiras, porque para
  // acertar o dente teriam de sair do lugar; a manivela, que tem um ângulo "de
  // verdade"; as outras peças na ordem em que foram postas na mesa; e só no fim a
  // que está na mão. O contrário faria a máquina inteira pular a cada peça nova.
  const moving = assembly.parts.get(movingPartId ?? '')
  const resting = [...assembly.parts.values()].filter((part) => part !== moving)
  const roots = [
    ...resting.filter((part) => part.kind === 'rack').flatMap((part) => part.bodies),
    ...(assembly.driverBodyId ? [assembly.driverBodyId] : []),
    ...[...resting, ...(moving ? [moving] : [])].flatMap((part) => part.bodies),
  ].filter((bodyId) => neighbours.has(bodyId))

  const visited = new Set<BodyId>()
  const fixed = new Set<BodyId>()
  for (const root of roots) {
    if (visited.has(root)) continue
    visited.add(root)
    fixed.add(root)
    const queue: BodyId[] = [root]
    while (queue.length > 0) {
      const current = queue.shift()!
      for (const { next, joint } of neighbours.get(current) ?? []) {
        if (visited.has(next)) continue
        // O erro já vem como o dente equivalente mais próximo: os raios da
        // engrenagem não saltam quando a montagem muda.
        nudge(assembly, next, -joint.error() / joint.rate(next))
        visited.add(next)
        queue.push(next)
      }
    }
  }

  // Mínimos quadrados sobre as junções, por relaxação. Sem círculos, não faz nada.
  for (let pass = 0; pass < 400; pass++) {
    let largest = 0
    for (const [bodyId, joints] of neighbours) {
      if (fixed.has(bodyId)) continue
      let push = 0
      let weight = 0
      for (const { joint } of joints) {
        const rate = joint.rate(bodyId)
        push += rate * joint.error()
        weight += rate * rate
      }
      const step = push / weight
      nudge(assembly, bodyId, -step)
      largest = Math.max(largest, Math.abs(step))
    }
    if (largest < 1e-10) return
  }
}
