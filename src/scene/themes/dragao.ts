import * as THREE from 'three'
import { Clay, noise, rod } from './kit'
import { aim, type Flyer } from './visitantes'

/** Medidas em unidades do modelo: 9 do focinho à ponta da cauda, 10 de asa a asa. */
const RINGS = 44
const SIDES = 14
const NOSE = 3.0
const TAIL = -6.2
/** Raio do corpo ao longo da espinha, do pescoço (0) à cauda (1). */
const GIRTH: Array<[at: number, radius: number]> = [
  [0, 0.27], [0.12, 0.25], [0.24, 0.36], [0.34, 0.66], [0.44, 0.72], [0.54, 0.5], [0.66, 0.3], [0.85, 0.13], [1, 0.03],
]

function girth(k: number): number {
  const i = Math.max(1, GIRTH.findIndex(([at]) => at >= k))
  const [[a, from], [b, to]] = [GIRTH[i - 1], GIRTH[i]]
  return THREE.MathUtils.lerp(from, to, THREE.MathUtils.smoothstep(k, a, b))
}

/** Tubo de pontos quaisquer, refeito a cada quadro: serve para o corpo e para os ossos da asa. */
class Tube {
  readonly geometry = new THREE.BufferGeometry()
  private readonly position: THREE.BufferAttribute
  private readonly side = new THREE.Vector3()
  private readonly up = new THREE.Vector3()
  private readonly line = new THREE.Vector3()

  constructor(
    private readonly count: number,
    private readonly sides: number,
    color: (ring: number, angle: number) => THREE.Color,
  ) {
    this.position = new THREE.BufferAttribute(new Float32Array(count * sides * 3), 3)
    const colors = new Float32Array(count * sides * 3)
    const index: number[] = []
    for (let ring = 0; ring < count; ring++) {
      for (let i = 0; i < sides; i++) {
        color(ring, (i / sides) * Math.PI * 2).toArray(colors, (ring * sides + i) * 3)
        if (ring === 0) continue
        const [a, b] = [(ring - 1) * sides + i, (ring - 1) * sides + ((i + 1) % sides)]
        index.push(a, a + sides, b, b, a + sides, b + sides)
      }
    }
    this.geometry.setAttribute('position', this.position)
    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    this.geometry.setIndex(index)
  }

  shape(points: THREE.Vector3[], radius: (ring: number) => number, upright: THREE.Vector3): void {
    for (let ring = 0; ring < this.count; ring++) {
      this.line.copy(points[Math.min(ring + 1, this.count - 1)]).sub(points[Math.max(ring - 1, 0)]).normalize()
      this.side.crossVectors(upright, this.line).normalize()
      this.up.crossVectors(this.line, this.side)
      const r = radius(ring)
      for (let i = 0; i < this.sides; i++) {
        const angle = (i / this.sides) * Math.PI * 2
        const p = points[ring]
        const [c, s] = [Math.cos(angle) * r, Math.sin(angle) * r]
        this.position.setXYZ(
          ring * this.sides + i,
          p.x + this.side.x * c + this.up.x * s,
          p.y + this.side.y * c + this.up.y * s,
          p.z + this.side.z * c + this.up.z * s,
        )
      }
    }
    this.position.needsUpdate = true
    this.geometry.computeVertexNormals()
  }
}

// -- asa ---------------------------------------------------------------------------

const [ALONG, ACROSS] = [22, 7]
/** Onde fica o punho, de onde saem os dedos que esticam a membrana. */
const WRIST = 0.42
/** Pontas dos dedos: quanto ao longo da asa e quanto para trás. */
const TIPS: Array<[out: number, back: number]> = [[1, 0.5], [0.8, 1.55], [0.56, 2.05], [0.32, 2.15]]
const SPAN = 5

/** Borda de trás, com a barriga que a membrana faz entre um dedo e outro. */
function trailing(u: number): number {
  const stops: Array<[number, number]> = [[0, 1.75], [0.32, 2.15], [0.56, 2.05], [0.8, 1.55], [1, 0.5]]
  const i = Math.max(1, stops.findIndex(([at]) => at >= u))
  const [[a, from], [b, to]] = [stops[i - 1], stops[i]]
  const k = (u - a) / (b - a)
  return THREE.MathUtils.lerp(from, to, k) - Math.sin(k * Math.PI) * 0.42
}

/** Borda da frente: sai do ombro para a frente até o punho e depois varre para trás. */
const leading = (u: number) => (u < WRIST ? -0.75 * Math.sin((u / WRIST) * Math.PI * 0.5) : -0.75 + ((u - WRIST) / (1 - WRIST)) ** 1.6 * 1.25)

/**
 * A asa é uma folha dobrada ao longo do comprimento. O ombro manda, e o punho e a
 * ponta seguem atrasados: é o atraso que faz parecer que ela empurra o ar.
 */
class Wing {
  readonly group = new THREE.Group()
  private readonly sheet = new THREE.BufferGeometry()
  private readonly position = new THREE.BufferAttribute(new Float32Array((ALONG + 1) * (ACROSS + 1) * 3), 3)
  private readonly bones: Array<{ tube: Tube; path: Array<[u: number, v: number]>; points: THREE.Vector3[]; thick: number }>
  /** Altura e avanço lateral de cada fatia ao longo da asa. */
  private readonly rise = new Float32Array(ALONG + 1)
  private readonly reach = new Float32Array(ALONG + 1)
  private fold = 0

  constructor(private readonly hand: 1 | -1, skin: THREE.Material, membrane: THREE.Material) {
    const colors: number[] = []
    const index: number[] = []
    const [root, edge, tint] = [new THREE.Color('#7d1420'), new THREE.Color('#e8742c'), new THREE.Color()]
    for (let i = 0; i <= ALONG; i++) {
      for (let j = 0; j <= ACROSS; j++) {
        const [u, v] = [i / ALONG, j / ACROSS]
        const veins = noise(u * 16, v * 5, 5) * 0.35
        tint.lerpColors(root, edge, THREE.MathUtils.clamp(v * 0.75 + u * 0.15 + veins - 0.12, 0, 1))
        colors.push(tint.r, tint.g, tint.b)
        if (i > 0 && j > 0) {
          const d = i * (ACROSS + 1) + j
          const b = d - ACROSS - 1
          if (hand > 0) index.push(b - 1, b, d - 1, d - 1, b, d)
          else index.push(b - 1, d - 1, b, d - 1, d, b)
        }
      }
    }
    this.sheet.setAttribute('position', this.position)
    this.sheet.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    this.sheet.setIndex(index)
    const dark = new THREE.Color('#5c0f1a')
    const bone = (path: Array<[number, number]>, thick: number) => ({
      tube: new Tube(path.length, 6, () => dark),
      path,
      points: path.map(() => new THREE.Vector3()),
      thick,
    })
    const arm = Array.from({ length: 7 }, (_, i): [number, number] => [(i / 6) * WRIST, 0])
    this.bones = [
      bone(arm, 0.17),
      ...TIPS.map(([out, back]) => {
        const end = (back - leading(out)) / (trailing(out) - leading(out))
        return bone(
          Array.from({ length: 8 }, (_, i): [number, number] => {
            const k = i / 7
            return [THREE.MathUtils.lerp(WRIST, out, k), out === 1 ? 0 : end * k ** 1.25]
          }),
          0.1,
        )
      }),
    ]
    const meshes = [new THREE.Mesh(this.sheet, membrane), ...this.bones.map(({ tube }) => new THREE.Mesh(tube.geometry, skin))]
    for (const mesh of meshes) {
      mesh.castShadow = true
      mesh.frustumCulled = false
      this.group.add(mesh)
    }
  }

  private place(u: number, v: number, out: THREE.Vector3): THREE.Vector3 {
    const at = Math.min(u * ALONG, ALONG - 0.001)
    const i = Math.floor(at)
    const mix = THREE.MathUtils.lerp
    const [front, back] = [leading(u), trailing(u)]
    // Dobrada, a asa recolhe a ponta para trás. No meio, a membrana estufa com o ar.
    const sweep = this.fold * u * u * 1.5
    const billow = Math.sin(v * Math.PI) * 0.16 * (0.4 + u)
    return out.set(
      0.75 - mix(front, back, v) - sweep,
      mix(this.rise[i], this.rise[i + 1], at - i) + billow - v * 0.12,
      this.hand * (0.35 + mix(this.reach[i], this.reach[i + 1], at - i)),
    )
  }

  /** @param beat fase da batida; @param power 1 = batendo, 0 = planando */
  move(beat: number, power: number): void {
    // Sobe dobrada e desce esticada.
    this.fold = Math.max(Math.cos(beat - 0.5), 0) * power * 0.55
    for (let i = 1; i <= ALONG; i++) {
      const u = i / ALONG
      const flap = Math.sin(beat - u * 1.5) * (0.75 - u * 0.1) * power
      const glide = (0.3 - u * 0.42) * (1 - power * 0.7) + Math.sin(beat * 0.3 + u * 3) * 0.03
      const angle = 0.12 + flap + glide - Math.max(Math.cos(beat - 0.9), 0) * power * u * 0.75
      const step = (SPAN / ALONG) * (1 - this.fold * 0.22)
      this.rise[i] = this.rise[i - 1] + Math.sin(angle) * step
      this.reach[i] = this.reach[i - 1] + Math.cos(angle) * step
    }
    this.rise[0] = 0
    const p = new THREE.Vector3()
    for (let i = 0; i <= ALONG; i++) {
      for (let j = 0; j <= ACROSS; j++) {
        this.place(i / ALONG, j / ACROSS, p)
        this.position.setXYZ(i * (ACROSS + 1) + j, p.x, p.y, p.z)
      }
    }
    this.position.needsUpdate = true
    this.sheet.computeVertexNormals()
    for (const { tube, path, points, thick } of this.bones) {
      path.forEach(([u, v], i) => (this.place(u, v, points[i]).y += thick * 0.3))
      tube.shape(points, (ring) => thick * (1 - (ring / path.length) * 0.75), FORWARD)
    }
  }
}

const FORWARD = new THREE.Vector3(0.6, 0.8, 0)
const UP = new THREE.Vector3(0, 1, 0)

// -- dragão ------------------------------------------------------------------------

function skull(): THREE.BufferGeometry {
  const [red, deep, bone, eye] = ['#b3202a', '#7d1420', '#e9dcbc', '#ffd23c']
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const head = new Clay()
    .add(new THREE.SphereGeometry(0.42, 18, 14), red, { at: [0.1, 0.02, 0], scale: [1.15, 0.85, 0.9] })
    .add(new THREE.CapsuleGeometry(0.24, 0.62, 6, 14), red, { at: [0.72, -0.06, 0], turn: [0, 0, Math.PI / 2 - 0.12], scale: [0.72, 1, 1] })
    .add(new THREE.CapsuleGeometry(0.17, 0.62, 6, 12), deep, { at: [0.62, -0.33, 0], turn: [0, 0, Math.PI / 2 - 0.34], scale: [0.6, 1, 1] })
  for (const side of [-1, 1]) {
    rod(head, v(-0.05, 0.25, side * 0.22), v(-0.62, 0.52, side * 0.36), 0.085, bone)
    rod(head, v(-0.6, 0.51, side * 0.36), v(-1.05, 0.5, side * 0.3), 0.05, bone)
    rod(head, v(-0.15, -0.02, side * 0.36), v(-0.6, -0.02, side * 0.58), 0.06, deep)
    head
      .add(new THREE.SphereGeometry(0.1, 12, 8), eye, { at: [0.32, 0.18, side * 0.29] })
      .add(new THREE.SphereGeometry(0.05, 8, 6), '#1a0d08', { at: [0.38, 0.2, side * 0.345] })
      .add(new THREE.SphereGeometry(0.07, 8, 6), deep, { at: [1.12, 0.09, side * 0.13] })
  }
  for (let i = 0; i < 5; i++) for (const side of [-1, 1]) {
    head.add(new THREE.ConeGeometry(0.035, 0.13, 6), bone, { at: [0.62 + i * 0.12, -0.2, side * 0.17], turn: [Math.PI, 0, 0] })
  }
  return head.geometry()
}

/** Pernas encolhidas para trás, como as de uma ave em voo. */
function legs(): THREE.BufferGeometry {
  const [red, bone] = ['#9c1b26', '#e9dcbc']
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const clay = new Clay()
  for (const side of [-1, 1]) {
    const pairs: Array<[number, number]> = [[-0.85, 1], [0.95, 0.72]]
    for (const [x, size] of pairs) {
      const z = side * 0.42
      rod(clay, v(x, -0.3, z), v(x - 0.55 * size, -0.72 * size - 0.1, z * 1.35), 0.22 * size, red)
      rod(clay, v(x - 0.55 * size, -0.72 * size - 0.1, z * 1.35), v(x - 1.35 * size, -0.62 * size - 0.1, z * 1.25), 0.12 * size, red)
      for (const toe of [-0.14, 0, 0.14]) {
        rod(clay, v(x - 1.35 * size, -0.62 * size - 0.1, z * 1.25), v(x - 1.72 * size, -0.74 * size - 0.1, z * 1.25 + toe), 0.045 * size, bone)
      }
    }
  }
  return clay.geometry()
}

/** Sopro de fogo: um desenho só, sempre de frente para a câmera, que ondula e apaga. */
function breath() {
  const geometry = new THREE.PlaneGeometry(1, 2, 1, 1).translate(0.5, 0, 0)
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, power: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 at;
      void main() {
        at = vec2(position.x, position.y);
        vec4 mouth = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec3 x = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
        vec3 y = normalize(cross(normalize(mouth.xyz), x));
        float size = length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * vec4(mouth.xyz + (x * position.x * 3.6 + y * position.y * 0.95) * size, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float time;
      uniform float power;
      varying vec2 at;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float soft(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
      }
      void main() {
        float x = at.x;
        vec2 q = vec2(x * 5.0 - time * 9.0, at.y * 3.0);
        float curl = soft(q) * 0.65 + soft(q * 2.3 + 7.0) * 0.35;
        float wide = 0.06 + 0.8 * pow(x, 0.8);
        float body = 1.0 - smoothstep(0.35, 1.0, abs(at.y + (curl - 0.5) * 0.5 * x) / wide);
        float reach = 1.0 - smoothstep(0.45, 1.0, x / max(power, 0.01) + (curl - 0.5) * 0.7);
        float heat = body * reach;
        vec3 color = mix(vec3(0.75, 0.10, 0.02), vec3(1.0, 0.46, 0.06), smoothstep(0.1, 0.5, heat));
        color = mix(color, vec3(1.0, 0.93, 0.62), smoothstep(0.5, 0.95, heat * (1.25 - x * 0.6)));
        float cover = smoothstep(0.02, 0.4, heat) * smoothstep(0.0, 0.05, x) * step(0.01, power);
        gl_FragColor = vec4(color * cover, cover * 0.85);
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return {
    mesh,
    blow(time: number, power: number) {
      // Fica na cena mesmo apagado, para o material estar pronto quando acender.
      material.uniforms.time.value = time
      material.uniforms.power.value = power
    },
  }
}

export function dragon(): Flyer {
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, envMapIntensity: 1.3 })
  const membrane = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.7,
    side: THREE.DoubleSide,
    // Um pouco de luz própria: a membrana fina deixa o sol atravessar.
    emissive: 0x4a1406,
    envMapIntensity: 1.2,
  })
  const [red, dark, belly, tint] = ['#b3202a', '#6d0f1b', '#e2b56a', '#000'].map((c) => new THREE.Color(c))
  const body = new Tube(RINGS, SIDES, (ring, angle) => {
    const down = THREE.MathUtils.smoothstep(-Math.sin(angle), 0.35, 0.8)
    const scales = noise(ring * 1.9, angle * 3.1, 2)
    // Placas na barriga e faixas mais escuras no dorso.
    const plates = ring % 2 ? 1 : 0.82
    tint.lerpColors(red, dark, Math.sin(angle) > 0.75 ? 0.75 : scales * 0.5)
    return tint.lerp(belly.clone().multiplyScalar(plates), down)
  })
  const trunk = new THREE.Mesh(body.geometry, skin)
  const head = new THREE.Mesh(skull(), skin)
  const feet = new THREE.Mesh(legs(), skin)
  const blade = new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 1.05, 4).rotateZ(Math.PI / 2).scale(1, 0.18, 1),
    new THREE.MeshStandardMaterial({ color: 0x7d1420, roughness: 0.55 }),
  )
  const spikes = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.11, 0.5, 5).translate(0, 0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0xe9dcbc, roughness: 0.6 }),
    20,
  )
  for (const mesh of [trunk, head, feet, blade, spikes]) {
    mesh.castShadow = true
    mesh.frustumCulled = false
  }
  const wings = [new Wing(1, skin, membrane), new Wing(-1, skin, membrane)]
  const fire = breath()
  fire.mesh.position.set(1.15, -0.2, 0)
  head.add(fire.mesh)
  const object = new THREE.Group()
  object.add(trunk, head, feet, blade, spikes, ...wings.map((wing) => wing.group))

  const spine = Array.from({ length: RINGS }, () => new THREE.Vector3())
  const [spot, turn, line, size] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Vector3(), new THREE.Vector3()]
  const X = new THREE.Vector3(1, 0, 0)
  let blowAt = Infinity
  let phase = 0
  let beat = 0
  let before = 0
  return {
    object,
    pixels: 14,
    tail: 7,
    seconds: [10, 15],
    depart(_heading, _camera, random) {
      phase = random() * 7
      beat = random() * 6
      before = 0
      // Uma vez em cada três, solta um sopro de fogo no meio do caminho.
      blowAt = random() < 0.34 ? 3.6 + random() * 2.2 : Infinity
    },
    animate(t, velocity) {
      // Umas batidas fortes, um planeio, e de novo.
      const power = THREE.MathUtils.smoothstep(Math.sin(t * 0.95 + phase), -0.75, -0.25)
      beat += (t - before) * (2.2 + 4.6 * power)
      before = t
      for (const wing of wings) wing.move(beat, power)

      const heave = -Math.sin(beat - 0.5) * 0.2 * power
      spine.forEach((p, ring) => {
        const k = ring / (RINGS - 1)
        const neck = Math.max(0.3 - k, 0) / 0.3
        const tail = Math.max(k - 0.5, 0) * 2
        p.set(
          THREE.MathUtils.lerp(NOSE, TAIL, k) - neck * neck * 0.4,
          heave * (1 - tail) + neck * neck * 0.75 + tail * tail * 0.25 + Math.sin(k * 7 - beat * 0.5) * 0.22 * tail,
          Math.sin(k * 6 - t * 2.1) * 0.75 * tail + Math.sin(t * 0.8) * 0.3 * neck,
        )
      })
      body.shape(spine, (ring) => girth(ring / (RINGS - 1)), UP)

      const blow = t - blowAt
      const power_ = blow > 0 && blow < 1.7 ? Math.sin((blow / 1.7) * Math.PI) ** 0.6 : 0
      fire.blow(t, power_)
      head.position.copy(spine[0])
      head.rotation.set(0, -Math.sin(t * 0.8) * 0.16, -0.12 + Math.sin(t * 1.3) * 0.07 - power_ * 0.1)
      feet.position.y = heave
      const last = spine[RINGS - 1]
      line.copy(last).sub(spine[RINGS - 3]).normalize()
      blade.position.copy(last).addScaledVector(line, 0.35)
      blade.quaternion.setFromUnitVectors(X, line).multiply(turn.setFromAxisAngle(UP, Math.PI))
      for (let i = 0; i < spikes.count; i++) {
        const ring = 2 + i * 2
        const k = ring / (RINGS - 1)
        line.copy(spine[ring - 1]).sub(spine[ring + 1]).normalize()
        turn.setFromUnitVectors(X, line)
        size.setScalar(0.55 + 0.75 * Math.sin(Math.min(k * 1.25, 1) * Math.PI))
        spot.compose(line.set(0, girth(k) * 0.93, 0).applyQuaternion(turn).add(spine[ring]), turn, size)
        spikes.setMatrixAt(i, spot)
      }
      spikes.instanceMatrix.needsUpdate = true
      aim(object, velocity, Math.sin(t * 0.55 + phase) * 0.2)
    },
  }
}
