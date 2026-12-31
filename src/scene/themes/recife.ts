import * as THREE from 'three'
import crostaUrl from '../../assets/temas/mar/crosta.webp'
import gorgoniaUrl from '../../assets/temas/mar/gorgonia.webp'
import recifeUrl from '../../assets/temas/mar/recife.bin?url'
import type { Water } from './agua'
import { type Files, onRing, ringOf, seeded } from './kit'

/** Uma forma escaneada: cada vértice traz posição, normal, abertura para o céu e cor. */
interface Shape {
  count: number
  position: Int16Array
  /** x, y, z da normal; o quarto valor é a abertura, sem sinal. */
  normal: Int8Array
  open: Uint8Array
  color: Uint8Array
  near: Uint16Array
  far: Uint16Array
  size: [number, number, number]
}

interface Entry {
  name: string
  count: number
  position: number
  normal: number
  color: number
  near: [number, number]
  far: [number, number]
  size: [number, number, number]
}

/** Lê um pacote de malhas: tamanho do índice, índice em JSON e os dados. */
export function unpack<T>(buffer: ArrayBuffer): { index: T[]; start: number } {
  const length = new DataView(buffer).getUint32(0, true)
  return { index: JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length))), start: 4 + length }
}

export async function loadShapes(files: Files): Promise<Map<string, Shape>> {
  const buffer = await files.binary(recifeUrl)
  const { index, start } = unpack<Entry>(buffer)
  return new Map(
    index.map((one) => [
      one.name,
      {
        count: one.count,
        position: new Int16Array(buffer, start + one.position, one.count * 4),
        normal: new Int8Array(buffer, start + one.normal, one.count * 4),
        open: new Uint8Array(buffer, start + one.normal, one.count * 4),
        color: new Uint8Array(buffer, start + one.color, one.count * 4),
        near: new Uint16Array(buffer, start + one.near[0], one.near[1]),
        far: new Uint16Array(buffer, start + one.far[0], one.far[1]),
        size: one.size,
      },
    ]),
  )
}

/** Cores de coral vivo: o corpo e as pontas, que são a parte que cresce. */
type Paint = [body: string, tip: string]

const CORALS: Array<{ shape: string; size: [number, number]; paints: Paint[]; weight: number }> = [
  { shape: 'c093', size: [1.7, 3.0], weight: 5, paints: [['#a06a34', '#f3dfa6'], ['#6a6f9c', '#ccd3ee'], ['#9a5a86', '#ffd0ea']] },
  { shape: 'c101', size: [2.2, 3.8], weight: 5, paints: [['#8a6434', '#f6e3ad'], ['#58789c', '#cfe2ee'], ['#7d8a3c', '#eef2a4']] },
  { shape: 'c086', size: [1.6, 2.7], weight: 4, paints: [['#b2567c', '#ffc9d8'], ['#a8783a', '#ffe9b0']] },
  { shape: 'c090', size: [2.6, 4.4], weight: 4, paints: [['#7d6a48', '#dccb98'], ['#5c7f6a', '#c6e8c0'], ['#7a5a94', '#dcc0f2']] },
  { shape: 'c063', size: [1.3, 2.3], weight: 5, paints: [['#c0557a', '#ffb9cb'], ['#b88a3e', '#f7dd92'], ['#7f8f3e', '#dfe88e']] },
  { shape: 'c128', size: [1.4, 2.4], weight: 4, paints: [['#a86a3c', '#f2c890'], ['#b04a6e', '#ffa9c2']] },
  { shape: 'c092', size: [1.5, 3.0], weight: 4, paints: [['#7a6230', '#c9b65c'], ['#4f7a4c', '#a9cf6c']] },
  { shape: 'c035', size: [1.3, 2.5], weight: 3, paints: [['#567c50', '#b4d67c'], ['#8a6a3c', '#d9b872']] },
  { shape: 'c039', size: [1.3, 2.4], weight: 3, paints: [['#9a6a34', '#e6c078'], ['#5b8f86', '#bff0da']] },
  { shape: 'c014', size: [1.5, 2.6], weight: 3, paints: [['#b38a2c', '#f4d768'], ['#6c7f4a', '#c5d68c']] },
  { shape: 'c081', size: [0.9, 1.7], weight: 3, paints: [['#d0591c', '#ffb02e'], ['#c23a2c', '#ff9a4a']] },
  { shape: 'c049', size: [1.4, 2.8], weight: 3, paints: [['#8a7a3e', '#d2c678'], ['#8c5c7c', '#d8a8c4']] },
]
const STARS: Paint[] = [['#2f63d0', '#6fa0ff'], ['#d8551f', '#ff9a52'], ['#a8283a', '#e8606a']]
const ROCKS = ['boulder_01', 'namaqualand_boulder_03', 'rock_07']

export interface Reef {
  meshes: THREE.Object3D[]
  /** Fatias com rochas e corais, que fazem sombra. */
  solid: THREE.Object3D[]
}

const SECTORS = 14
/** Daqui para mais perto a fatia troca para as malhas cheias. */
const CLOSE_UP = 58

interface Placed {
  shape: Shape
  where: THREE.Matrix4
  tint: (k: number, open: number, high: number) => THREE.Color
  rock: number
}

/**
 * Junta tudo que não se mexe numa malha por fatia em volta da mesa: a placa de vídeo
 * só recebe as fatias que a câmera vê, cada uma num desenho só, e a versão cheia só
 * quando a câmera chega perto.
 */
class Slices {
  private readonly slices = Array.from({ length: SECTORS }, (): Placed[] => [])

  add(shape: Shape, where: THREE.Matrix4, tint: Placed['tint'], rock: number): void {
    const angle = Math.atan2(where.elements[14], where.elements[12]) / (Math.PI * 2) + 1
    this.slices[Math.floor(angle * SECTORS) % SECTORS].push({ shape, where: where.clone(), tint, rock })
  }

  objects(material: THREE.Material): THREE.LOD[] {
    return this.slices
      .filter((slice) => slice.length > 0)
      .map((slice, i) => {
        const { x, z } = onRing(27, ((i + 0.5) / SECTORS) * Math.PI * 2)
        const lod = new THREE.LOD()
        lod.position.set(x, -7, z)
        lod.addLevel(new THREE.Mesh(this.weld(slice, true, lod.position), material), 0, 0.08)
        lod.addLevel(new THREE.Mesh(this.weld(slice, false, lod.position), material), CLOSE_UP)
        return lod
      })
  }

  private weld(slice: Placed[], full: boolean, middle: THREE.Vector3): THREE.BufferGeometry {
    const position: number[] = []
    const normal: number[] = []
    const color: number[] = []
    const index: number[] = []
    const [point, slope, turn] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Matrix3()]
    for (const { shape, where, tint, rock } of slice) {
      const at = new Map<number, number>()
      turn.getNormalMatrix(where)
      for (const k of full || shape.far.length === 0 ? shape.near : shape.far) {
        let id = at.get(k)
        if (id === undefined) {
          id = position.length / 3
          at.set(k, id)
          const [x, y, z] = [0, 1, 2].map((i) => shape.position[k * 4 + i] / 32767)
          point.set(x, y, z).applyMatrix4(where).sub(middle).toArray(position, id * 3)
          const [nx, ny, nz] = [0, 1, 2].map((i) => shape.normal[k * 4 + i] / 127)
          slope.set(nx, ny, nz).applyMatrix3(turn).normalize()
          const open = shape.open[k * 4 + 3] / 255
          normal.push(slope.x * 127, slope.y * 127, slope.z * 127, open * 127)
          const c = tint(k, open, y / shape.size[1])
          color.push(c.r * 255, c.g * 255, c.b * 255, rock * 255)
        }
        index.push(id)
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
    // A abertura vai na quarta casa da normal: quatro bytes para as duas coisas.
    const packed = new THREE.InterleavedBuffer(new Int8Array(normal), 4)
    geometry.setAttribute('normal', new THREE.InterleavedBufferAttribute(packed, 3, 0, true))
    geometry.setAttribute('open', new THREE.InterleavedBufferAttribute(packed, 1, 3, true))
    geometry.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(color), 4, true))
    geometry.setIndex(index)
    return geometry
  }
}

/** Uma pedra do recife, tratada como elipsoide para saber onde o coral se apoia. */
interface Bump {
  center: THREE.Vector3
  half: THREE.Vector3
  turn: THREE.Quaternion
}

const UP = new THREE.Vector3(0, 1, 0)

export function reef(
  shapes: Map<string, Shape>,
  water: Water,
  files: Files,
  ground: (x: number, z: number) => number,
  heaps: Array<{ x: number; z: number; wide: number }>,
): Reef {
  const random = seeded(4242)
  const between = (a: number, b: number) => a + random() * (b - a)
  const slices = new Slices()
  const where = new THREE.Matrix4()
  const tint = new THREE.Color()

  const coral = (name: string, paint: Paint, foot: THREE.Vector3, slope: THREE.Vector3, size: number, squash = 1) => {
    const shape = shapes.get(name)!
    const lean = new THREE.Vector3().copy(UP).lerp(slope, 0.55).normalize()
    const turn = new THREE.Quaternion().setFromUnitVectors(UP, lean)
    turn.multiply(new THREE.Quaternion().setFromAxisAngle(UP, random() * 7))
    where.compose(foot.clone().addScaledVector(lean, -size * 0.06), turn, new THREE.Vector3(size, size * squash, size))
    const body = new THREE.Color().setStyle(paint[0], THREE.LinearSRGBColorSpace)
    const tip = new THREE.Color().setStyle(paint[1], THREE.LinearSRGBColorSpace)
    const drift = between(0.86, 1.12)
    slices.add(shape, where, (k, open, high) => {
      const light = (shape.color[k * 4] + shape.color[k * 4 + 1] + shape.color[k * 4 + 2]) / 480
      const grown = THREE.MathUtils.smoothstep(open * 0.65 + high * 0.55, 0.45, 1.05)
      tint.lerpColors(body, tip, grown).multiplyScalar(THREE.MathUtils.clamp(0.42 + light * 0.62, 0.35, 1.25) * drift)
      tint.r = Math.min(tint.r, 1)
      tint.g = Math.min(tint.g, 1)
      tint.b = Math.min(tint.b, 1)
      return tint
    }, 0)
  }
  const anyCoral = () => {
    let ticket = random() * CORALS.reduce((sum, c) => sum + c.weight, 0)
    return CORALS.find((c) => (ticket -= c.weight) < 0) ?? CORALS[0]
  }

  const fans: Array<{ at: THREE.Vector3; size: number; turn: number; tint: string }> = []
  for (const heap of heaps) {
    const bumps: Bump[] = []
    const rocks = 3 + Math.floor(random() * 3 + heap.wide * 0.3)
    for (let i = 0; i < rocks; i++) {
      const name = ROCKS[Math.floor(random() * ROCKS.length)]
      const shape = shapes.get(name)!
      const size = heap.wide * between(0.55, 1.05) * (i === 0 ? 1.15 : 0.8)
      const angle = random() * 7
      const out = i === 0 ? 0 : heap.wide * between(0.25, 0.7)
      const [x, z] = [heap.x + Math.cos(angle) * out, heap.z + Math.sin(angle) * out]
      const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(between(-0.3, 0.3), random() * 7, between(-0.3, 0.3)))
      const tall = size * between(0.85, 1.25)
      const base = new THREE.Vector3(x, ground(x, z) - tall * shape.size[1] * 0.3, z)
      where.compose(base, turn, new THREE.Vector3(size, tall, size))
      slices.add(shape, where, (k) => {
        const light = (shape.color[k * 4] + shape.color[k * 4 + 1] + shape.color[k * 4 + 2]) / 380
        return tint.setScalar(THREE.MathUtils.clamp(0.25 + light * 0.6, 0.2, 1))
      }, 1)
      const half = new THREE.Vector3(shape.size[0] * size, shape.size[1] * tall, shape.size[2] * size).multiplyScalar(0.5)
      bumps.push({ center: base.clone().addScaledVector(UP.clone().applyQuaternion(turn), half.y), half, turn })
    }
    const crowd = Math.round(heap.wide * between(2.3, 3.3))
    for (let i = 0; i < crowd; i++) {
      const bump = bumps[Math.floor(random() * bumps.length)]
      const [a, up] = [random() * 7, between(0.25, 1)]
      const flat = Math.sqrt(1 - up * up)
      const on = new THREE.Vector3(Math.cos(a) * flat, up, Math.sin(a) * flat)
      const slope = on.clone().divide(bump.half).normalize().applyQuaternion(bump.turn)
      const foot = on.multiply(bump.half).multiplyScalar(0.86).applyQuaternion(bump.turn).add(bump.center)
      foot.y = Math.max(foot.y, ground(foot.x, foot.z))
      const kind = anyCoral()
      coral(kind.shape, kind.paints[Math.floor(random() * kind.paints.length)], foot, slope, between(...kind.size))
    }
    for (let i = 0; i < 2; i++) {
      const a = random() * 7
      const [x, z] = [heap.x + Math.cos(a) * heap.wide * 0.8, heap.z + Math.sin(a) * heap.wide * 0.8]
      if (ringOf(x, z) < 21.5) continue
      const tints = ['#6d4a78', '#8f4660', '#a87f38', '#83443c']
      fans.push({ at: new THREE.Vector3(x, ground(x, z) - 0.1, z), size: between(2.0, 3.6), turn: random() * 7, tint: tints[Math.floor(random() * 4)] })
    }
  }

  // Corais avulsos na areia, estrelas-do-mar e o busto de um imperador esquecido.
  for (let i = 0; i < 34; i++) {
    const { x, z } = onRing(21.6 + random() ** 1.4 * 24, random() * 7)
    const kind = anyCoral()
    coral(kind.shape, kind.paints[i % kind.paints.length], new THREE.Vector3(x, ground(x, z), z), UP, between(...kind.size) * 0.7)
  }
  for (let i = 0; i < 16; i++) {
    const { x, z } = onRing(20.4 + random() * 9, random() * 7)
    coral('c134', STARS[i % STARS.length], new THREE.Vector3(x, ground(x, z) + 0.1, z), UP, between(1.0, 1.7))
  }
  const bust = shapes.get('marble_bust_01')!
  const [bx, bz] = [6.4, 24.4]
  where.compose(
    new THREE.Vector3(bx, ground(bx, bz) - 0.75, bz),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.32, 0.5, 0.24)),
    new THREE.Vector3(5, 5, 5),
  )
  slices.add(bust, where, (k, _open, high) => {
    const light = Math.min(bust.color[k * 4 + 1] / 175, 1)
    return tint.setRGB(light, 0.97 * light, 0.87 * light).multiplyScalar(0.85 + 0.15 * high)
  }, 0.1)

  const crust = files.photo(crostaUrl)
  crust.wrapS = crust.wrapT = THREE.RepeatWrapping
  const solid = slices.objects(
    water.material(
      /* glsl */ `
      attribute vec4 color;
      attribute float open;
      varying vec3 place;
      varying vec4 slope;
      varying vec4 tint;
      void main() {
        place = (modelMatrix * vec4(position, 1.0)).xyz;
        slope = vec4(normal, open);
        tint = vec4(pow(color.rgb, vec3(2.2)), color.a);
        gl_Position = projectionMatrix * viewMatrix * vec4(place, 1.0);
      }`,
      /* glsl */ `
      uniform sampler2D crust;
      varying vec3 place;
      varying vec4 slope;
      varying vec4 tint;
      void main() {
        vec3 n = normalize(slope.xyz);
        vec3 w = abs(n);
        w = w * w * w;
        w /= w.x + w.y + w.z;
        vec3 p = place * 0.24;
        vec3 skin = texture2D(crust, p.xz).rgb * w.y + texture2D(crust, p.zy).rgb * w.x + texture2D(crust, p.xy).rgb * w.z;
        // Na pedra a crosta é a cor; no coral, só a textura dos pólipos.
        float grain = dot(skin, vec3(0.45, 0.45, 0.1)) * 4.2;
        vec3 albedo = mix(tint.rgb * (0.62 + 0.38 * grain), skin * 1.9 * tint.rgb * 1.5, tint.a);
        gl_FragColor = vec4(shine(albedo, place, n, slope.w * slope.w), 1.0);
        #include <colorspace_fragment>
      }`,
      { crust: { value: crust } },
    ),
  )
  return { solid, meshes: [...solid, seaFans(fans, water, files)] }
}

/** Gorgônias: leques finos que balançam inteiros com a água. */
function seaFans(
  fans: Array<{ at: THREE.Vector3; size: number; turn: number; tint: string }>,
  water: Water,
  files: Files,
): THREE.Mesh {
  const sheet = new THREE.PlaneGeometry(1, 1, 6, 5).translate(0, 0.5, 0)
  const position = sheet.getAttribute('position')
  for (let i = 0; i < position.count; i++) position.setZ(i, position.getX(i) ** 2 * 0.55)
  const map = files.photo(gorgoniaUrl)
  const material = water.material(
    /* glsl */ `
      uniform float time;
      varying vec3 place;
      varying vec2 at;
      varying vec3 tint;
      varying vec3 slope;
      void main() {
        at = uv;
        tint = pow(instanceColor, vec3(2.2));
        vec4 p = instanceMatrix * vec4(position, 1.0);
        slope = normalize(mat3(instanceMatrix) * vec3(-position.x, 0.25, 1.0));
        float bend = position.y * position.y;
        p.xyz += slope * vec3(1.0, 0.0, 1.0) * sin(time * 0.9 + p.x * 0.35 + p.z * 0.2) * bend * 0.32;
        place = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,
    /* glsl */ `
      uniform sampler2D map;
      varying vec3 place;
      varying vec2 at;
      varying vec3 tint;
      varying vec3 slope;
      void main() {
        vec4 fan = texture2D(map, at);
        float cover = clamp((fan.a - 0.32) / max(fwidth(fan.a), 0.08) + 0.5, 0.0, 1.0);
        if (cover < 0.05) discard;
        vec3 n = normalize(slope);
        // Fino como é, o leque também acende com a luz que vem de trás.
        n = dot(n, SUN) < 0.0 ? -n : n;
        gl_FragColor = vec4(shine(tint * (0.45 + 0.8 * fan.r), place, normalize(n + vec3(0.0, 0.5, 0.0)), 0.8), cover);
        #include <colorspace_fragment>
      }`,
    { map: { value: map } },
    {
      side: THREE.DoubleSide,
      alphaToCoverage: true,
      // Mesmo cuidado das árvores do castelo: a transparência não pode chegar à página.
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    },
  )
  const mesh = new THREE.InstancedMesh(sheet, material, fans.length)
  const dummy = new THREE.Object3D()
  fans.forEach((fan, i) => {
    dummy.position.copy(fan.at)
    dummy.rotation.set(0, fan.turn, 0)
    dummy.scale.setScalar(fan.size)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    mesh.setColorAt(i, new THREE.Color().setStyle(fan.tint, THREE.LinearSRGBColorSpace))
  })
  mesh.frustumCulled = false
  return mesh
}

/** Capim-marinho em tufos, dobrando com a correnteza. */
export function seagrass(water: Water, tufts: Array<{ x: number; y: number; z: number }>, random: () => number): THREE.Mesh {
  const blade = new THREE.PlaneGeometry(0.13, 1, 1, 5).translate(0, 0.5, 0)
  const position = blade.getAttribute('position')
  for (let i = 0; i < position.count; i++) position.setX(i, position.getX(i) * (1 - position.getY(i) ** 3 * 0.8))
  const material = water.material(
    /* glsl */ `
      uniform float time;
      varying vec3 place;
      varying vec3 slope;
      varying vec3 tint;
      void main() {
        vec4 foot = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec3 p = mat3(instanceMatrix) * position;
        float k = position.y * position.y;
        float wave = sin(time * 1.1 + foot.x * 0.4 + foot.z * 0.55) + 0.5 * sin(time * 2.3 + foot.x * 1.7);
        vec2 flow = vec2(0.8, 0.6) * (0.35 + 0.22 * wave) * length(instanceMatrix[1].xyz);
        p.xz += flow * k;
        p.y *= 1.0 - 0.14 * k;
        place = p + foot.xyz;
        vec3 n = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0));
        slope = normalize((dot(n, vec3(0.4, 0.0, 0.5)) < 0.0 ? -n : n) + vec3(0.0, 0.9, 0.0));
        tint = mix(vec3(0.030, 0.060, 0.016), vec3(0.19, 0.27, 0.07), position.y) * instanceColor;
        gl_Position = projectionMatrix * viewMatrix * vec4(place, 1.0);
      }`,
    /* glsl */ `
      varying vec3 place;
      varying vec3 slope;
      varying vec3 tint;
      void main() {
        gl_FragColor = vec4(shine(tint, place, normalize(slope), 0.8), 1.0);
        #include <colorspace_fragment>
      }`,
    {},
    { side: THREE.DoubleSide },
  )
  const mesh = new THREE.InstancedMesh(blade, material, tufts.length)
  const dummy = new THREE.Object3D()
  const color = new THREE.Color()
  tufts.forEach(({ x, y, z }, i) => {
    dummy.position.set(x, y - 0.05, z)
    dummy.rotation.set((random() - 0.5) * 0.4, random() * 7, (random() - 0.5) * 0.4)
    dummy.scale.set(1, 1.1 + random() * 1.7, 1)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    mesh.setColorAt(i, color.setRGB(0.75 + random() * 0.6, 0.8 + random() * 0.4, 0.6 + random() * 0.6))
  })
  mesh.frustumCulled = false
  return mesh
}
