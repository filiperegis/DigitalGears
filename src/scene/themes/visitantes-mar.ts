import * as THREE from 'three'
import bichosUrl from '../../assets/temas/mar/visitantes-mar.bin?url'
import type { Water } from './agua'
import { Clay, type Files, noise, rod } from './kit'
import { unpack } from './recife'
import { aim, type Flyer, flyer, type Random, Visitors } from './visitantes'

/** Corpo de um bicho escaneado: comprimento 1, frente em +x, costas em +y. */
export interface Body {
  position: Float32Array
  index: number[]
}

export async function loadBodies(files: Files): Promise<Record<'whale' | 'ray', Body>> {
  const buffer = await files.binary(bichosUrl)
  const { index, start } = unpack<{ name: 'whale' | 'ray'; count: number; position: number; index: [number, number] }>(buffer)
  const bodies = index.map((one) => {
    const packed = new Int16Array(buffer, start + one.position, one.count * 4)
    const position = new Float32Array(one.count * 3)
    for (let i = 0; i < one.count; i++) for (let k = 0; k < 3; k++) position[i * 3 + k] = packed[i * 4 + k] / 32767
    return [one.name, { position, index: [...new Uint16Array(buffer, start + one.index[0], one.index[1])] }]
  })
  return Object.fromEntries(bodies)
}

export function seaVisitors(water: Water, bodies: Record<'whale' | 'ray', Body>, random?: Random) {
  return new Visitors(
    {
      baleia: flyer(whale(water, bodies.whale)),
      arraia: flyer(ray(water, bodies.ray)),
      submarino: flyer(submarine(water)),
    },
    random,
  )
}

type Point = [x: number, y: number, z: number]

/** Malha que se dobra inteira: `bend` diz para onde vai cada ponto no instante `t`. */
function flexible(
  body: Body,
  material: THREE.Material,
  color: (p: THREE.Vector3, normal: THREE.Vector3) => THREE.Color,
  bend: (p: Point, t: number) => void,
) {
  const rest = body.position
  const geometry = new THREE.BufferGeometry()
  const position = new THREE.BufferAttribute(rest.slice(), 3)
  geometry.setAttribute('position', position)
  geometry.setIndex(body.index)
  geometry.computeVertexNormals()
  const normal = geometry.getAttribute('normal')
  const colors = new Float32Array(rest.length)
  const [p, n] = [new THREE.Vector3(), new THREE.Vector3()]
  for (let i = 0; i < position.count; i++) {
    color(p.fromBufferAttribute(position, i), n.fromBufferAttribute(normal, i)).toArray(colors, i * 3)
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow = true
  mesh.frustumCulled = false
  const point: Point = [0, 0, 0]
  return {
    mesh,
    move(t: number) {
      for (let i = 0; i < position.count; i++) {
        point[0] = rest[i * 3]
        point[1] = rest[i * 3 + 1]
        point[2] = rest[i * 3 + 2]
        bend(point, t)
        position.setXYZ(i, ...point)
      }
      position.needsUpdate = true
      geometry.computeVertexNormals()
    },
  }
}

const skin = (water: Water, roughness: number) =>
  water.ripple(new THREE.MeshStandardMaterial({ vertexColors: true, roughness, side: THREE.DoubleSide }))

/** Baleia-jubarte: o corpo inteiro ondula para cima e para baixo, até a cauda. */
function whale(water: Water, body: Body): Flyer {
  const [back, belly, tint] = [new THREE.Color('#3f5868'), new THREE.Color('#dfe6e2'), new THREE.Color()]
  const { mesh, move } = flexible(
    body,
    skin(water, 0.55),
    (p, n) => {
      const spots = noise(p.x * 26, p.y * 26, p.z * 26)
      const under = THREE.MathUtils.smoothstep(-n.y * 0.8 - p.y * 3 + (spots - 0.5) * 0.5, 0.1, 0.5)
      // Nadadeiras compridas e quase brancas: é por elas que se conhece uma jubarte.
      const flipper = THREE.MathUtils.smoothstep(Math.abs(p.z), 0.1, 0.18) * THREE.MathUtils.smoothstep(p.x, -0.2, -0.05)
      const pleats = p.x > 0.05 ? 0.86 + 0.14 * Math.sin(p.z * 260) : 1
      tint.lerpColors(back, belly, Math.max(under * pleats, flipper * (0.35 + spots * 0.6)))
      return tint.multiplyScalar(0.8 + spots * 0.4)
    },
    (p, t) => {
      const behind = 0.5 - p[0]
      const wave = Math.sin(behind * 3.4 - t * 1.9)
      // As nadadeiras remam devagar, atrasadas em relação ao corpo.
      const reach = Math.max(Math.abs(p[2]) - 0.08, 0) * (p[0] > -0.2 ? 1 : 0)
      p[1] += wave * (0.006 + 0.1 * behind * behind) + reach * (0.35 * Math.sin(t * 0.95 - 0.8) - 0.12)
    },
  )
  let sway = 0
  return {
    object: mesh,
    pixels: 125,
    tail: 0.7,
    seconds: [22, 30],
    depart(_heading, _camera, random) {
      sway = random() * 6
    },
    animate(t, velocity) {
      move(t)
      aim(mesh, velocity, Math.sin(t * 0.37 + sway) * 0.22)
    },
  }
}

/** Arraia-manta: as asas batem com a ponta atrasada, como uma toalha sacudida. */
function ray(water: Water, body: Body): Flyer {
  const [back, belly, tint] = [new THREE.Color('#28384a'), new THREE.Color('#eef1ec'), new THREE.Color()]
  const { mesh, move } = flexible(
    body,
    skin(water, 0.5),
    (p, n) => {
      const blot = noise(p.x * 14, p.z * 14, 3)
      // Duas manchas claras nos ombros, o desenho que identifica cada manta.
      const [dx, dz] = [p.x - 0.2 + Math.abs(p.z) * 0.35, Math.abs(p.z) - 0.2]
      const shoulder = n.y > 0 ? THREE.MathUtils.smoothstep(0.075 - Math.hypot(dx, dz * 0.45) + (blot - 0.5) * 0.05, 0, 0.03) : 0
      return tint.lerpColors(back, belly, n.y < -0.1 ? 0.95 : shoulder * 0.8).multiplyScalar(0.8 + blot * 0.4)
    },
    (p, t) => {
      const out = Math.abs(p[2])
      const lift = Math.sin(t * 2.1 - out * 2.6 + p[0] * 0.8)
      p[1] += lift * out * out * 0.75 + 0.02 * Math.sin(t * 2.1 + 1.4)
      // A asa erguida cobre menos largura: o comprimento dela não estica.
      p[2] *= 1 - 0.16 * lift * lift * out
      if (p[0] < -0.2) p[1] += Math.sin(t * 1.4 + p[0] * 8) * (-0.2 - p[0]) * 0.12
    },
  )
  let way = 1
  return {
    object: mesh,
    pixels: 82,
    tail: 0.7,
    seconds: [15, 22],
    depart(_heading, _camera, random) {
      way = random() < 0.5 ? -1 : 1
    },
    animate(t, velocity) {
      move(t)
      aim(mesh, velocity, way * 0.25 * Math.sin(t * 0.5))
    },
  }
}

/** Minissubmarino de pesquisa: amarelo, de cúpula redonda, soltando bolhas. */
function submarine(water: Water): Flyer {
  const [yellow, dark, steel, red] = ['#f6b911', '#2b3640', '#9fb0bb', '#d23b28']
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const hull = new Clay()
    .add(new THREE.CylinderGeometry(1, 1, 1.8, 32), yellow, { at: [-0.15, 0, 0], turn: [0, 0, Math.PI / 2] })
    .add(new THREE.SphereGeometry(1, 32, 20), yellow, { at: [-1.05, 0, 0], scale: [1.15, 1, 1] })
    .add(new THREE.CircleGeometry(0.94, 32), '#35434e', { at: [0.76, 0, 0], turn: [0, Math.PI / 2, 0] })
    .add(new THREE.ConeGeometry(0.86, 1.5, 24), yellow, { at: [-2.45, 0, 0], turn: [0, 0, Math.PI / 2] })
    .add(new THREE.TorusGeometry(1.0, 0.09, 10, 36), dark, { at: [0.75, 0, 0], turn: [0, Math.PI / 2, 0] })
    .add(new THREE.TorusGeometry(1.0, 0.05, 8, 36), red, { at: [-0.7, 0, 0], turn: [0, Math.PI / 2, 0] })
    // Torre, escotilha e periscópio.
    .add(new THREE.CapsuleGeometry(0.42, 0.55, 8, 20), yellow, { at: [-0.35, 1.05, 0], scale: [1.35, 1, 0.85] })
    .add(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 20), dark, { at: [-0.35, 1.72, 0], scale: [1.3, 1, 0.85] })
    .add(new THREE.BoxGeometry(0.24, 0.12, 0.12), dark, { at: [-0.02, 2.4, 0] })
  rod(hull, v(-0.12, 1.6, 0), v(-0.12, 2.4, 0), 0.055, steel)
  for (const side of [-1, 1]) {
    // Esquis, motores laterais, lemes e vigias.
    rod(hull, v(1.0, -1.35, side * 0.7), v(-1.5, -1.35, side * 0.7), 0.1, dark)
    rod(hull, v(0.6, -1.3, side * 0.7), v(0.5, -0.7, side * 0.6), 0.06, dark)
    rod(hull, v(-1.0, -1.3, side * 0.7), v(-0.9, -0.7, side * 0.6), 0.06, dark)
    rod(hull, v(-1.55, 0, side * 1.15), v(-0.75, 0, side * 1.15), 0.24, steel)
    hull
      .add(new THREE.BoxGeometry(0.7, 0.08, 0.75), red, { at: [-2.6, 0, side * 0.75] })
      .add(new THREE.BoxGeometry(0.7, 0.75, 0.08), red, { at: [-2.6, side * 0.75, 0] })
      .add(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), dark, { at: [0.15, 0.32, side * 0.93], turn: [Math.PI / 2, 0, 0] })
      .add(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), dark, { at: [-1.2, 0.32, side * 0.86], turn: [Math.PI / 2, 0, 0] })
      .add(new THREE.CylinderGeometry(0.17, 0.12, 0.24, 16), dark, { at: [1.35, -0.72, side * 0.62], turn: [0, 0, -Math.PI / 2] })
  }
  // Quem pilota, visto pela cúpula.
  hull
    .add(new THREE.SphereGeometry(0.27, 16, 12), '#d9a07a', { at: [1.12, 0.26, 0] })
    .add(new THREE.SphereGeometry(0.29, 16, 8, 0, Math.PI * 2, 0, 1.3), red, { at: [1.1, 0.32, 0] })
    .add(new THREE.CapsuleGeometry(0.3, 0.3, 6, 14), '#2f6db5', { at: [1.08, -0.24, 0] })
  const body = new THREE.Mesh(
    hull.geometry(),
    water.ripple(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32 })),
  )
  body.castShadow = true

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.97, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(-Math.PI / 2),
    new THREE.MeshStandardMaterial({
      color: 0xbfeaf2,
      roughness: 0.05,
      metalness: 0.4,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      envMapIntensity: 2,
    }),
  )
  dome.position.x = 0.76
  const lamps = new THREE.Mesh(
    new Clay()
      .add(new THREE.SphereGeometry(0.13, 12, 8), '#fff6cf', { at: [1.46, -0.72, 0.62] })
      .add(new THREE.SphereGeometry(0.13, 12, 8), '#fff6cf', { at: [1.46, -0.72, -0.62] })
      .geometry(),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4 }),
  )
  const propeller = new THREE.Mesh(
    new Clay()
      .add(new THREE.BoxGeometry(0.08, 1.5, 0.26), steel, { turn: [0, 0.5, 0] })
      .add(new THREE.BoxGeometry(0.08, 0.26, 1.5), steel, { turn: [0, 0, 0.5] })
      .add(new THREE.SphereGeometry(0.16, 12, 8), dark)
      .geometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }),
  )
  propeller.position.x = -3.25

  const bubbles = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xe8ffff, roughness: 0.05, transparent: true, opacity: 0.42, depthWrite: false }),
    18,
  )
  bubbles.frustumCulled = false
  const object = new THREE.Group()
  object.add(body, dome, lamps, propeller, bubbles)
  const bubble = new THREE.Matrix4()
  return {
    object,
    pixels: 12.5,
    tail: 9,
    seconds: [17, 25],
    animate(t, velocity) {
      aim(object, velocity, Math.sin(t * 0.8) * 0.08)
      propeller.rotation.x = t * 9
      for (let i = 0; i < bubbles.count; i++) {
        const age = (t * 0.32 + i / bubbles.count) % 1
        const size = (0.09 + ((i * 7) % 5) * 0.035) * Math.min(age * 6, 1) * (1 - age ** 4)
        bubble.makeScale(size, size, size)
        bubble.setPosition(-3.4 - age * 6, age * age * 4.5 + Math.sin(t * 3 + i) * 0.12, Math.sin(i * 2.4) * 0.4 * (0.4 + age))
        bubbles.setMatrixAt(i, bubble)
      }
      bubbles.instanceMatrix.needsUpdate = true
    },
  }
}
