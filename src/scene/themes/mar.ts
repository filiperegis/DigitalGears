import * as THREE from 'three'
import {
  Clay,
  clayMaterial,
  fbm,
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

const SEABED = -9
const COLUMN_TOP = -1.5

/** A mesa é o teto de um templo afundado, com um recife e peixes em volta. */
export function mar(): Scenery {
  const group = new THREE.Group()
  const clock = { value: 0 }
  const ripples = causticTexture()

  const table = slab(
    1,
    new THREE.MeshStandardMaterial({ map: mosaicTexture(), roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0xd9d2bd, roughness: 0.9 }),
    0.4,
  )
  const lightOnTable = new THREE.Mesh(
    new THREE.PlaneGeometry(TABLE_EDGE * 2 - 0.3, TABLE_EDGE * 2 - 0.3).rotateX(-Math.PI / 2),
    causticMaterial(ripples, clock, 0.085),
  )
  lightOnTable.position.y = 0.006

  const bed = terrain(230, bedHeight, bedColor, { rings: 56, sectors: 132 })
  const lightOnBed = new THREE.Mesh(bed, causticMaterial(ripples, clock, 0.24))
  group.add(table, lightOnTable, temple(), new THREE.Mesh(bed, clayMaterial()), lightOnBed)
  group.add(
    skyDome(240, [
      [-0.2, '#1d6f9c'],
      [0.05, '#2585b0'],
      [0.6, '#6fcbe0'],
      [1, '#c8f3f5'],
    ]),
    ...reef(),
    kelp(clock),
  )

  const schools = fish()
  const air = bubbles(clock)
  group.add(...schools.map((school) => school.mesh), air)

  return {
    group,
    background: new THREE.Color(0x1f769f),
    fog: new THREE.Fog(0x1f769f, 48, 175),
    sun: { color: 0xeafcff, intensity: 2.2 },
    ambient: 0.5,
    update(time) {
      clock.value = time
      for (const school of schools) school.swim(time)
    },
  }
}

// -- templo ------------------------------------------------------------------------

function temple(): THREE.Mesh {
  const clay = new Clay()
  const random = seeded(3)
  const marble = () => new THREE.Color().setHSL(0.12, 0.2 + random() * 0.06, 0.74 + random() * 0.08)
  const edge = TABLE_EDGE
  clay.add(new THREE.BoxGeometry(edge * 2 - 0.9, 0.5, edge * 2 - 0.9), '#c7bfa6', { at: [0, -1.2, 0] })

  const line = edge - 1.6
  const spots: Array<[number, number]> = []
  for (let i = 0; i <= 5; i++) {
    const at = -line + (i / 5) * line * 2
    spots.push([at, -line], [at, line])
    if (i > 0 && i < 5) spots.push([-line, at], [line, at])
  }
  const tall = COLUMN_TOP - SEABED
  for (const [x, z] of spots) {
    clay.add(new THREE.BoxGeometry(2.2, 0.4, 2.2), marble(), { at: [x, COLUMN_TOP - 0.15, z] })
    clay.add(new THREE.CylinderGeometry(0.98, 0.78, 0.4, 12), marble(), { at: [x, COLUMN_TOP - 0.55, z] })
    clay.add(new THREE.CylinderGeometry(0.76, 0.9, tall, 12), marble(), { at: [x, SEABED + tall / 2 - 0.6, z] })
    clay.add(new THREE.CylinderGeometry(1.15, 1.25, 0.6, 12), marble(), { at: [x, SEABED + 0.5, z] })
  }
  // Degraus em volta.
  for (const [size, y] of [[edge + 1, SEABED + 0.1], [edge + 2.6, SEABED - 0.35]]) {
    clay.add(new THREE.BoxGeometry(size * 2, 0.55, size * 2), '#bdb59c', { at: [0, y, 0] })
  }
  // Uma coluna caída conta que o templo é antigo.
  for (let i = 0; i < 4; i++) {
    clay.add(new THREE.CylinderGeometry(0.85, 0.85, 2, 12), marble(), {
      at: [22.5 + i * 0.7, SEABED + 0.75 - i * 0.05, -9 + i * 2.35],
      turn: [Math.PI / 2 + 0.04, 0, -0.28],
    })
  }
  return new THREE.Mesh(clay.geometry(), clayMaterial())
}

/** Mosaico claro, com uma rosa dos ventos no meio e ondas na borda. */
function mosaicTexture(): THREE.CanvasTexture {
  return paint(2048, (ctx, px) => {
    const random = seeded(61)
    const unit = px / (TABLE_EDGE * 2)
    const cell = unit / 2
    ctx.fillStyle = '#b9b49d'
    ctx.fillRect(0, 0, px, px)
    const half = TABLE_EDGE
    for (let x = -33; x < 33; x++) {
      for (let y = -33; y < 33; y++) {
        const [cx, cy] = [(x + 0.5) / 2, (y + 0.5) / 2]
        const r = Math.hypot(cx, cy)
        const angle = Math.atan2(cy, cx)
        const border = half - Math.max(Math.abs(cx), Math.abs(cy))
        const point = 6.2 * (0.36 + 0.64 * Math.abs(Math.cos(angle * 4)) ** 5)
        let [hue, sat, light] = [44, 26, 83]
        if (r < 1.1) [hue, sat, light] = [40, 52, 72]
        else if (r < point) [hue, sat, light] = [188, 34, 70]
        else if (r > 6.7 && r < 7.6) [hue, sat, light] = [196, 32, 64]
        else if (border < 0.6) [hue, sat, light] = [197, 34, 58]
        else if (border < 2.1) {
          const along = Math.abs(cx) > Math.abs(cy) ? cy : cx
          if (Math.abs(border - 1.35 + Math.sin(along * 1.6) * 0.42) < 0.32) [hue, sat, light] = [190, 36, 66]
        }
        ctx.fillStyle = `hsl(${hue + random() * 7} ${sat + random() * 7}% ${light - 3 + random() * 7}%)`
        ctx.beginPath()
        ctx.roundRect(px / 2 + x * cell + 1.3, px / 2 + y * cell + 1.3, cell - 2.6, cell - 2.6, 4)
        ctx.fill()
      }
    }
  })
}

// -- água --------------------------------------------------------------------------

/** Rede de luz que as ondas desenham no fundo. A imagem se repete sem emenda. */
function causticTexture(): THREE.CanvasTexture {
  const px = 256
  const texture = paint(px, (ctx) => {
    const random = seeded(13)
    const cells = 5
    const seeds = Array.from({ length: cells * cells }, (_, i) => [
      ((i % cells) + random()) / cells,
      (Math.floor(i / cells) + random()) / cells,
    ])
    const image = ctx.createImageData(px, px)
    for (let y = 0; y < px; y++) {
      for (let x = 0; x < px; x++) {
        let [near, second] = [9, 9]
        for (const [sx, sy] of seeds) {
          const dx = Math.abs(sx - x / px)
          const dy = Math.abs(sy - y / px)
          const d = Math.hypot(Math.min(dx, 1 - dx), Math.min(dy, 1 - dy))
          if (d < near) [near, second] = [d, near]
          else if (d < second) second = d
        }
        const v = Math.max(1 - (second - near) * cells * 2.2, 0) ** 3 * 255
        image.data.set([v, v, v, 255], (y * px + x) * 4)
      }
    }
    ctx.putImageData(image, 0, 0)
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.NoColorSpace
  return texture
}

/** Duas redes de luz que correm em sentidos diferentes; brilha onde elas se cruzam. */
function causticMaterial(map: THREE.Texture, clock: { value: number }, strength: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, time: clock, strength: { value: strength } },
    vertexShader: /* glsl */ `
      varying vec2 at;
      varying float far;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vec4 seen = viewMatrix * world;
        at = world.xz;
        far = -seen.z;
        gl_Position = projectionMatrix * seen;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform float time;
      uniform float strength;
      varying vec2 at;
      varying float far;
      void main() {
        float a = texture2D(map, at * 0.071 + time * vec2(0.011, 0.007)).r;
        float b = texture2D(map, at * 0.059 - time * vec2(0.008, 0.012) + 0.37).r;
        float light = (min(a, b) * 1.6 + a * b) * strength * (1.0 - smoothstep(50.0, 140.0, far));
        gl_FragColor = vec4(vec3(0.75, 1.0, 0.98) * light, 1.0);
      }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  })
}

function bubbles(clock: { value: number }): THREE.Points {
  const random = seeded(88)
  const count = 190
  const position = new Float32Array(count * 3)
  const look = new Float32Array(count * 2)
  const vents = Array.from({ length: 9 }, () => onRing(20.5 + random() * 13, random() * Math.PI * 2))
  for (let i = 0; i < count; i++) {
    const vent = vents[i % vents.length]
    position.set([vent.x + (random() - 0.5) * 1.3, 0, vent.z + (random() - 0.5) * 1.3], i * 3)
    look.set([0.1 + random() ** 2 * 0.26, random()], i * 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('look', new THREE.BufferAttribute(look, 2))
  const points = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: { time: clock, density: { value: Math.min(window.devicePixelRatio, 2) } },
      vertexShader: /* glsl */ `
        attribute vec2 look;
        uniform float time;
        uniform float density;
        varying float fade;
        void main() {
          float k = fract(look.y + time * (0.05 + look.x * 0.12));
          vec3 p = position;
          p.y = ${SEABED.toFixed(1)} + k * 17.0;
          p.x += sin(time * 1.7 + look.y * 40.0) * 0.22 * k;
          p.z += cos(time * 1.4 + look.y * 31.0) * 0.22 * k;
          fade = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.75, 1.0, k));
          vec4 seen = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * seen;
          gl_PointSize = look.x * (0.6 + k * 0.7) * density * 1400.0 / -seen.z;
        }`,
      fragmentShader: /* glsl */ `
        varying float fade;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p) * 2.0;
          if (d > 1.0) discard;
          float rim = smoothstep(0.55, 0.95, d) * 0.6;
          float shine = 1.0 - smoothstep(0.0, 0.2, length(p - vec2(-0.16, -0.18)));
          gl_FragColor = vec4(0.88, 1.0, 1.0, (0.1 + rim + shine * 0.8) * fade);
        }`,
      transparent: true,
      depthWrite: false,
    }),
  )
  points.frustumCulled = false
  return points
}

// -- recife ------------------------------------------------------------------------

function bedHeight(x: number, z: number, s: number): number {
  const dunes = (fbm(x * 0.09 + 20, z * 0.09 + 20) - 0.5) * 2.4 * THREE.MathUtils.smoothstep(s, 19, 28)
  const far = THREE.MathUtils.smoothstep(s, 45, 120) * fbm(x * 0.03 + 70, z * 0.03 + 70) * 12
  return SEABED - 0.5 + dunes + Math.min(far, Math.max(0.16 * (s - 22) + 5, 0))
}

const [SAND, SHADE, WEED] = ['#e6d5a3', '#bfae84', '#5d8f77'].map((c) => new THREE.Color(c))

function bedColor(x: number, y: number, z: number): THREE.Color {
  const tint = new THREE.Color().lerpColors(SAND, SHADE, fbm(x * 0.35, z * 0.35, 0, 2) * 0.8)
  return tint.lerp(WEED, THREE.MathUtils.smoothstep(noise(x * 0.07 + 9, z * 0.07 + 9), 0.6, 0.85) * 0.7 + (y > -5 ? 0.15 : 0))
}

/** Corais de vários feitios, em moitas, e estrelas-do-mar. */
function reef(): THREE.InstancedMesh[] {
  const random = seeded(17)
  const branching = (color: string, tip: string) => {
    const clay = new Clay()
    const grow = (x: number, y: number, z: number, lean: number, turn: number, length: number, depth: number) => {
      const up = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(lean, turn, 0, 'YXZ'))
      const end = new THREE.Vector3(x, y, z).addScaledVector(up, length)
      const thick = 0.07 + depth * 0.06
      clay.add(new THREE.CylinderGeometry(thick * 0.75, thick, length, 6), color, {
        at: [(x + end.x) / 2, (y + end.y) / 2, (z + end.z) / 2],
        turn: new THREE.Euler().setFromQuaternion(
          new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), up),
        ).toArray().slice(0, 3) as [number, number, number],
      })
      if (depth === 0) {
        clay.add(new THREE.IcosahedronGeometry(thick * 1.35, 0), tip, { at: [end.x, end.y, end.z] })
        return
      }
      for (let i = 0; i < 3; i++) {
        grow(end.x, end.y, end.z, 0.35 + random() * 0.45, turn + (i * Math.PI * 2) / 3 + random(), length * 0.72, depth - 1)
      }
    }
    for (let i = 0; i < 3; i++) grow(0, 0, 0, 0.3, i * 2.1, 0.8, 2)
    return clay.geometry()
  }
  const brain = new Clay()
    .add(new THREE.IcosahedronGeometry(1, 2), '#e58a4a', { at: [0, 0.3, 0], scale: [1.1, 0.75, 1] })
    .add(new THREE.IcosahedronGeometry(0.55, 1), '#f0a55f', { at: [1.1, 0.15, 0.4], scale: [1, 0.8, 1] })
    .geometry()
  const tubes = new Clay()
  for (let i = 0; i < 8; i++) {
    const [x, z, tall] = [(random() - 0.5) * 1.5, (random() - 0.5) * 1.5, 0.8 + random() * 1.5]
    const lean = (random() - 0.5) * 0.3
    tubes.add(new THREE.CylinderGeometry(0.24, 0.17, tall, 9, 1), '#9a63d6', { at: [x, tall / 2, z], turn: [lean, 0, lean] })
    tubes.add(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 9), '#53307e', { at: [x, tall + 0.01, z], turn: [lean, 0, lean] })
  }
  const star = new Clay().add(starfish(), '#f2643d')
  const rocks = new Clay()
    .add(new THREE.IcosahedronGeometry(1, 1), '#7d8f92', { scale: [1.4, 0.8, 1.1] })
    .add(new THREE.IcosahedronGeometry(0.7, 1), '#8fa09f', { at: [1.1, -0.1, 0.6] })

  const patches = Array.from({ length: 22 }, () => onRing(21.5 + random() ** 1.3 * 34, random() * Math.PI * 2))
  const spots = (count: number, spread: number, big = 1) =>
    Array.from({ length: count }, () => {
      const patch = patches[Math.floor(random() * patches.length)]
      let [x, z] = [patch.x + (random() - 0.5) * spread, patch.z + (random() - 0.5) * spread]
      const s = ringOf(x, z)
      if (s < 20) [x, z] = [(x * 21) / s, (z * 21) / s]
      return { x, y: bedHeight(x, z, ringOf(x, z)) - 0.1, z, scale: big * (0.7 + random() * 0.8), turn: random() * 6 }
    })
  return [
    scatter(branching('#e8467c', '#ffb3cd'), clayMaterial(), spots(40, 8, 1.05)),
    scatter(branching('#f2b632', '#fff0b8'), clayMaterial(), spots(32, 8, 0.95)),
    scatter(brain, clayMaterial(), spots(38, 9)),
    scatter(tubes.geometry(), clayMaterial(), spots(30, 9)),
    scatter(rocks.geometry(), clayMaterial(), spots(44, 11)),
    scatter(star.geometry(), clayMaterial(), spots(26, 16, 0.8)),
  ]
}

function starfish(): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const [r, a] = [i % 2 ? 0.26 : 0.75, (i / 10) * Math.PI * 2]
    if (i === 0) shape.moveTo(r, 0)
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  return new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelSize: 0.05, bevelThickness: 0.1, bevelSegments: 1 })
    .rotateX(-Math.PI / 2)
    .translate(0, 0.18, 0)
}

/** Algas compridas que balançam com a correnteza. */
function kelp(clock: { value: number }): THREE.InstancedMesh {
  const blade = new THREE.PlaneGeometry(0.55, 5, 1, 10).translate(0, 2.5, 0)
  const position = blade.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const k = position.getY(i) / 5
    position.setX(i, position.getX(i) * (1 - k * 0.75) + Math.sin(k * 9) * 0.12)
  }
  blade.computeVertexNormals()
  const material = new THREE.MeshStandardMaterial({ color: 0x5d9c4a, side: THREE.DoubleSide, roughness: 0.8 })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = clock
    shader.vertexShader = `uniform float time;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float sway = position.y * position.y * 0.035;
      transformed.x += sin(time * 0.9 + instanceMatrix[3].x + position.y * 0.5) * sway;
      transformed.z += cos(time * 0.7 + instanceMatrix[3].z + position.y * 0.4) * sway;`,
    )
  }
  const random = seeded(29)
  const groves = Array.from({ length: 13 }, () => onRing(22.5 + random() * 26, random() * Math.PI * 2))
  const places = Array.from({ length: 210 }, (_, i) => {
    const grove = groves[i % groves.length]
    const [x, z] = [grove.x + (random() - 0.5) * 3.4, grove.z + (random() - 0.5) * 3.4]
    return { x, y: bedHeight(x, z, ringOf(x, z)) - 0.2, z, scale: 0.5 + random() * 0.6, turn: random() * 6 }
  })
  return scatter(blade, material, places)
}

// -- peixes ------------------------------------------------------------------------

function fishShape(body: string, fin: string, stripe: string): THREE.BufferGeometry {
  const clay = new Clay()
    .add(new THREE.SphereGeometry(0.5, 12, 9), body, { scale: [1.25, 0.8, 0.42] })
    .add(new THREE.SphereGeometry(0.5, 12, 9), stripe, { at: [0.08, 0, 0], scale: [0.28, 0.82, 0.45] })
    .add(new THREE.ConeGeometry(0.42, 0.62, 4), fin, { at: [-0.82, 0, 0], turn: [0, 0, -Math.PI / 2], scale: [1, 1, 0.22] })
    .add(new THREE.ConeGeometry(0.3, 0.5, 4), fin, { at: [-0.05, 0.42, 0], turn: [0, 0, 0.5], scale: [1, 1, 0.2] })
  for (const side of [-1, 1]) {
    clay.add(new THREE.SphereGeometry(0.085, 8, 6), '#ffffff', { at: [0.42, 0.08, side * 0.14] })
    clay.add(new THREE.SphereGeometry(0.05, 8, 6), '#16202a', { at: [0.46, 0.08, side * 0.19] })
  }
  return clay.geometry()
}

/** Cardumes que dão voltas na mesa, sempre abaixo do tampo ou fora dele. */
function fish(): Array<{ mesh: THREE.InstancedMesh; swim(time: number): void }> {
  const random = seeded(53)
  const school = (
    geometry: THREE.BufferGeometry,
    count: number,
    size: number,
    path: { s: number; y: number; speed: number; start: number; spread: number },
  ) => {
    const mesh = new THREE.InstancedMesh(geometry, clayMaterial(), count)
    mesh.frustumCulled = false
    const each = Array.from({ length: count }, () => ({
      lag: (random() - 0.5) * path.spread,
      out: (random() - 0.5) * 3.4,
      up: (random() - 0.5) * 2,
      size: size * (0.75 + random() * 0.5),
      beat: random() * 6,
    }))
    const dummy = new THREE.Object3D()
    const swim = (time: number) => {
      each.forEach((one, i) => {
        const angle = path.start + one.lag + time * path.speed
        const s = path.s + one.out + Math.sin(time * 0.3 + one.beat) * 0.6
        const here = onRing(s, angle)
        const ahead = onRing(s, angle + Math.sign(path.speed) * 0.02)
        const heading = Math.atan2(-(ahead.z - here.z), ahead.x - here.x)
        dummy.position.set(here.x, path.y + one.up + Math.sin(time * 0.7 + one.beat) * 0.3, here.z)
        dummy.rotation.set(0, heading + Math.sin(time * 6 + one.beat) * 0.13, 0)
        dummy.scale.setScalar(one.size)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
    }
    swim(0)
    return { mesh, swim }
  }
  return [
    school(fishShape('#ff8a2b', '#ff6a1c', '#ffffff'), 16, 1.15, { s: 22.5, y: -3.6, speed: 0.085, start: 0.4, spread: 1.7 }),
    school(fishShape('#2f7de0', '#ffd23f', '#143a86'), 20, 1, { s: 25, y: -4.4, speed: -0.07, start: 2.6, spread: 2 }),
    school(fishShape('#ffd84a', '#f5b81f', '#4a4f63'), 18, 0.9, { s: 21.5, y: -5.6, speed: 0.1, start: 4.2, spread: 1.8 }),
    school(fishShape('#e65a9b', '#b83a86', '#ffd3e6'), 12, 1.3, { s: 28, y: -3.2, speed: -0.055, start: 5.4, spread: 1.4 }),
  ]
}
