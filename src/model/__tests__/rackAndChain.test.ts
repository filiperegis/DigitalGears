import { beforeEach, describe, expect, it } from 'vitest'
import { RACK_GUIDE_SPREAD, TABLE_HALF } from '../../config'
import {
  addCompoundGear,
  addRack,
  addSpurGear,
  attachCrank,
  levelOfWheel,
  movePart,
  removePart,
  resetIds,
  syncMeshes,
} from '../assembly'
import { applyDriverAngle, solve } from '../KinematicSolver'
import {
  chainLayout,
  chainPins,
  pitchRadius,
  rackHalfLength,
  rackPhaseOffset,
  rackReach,
  toRackFrame,
  TOOTH_PITCH,
} from '../meshing'
import { computeSnap, crankRange, isPlacementValid, onTable, tryLink } from '../placement'
import { createAssembly, type Assembly, type PlacedPart } from '../types'
import { angleBetween, dist2 } from '../vec'

const at = (x: number, z = 0) => ({ x, z })
let assembly: Assembly

beforeEach(() => {
  resetIds()
  assembly = createAssembly()
})

const angleOf = (part: PlacedPart) => assembly.bodies.get(part.bodies[0])!.angle
const ratioOf = (part: PlacedPart) => assembly.bodies.get(part.bodies[0])!.ratio

function drag(part: PlacedPart, x: number, z = 0) {
  const snap = computeSnap(assembly, part.id, part.wheels, at(x, z))
  if (snap.valid) movePart(assembly, part.id, snap.position, snap.level, snap.angle)
  syncMeshes(assembly, part.id)
  return { ...solve(assembly), ...snap }
}

function phaseError(gear: PlacedPart, rack: PlacedPart, wheel = 0): number {
  const { teeth, angle } = rack.wheels[0]
  return Math.abs(
    rackPhaseOffset(gear.wheels[wheel].teeth, angleOf(gear), gear.position, teeth, angle ?? 0, rack.position),
  )
}

describe('cremalheira', () => {
  it.each([8, 12, 16, 24, 32])('a engrenagem de %i empurra exatamente o que gira', (teeth) => {
    const gear = addSpurGear(assembly, at(0), teeth)
    attachCrank(assembly, gear.id)
    const rack = addRack(assembly, at(0, 12), 16)
    expect(drag(rack, 0.3, pitchRadius(teeth) + 0.4).snapped).toBe(true)
    expect(ratioOf(rack)).toBeCloseTo(pitchRadius(teeth))

    const before = rack.position
    applyDriverAngle(assembly, assembly.driverAngle + 0.5)
    expect(rack.position.x - before.x).toBeCloseTo(pitchRadius(teeth) * 0.5, 9)
    expect(rack.position.z).toBeCloseTo(before.z, 9)
  })

  it('os dentes ficam no vão em qualquer ponto do curso e em qualquer direção', () => {
    for (let i = 0; i < 8; i++) {
      assembly = createAssembly()
      const angle = (i * Math.PI) / 4
      const gear = addSpurGear(assembly, at(0), 12)
      attachCrank(assembly, gear.id)
      assembly.bodies.get(gear.bodies[0])!.angle = 0.37
      // Dentes voltados para o pinhão: o meio dela fica do lado contrário.
      const rack = addRack(assembly, at(Math.sin(angle) * 9, Math.cos(angle) * 9), 16, angle)
      drag(rack, Math.sin(angle) * 2, Math.cos(angle) * 2)
      expect(rack.wheels[0].angle).toBeCloseTo(angle)
      const range = crankRange(assembly)!
      for (let k = 0; k <= 10; k++) {
        applyDriverAngle(assembly, range.min + ((range.max - range.min) * k) / 10)
        expect(phaseError(gear, rack)).toBeLessThan(1e-6)
      }
    }
  })

  it('para no fim dos dentes, com o pinhão ainda engrenado e dentro das guias', () => {
    const gear = addSpurGear(assembly, at(0), 24)
    attachCrank(assembly, gear.id)
    const rack = addRack(assembly, at(0, 12), 8)
    drag(rack, 0, 3.6)
    const { min, max } = crankRange(assembly)!
    const travel = (max - min) * gear.wheels[0].radius
    expect(travel).toBeCloseTo(2 * rackReach(8, 24), 2)
    for (const end of [min, max]) {
      applyDriverAngle(assembly, end)
      expect(isPlacementValid(assembly, rack.id, rack.wheels, rack.position, 0)).toBe(true)
      expect(dist2(rack.position, rack.rail!) + RACK_GUIDE_SPREAD + 0.35).toBeLessThan(rackHalfLength(8))
      // Recalcular a máquina parada no fim não pode prendê-la ali.
      syncMeshes(assembly)
      solve(assembly)
      const again = crankRange(assembly)!
      expect(again.max - again.min).toBeCloseTo(max - min, 2)
    }
  })

  it('para ao bater em outra peça, antes do fim dos dentes', () => {
    const gear = addSpurGear(assembly, at(-5), 12)
    attachCrank(assembly, gear.id)
    const rack = addRack(assembly, at(-5, 12), 16)
    drag(rack, -5, 1.8)
    const free = crankRange(assembly)!
    addSpurGear(assembly, at(rack.position.x + rackHalfLength(16) + 4, 2.4), 12)
    syncMeshes(assembly)
    solve(assembly)
    const blocked = crankRange(assembly)!
    expect(blocked.max).toBeLessThan(free.max - 1)
    expect(blocked.max).toBeGreaterThan(assembly.driverAngle)
    applyDriverAngle(assembly, blocked.max)
    expect(isPlacementValid(assembly, rack.id, rack.wheels, rack.position, 0)).toBe(true)
  })

  it('duas cremalheiras no mesmo pinhão andam para lados opostos e não se batem', () => {
    const gear = addSpurGear(assembly, at(0), 16)
    attachCrank(assembly, gear.id)
    const front = addRack(assembly, at(0, 12), 8)
    drag(front, 0, 2.4)
    const back = addRack(assembly, at(0, -12), 8, Math.PI)
    drag(back, 0, -2.4)
    const { max } = crankRange(assembly)!
    const start = [front.position.x, back.position.x]
    applyDriverAngle(assembly, max)
    expect(front.position.x - start[0]).toBeGreaterThan(1)
    expect(back.position.x - start[1]).toBeCloseTo(start[0] - front.position.x, 6)
  })

  it('devolve o giro: um pinhão empurra e a outra engrenagem gira', () => {
    const first = addSpurGear(assembly, at(-4), 12)
    attachCrank(assembly, first.id)
    const rack = addRack(assembly, at(0, 12), 16)
    drag(rack, 0, 1.8)
    const second = addSpurGear(assembly, at(4, -9), 24)
    expect(drag(second, 4, -1.5).snapped).toBe(true)
    expect(ratioOf(second)).toBeCloseTo(0.5)
    expect(phaseError(first, rack)).toBeLessThan(1e-6)
    expect(phaseError(second, rack)).toBeLessThan(1e-6)
  })

  it('vira de lado sozinha quando é empurrada pela lateral da engrenagem', () => {
    const gear = addSpurGear(assembly, at(0), 24)
    attachCrank(assembly, gear.id)
    const rack = addRack(assembly, at(11, 0), 8)
    const snap = drag(rack, 3.9, 0.2)
    expect(snap.snapped).toBe(true)
    expect(Math.cos(rack.wheels[0].angle!)).toBeCloseTo(0)
    expect(toRackFrame(rack.position, rack.wheels[0].angle!, gear.position).v).toBeCloseTo(3.6)
  })

  it('sobe para a roda de cima do eixo duplo, e as guias não atravessam a de baixo', () => {
    const compound = addCompoundGear(assembly, at(0), 24, 8)
    attachCrank(assembly, compound.id)
    const rack = addRack(assembly, at(0, 12), 16)
    drag(rack, 0, 1.3)
    expect(levelOfWheel(rack.wheels[0])).toBe(1)
    const { min, max } = crankRange(assembly)!
    expect((max - min) * pitchRadius(8)).toBeCloseTo(2 * rackReach(16, 8), 1)
  })

  it('cabe na mesa em qualquer direção', () => {
    expect(rackHalfLength(16) * Math.SQRT1_2 * 2).toBeLessThan(TABLE_HALF * 2)
    expect(onTable([{ ...addRack(assembly, at(0), 16).wheels[0], angle: Math.PI / 4 }], at(0))).toBe(true)
  })
})

describe('corrente', () => {
  const chain = (a: PlacedPart, b: PlacedPart, wheels?: [number?, number?]) =>
    tryLink(assembly, 'chain', a.id, b.id, wheels)

  /** Todo pino em cima de uma engrenagem tem de estar no meio de um vão. */
  function worstPin(a: PlacedPart, b: PlacedPart): number {
    const layout = chainLayout(a.position, a.wheels[0].teeth, b.position, b.wheels[0].teeth)!
    let worst = 0
    for (const pin of chainPins(layout, a.wheels[0].teeth, angleOf(a))) {
      for (const gear of [a, b]) {
        const { teeth, radius } = gear.wheels[0]
        if (Math.abs(dist2(pin, gear.position) - radius) > 1e-6) continue
        const phase = teeth * (angleBetween(gear.position, pin) - angleOf(gear)) - Math.PI
        worst = Math.max(worst, Math.abs(Math.atan2(Math.sin(phase), Math.cos(phase))))
      }
    }
    return worst
  }

  it.each([
    [12, 12, 8.3],
    [24, 8, 11.7],
    [8, 32, 13.1],
    [16, 24, 9.9],
  ])('%i e %i dentes: mesma direção, razão certa e pinos nos vãos', (ta, tb, distance) => {
    const a = addSpurGear(assembly, at(-6), ta)
    const b = addSpurGear(assembly, at(-6 + distance, 1.3), tb)
    attachCrank(assembly, a.id)
    expect(typeof chain(a, b)).toBe('object')
    syncMeshes(assembly)
    solve(assembly)
    expect(ratioOf(b)).toBeCloseTo(ta / tb)
    for (let i = 0; i < 20; i++) {
      applyDriverAngle(assembly, i * 0.731)
      // Logo depois de sair da roda o pino ainda está quase no raio dela.
      expect(worstPin(a, b)).toBeLessThan(0.01)
    }
  })

  it('o passo entre os elos quase não estica nas retas', () => {
    for (let d = 4; d < 14; d += 0.37) {
      const layout = chainLayout(at(0), 8, at(d), 12)
      if (!layout) continue
      const pins = chainPins(layout, 8, 0.2)
      const steps = pins.map((p, i) => dist2(p, pins[(i + 1) % pins.length]))
      expect(Math.max(...steps) / TOOTH_PITCH).toBeLessThan(1.15)
      expect(Math.min(...steps) / TOOTH_PITCH).toBeGreaterThan(0.85)
    }
  })

  it('apagar a corrente corta a transmissão', () => {
    const a = addSpurGear(assembly, at(-5), 12)
    const b = addSpurGear(assembly, at(5), 12)
    attachCrank(assembly, a.id)
    const link = chain(a, b) as PlacedPart
    solve(assembly)
    expect(ratioOf(b)).toBeCloseTo(1)
    removePart(assembly, link.id)
    solve(assembly)
    expect(ratioOf(b)).toBe(0)
  })

  it('não passa por cima de dentes engrenados, nem por dentro de outra peça', () => {
    const a = addSpurGear(assembly, at(-5), 12)
    const b = addSpurGear(assembly, at(5), 12)
    const outside = addSpurGear(assembly, at(-8.6), 12)
    expect(chain(a, b)).toBe('atravessa')
    movePart(assembly, outside.id, at(0), 0)
    expect(chain(a, b)).toBe('atravessa')
    movePart(assembly, outside.id, at(0, 8), 0)
    expect(typeof chain(a, b)).toBe('object')
    expect(isPlacementValid(assembly, outside.id, outside.wheels, at(-8.6), 0)).toBe(false)
  })

  it('num eixo duplo, vai para a roda livre e levanta a engrenagem solta', () => {
    const motor = addSpurGear(assembly, at(-5.4), 12)
    attachCrank(assembly, motor.id)
    const compound = addCompoundGear(assembly, at(0), 24, 8)
    const far = addSpurGear(assembly, at(9), 12)
    const link = chain(compound, far) as PlacedPart
    expect(link.endWheels).toEqual([1, 0])
    expect(levelOfWheel(far.wheels[0])).toBe(1)
    syncMeshes(assembly)
    solve(assembly)
    expect(ratioOf(far)).toBeCloseTo((-12 / 24) * (8 / 12))
  })

  it('obedece à roda tocada e só aceita uma corrente por roda', () => {
    const compound = addCompoundGear(assembly, at(0), 24, 8)
    const right = addSpurGear(assembly, at(9), 12)
    const left = addSpurGear(assembly, at(-9), 12)
    expect((chain(compound, right, [1, 0]) as PlacedPart).endWheels).toEqual([1, 0])
    expect((chain(compound, left, [0, 0]) as PlacedPart).endWheels).toEqual([0, 0])
    const third = addSpurGear(assembly, at(0, 9), 12)
    expect(chain(third, right)).toBe('cheia')
    expect(chain(right, compound)).toBe('repetida')
  })

  it('engrenagens encostadas e polias explicam por que não dá', () => {
    const a = addSpurGear(assembly, at(0), 12)
    const b = addSpurGear(assembly, at(3.6), 12)
    expect(chain(a, b)).toBe('perto')
    expect(chain(a, addRack(assembly, at(0, 9), 8))).toBe('semRoda')
  })
})

describe('lição da cremalheira', () => {
  it('a de 16 fecha o vão entre o motor e a cremalheira', () => {
    const motor = addSpurGear(assembly, at(-2.5, -3.2), 12)
    attachCrank(assembly, motor.id)
    const rack = addRack(assembly, at(0, 2.6), 16)
    const start = rack.position
    const gear = addSpurGear(assembly, at(9, -9), 16)
    expect(drag(gear, 0.4, -0.3).snapped).toBe(true)
    expect(Math.abs(ratioOf(rack))).toBeCloseTo(1.8)
    // Quem se acomoda são as engrenagens: a cremalheira da lição não sai do lugar.
    expect(rack.position).toEqual(start)
    expect(phaseError(gear, rack)).toBeLessThan(1e-6)
    const { min, max } = crankRange(assembly)!
    expect(max - min).toBeGreaterThan(5)
  })
})
