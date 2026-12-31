import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import { TABLE_HALF } from '../../../config'
import { CameraRig } from '../../CameraRig'
import { seeded, type Stage } from '../kit'
import {
  MAX_WAIT,
  MIN_WAIT,
  Visitors,
  along,
  nextVisitor,
  nextWait,
  onScreen,
  planFlight,
  type VisitorId,
} from '../visitantes'

const DEG = Math.PI / 180

function stageAt(distance: number, polar: number, azimuth = 0, ceiling = 2, size = [1133, 690]): Stage & { rig: CameraRig } {
  const rig = new CameraRig()
  rig.setViewport(size[0], size[1])
  rig.setInsets({ top: 0, right: 80, bottom: 60, left: 80 })
  rig.goTo({ x: 0, z: 0, azimuth: azimuth * DEG, polar: polar * DEG, distance }, false)
  return { rig, camera: rig.camera, ceiling: () => ceiling }
}

const VIEWS: Array<[string, Stage]> = [
  ['máquina enquadrada', stageAt(27, 38)],
  ['mesa inteira', stageAt(50, 38)],
  ['de cima', stageAt(40, 3, 70)],
  ['baixa', stageAt(55, 74, 200)],
  ['de perto', stageAt(12, 30, -50)],
  ['celular deitado', stageAt(45, 38, 20, 2, [740, 360])],
  ['celular deitado, câmera baixa', stageAt(45, 76, 20, 2, [740, 360])],
  ['tela em pé', stageAt(60, 38, 0, 2, [744, 1060])],
]

describe('quando passa um visitante', () => {
  it('é raro e sem ritmo', () => {
    const random = seeded(7)
    const waits = Array.from({ length: 4000 }, () => nextWait(random) / 60)
    const mean = waits.reduce((a, b) => a + b) / waits.length
    const spread = Math.sqrt(waits.reduce((sum, w) => sum + (w - mean) ** 2, 0) / waits.length)
    expect(Math.min(...waits)).toBeGreaterThanOrEqual(MIN_WAIT / 60)
    expect(Math.max(...waits)).toBeLessThanOrEqual(MAX_WAIT / 60)
    expect(mean).toBeGreaterThan(9)
    expect(mean).toBeLessThan(12)
    expect(spread).toBeGreaterThan(5)
  })

  it('os três aparecem e repetir é incomum', () => {
    const random = seeded(3)
    const seen: Record<VisitorId, number> = { cometa: 0, sputnik: 0, astronauta: 0 }
    let last: VisitorId | null = null
    let repeats = 0
    for (let i = 0; i < 3000; i++) {
      const next = nextVisitor(last, random)
      if (next === last) repeats++
      seen[next]++
      last = next
    }
    for (const count of Object.values(seen)) expect(count).toBeGreaterThan(800)
    expect(repeats).toBeGreaterThan(0)
    expect(repeats).toBeLessThan(450)
  })
})

describe('por onde passa', () => {
  it.each(VIEWS)('%s: entra e sai fora da tela, por cima da mesa e das peças', (_name, stage) => {
    const random = seeded(11)
    const flights = Array.from({ length: 200 }, () => planFlight(stage, random)).filter((f) => f !== null)
    // Um voo que não daria certo é adiado, mas isso tem de ser exceção.
    expect(flights.length).toBeGreaterThan(180)
    for (const flight of flights) {
      expect(onScreen(stage.camera, flight.top)).toBe(true)
      expect(Math.abs(flight.top.x)).toBeLessThan(TABLE_HALF * 3)
      expect(onScreen(stage.camera, along(flight, flight.start))).toBe(false)
      expect(onScreen(stage.camera, along(flight, flight.end))).toBe(false)
      for (let s = flight.start; s < flight.end; s += 0.5) {
        const p = along(flight, s)
        if (Math.max(Math.abs(p.x), Math.abs(p.z)) < TABLE_HALF) expect(p.y).toBeGreaterThan(stage.ceiling())
      }
    }
  })

  it('espera quando não há altura entre as peças e a câmera', () => {
    expect(planFlight(stageAt(10, 60, 0, 8), seeded(1))).toBeNull()
  })
})

describe('Visitors', () => {
  const visible = (visitors: Visitors) => visitors.group.children.filter((c) => c.visible)

  it('em dez horas, passa um de cada vez, com muito sossego entre eles', () => {
    const visitors = new Visitors(seeded(5))
    const stage = stageAt(30, 38)
    let quiet = 0
    let before: VisitorId | null = null
    const gaps: number[] = []
    const lengths: number[] = []
    let length = 0
    let wrong = 0
    for (let time = 0; time < 36000; time += 0.1) {
      visitors.update(time, stage)
      const now = visitors.flying
      if (now) length += 0.1
      else quiet += 0.1
      if (now && !before) {
        gaps.push(quiet)
        quiet = 0
      }
      if (!now && before) {
        lengths.push(length)
        length = 0
      }
      if (time > 1 && visible(visitors).length !== (now ? 1 : 0)) wrong++
      before = now
    }
    expect(wrong).toBe(0)
    expect(gaps.length).toBeGreaterThan(30)
    expect(gaps.length).toBeLessThan(90)
    expect(Math.min(...gaps)).toBeGreaterThan(MIN_WAIT - 1)
    expect(Math.max(...lengths)).toBeLessThan(45)
    expect(Math.min(...lengths)).toBeGreaterThan(5)
  })

  it('o tempo com o app fechado não conta', () => {
    const visitors = new Visitors(seeded(5))
    const stage = stageAt(30, 38)
    visitors.update(0, stage)
    visitors.update(100000, stage)
    expect(visitors.flying).toBeNull()
  })

  it('continua pequeno mesmo com a câmera chegando perto, e sempre vai embora', () => {
    const stage = stageAt(50, 38)
    const visitors = new Visitors(seeded(8))
    visitors.update(0, stage)
    expect(visitors.send('astronauta', stage)).toBe(true)
    let time = 0
    while (visitors.flying && time < 200) {
      time += 0.05
      // Alguém persegue o visitante com a câmera o tempo todo.
      const [astronaut] = visible(visitors)
      if (astronaut) {
        const { x, z } = astronaut.position
        stage.rig.goTo({ x, z, azimuth: time, polar: 45 * DEG, distance: 14 }, false)
      }
      visitors.update(time, stage)
      if (astronaut) {
        const away = stage.camera.position.distanceTo(astronaut.position)
        const pixels = (astronaut.scale.x * 3.6 * 690) / (2 * away * Math.tan((45 / 2) * DEG))
        expect(pixels).toBeLessThan(80)
      }
    }
    expect(time).toBeLessThan(90)
    expect(visible(visitors)).toHaveLength(0)
  })

  it('não projeta nada diferente de números', () => {
    const stage = stageAt(30, 38)
    for (const id of ['cometa', 'sputnik', 'astronauta'] as const) {
      const visitors = new Visitors(seeded(2))
      visitors.send(id, stage)
      for (let t = 0; t < 5; t += 0.1) visitors.update(t, stage)
      const { position, quaternion, scale } = visible(visitors)[0]
      expect([...position, ...quaternion.toArray(), ...scale].every(Number.isFinite)).toBe(true)
      expect(new THREE.Box3().setFromObject(visible(visitors)[0]).isEmpty()).toBe(false)
    }
  })
})
