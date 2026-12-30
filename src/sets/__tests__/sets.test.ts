import { describe, expect, it } from 'vitest'
import { COLORS } from '../../config'
import { findCrank, isLink, levelOfWheel, syncMeshes } from '../../model/assembly'
import { solve } from '../../model/KinematicSolver'
import { crankRange, isPlacementValid, onTable } from '../../model/placement'
import { createAssembly, type Assembly, type PlacedPart } from '../../model/types'
import { restore } from '../../parts/savedBuild'
import { READY_SETS } from '../sets'

function assemble(id: string): { assembly: Assembly; ratios: (kind: PlacedPart['kind'], teeth?: number) => number[] } {
  const assembly = createAssembly()
  restore(assembly, { parts: READY_SETS.find((s) => s.id === id)!.parts, driverAngle: 0 })
  syncMeshes(assembly)
  expect(solve(assembly).jammed, `${id} travou`).toBe(false)
  return {
    assembly,
    ratios: (kind, teeth) =>
      [...assembly.parts.values()]
        .filter((p) => p.kind === kind && (teeth === undefined || p.wheels[0].teeth === teeth))
        .map((p) => assembly.bodies.get(p.bodies[0])!.ratio),
  }
}

describe.each(READY_SETS)('conjunto pronto: $titulo', (set) => {
  it('é uma máquina de verdade: tudo cabe, nada trava e tudo se move', () => {
    const { assembly } = assemble(set.id)
    expect(assembly.parts.size, 'alguma correia, corrente ou manivela não entrou').toBe(set.parts.length)
    expect(findCrank(assembly)).toBeDefined()
    for (const part of assembly.parts.values()) {
      if (part.wheels.length === 0) continue
      const name = `${part.kind} ${part.wheels[0].teeth} em (${part.position.x.toFixed(1)}, ${part.position.z.toFixed(1)})`
      const level = levelOfWheel(part.wheels[0])
      expect(isPlacementValid(assembly, part.id, part.wheels, part.position, level), `${name} não cabe`).toBe(true)
      expect(onTable(part.wheels, part.position), `${name} fora da mesa`).toBe(true)
      for (const body of part.bodies) expect(assembly.bodies.get(body)!.ratio, `${name} parada`).not.toBe(0)
    }
  })

  it('tem todos os textos e guarda o que foi pedido', () => {
    for (const text of [set.titulo, set.resumo, set.explicacao, set.pergunta, set.resposta]) expect(text).toBeTruthy()
    const { assembly } = assemble(set.id)
    const wanted = set.parts.filter((p) => !p.ends && !p.mountedOn).map((p) => p.level)
    const got = [...assembly.parts.values()].filter((p) => !isLink(p) && p.kind !== 'crank')
    expect(got.map((p) => levelOfWheel(p.wheels[0]))).toEqual(wanted)
  })
})

describe('as respostas estão certas', () => {
  it('flor: as folhas giram para o mesmo lado que o meio', () => {
    const { ratios } = assemble('flor')
    expect(ratios('spur', 12).every((r) => r < 0)).toBe(true)
    expect(ratios('spur', 8).every((r) => r > 0)).toBe(true)
  })

  it('corrida: a de 8 dá quatro voltas para cada uma da de 32', () => {
    const { ratios } = assemble('corrida')
    expect(ratios('spur', 8)[0] / ratios('spur', 32)[0]).toBeCloseTo(4)
  })

  it('portão: as cremalheiras vão para lados contrários e têm curso', () => {
    const { assembly } = assemble('portao')
    const [a, b] = [...assembly.parts.values()]
      .filter((p) => p.kind === 'rack')
      .map((p) => assembly.bodies.get(p.bodies[0])!)
    expect(a.axis.x * a.ratio * (b.axis.x * b.ratio)).toBeLessThan(0)
    const range = crankRange(assembly)!
    expect(range.min).toBeCloseTo(-range.max, 3)
    expect(range.max).toBeGreaterThan(2)
  })

  it('bicicleta: uma roda dá três voltas por pedalada, a outra um terço', () => {
    const { ratios } = assemble('bicicleta')
    expect(ratios('compound', 8)[0]).toBeCloseTo(3)
    expect(ratios('spur', 24)[0]).toBeCloseTo(1 / 3)
  })

  it('máquina de lavar: o tambor dá um bom giro para cada lado', () => {
    const { assembly, ratios } = assemble('lavar')
    const range = crankRange(assembly)!
    const [left, right] = ratios('compound')
    expect(left).toBeCloseTo(right)
    for (const ratio of [left, right]) expect(Math.abs(ratio) * (range.max - range.min)).toBeGreaterThan(Math.PI)
  })

  it('turbo: 36 voltas', () => {
    expect(Math.abs(assemble('turbo').ratios('spur', 8)[0])).toBeCloseTo(36)
  })

  it('torre: 972 voltas', () => {
    expect(1 / Math.abs(assemble('torre').ratios('spur', 32)[0])).toBeCloseTo(972)
  })

  it('fábrica: sem a azul, só a amarela e a rosa param', () => {
    const set = READY_SETS.find((s) => s.id === 'fabrica')!
    const blue = set.parts.find((p) => p.color === COLORS.gear[1])!
    const assembly = createAssembly()
    restore(assembly, { parts: set.parts.filter((p) => p !== blue), driverAngle: 0 })
    syncMeshes(assembly)
    solve(assembly)
    const still = [...assembly.parts.values()].filter((p) => p.bodies.length && assembly.bodies.get(p.bodies[0])!.ratio === 0)
    expect(still.map((p) => p.wheels[0].teeth).sort()).toEqual([12, 8])
  })
})
