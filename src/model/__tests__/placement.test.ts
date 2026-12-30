import { beforeEach, describe, expect, it } from 'vitest'
import { GEAR_THICKNESS } from '../../config'
import {
  addBelt,
  addCompoundGear,
  addGearPulley,
  addPulley,
  addRack,
  addSpurGear,
  attachCrank,
  beltsOf,
  findCrank,
  LEVEL_HEIGHT,
  levelOfWheel,
  movePart,
  removePart,
  resetIds,
  syncMeshes,
} from '../assembly'
import { applyDriverAngle, solve } from '../KinematicSolver'
import { meshDistance, meshError, pitchRadius } from '../meshing'
import { computeSnap, crankRange, isPlacementValid, tryLink } from '../placement'
import { createAssembly, type Assembly, type PlacedPart } from '../types'

const at = (x: number, z = 0) => ({ x, z })
const tryBelt = (on: Assembly, a: string, b: string) => tryLink(on, 'belt', a, b)
let assembly: Assembly

beforeEach(() => {
  resetIds()
  assembly = createAssembly()
})

function drag(part: PlacedPart, x: number, z = 0) {
  const snap = computeSnap(assembly, part.id, part.wheels, at(x, z))
  if (snap.valid) movePart(assembly, part.id, snap.position, snap.level, snap.angle)
  return snap
}

describe('andares', () => {
  it('a peça não pula de andar enquanto desliza na roda de cima', () => {
    addCompoundGear(assembly, at(0), 8, 24)
    const gear = addSpurGear(assembly, at(9), 8)
    const levels = Array.from({ length: 6 }, (_, i) => {
      drag(gear, 4.9 + i * 0.02)
      return levelOfWheel(gear.wheels[0])
    })
    expect(levels).toEqual([1, 1, 1, 1, 1, 1])
  })

  it('nenhuma peça afunda na mesa', () => {
    addSpurGear(assembly, at(0), 12)
    const compound = addCompoundGear(assembly, at(9), 8, 24)
    drag(compound, 5.4)
    expect(levelOfWheel(compound.wheels[0])).toBe(0)
  })
})

describe('peças sólidas', () => {
  it('dentes que se invadem sem engrenar são recusados', () => {
    addSpurGear(assembly, at(0), 12)
    const other = addSpurGear(assembly, at(9), 12)
    expect(isPlacementValid(assembly, other.id, other.wheels, at(3.6), 0)).toBe(true)
    expect(isPlacementValid(assembly, other.id, other.wheels, at(3.8), 0)).toBe(false)
    expect(isPlacementValid(assembly, other.id, other.wheels, at(4.2), 0)).toBe(true)
  })

  it('a haste de uma peça alta não atravessa a engrenagem de baixo', () => {
    addSpurGear(assembly, at(0), 24)
    const other = addSpurGear(assembly, at(9), 8)
    expect(isPlacementValid(assembly, other.id, other.wheels, at(1.5), 1)).toBe(false)
  })

  it('com uma terceira peça no caminho, desliza até onde cabe', () => {
    addSpurGear(assembly, at(0), 24)
    addSpurGear(assembly, at(5.4), 12)
    const moving = addSpurGear(assembly, at(-9), 12)
    const snap = drag(moving, 4.6, 2.4)
    expect(snap.valid).toBe(true)
    expect(isPlacementValid(assembly, moving.id, moving.wheels, snap.position, snap.level)).toBe(true)
  })
})

describe('correias', () => {
  it('apagar a correia corta a transmissão', () => {
    const a = addPulley(assembly, at(-5), 1.2)
    const b = addPulley(assembly, at(5), 1.2)
    attachCrank(assembly, a.id)
    const belt = tryBelt(assembly, a.id, b.id) as PlacedPart
    solve(assembly)
    expect(assembly.bodies.get(b.bodies[0])!.ratio).toBeCloseTo(1)
    removePart(assembly, belt.id)
    solve(assembly)
    expect(assembly.bodies.get(b.bodies[0])!.ratio).toBe(0)
  })

  it('não atravessa uma engrenagem, nem deixa pôr uma em cima dela', () => {
    const a = addPulley(assembly, at(-7), 1.2)
    const b = addPulley(assembly, at(7), 1.2)
    const gear = addSpurGear(assembly, at(0), 24)
    expect(tryBelt(assembly, a.id, b.id)).toBe('atravessa')
    movePart(assembly, gear.id, at(0, 8), 0)
    expect(typeof tryBelt(assembly, a.id, b.id)).toBe('object')
    expect(isPlacementValid(assembly, gear.id, gear.wheels, at(0), 0)).toBe(false)
  })

  it('a polia solta sobe até a altura da outra e não desce mais', () => {
    const a = addGearPulley(assembly, at(-5), 12, 1.2)
    const b = addPulley(assembly, at(5), 1.2)
    expect(typeof tryBelt(assembly, a.id, b.id)).toBe('object')
    expect(levelOfWheel(b.wheels[0])).toBe(1)
    drag(b, 6, 2)
    expect(levelOfWheel(b.wheels[0])).toBe(1)
  })

  it('cada correia usa um sulco, e a quarta não cabe', () => {
    const hub = addPulley(assembly, at(0), 1.2)
    const ends = [at(8), at(-8), at(0, 8), at(0, -8)].map((p) => addPulley(assembly, p, 1.2))
    const results = ends.map((end) => tryBelt(assembly, hub.id, end.id))
    expect(results.slice(0, 3).map((r) => (r as PlacedPart).lane)).toEqual([0, 1, 2])
    expect(results[3]).toBe('cheia')
  })
})

describe('manivela', () => {
  it('apagar a manivela para a máquina', () => {
    const gear = addSpurGear(assembly, at(0), 12)
    attachCrank(assembly, gear.id)
    removePart(assembly, findCrank(assembly)!.id)
    expect(assembly.driverBodyId).toBeNull()
  })
})

describe('fase', () => {
  it('num círculo fechado, o desencontro se divide entre as junções', () => {
    const t = 1.3
    const r = 3.6
    const c = at(r * Math.cos(t), r * Math.sin(t))
    for (const p of [at(0), at(r), at(r + c.x, c.z), c]) addSpurGear(assembly, p, 12)
    syncMeshes(assembly)
    expect(assembly.connections.size).toBe(4)
    for (const { mesh, a, b } of assembly.connections.values()) {
      const error = meshError(
        12,
        assembly.bodies.get(a)!.angle,
        12,
        assembly.bodies.get(b)!.angle,
        assembly.parts.get(mesh!.aPart)!.position,
        assembly.parts.get(mesh!.bPart)!.position,
      )
      // Um quarto de meio passo, no pior caso.
      expect(error).toBeLessThanOrEqual(Math.PI / 4 + 1e-6)
    }
  })

  it('mudar a montagem com a máquina girada não faz engrenagem nenhuma saltar', () => {
    const a = addSpurGear(assembly, at(0), 12)
    const b = addSpurGear(assembly, at(5.4), 24)
    syncMeshes(assembly)
    movePart(assembly, b.id, at(9), 0)
    syncMeshes(assembly)
    attachCrank(assembly, a.id)
    solve(assembly)
    applyDriverAngle(assembly, 40)
    const before = assembly.bodies.get(b.bodies[0])!.angle
    movePart(assembly, b.id, at(5.4), 0)
    syncMeshes(assembly)
    const jump = Math.abs(assembly.bodies.get(b.bodies[0])!.angle - before)
    expect(jump).toBeLessThanOrEqual(Math.PI / 24 + 1e-9)
  })
})

describe('jogadas ao acaso', () => {
  /** Gerador fixo: uma falha aqui se repete sempre com a mesma semente. */
  function random(seed: number) {
    let s = seed
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0
      return s / 2 ** 32
    }
  }

  it.each(Array.from({ length: 40 }, (_, i) => i + 1))('semente %i: nada se atravessa', (seed) => {
    const next = random(seed)
    const spot = () => at((next() - 0.5) * 18, (next() - 0.5) * 18)
    const makers = [
      () => addSpurGear(assembly, at(0), [8, 12, 16, 24][Math.floor(next() * 4)]),
      () => addCompoundGear(assembly, at(0), 8, 24),
      () => addCompoundGear(assembly, at(0), 24, 8),
      () => addPulley(assembly, at(0), pitchRadius(8)),
      () => addGearPulley(assembly, at(0), 12, pitchRadius(8)),
      () => addRack(assembly, at(0), 8, (Math.floor(next() * 8) * Math.PI) / 4),
    ]

    for (let step = 0; step < 60; step++) {
      const movable = [...assembly.parts.values()].filter((p) => p.wheels.length > 0)
      const action = next()
      if (movable.length < 7 && action < 0.4) {
        const part = makers[Math.floor(next() * makers.length)]()
        const p = spot()
        if (!drag(part, p.x, p.z).valid) removePart(assembly, part.id)
      } else if (action < 0.55 && movable.length > 1) {
        const pick = () => movable[Math.floor(next() * movable.length)].id
        tryLink(assembly, next() < 0.5 ? 'belt' : 'chain', pick(), pick())
      } else if (movable.length > 0) {
        const p = spot()
        drag(movable[Math.floor(next() * movable.length)], p.x, p.z)
      }
      syncMeshes(assembly)
      const round = [...assembly.parts.values()].filter((p) => p.wheels.length > 0 && p.kind !== 'rack')
      if (round.length > 0 && next() < 0.3) attachCrank(assembly, round[Math.floor(next() * round.length)].id)
      if (!solve(assembly).jammed) {
        // Gira a máquina dentro do curso que as cremalheiras permitem.
        const range = crankRange(assembly)
        const k = next()
        applyDriverAngle(assembly, range ? range.min + (range.max - range.min) * k : assembly.driverAngle + k * 9)
      }

      for (const part of assembly.parts.values()) {
        if (part.wheels.length === 0) continue
        const level = levelOfWheel(part.wheels[0])
        expect(level).toBeGreaterThanOrEqual(0)
        expect((part.wheels[0].height - GEAR_THICKNESS / 2) / LEVEL_HEIGHT).toBeCloseTo(level, 9)
        expect(isPlacementValid(assembly, part.id, part.wheels, part.position, level)).toBe(true)
      }
      for (const kind of ['belt', 'chain'] as const) {
        const links = [...assembly.parts.values()].filter((p) => p.kind === kind).length
        expect([...assembly.connections.values()].filter((c) => c.kind === kind)).toHaveLength(links)
      }
    }
  })
})

describe('lições', () => {
  it('duas de 12 fecham o vão sem precisar de linha reta', () => {
    const motor = addSpurGear(assembly, at(-5.1), 12)
    const flag = addSpurGear(assembly, at(5.1), 12)
    attachCrank(assembly, motor.id)
    const first = addSpurGear(assembly, at(0, 9), 12)
    drag(first, -1.9, 1.2)
    const second = addSpurGear(assembly, at(0, -9), 12)
    drag(second, 1.8, 0.8)
    syncMeshes(assembly)
    solve(assembly)
    expect(assembly.bodies.get(flag.bodies[0])!.ratio).toBeCloseTo(-1)
  })

  it('uma de 24 fecha o mesmo vão', () => {
    const motor = addSpurGear(assembly, at(-5.1), 12)
    const flag = addSpurGear(assembly, at(5.1), 12)
    attachCrank(assembly, motor.id)
    drag(addSpurGear(assembly, at(0, 9), 24), 0.3, 0.5)
    syncMeshes(assembly)
    solve(assembly)
    expect(assembly.bodies.get(flag.bodies[0])!.ratio).toBeCloseTo(1)
  })

  it('o eixo duplo passa de 8 vezes com a engrenagem na roda de cima', () => {
    const motor = addSpurGear(assembly, at(-4), 32)
    attachCrank(assembly, motor.id)
    const compound = addCompoundGear(assembly, at(9), 8, 24)
    drag(compound, 2.2)
    const small = addSpurGear(assembly, at(2, 9), 8)
    drag(small, compound.position.x + meshDistance(24, 8) + 0.3)
    syncMeshes(assembly)
    solve(assembly)
    expect(Math.abs(assembly.bodies.get(small.bodies[0])!.ratio)).toBeCloseTo(12)
  })
})

it('correia forçada de uma máquina antiga continua transmitindo', () => {
  const a = addPulley(assembly, at(-5), 1.2)
  const b = addPulley(assembly, at(5), 1.2, 1)
  addBelt(assembly, a.id, b.id)
  expect(beltsOf(assembly, a.id)).toHaveLength(1)
})
