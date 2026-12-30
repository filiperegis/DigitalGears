import * as THREE from 'three'
import {
  Clay,
  clayMaterial,
  fbm,
  matte,
  noise,
  onRing,
  paint,
  ringOf,
  scatter,
  seeded,
  skyDome,
  slab,
  TABLE_EDGE,
  terrain,
  type Scenery,
} from './kit'

/** Muro: um pouco para fora do tampo, com o caminho da guarda entre os dois. */
const WALL = 17.6
const WALKWAY = -0.95
/** Centro das torres. Ficam fora da área das peças. */
const TOWER = 18.1
const TOWER_RADIUS = 1.75
const TOWER_TOP = 0.85
const WATER = -8.6
const MEADOW = -7.2
const FOOT = -11

const smooth = THREE.MathUtils.smoothstep

/** A mesa é o pátio de um castelo, no meio de um vale com montanhas verdes. */
export function castelo(): Scenery {
  const group = new THREE.Group()
  const brick = matte({ map: brickTexture() })
  group.add(
    slab(
      1,
      new THREE.MeshStandardMaterial({ map: pavingTexture(), roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0xb3a792, roughness: 0.95 }),
    ),
    walls(brick),
    masonry(),
    skyDome(420, [
      [-0.15, '#cfe6ea'],
      [0.03, '#d9eef6'],
      [0.25, '#8cc8f0'],
      [0.8, '#4a96dc'],
    ]),
  )

  const ground = new THREE.Mesh(terrain(400, landHeight, landColor), clayMaterial())
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(40, 48).rotateX(-Math.PI / 2),
    matte({ color: 0x3f93b8 }),
  )
  water.position.y = WATER
  group.add(ground, water, ...plants(), village())

  const clouds = cloudRing()
  const flags = pennants()
  group.add(clouds, ...flags.map((flag) => flag.mesh))

  return {
    group,
    background: new THREE.Color(0xcfe6ea),
    fog: new THREE.Fog(0xcfe6ea, 130, 430),
    sun: { color: 0xfff0d2, intensity: 2.4 },
    ambient: 0.5,
    update(time) {
      clouds.rotation.y = time * 0.004
      for (const flag of flags) flag.wave(time)
    },
  }
}

// -- castelo -----------------------------------------------------------------------

/** Paredes com tijolos na textura: os quatro muros e as quatro torres. */
function walls(material: THREE.Material): THREE.Group {
  const group = new THREE.Group()
  const tile = 4
  const tiled = (geometry: THREE.BufferGeometry, across: number, tall: number) => {
    const uv = geometry.getAttribute('uv')
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * across) / tile, (uv.getY(i) * tall) / tile)
    return geometry
  }
  const add = (geometry: THREE.BufferGeometry, x: number, y: number, z: number, turn = 0) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.rotation.y = turn
    group.add(mesh)
  }

  const tall = WALKWAY - FOOT
  for (let side = 0; side < 4; side++) {
    const turn = (side * Math.PI) / 2
    const wall = tiled(new THREE.PlaneGeometry(WALL * 2, tall), WALL * 2, tall)
    add(wall, Math.sin(turn) * WALL, FOOT + tall / 2, Math.cos(turn) * WALL, turn)
  }

  const height = TOWER_TOP - FOOT
  const round = Math.round((2 * Math.PI * TOWER_RADIUS) / tile) * tile
  for (const [x, z] of corners()) {
    const tower = tiled(
      new THREE.CylinderGeometry(TOWER_RADIUS, TOWER_RADIUS * 1.12, height, 28, 1, true),
      round,
      height,
    )
    add(tower, x, FOOT + height / 2, z)
  }
  return group
}

/** Tudo que é talhado: ameias, topo das torres, portão, ponte e janelas. */
function masonry(): THREE.Mesh {
  const clay = new Clay()
  const random = seeded(5)
  const stone = () => new THREE.Color().setHSL(0.1, 0.13 + random() * 0.05, 0.6 + random() * 0.09)
  const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z)

  // Caminho da guarda e o friso logo abaixo dele.
  clay.add(box(WALL * 2, 0.3, WALL * 2), '#a99d88', { at: [0, WALKWAY - 0.15, 0] })
  clay.add(box(WALL * 2 + 0.5, 0.35, WALL * 2 + 0.5), '#b9ad98', { at: [0, WALKWAY - 0.5, 0] })

  for (let side = 0; side < 4; side++) {
    const turn = (side * Math.PI) / 2
    const place = (along: number, out: number): [number, number] => [
      Math.cos(turn) * along + Math.sin(turn) * out,
      -Math.sin(turn) * along + Math.cos(turn) * out,
    ]
    // Ameias. Param logo abaixo do tampo: uma cremalheira pode passar por cima.
    for (let i = -8; i <= 8; i++) {
      const [x, z] = place(i * 1.8, WALL - 0.2)
      clay.add(box(1, 0.88, 0.45), stone(), { at: [x, WALKWAY + 0.44, z], turn: [0, turn, 0] })
    }
    // Janelas estreitas.
    for (const along of side === 0 ? [-12, -7.5, 7.5, 12] : [-12, -6, 0, 6, 12]) {
      const [x, z] = place(along, WALL + 0.02)
      clay.add(box(1.2, 2.2, 0.16), '#c9bda6', { at: [x, -4.3, z], turn: [0, turn, 0] })
      const [wx, wz] = place(along, WALL + 0.09)
      clay.add(box(0.6, 1.6, 0.1), '#3a3340', { at: [wx, -4.3, wz], turn: [0, turn, 0] })
    }
  }

  for (const [x, z] of corners()) {
    clay.add(new THREE.CylinderGeometry(1.98, 1.72, 0.55, 28), '#b9ad98', { at: [x, TOWER_TOP - 0.1, z] })
    clay.add(new THREE.CylinderGeometry(1.55, 1.55, 0.06, 24), '#8f8471', { at: [x, TOWER_TOP + 0.2, z] })
    for (let i = 0; i < 8; i++) {
      const angle = ((i + 0.5) / 8) * Math.PI * 2
      clay.add(box(0.34, 0.62, 0.82), stone(), {
        at: [x + Math.cos(angle) * 1.76, TOWER_TOP + 0.45, z - Math.sin(angle) * 1.76],
        turn: [0, angle, 0],
      })
    }
    clay.add(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), '#6b4a2c', { at: [x, TOWER_TOP + 1.45, z] })
    clay.add(new THREE.SphereGeometry(0.11, 10, 8), '#f0c23c', { at: [x, TOWER_TOP + 2.8, z] })
    clay.add(new THREE.TorusGeometry(TOWER_RADIUS * 1.07, 0.14, 6, 28), '#b9ad98', {
      at: [x, -5.4, z],
      turn: [Math.PI / 2, 0, 0],
    })
  }

  // Portão com grade, na frente, e a ponte sobre o fosso.
  const gate = WALL + 0.1
  clay.add(box(5.6, 5.2, 0.7), '#c4b8a2', { at: [0, -5.1, WALL] })
  clay.add(new THREE.CylinderGeometry(1.7, 1.7, 0.8, 24), '#40302a', {
    at: [0, -4.6, gate],
    turn: [Math.PI / 2, 0, 0],
  })
  clay.add(box(3.4, 2.9, 0.8), '#40302a', { at: [0, -6, gate] })
  for (let i = -3; i <= 3; i++) {
    const top = -4.6 + Math.sqrt(1.7 ** 2 - (i * 0.48) ** 2)
    clay.add(box(0.12, top + 7.4, 0.12), '#7d8489', { at: [i * 0.48, (top - 7.4) / 2, gate + 0.45] })
  }
  for (const y of [-6.7, -5.8, -4.9, -4]) clay.add(box(3.1, 0.12, 0.1), '#7d8489', { at: [0, y, gate + 0.42] })
  for (let i = 0; i < 22; i++) {
    clay.add(box(3.6, 0.22, 0.5), new THREE.Color().setHSL(0.07, 0.42, 0.3 + random() * 0.08), {
      at: [0, -7.45, WALL + 0.6 + i * 0.54],
    })
  }
  for (const x of [-1.8, 1.8]) {
    clay.add(box(0.2, 0.2, 12), '#5b3d25', { at: [x, -6.5, WALL + 6.2] })
    for (let i = 0; i < 6; i++) clay.add(box(0.24, 1, 0.24), '#5b3d25', { at: [x, -6.95, WALL + 0.8 + i * 2.2] })
  }

  return new THREE.Mesh(clay.geometry(), clayMaterial())
}

function corners(): Array<[number, number]> {
  return [
    [-TOWER, -TOWER],
    [TOWER, -TOWER],
    [TOWER, TOWER],
    [-TOWER, TOWER],
  ]
}

function pennants(): Array<{ mesh: THREE.Mesh; wave(time: number): void }> {
  const colors = [0xd8383f, 0x2f73c9, 0xd8383f, 0x2f73c9]
  return corners().map(([x, z], i) => {
    const length = 1.7
    const geometry = new THREE.PlaneGeometry(length, 0.85, 10, 1)
    const position = geometry.getAttribute('position')
    const rest: Array<[number, number]> = []
    for (let k = 0; k < position.count; k++) {
      const along = position.getX(k) / length + 0.5
      rest.push([along * length, position.getY(k) * (1 - along * 0.92)])
    }
    const mesh = new THREE.Mesh(
      geometry,
      matte({ color: colors[i], side: THREE.DoubleSide }),
    )
    mesh.position.set(x, TOWER_TOP + 2.25, z)
    mesh.rotation.y = -0.5
    const wave = (time: number) => {
      rest.forEach(([along, y], k) => {
        position.setXYZ(k, along, y, Math.sin(along * 3.4 - time * 4.2 + i) * 0.17 * along)
      })
      position.needsUpdate = true
      geometry.computeVertexNormals()
    }
    wave(0)
    return { mesh, wave }
  })
}

// -- paisagem ----------------------------------------------------------------------

/**
 * Fosso, campina e montanhas. As colinas próximas ficam sempre abaixo da linha que
 * vai da câmera mais baixa até a mesa; as montanhas altas só começam além de onde a
 * câmera alcança.
 */
function landHeight(x: number, z: number, s: number): number {
  const shore = s + (noise(x * 0.16 + 60, z * 0.16 + 60) - 0.5) * 2.2
  const bank = THREE.MathUtils.lerp(-10.5, MEADOW, smooth(shore, 24.5, 28))
  const bumps = (fbm(x * 0.07 + 80, z * 0.07 + 80) - 0.5) * 2.6 * smooth(s, 29, 40)
  const ridge = 1 - Math.abs(fbm(x * 0.021 + 30, z * 0.021 + 30) * 2 - 1)
  const allowed = 0.16 * (s - 22) - 1 - MEADOW
  const hills = smooth(s, 38, 74) * Math.max(ridge - 0.35, 0) * 1.5 * allowed
  const peaks = smooth(s, 118, 210) * (12 + ridge ** 3 * 74)
  return bank + (bumps + hills) * (1 - onPath(x, z, s) * 0.9) + peaks
}

/** Caminho de terra que sai da ponte. */
function onPath(x: number, z: number, s: number): number {
  if (z < 0 || s > 96) return 0
  const middle = Math.sin((z - 28) * 0.09) * smooth(z, 28, 60) * 7
  return 1 - smooth(Math.abs(x - middle), 1.5, 2.6)
}

const GRASS = ['#6b9a45', '#83ad52', '#55853f', '#9dbb61'].map((c) => new THREE.Color(c))
const ROCK = new THREE.Color('#8f9488')
const SAND = new THREE.Color('#cbb98a')
const DIRT = new THREE.Color('#c0a271')
const FOREST = new THREE.Color('#3f7a3d')

function landColor(x: number, y: number, z: number, s: number, slope: number): THREE.Color {
  const patch = fbm(x * 0.06 + 11, z * 0.06 + 11, 0, 3)
  const tint = new THREE.Color().lerpColors(GRASS[0], GRASS[patch > 0.5 ? 1 : 2], Math.abs(patch - 0.5) * 3)
  tint.lerp(GRASS[3], noise(x * 0.9, z * 0.9) * 0.28)
  tint.lerp(FOREST, smooth(y, 2, 34) * 0.55)
  if (s > 60) tint.lerp(ROCK, smooth(slope, 0.5, 0.75) * 0.5)
  tint.lerp(DIRT, onPath(x, z, s) * 0.95)
  return s < 40 ? tint.lerp(SAND, 0.88 * (1 - smooth(y, MEADOW - 1.2, MEADOW - 0.35))) : tint
}

function groundAt(x: number, z: number): number {
  return landHeight(x, z, ringOf(x, z))
}

function plants(): THREE.InstancedMesh[] {
  const pine = new Clay()
    .add(new THREE.CylinderGeometry(0.14, 0.2, 0.9, 6), '#6e4a2c', { at: [0, 0.4, 0] })
    .add(new THREE.ConeGeometry(1.05, 1.6, 7), '#2f6b3a', { at: [0, 1.4, 0] })
    .add(new THREE.ConeGeometry(0.82, 1.4, 7), '#38793f', { at: [0, 2.2, 0], turn: [0, 0.4, 0] })
    .add(new THREE.ConeGeometry(0.52, 1.2, 7), '#458a48', { at: [0, 3, 0] })
    .geometry()
  const oak = new Clay()
    .add(new THREE.CylinderGeometry(0.16, 0.24, 1.2, 6), '#75502f', { at: [0, 0.5, 0] })
    .add(new THREE.IcosahedronGeometry(1.05, 1), '#5b9a3c', { at: [0, 1.9, 0], scale: [1, 0.86, 1] })
    .add(new THREE.IcosahedronGeometry(0.7, 1), '#6cab46', { at: [0.5, 2.4, 0.3] })
    .add(new THREE.IcosahedronGeometry(0.6, 1), '#4f8d36', { at: [-0.6, 2.1, -0.3] })
    .geometry()
  const sheep = new Clay()
    .add(new THREE.IcosahedronGeometry(0.42, 1), '#f7f3ea', { at: [0, 0.55, 0], scale: [1.3, 0.95, 0.95] })
    .add(new THREE.IcosahedronGeometry(0.2, 1), '#4a4348', { at: [0.62, 0.72, 0] })
  for (const [x, z] of [[-0.3, -0.18], [-0.3, 0.18], [0.3, -0.18], [0.3, 0.18]]) {
    sheep.add(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 5), '#4a4348', { at: [x, 0.16, z] })
  }

  const random = seeded(23)
  const spots = (count: number, from: number, to: number, wanted: (x: number, z: number) => boolean) => {
    const places = []
    for (let tries = 0; places.length < count && tries < count * 40; tries++) {
      const { x, z } = onRing(from + (to - from) * random() ** 1.4, random() * Math.PI * 2)
      if (onPath(x, z, 40) > 0 || HOUSES.some(([hx, hz]) => Math.hypot(x - hx, z - hz) < 4.5) || !wanted(x, z)) continue
      places.push({ x, y: groundAt(x, z) - 0.12, z, scale: 0.75 + random() * 0.75, turn: random() * 6 })
    }
    return places
  }
  const wood = (x: number, z: number) => noise(x * 0.055 + 3, z * 0.055 + 3)
  return [
    scatter(pine, clayMaterial(), spots(260, 30, 112, (x, z) => wood(x, z) > 0.52)),
    scatter(oak, clayMaterial(), spots(120, 29.5, 90, (x, z) => wood(x, z) < 0.5)),
    scatter(sheep.geometry(), clayMaterial(), spots(16, 30, 44, (x, z) => wood(x, z) < 0.45)),
  ]
}

const HOUSES: Array<[number, number, number, string]> = [
  [7.5, 33, 0.3, '#c2563c'],
  [-7, 35, -0.5, '#b8733a'],
  [12, 40, 1.1, '#a8483a'],
  [-12, 42, 0.2, '#c2563c'],
  [5, 46, -0.9, '#b8733a'],
]

function village(): THREE.Mesh {
  const clay = new Clay()
  for (const [x, z, turn, roof] of HOUSES) {
    const y = groundAt(x, z) - 0.3
    const at = (dx: number, dy: number, dz: number): [number, number, number] => [
      x + dx * Math.cos(turn) + dz * Math.sin(turn),
      y + dy,
      z - dx * Math.sin(turn) + dz * Math.cos(turn),
    ]
    clay.add(new THREE.BoxGeometry(3, 2.2, 2.4), '#f3e6cd', { at: at(0, 1.1, 0), turn: [0, turn, 0] })
    clay.add(gable(3.5, 1.65, 3), roof, { at: at(0, 2.15, 0), turn: [0, turn, 0] })
    clay.add(new THREE.BoxGeometry(0.4, 1.3, 0.4), '#9a8d7a', { at: at(0.9, 3.4, 0.5), turn: [0, turn, 0] })
    clay.add(new THREE.BoxGeometry(0.7, 1.3, 0.1), '#6b4a2c', { at: at(0, 0.75, 1.21), turn: [0, turn, 0] })
    for (const dx of [-0.95, 0.95]) {
      clay.add(new THREE.BoxGeometry(0.5, 0.5, 0.1), '#5d86a8', { at: at(dx, 1.3, 1.21), turn: [0, turn, 0] })
    }
  }
  return new THREE.Mesh(clay.geometry(), clayMaterial())
}

/** Telhado de duas águas, com a cumeeira ao longo de x. */
function gable(long: number, tall: number, deep: number): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(-deep / 2, 0)
  shape.lineTo(deep / 2, 0)
  shape.lineTo(0, tall)
  return new THREE.ExtrudeGeometry(shape, { depth: long, bevelEnabled: false })
    .translate(0, 0, -long / 2)
    .rotateY(Math.PI / 2)
}

function cloudRing(): THREE.Mesh {
  const clay = new Clay()
  const random = seeded(77)
  for (let i = 0; i < 13; i++) {
    const angle = (i / 13) * Math.PI * 2 + random() * 0.3
    const far = 190 + random() * 110
    const y = 62 + random() * 45
    for (let k = 0; k < 6; k++) {
      clay.add(new THREE.IcosahedronGeometry(7 + random() * 7, 2), '#ffffff', {
        at: [
          Math.cos(angle) * far - Math.sin(angle) * (k - 2.5) * 8,
          y + random() * 5,
          Math.sin(angle) * far + Math.cos(angle) * (k - 2.5) * 8,
        ],
        scale: [1.2, 0.62, 1.2],
      })
    }
  }
  return new THREE.Mesh(
    clay.geometry(),
    matte({ vertexColors: true, emissive: 0x9fb8c8, emissiveIntensity: 0.25, fog: false }),
  )
}

// -- pedra -------------------------------------------------------------------------

/** Lajotas do pátio, alinhadas à grade de 2 em 2 para ajudar a comparar distâncias. */
function pavingTexture(): THREE.CanvasTexture {
  return paint(2048, (ctx, px) => {
    const random = seeded(19)
    const unit = px / (TABLE_EDGE * 2)
    ctx.fillStyle = '#978b77'
    ctx.fillRect(0, 0, px, px)
    const stone = (x: number, z: number, w: number, h: number) => {
      const gap = 2.6
      const [left, top] = [px / 2 + x * unit + gap, px / 2 + z * unit + gap]
      const [wide, tall] = [w * unit - gap * 2, h * unit - gap * 2]
      ctx.fillStyle = `hsl(${36 + random() * 8} ${12 + random() * 9}% ${69 + random() * 8}%)`
      ctx.beginPath()
      ctx.roundRect(left, top, wide, tall, 9)
      ctx.fill()
      ctx.save()
      ctx.clip()
      for (let i = 0; i < 26 * w * h; i++) {
        ctx.fillStyle = random() > 0.5 ? `rgba(255,250,235,${random() * 0.16})` : `rgba(80,66,48,${random() * 0.11})`
        ctx.beginPath()
        ctx.arc(left + random() * wide, top + random() * tall, 1 + random() * 9, 0, 7)
        ctx.fill()
      }
      // Quina clara em cima e escura embaixo: dá volume à pedra.
      ctx.lineWidth = 3
      ctx.strokeStyle = 'rgba(255,250,236,0.4)'
      ctx.strokeRect(left, top, wide + 9, tall + 9)
      ctx.strokeStyle = 'rgba(70,56,40,0.22)'
      ctx.strokeRect(left - 9, top - 9, wide + 9, tall + 9)
      ctx.restore()
    }
    for (let x = -18; x < 18; x += 4) {
      for (let z = -18; z < 18; z += 4) {
        const kind = random()
        if (kind < 0.22) stone(x, z, 4, 4)
        else if (kind < 0.5) {
          stone(x, z, 4, 2)
          stone(x, z + 2, 2, 2)
          stone(x + 2, z + 2, 2, 2)
        } else if (kind < 0.78) {
          stone(x, z, 2, 4)
          stone(x + 2, z, 2, 2)
          stone(x + 2, z + 2, 2, 2)
        } else for (const [dx, dz] of [[0, 0], [2, 0], [0, 2], [2, 2]]) stone(x + dx, z + dz, 2, 2)
      }
    }
    // Musgo nas juntas, perto das bordas.
    for (let i = 0; i < 260; i++) {
      const edge = px * (0.5 + (random() > 0.5 ? 1 : -1) * (0.5 - random() ** 2 * 0.14))
      const along = random() * px
      const [mx, my] = random() > 0.5 ? [edge, along] : [along, edge]
      ctx.fillStyle = `hsla(${84 + random() * 24}, 38%, 40%, ${0.06 + random() * 0.14})`
      ctx.beginPath()
      ctx.arc(mx, my, 6 + random() * 26, 0, 7)
      ctx.fill()
    }
  })
}

function brickTexture(): THREE.CanvasTexture {
  const texture = paint(512, (ctx, px) => {
    const random = seeded(31)
    ctx.fillStyle = '#8b806d'
    ctx.fillRect(0, 0, px, px)
    const rows = 8
    const columns = 4
    const [w, h] = [px / columns, px / rows]
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        ctx.fillStyle = `hsl(${34 + random() * 10} ${11 + random() * 9}% ${57 + random() * 15}%)`
        const x = (column + (row % 2) / 2) * w
        // A última pedra da fileira continua do outro lado, para a emenda não aparecer.
        for (const left of [x, x - px]) {
          ctx.beginPath()
          ctx.roundRect(left + 3, row * h + 3, w - 6, h - 6, 7)
          ctx.fill()
        }
      }
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}
