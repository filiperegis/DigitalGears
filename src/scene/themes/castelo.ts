import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import madeira from '../../assets/temas/castelo/madeira.webp'
import muralhaRelevo from '../../assets/temas/castelo/muralha-relevo.webp'
import muralha from '../../assets/temas/castelo/muralha.webp'
import patioRelevo from '../../assets/temas/castelo/patio-relevo.webp'
import patio from '../../assets/temas/castelo/patio.webp'
import reflexo from '../../assets/temas/castelo/reflexo.webp'
import { moat, WATER } from './fosso'
import { Files, noise, paint, seeded, slab, TABLE_EDGE, type Place, type Scenery } from './kit'
import { HAZE, land, Relief, sky, trees, valleyFog } from './vale'

/** Muro: um pouco para fora do tampo, com o caminho da guarda entre os dois. */
const WALL = 17.6
const WALKWAY = -0.95
/** Centro das torres. Ficam fora da área das peças. */
const TOWER = 18.1
const TOWER_RADIUS = 1.75
const TOWER_TOP = 0.85
const FOOT = -11
/** Quantas unidades cobre uma repetição da foto da pedra. */
const STONE_TILE = 4.4

/**
 * A mesa é o pátio de um castelo de pedra no meio de um vale. As pedras e o céu são
 * fotos do Poly Haven; o vale é a foto aérea e o relevo de um vale suíço.
 */
export function castelo(): Scenery {
  const files = new Files()
  const group = new THREE.Group()
  const stoneMap = repeating(files.photo(muralha))
  const stoneRelief = repeating(files.photo(muralhaRelevo))
  stoneRelief.colorSpace = THREE.NoColorSpace
  const pavingRelief = files.photo(patioRelevo)
  pavingRelief.colorSpace = THREE.NoColorSpace

  const rock = weathered({ map: stoneMap, normalMap: stoneRelief, normalScale: new THREE.Vector2(1.3, 1.3) }, true)
  // A borda do tampo usa a mesma pedra, em outra escala.
  const rim = stoneMap.clone()
  rim.repeat.setScalar((TABLE_EDGE * 2) / STONE_TILE)

  const timber = weathered({ map: repeating(files.photo(madeira)) })
  const dark = weathered({})
  group.add(
    slab(
      1,
      new THREE.MeshStandardMaterial({
        map: files.photo(patio),
        normalMap: pavingRelief,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughness: 0.93,
      }),
      new THREE.MeshStandardMaterial({ map: rim, roughness: 0.95 }),
      0.35,
    ),
    ...[masonry(rock), bridge(timber), ironwork(dark)],
    sky(files),
  )
  const flags = pennants()
  group.add(...flags.map((flag) => flag.mesh))

  const panorama = files.photo(reflexo)
  panorama.mapping = THREE.EquirectangularReflectionMapping
  const sun = new THREE.Vector3(8, 16, 10).normalize()

  let flow = (_time: number) => {}
  const valley = async () => {
    const [relief, wood] = await Promise.all([Relief.load(files), trees(files)])
    const water = moat(relief, files, {
      wall: WALL,
      wallTop: WALKWAY + 0.5,
      tower: TOWER,
      towerRadius: TOWER_RADIUS * 1.06,
      towerTop: TOWER_TOP + 0.5,
      stone: stoneMap,
      tile: STONE_TILE,
      sky: panorama,
      sun,
    })
    flow = water.flow
    group.add(...land(relief, files), ...wood, water.mesh)
  }

  return {
    group,
    background: new THREE.Color(HAZE),
    fog: valleyFog(),
    sun: { color: 0xfff1dc, intensity: 2.9 },
    ambient: 0.62,
    environment: panorama,
    // Sem o relevo o castelo ainda serve de mesa, só que no meio da névoa.
    ready: valley()
      .catch((error) => console.warn('Castelo sem o vale:', error))
      .then(() => files.all())
      .then(() => {
        rim.needsUpdate = true
      }),
    update(time) {
      flow(time)
      for (const flag of flags) flag.wave(time)
    },
  }
}

function repeating(texture: THREE.Texture): THREE.Texture {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// -- pedra -------------------------------------------------------------------------

/**
 * Junta blocos numa malha só, cada um com o seu tom. A textura é projetada pela
 * posição, então as fiadas de pedra continuam de um bloco para o outro.
 */
class Masonry {
  private readonly pieces: THREE.BufferGeometry[] = []

  constructor(
    private readonly tile: number,
    /** Quanto a superfície foi comida pelo tempo. */
    private readonly wear = 0,
  ) {}

  /**
   * @param tone claridade da peça; função de y para escurecer cantos abrigados
   * @param shift desloca a textura, para peças vizinhas não saírem iguais
   */
  add(
    source: THREE.BufferGeometry,
    tone: number | ((x: number, y: number, z: number) => number),
    place: Place = {},
    shift = 0,
    keepUv = false,
  ): this {
    const piece = source.index ? source.toNonIndexed() : source.clone()
    source.dispose()
    piece.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...(place.at ?? [0, 0, 0])),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...(place.turn ?? [0, 0, 0]))),
        new THREE.Vector3(1, 1, 1),
      ),
    )
    const position = piece.getAttribute('position')
    const normal = piece.getAttribute('normal')
    const uv = piece.getAttribute('uv')
    const colors = new Float32Array(position.count * 3)
    const face = new THREE.Vector3()
    for (let i = 0; i < position.count; i += 3) {
      face.set(0, 0, 0)
      for (let k = i; k < i + 3; k++) {
        face.x += normal.getX(k)
        face.y += normal.getY(k)
        face.z += normal.getZ(k)
      }
      const [ax, ay, az] = [Math.abs(face.x), Math.abs(face.y), Math.abs(face.z)]
      for (let k = i; k < i + 3; k++) {
        const [x, y, z] = [position.getX(k), position.getY(k), position.getZ(k)]
        if (!keepUv) {
          if (ay > ax && ay > az) uv.setXY(k, x / this.tile + shift, z / this.tile)
          else if (ax > az) uv.setXY(k, z / this.tile + shift, y / this.tile)
          else uv.setXY(k, x / this.tile + shift, y / this.tile)
        }
        const light = typeof tone === 'number' ? tone : tone(x, y, z)
        colors.set([light, light, light], k * 3)
        if (this.wear) {
          const chip = (seed: number) => (noise(x * 2.3 + seed, y * 2.3 + seed, z * 2.3 + seed) - 0.5) * this.wear
          position.setXYZ(k, x + chip(20), y + chip(50) * 0.6, z + chip(80))
        }
      }
    }
    piece.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    this.pieces.push(piece)
    return this
  }

  mesh(material: THREE.Material): THREE.Mesh {
    const mesh = new THREE.Mesh(mergeGeometries(this.pieces), material)
    for (const piece of this.pieces) piece.dispose()
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
}

/**
 * Material do castelo: a foto da pedra mais o que o tempo faz com ela. Luz do céu
 * vindo de cima e verde do gramado vindo de baixo, manchas de chuva escorrida,
 * limo e pedra molhada perto da água.
 */
function weathered(options: THREE.MeshLambertMaterialParameters, wet = false): THREE.MeshLambertMaterial {
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, ...options })
  const stains = material.map ? 1 : 0
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 spot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nspot = position;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 spot;')
      .replace(
        '#include <map_fragment>',
        /* glsl */ `#include <map_fragment>
        #if ${stains}
          // A mesma foto, muito ampliada, vira manchas que não se repetem junto com as pedras.
          float along_ = spot.x + spot.z;
          float broad = texture2D(map, vec2(along_ * 0.021, spot.y * 0.027) + 0.3).g;
          float drip = texture2D(map, vec2(along_ * 0.11, spot.y * 0.006)).g;
          diffuseColor.rgb *= 0.55 + broad * 1.35;
          float under = smoothstep(-7.0, -1.2, spot.y) * (1.0 - smoothstep(-1.2, -0.9, spot.y));
          diffuseColor.rgb *= 1.0 - under * smoothstep(0.36, 0.16, drip) * 0.4;
          #if ${wet ? 1 : 0}
          float damp = 1.0 - smoothstep(${WATER.toFixed(1)}, ${(WATER + 2.4).toFixed(1)}, spot.y + (broad - 0.3) * 5.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.g * vec3(0.52, 0.66, 0.3), damp * 0.55);
          diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(${(WATER + 0.1).toFixed(1)}, ${(WATER + 0.7).toFixed(1)}, spot.y));
          #endif
        #endif`,
      )
      .replace(
        '#include <opaque_fragment>',
        /* glsl */ `vec3 world = inverseTransformDirection(normal, viewMatrix);
        outgoingLight += diffuseColor.rgb * mix(vec3(0.17, 0.19, 0.11), vec3(0.36, 0.43, 0.54), world.y * 0.5 + 0.5);
        #include <opaque_fragment>`,
      )
  }
  return material
}

/**
 * Bloco de quinas quebradas com 44 triângulos. São centenas no castelo, e a normal
 * emendada entre as faces faz a quina parecer arredondada.
 */
function chamferedBox(width: number, height: number, depth: number, cut: number): THREE.BufferGeometry {
  const half = [width / 2, height / 2, depth / 2]
  const position: number[] = []
  const normal: number[] = []
  // Cada quina vira três vértices, um por face: `axis` é a face a que ele pertence.
  const corner = (signs: number[], axis: number) => {
    position.push(...signs.map((sign, i) => sign * (half[i] - (i === axis ? 0 : cut))))
    normal.push(...signs.map((sign, i) => (i === axis ? sign : 0)))
  }
  const triangle = (...points: Array<[number[], number]>) => {
    const p = points.map(([signs, axis]) => new THREE.Vector3(...signs.map((s, i) => s * (half[i] - (i === axis ? 0 : cut)))))
    const outward = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).dot(p[0].clone().add(p[1]).add(p[2]))
    for (const [signs, axis] of outward > 0 ? points : [points[0], points[2], points[1]]) corner(signs, axis)
  }
  const signs = (axis: number, a: number, u: number, v: number) => {
    const s = [0, 0, 0]
    s[axis] = a
    s[(axis + 1) % 3] = u
    s[(axis + 2) % 3] = v
    return s
  }
  for (let axis = 0; axis < 3; axis++) {
    const next = (axis + 1) % 3
    for (const a of [-1, 1]) {
      const [p, q, r, s] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => signs(axis, a, u, v))
      triangle([p, axis], [q, axis], [r, axis])
      triangle([p, axis], [r, axis], [s, axis])
      for (const b of [-1, 1]) {
        const [low, high] = [signs(axis, a, b, -1), signs(axis, a, b, 1)]
        triangle([low, axis], [high, axis], [high, next])
        triangle([low, axis], [high, next], [low, next])
      }
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    const c = [x, y, z]
    triangle([c, 0], [c, 1], [c, 2])
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((position.length / 3) * 2), 2))
  return geometry
}

// -- castelo -----------------------------------------------------------------------

/** Lado do quadrado: converte "ao longo" e "para fora" em x e z. */
function side(index: number): { turn: number; place(along: number, out: number): [number, number] } {
  const turn = (index * Math.PI) / 2
  return {
    turn,
    place: (along, out) => [
      Math.cos(turn) * along + Math.sin(turn) * out,
      -Math.sin(turn) * along + Math.cos(turn) * out,
    ],
  }
}

function corners(): Array<[number, number]> {
  return [
    [-TOWER, -TOWER],
    [TOWER, -TOWER],
    [TOWER, TOWER],
    [-TOWER, TOWER],
  ]
}

/** Lados sem vista para o sol e cantos abrigados recebem menos luz do céu. */
const sheltered = (_x: number, y: number) => 1 - 0.35 * THREE.MathUtils.smoothstep(y, -2.6, -1.45)

function masonry(material: THREE.Material): THREE.Mesh {
  const stone = new Masonry(STONE_TILE, 0.09)
  const random = seeded(5)
  const tone = () => 0.86 + random() * 0.26
  const block = (x: number, y: number, z: number, radius = 0.07) =>
    chamferedBox(x, y, z, Math.min(radius, x / 3, y / 3, z / 3))

  const tall = WALKWAY - FOOT
  for (let s = 0; s < 4; s++) {
    const { turn, place } = side(s)
    const [wx, wz] = place(0, WALL)
    const wall = s === 0 ? wallWithGate(tall) : new THREE.PlaneGeometry(WALL * 2, tall, 44, 14)
    stone.add(wall, sheltered, { at: [wx, FOOT + tall / 2, wz], turn: [0, turn, 0] })

    // Caminho da guarda e a cornija, em pedras separadas apoiadas em mísulas.
    const [fx, fz] = place(0, WALL - 0.6)
    stone.add(block(WALL * 2, 0.3, 1.5, 0.02), 0.72, { at: [fx, WALKWAY - 0.14, fz], turn: [0, turn, 0] })
    for (let along = -WALL + 0.8; along < WALL; along += 1.6) {
      const [x, z] = place(along, WALL + 0.12)
      stone.add(block(1.57, 0.34, 0.5), tone(), { at: [x, WALKWAY - 0.2, z], turn: [0, turn, 0] }, random())
    }
    for (let along = -WALL + 2.4; along < WALL - 2; along += 0.98) {
      const [x, z] = place(along, WALL + 0.12)
      stone.add(block(0.34, 0.42, 0.34, 0.09), tone() * 0.85, { at: [x, WALKWAY - 0.56, z], turn: [0, turn, 0] }, random())
    }

    // Ameias. Param logo abaixo do tampo: uma cremalheira pode passar por cima.
    for (let i = -8; i <= 8; i++) {
      const [x, z] = place(i * 1.8, WALL - 0.12)
      const lean = (random() - 0.5) * 0.03
      stone.add(block(1.02, 0.68, 0.52), tone(), { at: [x, WALKWAY + 0.33, z], turn: [0, turn + lean, 0] }, random())
      stone.add(block(1.12, 0.17, 0.62, 0.05), tone(), { at: [x, WALKWAY + 0.75, z], turn: [0, turn + lean, 0] }, random())
    }

    // Moldura das seteiras.
    for (const along of slits(s)) {
      const [lx, lz] = place(along, WALL + 0.03)
      stone.add(block(1.05, 0.34, 0.24), tone() * 1.05, { at: [lx, -3.2, lz], turn: [0, turn, 0] }, random())
      stone.add(block(1.05, 0.28, 0.3), tone() * 1.05, { at: [lx, -5.28, lz], turn: [0, turn, 0] }, random())
      for (const dx of [-0.36, 0.36]) {
        for (let k = 0; k < 3; k++) {
          const [x, z] = place(along + dx, WALL + 0.02)
          stone.add(block(0.32, 0.6, 0.2), tone(), { at: [x, -4.96 + k * 0.6 + 0.12, z], turn: [0, turn, 0] }, random())
        }
      }
    }
  }

  for (const [x, z] of corners()) {
    const height = TOWER_TOP - FOOT
    const shaft = new THREE.CylinderGeometry(TOWER_RADIUS, TOWER_RADIUS * 1.1, height, 40, 14, true)
    // Número inteiro de repetições em volta, para a emenda não aparecer.
    const around = Math.round((2 * Math.PI * TOWER_RADIUS) / STONE_TILE)
    const uv = shaft.getAttribute('uv')
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * around, (uv.getY(i) * height + FOOT) / STONE_TILE)
    const crown = (_x: number, y: number) => 1 - 0.4 * THREE.MathUtils.smoothstep(y, -0.9, 0.2)
    stone.add(shaft, crown, { at: [x, FOOT + height / 2, z] }, 0, true)

    stone.add(new THREE.CylinderGeometry(1.62, 1.62, 0.1, 32), 0.66, { at: [x, TOWER_TOP + 0.18, z] })
    const ring = (count: number, radius: number, y: number, size: [number, number, number], shade: number, gap = 0) => {
      for (let i = 0; i < count; i++) {
        const angle = ((i + gap) / count) * Math.PI * 2
        stone.add(
          block(...size),
          tone() * shade,
          { at: [x + Math.cos(angle) * radius, y, z - Math.sin(angle) * radius], turn: [0, angle, 0] },
          random(),
        )
      }
    }
    ring(18, 1.84, TOWER_TOP - 0.42, [0.34, 0.36, 0.26], 0.8)
    ring(14, 1.86, TOWER_TOP - 0.1, [0.46, 0.32, 0.84], 1)
    ring(14, 1.84, TOWER_TOP + 0.19, [0.36, 0.28, 0.82], 1, 0.5)
    ring(8, 1.83, TOWER_TOP + 0.6, [0.36, 0.56, 0.84], 1, 0.5)
    ring(8, 1.83, TOWER_TOP + 0.93, [0.46, 0.13, 0.94], 1.05, 0.5)
    ring(16, 1.86, -5.4, [0.26, 0.24, 0.72], 1)
  }

  // Arco do portão, pedra por pedra, com a chave no alto.
  for (let i = 0; i <= 12; i++) {
    const angle = (i / 12) * Math.PI
    const key = i === 6
    stone.add(
      block(key ? 0.62 : 0.5, key ? 0.52 : 0.44, key ? 0.62 : 0.46),
      tone() * 1.05,
      { at: [Math.cos(angle) * 1.95, ARCH + Math.sin(angle) * 1.95, WALL + 0.08], turn: [0, 0, angle] },
      random(),
    )
  }
  for (const x of [-1.98, 1.98]) {
    for (let k = 0; k < 6; k++) {
      stone.add(
        block(k % 2 ? 0.5 : 0.72, 0.5, 0.42),
        tone(),
        { at: [x * (k % 2 ? 1 : 1.05), ARCH - 0.3 - k * 0.52, WALL + 0.08] },
        random(),
      )
    }
  }
  return stone.mesh(material)
}

const ARCH = -4.6
const GATE = 1.72

/** Posição das seteiras em cada lado. */
function slits(index: number): number[] {
  return index === 0 ? [-12.6, -7.6, 7.6, 12.6] : [-12.6, -6.3, 0, 6.3, 12.6]
}

/** Muro da frente, com o vão do portão recortado e a profundidade dele. */
function wallWithGate(tall: number): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  const [bottom, top] = [-tall / 2, tall / 2]
  shape.moveTo(-WALL, bottom)
  shape.lineTo(WALL, bottom)
  shape.lineTo(WALL, top)
  shape.lineTo(-WALL, top)
  const arch = ARCH - (FOOT + tall / 2)
  const hole = new THREE.Path()
  hole.moveTo(-GATE, bottom + 0.5)
  hole.lineTo(-GATE, arch)
  hole.absarc(0, arch, GATE, Math.PI, 0, true)
  hole.lineTo(GATE, bottom + 0.5)
  shape.holes.push(hole)
  return new THREE.ExtrudeGeometry(shape, { depth: 1.6, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -1.6)
}

/** Ferro e escuridão: a grade do portão, o fundo dele e o vão das seteiras. */
function ironwork(material: THREE.Material): THREE.Mesh {
  const iron = new Masonry(1)
  const bar = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z)
  const depth = WALL - 0.7
  iron.add(bar(GATE * 2 + 1, 7, 0.1), 0.012, { at: [0, ARCH - 1.8, WALL - 1.5] })
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.38
    const top = ARCH + Math.sqrt(Math.max(GATE ** 2 - x ** 2, 0))
    iron.add(new THREE.CylinderGeometry(0.05, 0.05, top + 7.3, 8), 0.075, { at: [x, (top - 7.3) / 2, depth] })
    iron.add(new THREE.ConeGeometry(0.06, 0.2, 8), 0.075, { at: [x, -7.38, depth], turn: [Math.PI, 0, 0] })
  }
  for (const y of [-6.85, -6.25, -5.65, -5.05, -4.45, -3.85, -3.3]) {
    const half = y > ARCH ? Math.sqrt(GATE ** 2 - (y - ARCH) ** 2) : GATE
    iron.add(bar(half * 2, 0.09, 0.05), 0.09, { at: [0, y, depth + 0.05] })
  }
  for (let s = 0; s < 4; s++) {
    const { turn, place } = side(s)
    for (const along of slits(s)) {
      const [x, z] = place(along, WALL + 0.03)
      iron.add(bar(0.42, 1.9, 0.06), 0.008, { at: [x, -4.25, z], turn: [0, turn, 0] })
    }
  }
  for (const [x, z] of corners()) {
    iron.add(new THREE.CylinderGeometry(0.035, 0.05, 2.7, 10), 0.13, { at: [x, TOWER_TOP + 1.5, z] })
    iron.add(new THREE.SphereGeometry(0.085, 14, 10), 0.4, { at: [x, TOWER_TOP + 2.88, z] })
  }
  return iron.mesh(material)
}

/** Ponte de tábuas gastas sobre estacas, da porta até o caminho de terra. */
function bridge(material: THREE.Material): THREE.Mesh {
  const wood = new Masonry(2.6, 0.03)
  const random = seeded(8)
  const tone = () => 2.3 + random() * 1.1
  const length = 11.8
  const start = WALL - 0.9
  // A foto tem as tábuas de pé: a peça é virada para o veio correr no comprimento dela.
  const plank = (x: number, y: number, z: number, place: Place) =>
    wood.add(chamferedBox(x, y, z, 0.025), tone(), place, random())
  for (let at = 0; at < length + 1.4; at += 0.43) {
    plank(3.5 + random() * 0.22, 0.13, 0.4, {
      at: [(random() - 0.5) * 0.1, -7.36 + (random() - 0.5) * 0.03, start + at],
      turn: [(random() - 0.5) * 0.02, (random() - 0.5) * 0.03, 0],
    })
  }
  for (const x of [-1.35, 1.35]) plank(0.26, 0.3, length + 1, { at: [x, -7.58, start + length / 2 + 0.4] })
  for (const x of [-1.78, 1.78]) {
    for (let i = 0; i < 6; i++) {
      const z = WALL + 0.7 + i * 2.15
      wood.add(new THREE.CylinderGeometry(0.12, 0.13, 4.6, 10), tone() * 0.8, { at: [x, -8.55, z], turn: [0, random() * 3, 0] }, random())
      if (i < 5) {
        for (const y of [-6.42, -6.85]) plank(0.09, 0.13, 2.2, { at: [x, y, z + 1.07], turn: [(random() - 0.5) * 0.03, 0, 0] })
      }
    }
  }
  return wood.mesh(material)
}

// -- bandeiras ---------------------------------------------------------------------

/** Bandeira de tecido com uma engrenagem dourada, o brasão da oficina. */
function bannerTexture(field: string, dark: string): THREE.CanvasTexture {
  const texture = paint(256, (ctx, px) => {
    ctx.fillStyle = field
    ctx.fillRect(0, 0, px, px)
    ctx.fillStyle = dark
    ctx.fillRect(0, 0, px, px * 0.09)
    ctx.fillRect(0, px * 0.91, px, px * 0.09)
    ctx.translate(px * 0.36, px / 2)
    ctx.scale(0.62, 1)
    ctx.fillStyle = '#d9a932'
    ctx.beginPath()
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2
      const r = px * (i % 4 < 2 ? 0.3 : 0.235)
      ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r)
    }
    ctx.closePath()
    ctx.moveTo(px * 0.11, 0)
    ctx.arc(0, 0, px * 0.11, 0, Math.PI * 2, true)
    ctx.fill('evenodd')
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    // Trama do tecido.
    for (let i = 0; i < px; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${i % 4 ? 0.05 : 0.11})`
      ctx.fillRect(0, i, px, 1)
      ctx.fillRect(i, 0, 1, px)
    }
  })
  return texture
}

function pennants(): Array<{ mesh: THREE.Mesh; wave(time: number): void }> {
  return corners().map(([x, z], corner) => {
    const [long, tall, columns, rows] = [1.75, 0.95, 26, 8]
    const geometry = new THREE.PlaneGeometry(long, tall, columns, rows)
    const position = geometry.getAttribute('position')
    const rest: Array<[number, number]> = []
    for (let k = 0; k < position.count; k++) {
      const along = position.getX(k) / long + 0.5
      const y = position.getY(k)
      // Cauda de andorinha: a ponta de fora é recortada no meio.
      const cut = 1 - 0.3 * THREE.MathUtils.smoothstep(along, 0.55, 1) * (1 - (Math.abs(y) * 2) / tall)
      rest.push([along * cut, y])
    }
    const colors = new Float32Array(position.count * 3).fill(1)
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const material = weathered({ side: THREE.DoubleSide })
    material.map = corner % 2 ? bannerTexture('#1f4f96', '#16376a') : bannerTexture('#a8202a', '#74131b')
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, TOWER_TOP + 2.28, z)
    mesh.rotation.y = -0.5
    const wave = (time: number) => {
      rest.forEach(([along, y], k) => {
        const t = time * 5.2 + corner * 1.7
        const gust = 0.75 + 0.25 * Math.sin(time * 0.7 + corner)
        const fold = Math.sin(along * 6.5 - t) * 0.13 + Math.sin(along * 11 - t * 1.6 + y * 3) * 0.045
        const drop = along * along * 0.16 * (1.4 - gust)
        position.setXYZ(k, along * long * (0.93 + 0.03 * gust), y - drop + Math.sin(along * 5 - t) * 0.02, fold * along ** 0.7 * gust)
      })
      position.needsUpdate = true
      geometry.computeVertexNormals()
    }
    wave(0)
    return { mesh, wave }
  })
}

// O tampo precisa caber dentro da muralha, com o caminho da guarda em volta.
if (WALL <= TABLE_EDGE) throw new Error('A muralha precisa ficar para fora do tampo')
