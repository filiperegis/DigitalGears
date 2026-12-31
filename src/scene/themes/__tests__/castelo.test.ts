import * as THREE from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import arvoresUrl from '../../../assets/temas/castelo/arvores.bin?url'
import { WATER } from '../fosso'
import { seeded } from '../kit'
import { type March, Meadow, planMarch } from '../legiao'
import { Relief, type Trunk } from '../vale'
import { onScreen } from '../visitantes'
import { castleVisitors } from '../visitantes-castelo'
import { disk, stageAt } from './apoio'

let relief: Relief
let trunks: Trunk[]
let meadow: Meadow

beforeAll(async () => {
  relief = await Relief.load(disk)
  const data = new Int16Array(await disk.binary(arvoresUrl))
  trunks = Array.from({ length: data.length / 7 }, (_, i) => ({
    x: data[i * 7] / 50,
    z: data[i * 7 + 2] / 50,
    height: data[i * 7 + 3] / 100,
  }))
  meadow = new Meadow(relief, trunks)
})

const at = (march: March, s: number) => march.at.clone().addScaledVector(march.heading, s)

describe('por onde a tropa marcha', () => {
  const views = [0, 45, 90, 135, 180, 225, 270, 315].flatMap((azimuth) => [
    stageAt(60, 55, azimuth),
    stageAt(55, 72, azimuth),
    stageAt(90, 60, azimuth),
  ])

  it('quase sempre há caminho quando o vale aparece na tela', () => {
    const found = views.filter((stage, i) => planMarch(meadow, stage.camera, seeded(i + 1)))
    expect(found.length).toBeGreaterThan(views.length * 0.9)
  })

  it('não invade o castelo, não molha os pés e não bate em árvore', () => {
    const near = trunks.filter(({ x, z }) => Math.hypot(x, z) < 190)
    views.forEach((stage, i) => {
      const march = planMarch(meadow, stage.camera, seeded(i + 1))
      if (!march) return
      for (let s = march.start; s <= march.end; s++) {
        const p = at(march, s)
        expect(Math.max(Math.abs(p.x), Math.abs(p.y))).toBeGreaterThan(26)
        expect(relief.heightAt(p.x, p.y)).toBeGreaterThan(WATER)
        for (const tree of near) if (Math.hypot(tree.x - p.x, tree.z - p.y) < 1.2) throw new Error(`árvore em ${p.toArray()}`)
      }
    })
  })

  it('surge e some fora da tela ou lá longe', () => {
    views.forEach((stage, i) => {
      const march = planMarch(meadow, stage.camera, seeded(i + 1))
      if (!march) return
      for (const s of [march.start, march.end]) {
        const p = at(march, s)
        const point = new THREE.Vector3(p.x, relief.heightAt(p.x, p.y) + 1, p.y)
        expect(!onScreen(stage.camera, point) || point.distanceTo(stage.camera.position) > 95).toBe(true)
      }
    })
  })

  it('perto demais da mesa não há caminho, e quem vem é o dragão', () => {
    const stage = stageAt(14, 38)
    expect(planMarch(meadow, stage.camera, seeded(1))).toBeNull()
    const visitors = castleVisitors(relief, trunks, seeded(3))
    const seen = new Set<string>()
    for (let time = 0; time < 9000; time += 0.1) {
      visitors.update(time, stage)
      if (visitors.passing) seen.add(visitors.passing)
    }
    expect([...seen]).toEqual(['dragao'])
  })
})

describe('visitantes do castelo', () => {
  it.each(['dragao', 'legiao'] as const)('%s: passa, vai embora e só mexe com números', (id) => {
    const stage = stageAt(60, 60, 200)
    const visitors = castleVisitors(relief, trunks, seeded(6))
    visitors.update(0, stage)
    expect(visitors.send(id, stage)).toBe(true)
    let time = 0
    while (visitors.passing && time < 120) {
      visitors.update((time += 0.05), stage)
      if (Math.round(time * 20) % 40) continue
      visitors.group.traverseVisible((child) => {
        if (!(child instanceof THREE.Mesh)) return
        const numbers = child instanceof THREE.InstancedMesh ? child.instanceMatrix.array : child.geometry.getAttribute('position').array
        if (![...numbers, ...child.matrix.elements].every(Number.isFinite)) throw new Error(`${id}: NaN em ${time}`)
      })
    }
    expect(time).toBeGreaterThan(6)
    expect(time).toBeLessThan(90)
    expect(visitors.group.children.some((child) => child.visible)).toBe(false)
  })
})
