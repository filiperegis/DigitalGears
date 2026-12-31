import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import areiaUrl from '../../assets/temas/mar/areia.webp'
import areiaRelevoUrl from '../../assets/temas/mar/areia-relevo.webp'
import crostaUrl from '../../assets/temas/mar/crosta.webp'
import marmoreUrl from '../../assets/temas/mar/marmore.webp'
import marmoreRelevoUrl from '../../assets/temas/mar/marmore-relevo.webp'
import mosaicoUrl from '../../assets/temas/mar/mosaico.webp'
import mosaicoRelevoUrl from '../../assets/temas/mar/mosaico-relevo.webp'
import { blueRoom, openWater, specks, sunbeams, Water } from './agua'
import { chamferedBox, fbm, Files, onRing, ringOf, seeded, slab, TABLE_EDGE, type Scenery } from './kit'
import { fish, type Shoal } from './peixes'
import { loadShapes, reef, seagrass } from './recife'
import { loadBodies, seaVisitors } from './visitantes-mar'

const SEABED = -9
/** Espessura do tampo e altura em que as colunas encostam na viga. */
const TOP = 0.35
const BEAM = -2.25

/**
 * A mesa é o teto de um templo romano afundado. O mosaico foi assado pedrinha por
 * pedrinha; os corais são exemplares escaneados pelo Smithsonian e os peixes são fotos.
 */
export function mar(): Scenery {
  const files = new Files()
  const group = new THREE.Group()
  const water = new Water(files)
  const random = seeded(77)

  const grout = files.photo(mosaicoRelevoUrl)
  grout.colorSpace = THREE.NoColorSpace
  const table = slab(
    TOP,
    water.ripple(
      new THREE.MeshStandardMaterial({
        map: files.photo(mosaicoUrl),
        normalMap: grout,
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughness: 0.62,
      }),
    ),
    water.ripple(new THREE.MeshStandardMaterial({ color: 0xc9c2ac, roughness: 0.9 })),
    0.3,
  )
  const ruin = temple(water, files)

  // Montes de pedra e coral em volta, com clareiras de areia entre eles.
  const heaps = Array.from({ length: 24 }, (_, i) => {
    const far = i % 2 === 1
    const wide = far ? 3.4 + random() * 2.2 : 2.4 + random() * 1.1
    const { x, z } = onRing((far ? 36 : 25.5) + random() * (far ? 17 : 4), (i / 24) * Math.PI * 2 + random() * 0.22)
    return { x, z, wide }
  })
  const ground = (x: number, z: number) => bedHeight(x, z, ringOf(x, z))
  const bed = seabed(water, files, heaps)
  group.add(table, ruin, bed, openWater(water))

  const tufts = Array.from({ length: 26 }, () => onRing(23 + random() * 26, random() * 7)).flatMap((grove) =>
    Array.from({ length: 95 }, () => {
      const [r, a] = [Math.sqrt(random()) * 2.3, random() * 7]
      const [x, z] = [grove.x + Math.cos(a) * r, grove.z + Math.sin(a) * r]
      return { x, y: ground(x, z), z }
    }).filter(({ x, z }) => ringOf(x, z) > 21),
  )
  group.add(seagrass(water, tufts, random))

  // Os raios sobem na direção do sol: só servem pontos em que eles não cruzam a mesa.
  const feet = Array.from({ length: 90 }, () => ({ ...onRing(24 + random() * 40, random() * 7), wide: 1.6 + random() * 3.4 }))
    .filter(({ x, z }) => [0, 0.25, 0.5, 0.75, 1].every((k) => ringOf(x + k * 15.6, z + k * 19.5) > 22))
    .slice(0, 26)
  const vents = heaps.filter((_, i) => i % 3 === 0).map(({ x, z, wide }) => ({ x: x + wide * 0.7, z }))
  const dust = Array.from({ length: 220 }, () => ({ ...onRing(20 + random() * 30, random() * 7), y: SEABED + 1 + random() * 13 }))
  group.add(sunbeams(water, feet, SEABED), specks(water, vents, dust, SEABED, random))

  const room = blueRoom()
  let shoals: Shoal[] = []
  let visitors: ReturnType<typeof seaVisitors> | null = null
  const life = async () => {
    const [shapes, swimmers, bodies] = await Promise.all([loadShapes(files), fish(water, files), loadBodies(files)])
    shoals = swimmers
    visitors = seaVisitors(water, bodies)
    group.add(visitors.group)
    const { meshes, solid } = reef(shapes, water, files, ground, heaps)
    group.add(...meshes, ...swimmers.map((shoal) => shoal.mesh))
    return solid
  }

  return {
    group,
    background: new THREE.Color(0x17839a),
    // Só para as peças e a mesa: o resto usa a cor da água na direção do olhar.
    fog: new THREE.Fog(0x2a8fa8, 60, 420),
    sun: { color: 0xfff3dc, intensity: 3.1 },
    ambient: 0.62,
    environment: room,
    // Sem o recife ainda há templo, areia e mesa.
    ready: life()
      .catch((error): THREE.Object3D[] => {
        console.warn('Mar sem o recife:', error)
        return []
      })
      .then(async (solid) => {
        group.add(water.bakeShadows([table, ruin, ...solid]))
        await files.all()
      }),
    update(time, stage) {
      water.uniforms.time.value = time
      for (const shoal of shoals) shoal.swim(time)
      visitors?.update(time, stage)
    },
    surprise: (name, stage) => visitors?.send(name as 'baleia', stage) ?? false,
    dispose() {
      water.dispose()
      room.dispose()
    },
  }
}

// -- templo ------------------------------------------------------------------------

/** Põe a textura em unidades do mundo, por cima ou de lado conforme a face. */
function mapped(geometry: THREE.BufferGeometry, x: number, y: number, z: number): THREE.BufferGeometry {
  geometry.translate(x, y, z)
  const plain = geometry.index ? geometry.toNonIndexed() : geometry
  const [position, normal, uv] = ['position', 'normal', 'uv'].map((name) => plain.getAttribute(name))
  for (let i = 0; i < position.count; i++) {
    const [px, py, pz] = [position.getX(i), position.getY(i), position.getZ(i)]
    if (Math.abs(normal.getY(i)) > 0.6) uv.setXY(i, px, pz)
    else if (Math.abs(normal.getX(i)) > Math.abs(normal.getZ(i))) uv.setXY(i, pz, py)
    else uv.setXY(i, px, py)
  }
  return plain
}

/** Fuste com vinte caneluras e uma leve barriga, como nas colunas dóricas. */
function shaft(height: number, bottom: number, top: number, cut = 0): THREE.BufferGeometry {
  const [flutes, each, rows] = [20, 4, 7]
  const around = flutes * each
  const position: number[] = []
  const uv: number[] = []
  const index: number[] = []
  for (let row = 0; row <= rows; row++) {
    const k = row / rows
    const wide = THREE.MathUtils.lerp(bottom, top, k) + Math.sin(k * Math.PI) * 0.035
    for (let i = 0; i <= around; i++) {
      const angle = (i / around) * Math.PI * 2
      const r = wide * (1 - 0.075 * Math.sin(((i % each) / each) * Math.PI))
      // `cut` deixa o topo quebrado em diagonal.
      const y = k * height - (row === rows ? cut * (0.5 + 0.5 * Math.cos(angle + 0.7) + 0.16 * Math.sin(angle * 5)) : 0)
      position.push(Math.cos(angle) * r, y, Math.sin(angle) * r)
      uv.push(angle * wide, y)
      if (row > 0 && i > 0) {
        const d = row * (around + 1) + i
        const b = d - around - 1
        index.push(b - 1, d - 1, b, b, d - 1, d)
      }
    }
  }
  if (cut > 0) {
    const middle = position.length / 3
    position.push(0, height - cut * 0.55, 0)
    uv.push(0, 0)
    const ring = rows * (around + 1)
    for (let i = 0; i < around; i++) index.push(ring + i, middle, ring + i + 1)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

function temple(water: Water, files: Files): THREE.Mesh {
  const random = seeded(3)
  const parts: THREE.BufferGeometry[] = []
  const block = (w: number, h: number, d: number, x: number, y: number, z: number, cut = 0.05) =>
    parts.push(mapped(chamferedBox(w, h, d, cut), x, y, z))
  const add = (geometry: THREE.BufferGeometry, move: THREE.Matrix4) => {
    geometry.applyMatrix4(move)
    parts.push(geometry.index ? geometry.toNonIndexed() : geometry)
  }
  const at = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z)

  // Cornija, friso com tríglifos e viga, de cima para baixo.
  const edge = TABLE_EDGE
  block(edge * 2 + 0.7, 0.34, edge * 2 + 0.7, 0, -TOP - 0.16, 0, 0.09)
  block(edge * 2 + 0.1, 0.2, edge * 2 + 0.1, 0, -TOP - 0.42, 0)
  block(edge * 2 - 0.5, 0.85, edge * 2 - 0.5, 0, -1.25, 0)
  block(edge * 2 - 0.2, 0.12, edge * 2 - 0.2, 0, -1.66, 0, 0.03)
  block(edge * 2 - 0.55, 0.6, edge * 2 - 0.55, 0, -1.95, 0)
  const face = edge - 0.25
  const step = (face * 2) / 16
  for (let i = 0; i <= 16; i++) {
    const along = -face + i * step
    for (const side of [-1, 1]) {
      for (const bar of [-0.24, 0, 0.24]) {
        block(0.19, 0.78, 0.2, along + bar, -1.22, side * face, 0.05)
        block(0.2, 0.78, 0.19, side * face, -1.22, along + bar, 0.05)
      }
    }
  }

  const line = edge - 1.35
  const spots: Array<[number, number]> = []
  for (let i = 0; i <= 5; i++) {
    const k = -line + (i / 5) * line * 2
    spots.push([k, -line], [k, line])
    if (i > 0 && i < 5) spots.push([-line, k], [line, k])
  }
  const foot = SEABED + 0.65
  const tall = BEAM - 0.75 - foot
  const echinus = () =>
    new THREE.LatheGeometry(
      [[0.76, 0], [0.8, 0.05], [0.79, 0.1], [0.95, 0.24], [1.1, 0.38], [1.12, 0.44]].map(([r, y]) => new THREE.Vector2(r, y)),
      28,
    )
  for (const [x, z] of spots) {
    block(2.35, 0.32, 2.35, x, BEAM - 0.16, z)
    add(echinus(), at(x, BEAM - 0.76, z))
    add(shaft(tall, 0.98, 0.77), at(x, foot, z).multiply(new THREE.Matrix4().makeRotationY(random() * 7)))
  }

  // Três degraus em volta, cada um com as suas pedras.
  for (const [size, y] of [[edge + 0.3, SEABED + 0.4], [edge + 1.3, SEABED + 0.02], [edge + 2.3, SEABED - 0.38]]) {
    block(size * 2, 0.5, size * 2, 0, y, 0, 0.07)
  }

  // O que já caiu: uma coluna em tambores, um toco de pé e um pedaço de viga.
  const lying = new THREE.Matrix4()
  for (let i = 0; i < 4; i++) {
    lying.compose(
      new THREE.Vector3(23.2 + i * 0.5 + random() * 0.3, SEABED + 0.35 - i * 0.06, -10 + i * 2.75),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + 0.05, 0.1 * i, -0.2 + random() * 0.12)),
      new THREE.Vector3(1, 1, 1),
    )
    add(shaft(2.1, 0.96 - i * 0.05, 0.92 - i * 0.05), lying)
    for (const end of [0, 2.1]) {
      const cap = new THREE.CircleGeometry(0.91 - i * 0.05, 40).rotateX(end ? -Math.PI / 2 : Math.PI / 2).translate(0, end, 0)
      add(cap, lying)
    }
  }
  add(shaft(3.4, 0.96, 0.9, 1.3), at(-23.6, SEABED - 0.5, 9.5))
  lying.compose(
    new THREE.Vector3(-11, SEABED - 0.05, 23.4),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, 0.5, 0.16)),
    new THREE.Vector3(1, 1, 1),
  )
  const beam = mapped(chamferedBox(4.6, 1.1, 1.3, 0.08), 0, 0, 0)
  beam.applyMatrix4(lying)
  parts.push(beam)

  for (const part of parts) for (const name of Object.keys(part.attributes)) {
    if (!['position', 'normal', 'uv'].includes(name)) part.deleteAttribute(name)
  }
  const geometry = mergeGeometries(parts)
  for (const part of parts) part.dispose()

  const [marble, relief, crust] = [marmoreUrl, marmoreRelevoUrl, crostaUrl].map((url) => {
    const map = files.photo(url)
    map.wrapS = map.wrapT = THREE.RepeatWrapping
    return map
  })
  relief.colorSpace = THREE.NoColorSpace
  const inside = (TABLE_EDGE - 0.4).toFixed(2)
  const mesh = new THREE.Mesh(
    geometry,
    water.material(
      /* glsl */ `
      varying vec3 place;
      varying vec3 slope;
      varying vec2 at;
      void main() {
        place = position;
        slope = normal;
        at = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }`,
      /* glsl */ `
      uniform sampler2D marble;
      uniform sampler2D relief;
      uniform sampler2D crust;
      varying vec3 place;
      varying vec3 slope;
      varying vec2 at;
      void main() {
        vec3 stone = texture2D(marble, at * 0.19).rgb;
        vec3 skin = texture2D(crust, at * 0.21).rgb;
        float worn = texture2D(crust, at * 0.037 + 0.4).g + texture2D(marble, at * 0.071).g * 0.5;
        // A vida toma primeiro o que está perto da areia e o que olha para cima.
        float low = smoothstep(-3.5, -9.0, place.y);
        float grown = smoothstep(0.66, 0.92, worn * 0.72 + low * 0.26 + max(slope.y, 0.0) * 0.1);
        vec3 albedo = mix(stone * vec3(1.18, 1.14, 1.02), skin * 1.45, grown * 0.8);

        // Relevo: os eixos da foto na parede saem de como ela varia na tela.
        vec3 n = normalize(slope);
        vec3 px = dFdx(place), py = dFdy(place);
        vec2 ux = dFdx(at), uy = dFdy(at);
        vec3 along = cross(py, n) * ux.x + cross(n, px) * uy.x;
        vec3 across_ = cross(py, n) * ux.y + cross(n, px) * uy.y;
        // Nas quinas a foto não varia num dos lados, e dividir por zero pintaria de preto.
        along /= max(length(along), 1e-9);
        across_ /= max(length(across_), 1e-9);
        vec2 bump = (texture2D(relief, at * 0.19).rg - 0.5) * (1.3 - 0.6 * grown);
        n = normalize(n + (along * bump.x + across_ * bump.y) * (gl_FrontFacing ? 1.0 : -1.0));

        // Sob o teto só chega a claridade que entra pelos lados.
        float deep_ = min(${inside} - abs(place.x), ${inside} - abs(place.z));
        float open = 1.0 - 0.78 * smoothstep(-0.8, 3.5, deep_) * step(place.y, -0.6);
        open *= 1.0 - 0.45 * smoothstep(-3.6, -2.3, place.y) * step(place.y, -1.0) * step(0.0, deep_ + 0.6);
        gl_FragColor = vec4(shine(albedo, place, n, open), 1.0);
        #include <colorspace_fragment>
      }`,
      { marble: { value: marble }, relief: { value: relief }, crust: { value: crust } },
    ),
  )
  return mesh
}

// -- fundo ------------------------------------------------------------------------

function bedHeight(x: number, z: number, s: number): number {
  const dunes = (fbm(x * 0.075 + 20, z * 0.075 + 20, 0, 3) - 0.5) * 2.2 * THREE.MathUtils.smoothstep(s, 19, 28)
  const far = THREE.MathUtils.smoothstep(s, 48, 130) * fbm(x * 0.03 + 70, z * 0.03 + 70) * 13
  return SEABED - 0.35 + dunes + Math.min(far, Math.max(0.16 * (s - 22) + 5, 0))
}

/** Areia ondulada, com crosta de coral moído em volta dos montes. */
function seabed(water: Water, files: Files, heaps: Array<{ x: number; z: number; wide: number }>): THREE.Mesh {
  const [rings, sectors] = [64, 168]
  const position: number[] = []
  const crusted: number[] = []
  const index: number[] = []
  for (let ring = 0; ring <= rings; ring++) {
    const s = 230 * Math.pow(ring / rings, 1.75)
    for (let i = 0; i <= sectors; i++) {
      const { x, z } = onRing(s, (i / sectors) * Math.PI * 2)
      position.push(x, bedHeight(x, z, s), z)
      const near = heaps.reduce((most, heap) => Math.max(most, 1 - Math.hypot(x - heap.x, z - heap.z) / (heap.wide * 2.3)), 0)
      crusted.push(near)
      if (ring > 0 && i > 0) {
        const d = ring * (sectors + 1) + i
        const b = d - sectors - 1
        index.push(d, d - 1, b, b, d - 1, b - 1)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('crusted', new THREE.Float32BufferAttribute(crusted, 1))
  geometry.setIndex(index)
  geometry.computeVertexNormals()

  const [sand, ripples, crust] = [areiaUrl, areiaRelevoUrl, crostaUrl].map((url) => {
    const map = files.photo(url)
    map.wrapS = map.wrapT = THREE.RepeatWrapping
    // A areia ocupa meia tela: aqui cada amostra a mais pesa.
    map.anisotropy = 3
    return map
  })
  ripples.colorSpace = THREE.NoColorSpace
  const mesh = new THREE.Mesh(
    geometry,
    water.material(
      /* glsl */ `
      attribute float crusted;
      varying vec3 place;
      varying vec3 slope;
      varying float near;
      void main() {
        place = position;
        slope = normal;
        near = crusted;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }`,
      /* glsl */ `
      uniform sampler2D sand;
      uniform sampler2D ripples;
      uniform sampler2D crust;
      varying vec3 place;
      varying vec3 slope;
      varying float near;
      void main() {
        // Dois tamanhos do mesmo desenho, girados, escondem a repetição.
        mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
        vec2 at = turn * place.xz;
        vec2 fine = at * 0.062;
        vec2 wide = place.zx * 0.0173 + 0.31;
        vec3 albedo = texture2D(sand, fine).rgb * (0.55 + 0.72 * texture2D(sand, wide).g);
        vec2 bump = (texture2D(ripples, fine).rg - 0.5) * 1.9;
        bump = vec2(bump.x, -bump.y) * turn;

        // Só em volta dos corais: no resto da tela, esta amostra custaria à toa.
        float grown = 0.0;
        vec2 dx = dFdx(place.xz) * 0.115, dy = dFdy(place.xz) * 0.115;
        if (near > 0.02) {
          vec3 skin = textureGrad(crust, place.xz * 0.115, dx, dy).rgb;
          grown = smoothstep(0.30, 0.62, near + (skin.g - 0.30) * 0.9);
          albedo = mix(albedo, skin * 1.35, grown * 0.9);
        }
        vec3 n = normalize(slope + vec3(bump.x, 0.0, bump.y) * (1.0 - grown * 0.7));

        float deep_ = 18.0 - max(abs(place.x), abs(place.z));
        float open = 1.0 - 0.8 * smoothstep(-1.5, 5.0, deep_);
        gl_FragColor = vec4(shine(albedo, place, n, open), 1.0);
        #include <colorspace_fragment>
      }`,
      { sand: { value: sand }, ripples: { value: ripples }, crust: { value: crust } },
    ),
  )
  // Depois do que fica na frente: só pinta o que sobrou.
  mesh.renderOrder = 8
  mesh.frustumCulled = false
  return mesh
}
