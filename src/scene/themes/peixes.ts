import * as THREE from 'three'
import peixesFoto from '../../assets/temas/mar/peixes.webp'
import peixesUrl from '../../assets/temas/mar/peixes.bin?url'
import type { Water } from './agua'
import { type Files, onRing, seeded } from './kit'

/**
 * Peixes de verdade: a pele é a foto de um peixe de cada espécie e o volume vem do
 * contorno dele. Em `peixes.bin` há uma grade de espessuras por espécie.
 */
const [COLUMNS, ROWS] = [29, 17]
/** Largura dividida pela altura do quadro de cada peixe na foto. */
const FRAME = 496 / 304

interface School {
  /** Lugar da espécie na foto: coluna e fileira, de cima para baixo. */
  cell: [number, number]
  /** Espessura do corpo, em comprimentos do quadro. */
  thick: number
  size: number
  count: number
  /** Volta que o cardume dá na mesa: anel, altura e velocidade (o sinal é o sentido). */
  ring: number
  y: number
  speed: number
  start: number
  /** Quanto o cardume se espalha: ao longo da volta (rad), para os lados e na altura. */
  spread: [number, number, number]
}

const SCHOOLS: School[] = [
  { cell: [0, 0], thick: 0.17, size: 1.5, count: 9, ring: 21.6, y: -4.6, speed: 0.045, start: 1.0, spread: [0.5, 1.6, 1.6] },
  { cell: [1, 0], thick: 0.13, size: 2.0, count: 10, ring: 22.6, y: -3.4, speed: -0.06, start: 4.0, spread: [0.6, 2.2, 1.6] },
  { cell: [0, 1], thick: 0.13, size: 2.9, count: 3, ring: 25.5, y: -3.6, speed: 0.032, start: 2.6, spread: [0.5, 2.2, 1.2] },
  { cell: [1, 1], thick: 0.1, size: 2.2, count: 6, ring: 21.4, y: -3.0, speed: 0.05, start: 5.4, spread: [0.35, 1.6, 1.4] },
  { cell: [0, 2], thick: 0.13, size: 2.2, count: 9, ring: 26.5, y: -3.2, speed: -0.045, start: 0.2, spread: [0.5, 2.6, 1.6] },
  { cell: [1, 2], thick: 0.15, size: 1.8, count: 26, ring: 24, y: -4.2, speed: 0.075, start: 3.2, spread: [0.75, 2.6, 2.0] },
]

/** Corpo cheio no meio e fino nas nadadeiras: duas faces coladas pelo contorno. */
export function fishGeometry(thickness: Uint8Array, cell: [number, number], thick: number): THREE.BufferGeometry {
  const position: number[] = []
  const uv: number[] = []
  const index: number[] = []
  // Os quadros da foto têm 512 × 320, com 8 de folga; a grade cobre só o miolo.
  const [u0, v0] = [(cell[0] * 512 + 8) / 1024, 1 - (cell[1] * 320 + 8) / 960]
  for (const side of [1, -1]) {
    const first = position.length / 3
    for (let row = 0; row < ROWS; row++) {
      for (let column = 0; column < COLUMNS; column++) {
        const [x, y] = [column / (COLUMNS - 1), row / (ROWS - 1)]
        position.push(x - 0.5, (0.5 - y) / FRAME, ((side * thickness[row * COLUMNS + column]) / 255) * thick * 0.5)
        uv.push(u0 + (x * 496) / 1024, v0 - (y * 304) / 960)
        if (row > 0 && column > 0) {
          const k = first + row * COLUMNS + column
          const [a, b, c, d] = [k - COLUMNS - 1, k - COLUMNS, k - 1, k]
          if (side > 0) index.push(a, c, b, b, c, d)
          else index.push(a, b, c, b, d, c)
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

export interface Shoal {
  mesh: THREE.InstancedMesh
  swim(time: number): void
}

/** Cardumes que dão voltas na mesa, sempre abaixo do tampo e fora dele. */
export async function fish(water: Water, files: Files): Promise<Shoal[]> {
  const skin = files.photo(peixesFoto)
  const grid = new Uint8Array(await files.binary(peixesUrl))
  const material = water.material(
    /* glsl */ `
      attribute vec2 beat;
      uniform float time;
      varying vec3 place;
      varying vec3 slope;
      varying vec2 at;
      void main() {
        at = uv;
        vec3 p = position;
        // A onda nasce na cabeça e cresce até a cauda.
        float back = 0.5 - p.x;
        float reach = 0.012 + 0.085 * back * back;
        float phase = back * 5.0 - time * beat.x + beat.y;
        p.z += sin(phase) * reach;
        vec3 n = normal;
        n.x += n.z * cos(phase) * reach * 5.0;
        vec4 world = instanceMatrix * vec4(p, 1.0);
        place = world.xyz;
        slope = mat3(instanceMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    /* glsl */ `
      uniform sampler2D skin;
      varying vec3 place;
      varying vec3 slope;
      varying vec2 at;
      void main() {
        vec4 c = texture2D(skin, at);
        float cover = clamp((c.a - 0.4) / max(fwidth(c.a), 0.06) + 0.5, 0.0, 1.0);
        if (cover < 0.05) discard;
        vec3 n = normalize(slope);
        // Escama espalha a luz de cima para os flancos; sem isto o lado fica preto.
        vec3 lit = normalize(n + vec3(0.0, 0.75, 0.0));
        // A foto foi tirada com flash; na água, a mesma cor é mais discreta.
        vec3 scales = mix(vec3(dot(c.rgb, vec3(0.3, 0.5, 0.2))), c.rgb, 0.78) * 0.9;
        vec3 color = shine(scales, place, lit, 1.0);
        vec3 half_ = normalize(SUN + normalize(cameraPosition - place));
        color += vec3(0.75, 0.9, 0.9) * pow(max(dot(n, half_), 0.0), 26.0) * 0.28;
        gl_FragColor = vec4(color, cover);
        #include <colorspace_fragment>
      }`,
    { skin: { value: skin } },
    {
      alphaToCoverage: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    },
  )
  const random = seeded(53)
  return SCHOOLS.map((school) => {
    const kind = school.cell[1] * 2 + school.cell[0]
    const size = COLUMNS * ROWS
    const geometry = fishGeometry(grid.subarray(kind * size, (kind + 1) * size), school.cell, school.thick)
    const mesh = new THREE.InstancedMesh(geometry, material, school.count)
    mesh.frustumCulled = false
    const [long, wide, tall] = school.spread
    const each = Array.from({ length: school.count }, () => ({
      lag: (random() - 0.5) * long,
      out: (random() - 0.5) * 2 * wide,
      up: (random() - 0.5) * tall,
      size: school.size * (0.82 + random() * 0.36),
      phase: random() * 7,
    }))
    const beat = new Float32Array(each.flatMap((one) => [7 + random() * 3, one.phase]))
    geometry.setAttribute('beat', new THREE.InstancedBufferAttribute(beat, 2))
    const dummy = new THREE.Object3D()
    dummy.rotation.order = 'YZX'
    const way = Math.sign(school.speed)
    const at = (one: (typeof each)[number], time: number) => {
      const angle = school.start + one.lag + time * school.speed + Math.sin(time * 0.21 + one.phase) * 0.05
      const s = Math.max(school.ring + one.out + Math.sin(time * 0.17 + one.phase * 2) * 0.9, 20.2)
      return { ...onRing(s, angle), y: school.y + one.up + Math.sin(time * 0.4 + one.phase) * 0.35 }
    }
    const swim = (time: number) => {
      each.forEach((one, i) => {
        const here = at(one, time)
        const soon = at(one, time + 0.5)
        dummy.position.set(here.x, here.y, here.z)
        const run = Math.hypot(soon.x - here.x, soon.z - here.z)
        dummy.rotation.set(0, Math.atan2(-(soon.z - here.z), soon.x - here.x), Math.atan2(soon.y - here.y, run) * 0.7)
        // Inclina um pouco para dentro da curva, mostrando o flanco para quem olha de cima.
        dummy.rotation.x = way * 0.28 + Math.sin(time * 0.33 + one.phase) * 0.16
        dummy.scale.setScalar(one.size)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
    }
    swim(0)
    return { mesh, swim }
  })
}
