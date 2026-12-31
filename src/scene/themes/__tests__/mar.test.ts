import * as THREE from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import { Water } from '../agua'
import { ringOf, seeded, TABLE_EDGE } from '../kit'
import { fish, type Shoal } from '../peixes'
import { loadShapes, reef, type Reef } from '../recife'
import { onScreen } from '../visitantes'
import { loadBodies, seaVisitors } from '../visitantes-mar'
import { disk, stageAt } from './apoio'

const water = new Water(disk)

describe('recife', () => {
  let made: Reef
  beforeAll(async () => {
    const heaps = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      return { x: Math.cos(angle) * 27, z: Math.sin(angle) * 27, wide: 3.4 }
    })
    made = reef(await loadShapes(disk), water, disk, () => -9.3, heaps)
  })

  it('nada chega à altura da mesa, e nada entra no templo', () => {
    let points = 0
    for (const slice of made.solid) {
      slice.updateWorldMatrix(true, true)
      slice.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return
        const position = child.geometry.getAttribute('position')
        const p = new THREE.Vector3()
        for (let i = 0; i < position.count; i++) {
          p.fromBufferAttribute(position, i).applyMatrix4(child.matrixWorld)
          points++
          if (p.y > -1.5) throw new Error(`coral alto demais em ${p.toArray()}`)
          if (Math.max(Math.abs(p.x), Math.abs(p.z)) < TABLE_EDGE - 1.5) throw new Error(`coral no templo em ${p.toArray()}`)
        }
      })
    }
    expect(points).toBeGreaterThan(50000)
  })

  it('de longe, cada fatia usa a versão leve', () => {
    for (const slice of made.solid as THREE.LOD[]) {
      const [near, far] = slice.levels.map(({ object }) => (object as THREE.Mesh).geometry.index!.count)
      expect(far).toBeLessThan(near * 0.6)
    }
  })
})

describe('peixes', () => {
  let shoals: Shoal[]
  beforeAll(async () => {
    shoals = await fish(water, disk)
  })

  it('nadam sempre em volta da mesa e abaixo dela', () => {
    const [matrix, p] = [new THREE.Matrix4(), new THREE.Vector3()]
    expect(shoals).toHaveLength(6)
    for (let time = 0; time < 400; time += 1.7) {
      for (const { mesh, swim } of shoals) {
        swim(time)
        for (let i = 0; i < mesh.count; i++) {
          mesh.getMatrixAt(i, matrix)
          p.setFromMatrixPosition(matrix)
          expect(p.y).toBeLessThan(-1)
          expect(p.y).toBeGreaterThan(-8.5)
          expect(ringOf(p.x, p.z)).toBeGreaterThan(TABLE_EDGE + 2)
        }
      }
    }
  })
})

describe('visitantes do mar', () => {
  it.each(['baleia', 'arraia', 'submarino'] as const)('%s: entra e sai fora da tela, pequeno', async (id) => {
    const visitors = seaVisitors(water, await loadBodies(disk), seeded(4))
    const stage = stageAt(50, 38)
    visitors.update(0, stage)
    expect(visitors.send(id, stage)).toBe(true)
    const object = visitors.group.children.find((child) => child.visible)!
    expect(onScreen(stage.camera, object.position)).toBe(false)

    let [time, seen, widest] = [0, 0, 0]
    const corner = new THREE.Vector3()
    while (visitors.passing && time < 90) {
      visitors.update((time += 0.05), stage)
      if (!object.visible || !onScreen(stage.camera, object.position)) continue
      seen += 0.05
      if (Math.round(time * 20) % 20) continue
      const box = new THREE.Box3().setFromObject(object, true)
      const xs = [box.min.x, box.max.x].flatMap((x) =>
        [box.min.z, box.max.z].map((z) => stage.rig.toScreen(corner.set(x, object.position.y, z)).x),
      )
      widest = Math.max(widest, Math.max(...xs) - Math.min(...xs))
    }
    expect(visitors.passing).toBeNull()
    expect(seen).toBeGreaterThan(8)
    expect(seen).toBeLessThan(40)
    expect(widest).toBeGreaterThan(40)
    expect(widest).toBeLessThan(230)
  })
})
