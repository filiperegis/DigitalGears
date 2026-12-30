import { BELT_LANES, COLORS, GEAR_THICKNESS, MESH_TOLERANCE } from '../config'
import { angleDelta, meshDistance, meshPhaseAngle, meshPhaseOffset, pitchRadius } from './meshing'
import {
  createBody,
  type Assembly,
  type BodyId,
  type Connection,
  type PartId,
  type PlacedPart,
  type Wheel,
} from './types'
import { dist2, AXIS_UP, type Vec2, type Vec3 } from './vec'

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

/** A roda de polia de uma peça — 'pulley' tem uma só, 'gearPulley' tem a de cima. */
export function pulleyWheel(part: PlacedPart): Wheel | undefined {
  return part.wheels.find((w) => w.kind === 'pulley')
}

/**
 * Correia entre duas polias (ou entre as polias de duas peças gear+polia).
 * Tangentes externas ⇒ as duas giram no MESMO sentido (ao contrário do
 * engrenamento, que sempre inverte).
 *
 * Não confere se a correia tem caminho livre: quem faz isso é `tryBelt`.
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

/** Correias presas a esta peça. */
export function beltsOf(assembly: Assembly, partId: PartId): PlacedPart[] {
  return [...assembly.parts.values()].filter((p) => p.kind === 'belt' && p.ends?.includes(partId))
}

export function findBelt(assembly: Assembly, a: PartId, b: PartId): PlacedPart | undefined {
  for (const part of assembly.parts.values()) {
    if (part.kind !== 'belt' || !part.ends) continue
    const [x, y] = part.ends
    if ((x === a && y === b) || (x === b && y === a)) return part
  }
  return undefined
}

/**
 * Monta a manivela numa peça, tornando o corpo dela o driver do trem.
 * O ângulo da manivela é inicializado com o ângulo atual do corpo, para que
 * nada dê um salto visual no momento em que ela é colocada.
 */
export function attachCrank(assembly: Assembly, targetPartId: PartId): PlacedPart | null {
  const target = assembly.parts.get(targetPartId)
  if (!target || target.kind === 'belt' || target.kind === 'crank') return null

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
      (other.kind === 'belt' && other.ends?.includes(partId)) ||
      (other.kind === 'crank' && other.mountedOn === partId)
    if (dependsOnIt) removePart(assembly, other.id)
  }

  // A correia não tem corpo próprio: sem isto ela sumia da mesa, mas continuava
  // transmitindo movimento.
  if (part.kind === 'belt' && part.ends) {
    const bodies = part.ends.map((id) => {
      const end = assembly.parts.get(id)
      return end && pulleyWheel(end)?.bodyId
    })
    for (const [cid, c] of assembly.connections) {
      if (c.kind === 'belt' && bodies.includes(c.a) && bodies.includes(c.b)) assembly.connections.delete(cid)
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
    if (c.kind !== 'mesh') continue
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
}

function* meshableWheels(
  assembly: Assembly,
  excludePartId: PartId,
): Generator<{ part: PlacedPart; wheel: Wheel }> {
  for (const part of assembly.parts.values()) {
    if (part.id === excludePartId || part.kind === 'belt' || part.kind === 'crank') continue
    for (const w of part.wheels) yield { part, wheel: w }
  }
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

/** Move a peça (e reposiciona a manivela montada nela). */
export function movePart(assembly: Assembly, partId: PartId, position: Vec2, level: number): void {
  const part = assembly.parts.get(partId)
  if (!part) return

  const delta = level - levelOfWheel(part.wheels[0])
  part.position = position
  if (delta !== 0) {
    for (const w of part.wheels) w.height += delta * LEVEL_HEIGHT
  }

  const crank = findCrank(assembly)
  if (crank?.mountedOn === partId) crank.position = position
}

/** Recria todas as conexões de engrenamento da montagem inteira. */
export function rebuildMeshConnections(assembly: Assembly): void {
  for (const [cid, c] of assembly.connections) {
    if (c.kind === 'mesh') assembly.connections.delete(cid)
  }

  const seen = new Set<string>()
  for (const part of assembly.parts.values()) {
    if (part.kind === 'belt' || part.kind === 'crank') continue
    for (const own of part.wheels) {
      if (own.kind !== 'gear') continue
      for (const { part: other, wheel: target } of meshableWheels(assembly, part.id)) {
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
 * Acerta o ângulo de cada engrenagem para os dentes lerem como encaixados.
 *
 * Percorre o grafo de engrenamento a partir da manivela (ou, se não houver
 * manivela, da primeira peça) e resolve a condição de meio passo em cada
 * junção. Como as razões são exatas, essa defasagem inicial se mantém para
 * sempre — daí só ser preciso acertar a fase quando a montagem muda.
 *
 * Uma engrenagem que fecha um círculo recebe a fase por dois caminhos, que em
 * geral não concordam. A diferença é dividida entre todas as junções do círculo:
 * cada uma absorve um pouquinho na folga entre os dentes, em vez de a última
 * ficar com meio dente atravessado.
 */
export function phaseMeshes(assembly: Assembly, movingPartId?: PartId): void {
  const meshEdges = [...assembly.connections.values()].filter((c) => c.kind === 'mesh' && c.mesh)
  if (meshEdges.length === 0) return

  const neighbours = new Map<BodyId, Connection[]>()
  for (const edge of meshEdges) {
    for (const bodyId of [edge.a, edge.b]) {
      const list = neighbours.get(bodyId)
      if (list) list.push(edge)
      else neighbours.set(bodyId, [edge])
    }
  }

  // Ordem das raízes: primeiro a manivela, que é quem tem um ângulo "de
  // verdade"; depois as peças na ordem em que foram postas na mesa. Assim quem
  // já estava lá fica parado e a peça nova é que se acomoda ao encaixe — o
  // contrário faria a máquina inteira dar um pulo a cada peça adicionada.
  const roots: BodyId[] = []
  if (assembly.driverBodyId && neighbours.has(assembly.driverBodyId)) {
    roots.push(assembly.driverBodyId)
  }
  const moving = assembly.parts.get(movingPartId ?? '')
  const resting = [...assembly.parts.values()].filter((part) => part !== moving)
  for (const part of moving ? [...resting, moving] : resting) {
    for (const bodyId of part.bodies) {
      if (neighbours.has(bodyId)) roots.push(bodyId)
    }
  }

  const visited = new Set<BodyId>()
  const fixed = new Set<BodyId>()
  for (const root of roots) {
    if (visited.has(root)) continue
    visited.add(root)
    fixed.add(root)
    const queue: BodyId[] = [root]

    while (queue.length > 0) {
      const current = queue.shift()!
      for (const edge of neighbours.get(current) ?? []) {
        const next = edge.a === current ? edge.b : edge.a
        if (visited.has(next)) continue

        const info = edge.mesh!
        const currentIsA = edge.a === current
        const parentPart = assembly.parts.get(currentIsA ? info.aPart : info.bPart)
        const childPart = assembly.parts.get(currentIsA ? info.bPart : info.aPart)
        const parentBody = assembly.bodies.get(current)
        const childBody = assembly.bodies.get(next)

        if (parentPart && childPart && parentBody && childBody) {
          const childTeeth = currentIsA ? info.bTeeth : info.aTeeth
          const wanted = meshPhaseAngle(
            currentIsA ? info.aTeeth : info.bTeeth,
            parentBody.angle,
            childTeeth,
            parentPart.position,
            childPart.position,
          )
          // Girar um dente inteiro dá no mesmo encaixe: vai para o mais próximo,
          // senão os raios da engrenagem saltam quando a montagem muda.
          childBody.angle += angleDelta(0, (wanted - childBody.angle) * childTeeth) / childTeeth
          childBody.phase = childBody.angle
        }

        visited.add(next)
        queue.push(next)
      }
    }
  }

  spreadLoopError(assembly, neighbours, fixed)
}

/** Mínimos quadrados sobre as junções, por relaxação. Sem círculos, não faz nada. */
function spreadLoopError(
  assembly: Assembly,
  neighbours: Map<BodyId, Connection[]>,
  fixed: Set<BodyId>,
): void {
  const offset = (edge: Connection): number => {
    const info = edge.mesh!
    return meshPhaseOffset(
      info.aTeeth,
      assembly.bodies.get(edge.a)!.angle,
      info.bTeeth,
      assembly.bodies.get(edge.b)!.angle,
      assembly.parts.get(info.aPart)!.position,
      assembly.parts.get(info.bPart)!.position,
    )
  }

  for (let pass = 0; pass < 400; pass++) {
    let largest = 0
    for (const [bodyId, edges] of neighbours) {
      if (fixed.has(bodyId)) continue
      let push = 0
      let weight = 0
      for (const edge of edges) {
        const teeth = edge.a === bodyId ? edge.mesh!.aTeeth : edge.mesh!.bTeeth
        push += teeth * offset(edge)
        weight += teeth * teeth
      }
      const step = push / weight
      const body = assembly.bodies.get(bodyId)!
      body.angle -= step
      body.phase = body.angle
      largest = Math.max(largest, Math.abs(step))
    }
    if (largest < 1e-10) return
  }
}
