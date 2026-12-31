import { readFileSync } from 'node:fs'
import * as THREE from 'three'
import { CameraRig } from '../../CameraRig'
import type { Files, Stage } from '../kit'

const DEG = Math.PI / 180

/** Uma câmera parada, como a do app, para testar o que se vê dela. */
export function stageAt(distance: number, polar: number, azimuth = 0, ceiling = 2, size = [1133, 690]): Stage & { rig: CameraRig } {
  const rig = new CameraRig()
  rig.setViewport(size[0], size[1])
  rig.setInsets({ top: 0, right: 80, bottom: 60, left: 80 })
  rig.goTo({ x: 0, z: 0, azimuth: azimuth * DEG, polar: polar * DEG, distance }, false)
  return { rig, camera: rig.camera, ceiling: () => ceiling }
}

/** Lê os dados do disco e finge as fotos, que só existem no navegador. */
export const disk = {
  photo: () => new THREE.Texture(),
  binary: async (url: string) => {
    const { buffer, byteOffset, byteLength } = readFileSync(url.replace(/^.*(?=src\/assets)/, '').replace(/\?.*$/, ''))
    return buffer.slice(byteOffset, byteOffset + byteLength)
  },
} as unknown as Files
