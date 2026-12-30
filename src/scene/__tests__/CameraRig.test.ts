import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import { TABLE_HALF } from '../../config'
import { CameraRig } from '../CameraRig'

const IPAD = { width: 1133, height: 690 }
const INSETS = { top: 0, right: 78, bottom: 66, left: 78 }

function rigOn(size = IPAD, insets = INSETS) {
  const rig = new CameraRig()
  rig.setViewport(size.width, size.height)
  rig.setInsets(insets)
  return rig
}

function square(x: number, z: number, half: number) {
  return [-half, half].flatMap((dx) => [-half, half].map((dz) => new THREE.Vector3(x + dx, 0, z + dz)))
}

describe('enquadramento', () => {
  it('põe o alvo no centro da área livre, e não no do canvas', () => {
    const rig = rigOn()
    const center = rig.toScreen(new THREE.Vector3(0, 0, 0))
    expect(center.x).toBeCloseTo(IPAD.width / 2, 3)
    expect(center.y).toBeCloseTo((IPAD.height - INSETS.bottom) / 2, 3)
  })

  it.each([
    ['deitado', IPAD, INSETS],
    ['em pé', { width: 744, height: 1060 }, { top: 0, right: 0, bottom: 150, left: 78 }],
  ])('mesa inteira cabe fora dos controles e fica centralizada: %s', (_, size, insets) => {
    const rig = rigOn(size, insets)
    rig.orbit(300, 80)
    const table = square(0, 0, TABLE_HALF)
    rig.goTo(rig.viewFitting(table), false)
    expect(rig.sees(table)).toBe(true)

    const xs = table.map((p) => rig.toScreen(p).x)
    const ys = table.map((p) => rig.toScreen(p).y)
    const free = rig.freeCenter()
    expect((Math.min(...xs) + Math.max(...xs)) / 2).toBeCloseTo(free.x, 0)
    expect((Math.min(...ys) + Math.max(...ys)) / 2).toBeCloseTo(free.y, 0)
  })

  it('enquadra também uma máquina no canto da mesa', () => {
    const rig = rigOn()
    const corner = square(8, -8, 3)
    rig.goTo(rig.viewFitting(corner), false)
    expect(rig.sees(corner)).toBe(true)
  })

  it('calcular um enquadramento não mexe na vista atual', () => {
    const rig = rigOn()
    const before = rig.getView()
    rig.viewFitting(square(3, 3, 2))
    expect(rig.getView()).toEqual(before)
  })

  it('a animação chega ao destino pelo giro mais curto', () => {
    const rig = rigOn()
    const home = rig.getView()
    rig.goTo({ ...home, azimuth: Math.PI * 1.9 }, false)
    rig.goTo(home)
    rig.update(0.01)
    expect(Math.abs(rig.getView().azimuth)).toBeLessThan(Math.PI)
    for (let i = 0; i < 60; i++) rig.update(1 / 60)
    expect(rig.getView()).toEqual(home)
  })
})

describe('dois dedos', () => {
  it('o ponto da mesa sob os dedos acompanha os dedos ao arrastar, aproximar e girar', () => {
    const rig = rigOn()
    const from = { x: 480, y: 300 }
    const to = { x: 560, y: 350 }
    const grabbed = rig.pointAtHeight(from)!
    rig.transformAt(from, to, 1.4, 0.5)
    const now = rig.toScreen(grabbed)
    expect(now.x).toBeCloseTo(to.x, 3)
    expect(now.y).toBeCloseTo(to.y, 3)
  })

  it('girar os dedos no sentido horário gira a mesa no sentido horário', () => {
    const rig = rigOn()
    const center = rig.freeCenter()
    const right = rig.pointAtHeight({ x: center.x + 200, y: center.y })!
    rig.transformAt(center, center, 1, 0.3)
    // Na tela o y cresce para baixo: horário leva o ponto da direita para baixo.
    expect(rig.toScreen(right).y).toBeGreaterThan(center.y + 20)
  })

  it('o centro da tela nunca sai da mesa', () => {
    const rig = rigOn()
    for (let i = 0; i < 50; i++) rig.pan({ x: 200, y: 200 }, { x: 900, y: 600 })
    const { x, z } = rig.getView()
    expect(Math.max(Math.abs(x), Math.abs(z))).toBeLessThanOrEqual(TABLE_HALF)
  })
})

describe('inércia', () => {
  it('encostar o dedo para o giro na hora', () => {
    const rig = rigOn()
    rig.fling(800, 0)
    rig.update(1 / 60)
    const moving = rig.getView().azimuth
    expect(moving).not.toBe(0)
    rig.stop()
    rig.update(1 / 60)
    expect(rig.getView().azimuth).toBe(moving)
  })
})
