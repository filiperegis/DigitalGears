import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { WATER } from './fosso'
import { Clay, matte, rod } from './kit'
import type { Relief, Trunk } from './vale'
import { onScreen, type Random, type Visitor } from './visitantes'

// -- por onde ----------------------------------------------------------------------

/** Metade do lado do campo em que a tropa procura caminho. */
const FIELD = 130
/** Até aqui é castelo, fosso e ponte: a tropa passa, mas não invade. */
const KEEP_OUT = 28
/** Altura média do prado perto do castelo. */
const MEADOW = -7.2
/** Meia largura da coluna. */
const HALF_FILE = 1.9
const STEEPEST = 0.34

/** O prado em volta do castelo, com o que impede uma coluna de passar. */
export class Meadow {
  private readonly side = FIELD * 2 + 1
  private readonly blocked = new Uint8Array(this.side * this.side)
  /** Altura do que tapa a vista em cada ponto: o chão ou a copa das árvores. */
  private readonly top = new Float32Array(this.side * this.side)

  constructor(
    private readonly relief: Pick<Relief, 'heightAt'>,
    trunks: Trunk[],
  ) {
    for (let x = -FIELD; x <= FIELD; x++) {
      for (let z = -FIELD; z <= FIELD; z++) {
        if (Math.max(Math.abs(x), Math.abs(z)) < KEEP_OUT) {
          this.block(x, z)
          this.top[this.cell(x, z)] = -Infinity
          continue
        }
        const y = relief.heightAt(x, z)
        this.top[this.cell(x, z)] = y
        const slope = Math.hypot(relief.heightAt(x + 1, z) - y, relief.heightAt(x, z + 1) - y)
        if (y < WATER + 0.35 || slope > STEEPEST) this.block(x, z)
      }
    }
    for (const { x, z, height } of trunks) {
      if (Math.max(Math.abs(x), Math.abs(z)) > FIELD - 3) continue
      const crown = relief.heightAt(x, z) + height * 0.85
      const wide = Math.ceil(height * 0.18)
      for (let i = -wide; i <= wide; i++) {
        for (let k = -wide; k <= wide; k++) {
          const cell = this.cell(Math.round(x) + i, Math.round(z) + k)
          this.top[cell] = Math.max(this.top[cell], crown)
        }
      }
      const reach = 0.6 + height * 0.16
      for (let i = Math.ceil(x - reach); i <= x + reach; i++) {
        for (let k = Math.ceil(z - reach); k <= z + reach; k++) this.block(i, k)
      }
    }
  }

  private cell(x: number, z: number): number {
    return THREE.MathUtils.clamp(x + FIELD, 0, this.side - 1) * this.side + THREE.MathUtils.clamp(z + FIELD, 0, this.side - 1)
  }

  private block(x: number, z: number): void {
    if (Math.max(Math.abs(x), Math.abs(z)) <= FIELD) this.blocked[this.cell(x, z)] = 1
  }

  /** Um morro ou uma árvore tapa a linha entre o olho e o ponto? */
  covered(eye: THREE.Vector3, point: THREE.Vector3): boolean {
    const flat = Math.hypot(eye.x - point.x, eye.z - point.z)
    const [dx, dy, dz] = [(eye.x - point.x) / flat, (eye.y - point.y) / flat, (eye.z - point.z) / flat]
    // Passados 15 metros de altura não há mais copa no caminho.
    for (let d = 2; d < Math.min(flat, 15 / Math.max(dy, 0.05)); d++) {
      const cell = this.cell(Math.round(point.x + dx * d), Math.round(point.z + dz * d))
      if (this.top[cell] > point.y + dy * d) return true
    }
    return false
  }

  free(x: number, z: number): boolean {
    const [i, k] = [Math.round(x) + FIELD, Math.round(z) + FIELD]
    return i >= 0 && k >= 0 && i < this.side && k < this.side && this.blocked[i * this.side + k] === 0
  }

  height(x: number, z: number): number {
    return this.relief.heightAt(x, z)
  }
}

/** Marcha em linha reta: `at` é onde a frente da coluna está no metro zero. */
export interface March {
  at: THREE.Vector2
  heading: THREE.Vector2
  start: number
  end: number
}

const CASTLE = new THREE.Box3(new THREE.Vector3(-19.5, -20, -19.5), new THREE.Vector3(19.5, 0.8, 19.5))
const [ray, spot, hit] = [new THREE.Ray(), new THREE.Vector3(), new THREE.Vector3()]

function hidden(camera: THREE.PerspectiveCamera, point: THREE.Vector3): boolean {
  ray.origin.setFromMatrixPosition(camera.matrixWorld)
  const far = ray.origin.distanceTo(point)
  ray.direction.copy(point).sub(ray.origin).divideScalar(far)
  return ray.intersectBox(CASTLE, hit) !== null && ray.origin.distanceTo(hit) < far
}

/** Na tela e fora das barras de ferramentas, que ficam nas laterais. */
function inTheClear(camera: THREE.PerspectiveCamera, point: THREE.Vector3): boolean {
  hit.copy(point).project(camera)
  return Math.abs(hit.x) < 0.84 && Math.abs(hit.y) < 0.96
}

/** Trecho da marcha que precisa aparecer, para valer a pena, e o maior caminho. */
const WORTH = 9
const LONGEST = 125
/** Daqui para lá, um soldado é um pontinho: pode surgir e sumir à vista, no fim do prado. */
const FAR = 100
/** Mais perto que isto da câmera, eles ficariam gigantes. */
const NEAR = 26

/**
 * Procura uma reta livre de árvore e água que passe ao lado do castelo e fique à
 * vista no meio, com as pontas fora da tela ou lá longe. Se a mesa enche a tela, não
 * há reta que sirva: devolve null.
 */
export function planMarch(meadow: Meadow, camera: THREE.PerspectiveCamera, random: Random): March | null {
  // De algumas que servem, fica a mais próxima do castelo.
  let [best, found]: [March | null, number] = [null, 0]
  const eye = camera.position
  for (let i = 0; i < 900; i++) {
    // Sorteia um ponto do prado que se vê agora e uma direção que não aponta para o castelo.
    hit.set((random() * 2 - 1) * 0.84, (random() * 2 - 1) * 0.96, 0.5).unproject(camera).sub(eye)
    if (hit.y >= 0) continue
    hit.multiplyScalar((MEADOW - eye.y) / hit.y).add(eye)
    const at = new THREE.Vector2(hit.x, hit.z)
    if (at.length() > 78 || !meadow.free(hit.x, hit.z)) continue
    const slant = at.angle() + (random() < 0.5 ? 1 : -1) * (Math.PI / 2 + (random() - 0.5) * 1.5)
    const heading = new THREE.Vector2(Math.cos(slant), Math.sin(slant))
    const march = inView(meadow, camera, at, heading)
    if (!march) continue
    if (!best || at.length() < best.at.length()) best = march
    if (++found === 4) break
  }
  return best
}

function inView(meadow: Meadow, camera: THREE.PerspectiveCamera, at: THREE.Vector2, heading: THREE.Vector2): March | null {
  const free = (s: number) =>
    [-HALF_FILE, 0, HALF_FILE].every((w) => meadow.free(at.x + heading.x * s - heading.y * w, at.y + heading.y * s + heading.x * w))
  const seen = (s: number) => {
    const [x, z] = [at.x + heading.x * s, at.y + heading.y * s]
    return onScreen(camera, spot.set(x, meadow.height(x, z) + 1, z), 0.05)
  }
  if (!free(0)) return null
  let [from, to] = [0, 0]
  while (from > -FIELD && free(from - 1)) from--
  while (to < FIELD && free(to + 1)) to++
  let [first, last, visible] = [Infinity, -Infinity, 0]
  for (let s = from; s <= to; s++) {
    if (!seen(s)) continue
    if (spot.distanceTo(camera.position) < NEAR) return null
    first = Math.min(first, s)
    last = s
    // Atrás do castelo ou das barras de ferramentas não conta.
    if (inTheClear(camera, spot) && !hidden(camera, spot) && !meadow.covered(camera.position, spot)) visible++
  }
  if (visible < WORTH || visible < (last - first) * 0.25) return null
  const [start, end] = [Math.max(from, first - 2), Math.min(to, last + 2)]
  const discreet = (s: number) => !seen(s) || spot.distanceTo(camera.position) > FAR
  return end - start <= LONGEST && discreet(start) && discreet(end) ? { at, heading, start, end } : null
}

// -- quem --------------------------------------------------------------------------

/** Partes do corpo que se mexem, para o vertex shader. */
const [STILL, LEFT, RIGHT, FREE_ARM] = [0, 1, 2, 3]
const HIP = 0.92
const SHOULDER = 1.42

type Point = [x: number, y: number, z: number]
const v = (...p: Point) => new THREE.Vector3(...p)

const [RED, IRON, SKIN, LEATHER, GOLD, WOOD] = ['#8c241d', '#98a0a6', '#b98260', '#543622', '#c79a34', '#6f5234']

function moving(clay: Clay, part: number): THREE.BufferGeometry {
  const geometry = clay.geometry()
  const parts = new Float32Array(geometry.getAttribute('position').count).fill(part)
  return geometry.setAttribute('part', new THREE.BufferAttribute(parts, 1))
}

/** Túnica, couraça de faixas, elmo e pernas: o que todos usam. Anda para +x. */
function soldier(crest: 'none' | 'across' | 'pelt') {
  const body = new Clay()
    .add(new THREE.CylinderGeometry(0.21, 0.31, 0.42, 10), RED, { at: [0, 0.86, 0] })
    .add(new THREE.CylinderGeometry(0.235, 0.225, 0.07, 10), LEATHER, { at: [0, 1.06, 0] })
    .add(new THREE.SphereGeometry(0.135, 10, 8), SKIN, { at: [0.02, 1.68, 0] })
    .add(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 8), RED, { at: [0, 1.53, 0] })
  for (let i = 0; i < 4; i++) {
    body.add(new THREE.CylinderGeometry(0.215 + i * 0.012, 0.235 + i * 0.012, 0.115, 10), IRON, { at: [0, 1.13 + i * 0.1, 0] })
  }
  for (const side of [-1, 1]) {
    body
      .add(new THREE.SphereGeometry(0.13, 8, 6), IRON, { at: [0, SHOULDER + 0.03, side * 0.24], scale: [1.1, 0.75, 1] })
      .add(new THREE.BoxGeometry(0.1, 0.16, 0.03), IRON, { at: [0.09, 1.62, side * 0.115] })
  }
  body
    .add(new THREE.SphereGeometry(0.165, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), crest === 'pelt' ? '#b98a4a' : IRON, { at: [0, 1.7, 0] })
    .add(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 12), crest === 'pelt' ? '#a67838' : IRON, { at: [-0.035, 1.69, 0] })
  if (crest === 'across') {
    // A crista de lado a lado era a marca do centurião.
    body.add(new THREE.TorusGeometry(0.2, 0.065, 6, 12, Math.PI), '#d02a20', { at: [0, 1.74, 0], turn: [0, Math.PI / 2, 0], scale: [1, 1.15, 1] })
  }
  if (crest !== 'none') {
    body.add(new THREE.BoxGeometry(0.05, 0.95, 0.5), crest === 'pelt' ? '#a67838' : '#8f1a15', { at: [-0.3, 1.02, 0], turn: [0, 0, -0.14] })
  }
  const leg = (side: number, part: number) => {
    const clay = new Clay()
    rod(clay, v(0, HIP, side * 0.115), v(0, 0.12, side * 0.115), 0.072, SKIN)
    clay.add(new THREE.BoxGeometry(0.28, 0.13, 0.13), LEATHER, { at: [0.05, 0.065, side * 0.115] })
    return moving(clay, part)
  }
  return { body, legs: [leg(-1, LEFT), leg(1, RIGHT)] }
}

/** Escudo curvo de um metro, com o raio dourado e o umbo de metal. */
function shield(clay: Clay): void {
  const curve = (radius: number, arc: number, height: number) =>
    new THREE.CylinderGeometry(radius, radius, height, 8, 1, true, Math.PI - arc / 2, arc)
  const at: Point = [0.12, 1.02, 0.02]
  clay
    .add(curve(0.44, 1.75, 1.0), '#97231b', { at })
    .add(curve(0.455, 1.7, 0.05), GOLD, { at: [0.12, 1.49, 0.02] })
    .add(curve(0.455, 1.7, 0.05), GOLD, { at: [0.12, 0.55, 0.02] })
    .add(curve(0.455, 0.16, 0.8), GOLD, { at })
    .add(curve(0.456, 1.3, 0.09), GOLD, { at })
    .add(new THREE.SphereGeometry(0.095, 10, 6), IRON, { at: [0.12, 1.02, -0.44], scale: [1, 1, 0.7] })
  // Braço que segura o escudo.
  rod(clay, v(0, SHOULDER, -0.27), v(0.12, 1.08, -0.34), 0.06, SKIN)
}

function legionary(): THREE.BufferGeometry {
  const { body, legs } = soldier('none')
  shield(body)
  rod(body, v(0, SHOULDER, 0.27), v(0.22, 1.16, 0.34), 0.06, SKIN)
  // Pilum apoiado no ombro: metade madeira, metade ferro.
  rod(body, v(0.3, 0.72, 0.34), v(-0.02, 1.9, 0.34), 0.022, WOOD)
  rod(body, v(-0.02, 1.9, 0.34), v(-0.2, 2.56, 0.34), 0.016, '#8d959c')
  return mergeGeometries([moving(body, STILL), ...legs])
}

function centurion(): THREE.BufferGeometry {
  const { body, legs } = soldier('across')
  rod(body, v(0, SHOULDER, -0.27), v(0.02, 1.1, -0.36), 0.06, SKIN)
  const arm = new Clay()
  rod(arm, v(0, SHOULDER, 0.27), v(0.1, 1.02, 0.33), 0.06, SKIN)
  rod(arm, v(0.1, 1.02, 0.33), v(0.42, 0.62, 0.33), 0.025, WOOD)
  return mergeGeometries([moving(body, STILL), moving(arm, FREE_ARM), ...legs])
}

/** Porta-estandarte, com pele de leão na cabeça. Leva a águia ou a bandeira da legião. */
function bearer(standard: 'eagle' | 'banner'): THREE.BufferGeometry {
  const { body, legs } = soldier('pelt')
  rod(body, v(0, SHOULDER, 0.27), v(0.3, 1.32, 0.24), 0.06, SKIN)
  rod(body, v(0, SHOULDER, -0.27), v(0.3, 1.1, 0.16), 0.06, SKIN)
  rod(body, v(0.34, 0.5, 0.2), v(0.34, 3.05, 0.2), 0.03, WOOD)
  if (standard === 'eagle') {
    body
      .add(new THREE.BoxGeometry(0.2, 0.12, 0.3), GOLD, { at: [0.34, 3.08, 0.2] })
      .add(new THREE.SphereGeometry(0.13, 10, 8), GOLD, { at: [0.36, 3.28, 0.2], scale: [0.9, 1.25, 0.9] })
      .add(new THREE.SphereGeometry(0.07, 8, 6), GOLD, { at: [0.43, 3.47, 0.2] })
      .add(new THREE.ConeGeometry(0.035, 0.1, 6), GOLD, { at: [0.52, 3.45, 0.2], turn: [0, 0, -Math.PI / 2] })
      .add(new THREE.TorusGeometry(0.2, 0.035, 6, 14), GOLD, { at: [0.36, 2.78, 0.2], turn: [0, Math.PI / 2, 0] })
    for (const side of [-1, 1]) {
      body.add(new THREE.BoxGeometry(0.05, 0.42, 0.2), GOLD, { at: [0.32, 3.5, 0.2 + side * 0.24], turn: [side * 0.62, 0, 0] })
    }
  } else {
    rod(body, v(0.34, 2.96, -0.24), v(0.34, 2.96, 0.64), 0.028, GOLD)
    body
      .add(new THREE.BoxGeometry(0.03, 0.72, 0.78), '#97231b', { at: [0.36, 2.58, 0.2] })
      .add(new THREE.BoxGeometry(0.04, 0.07, 0.78), GOLD, { at: [0.36, 2.25, 0.2] })
      .add(new THREE.BoxGeometry(0.045, 0.1, 0.5), GOLD, { at: [0.36, 2.62, 0.2] })
      .add(new THREE.ConeGeometry(0.07, 0.24, 8), GOLD, { at: [0.34, 3.18, 0.2] })
  }
  return mergeGeometries([moving(body, STILL), ...legs])
}

// -- marcha ------------------------------------------------------------------------

const SCALE = 0.95
const [RANKS, FILES] = [11, 4]
const [RANK_GAP, FILE_GAP] = [1.3, 0.92]
/** Passos por segundo, vezes pi. Um passo cobre 1,2 unidade. */
const PACE = 6.4
const SPEED = (PACE / Math.PI) * 1.02
/** Deslocamento da sombra no chão por unidade de altura, para o lado oposto ao do sol. */
const SHADE = new THREE.Vector2(-8 / 16, -10 / 16)

interface Post {
  behind: number
  side: number
}

/** Todos com o mesmo pé na frente; quase, porque ninguém é relógio. */
function marching(time: { value: number }): THREE.Material {
  const material = matte({ vertexColors: true, side: THREE.DoubleSide })
  const lit = material.onBeforeCompile
  material.onBeforeCompile = (shader, renderer) => {
    lit.call(material, shader, renderer)
    shader.uniforms.time = time
    const swing = /* glsl */ `
      float pace = time * ${PACE.toFixed(2)} + fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5) * 0.5;
      float swing = part < 0.5 ? 0.0 : part < 1.5 ? sin(pace) * 0.52 : part < 2.5 ? -sin(pace) * 0.52 : sin(pace) * 0.4;
      float cs = cos(swing), sn = sin(swing);
      float pivot = part > 2.5 ? ${SHOULDER.toFixed(2)} : ${HIP.toFixed(2)};`
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float part;\nuniform float time;')
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>\n${swing}
        objectNormal.xy = mat2(cs, sn, -sn, cs) * objectNormal.xy;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed.y -= pivot;
        transformed.xy = mat2(cs, sn, -sn, cs) * transformed.xy;
        // O corpo sobe quando as pernas se cruzam.
        transformed.y += pivot + abs(cos(pace)) * 0.05 - 0.03;`,
      )
  }
  return material
}

/** Mancha macia debaixo de cada um, esticada para onde o sol manda. */
function shadows(count: number): THREE.InstancedMesh {
  const long = SHADE.length() * 1.9
  const sheet = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0.5, 0, 0)
  sheet.scale(long + 0.35, 1, 0.75).translate(-0.2, 0, 0).rotateY(-Math.atan2(SHADE.y, SHADE.x))
  const material = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec2 at;
      void main() {
        at = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 at;
      void main() {
        float d = length(vec2(max(abs(at.x) - 0.35, 0.0) / 0.65, at.y));
        gl_FragColor = vec4(0.02, 0.05, 0.03, 0.5 * (1.0 - smoothstep(0.35, 1.0, d)));
      }`,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  })
  const mesh = new THREE.InstancedMesh(sheet, material, count)
  mesh.renderOrder = 11
  return mesh
}

/** Uma centúria pequena atravessa o prado ao lado do castelo, sem olhar para ele. */
export function legion(meadow: Meadow): Visitor {
  const time = { value: 0 }
  const material = marching(time)
  const troop: Post[] = []
  for (let rank = 0; rank < RANKS; rank++) {
    for (let file = 0; file < FILES; file++) troop.push({ behind: 5 + rank * RANK_GAP, side: (file - (FILES - 1) / 2) * FILE_GAP })
  }
  const squads: Array<{ mesh: THREE.InstancedMesh; posts: Post[] }> = [
    { posts: troop, geometry: legionary() },
    { posts: [{ behind: 0.6, side: 0 }], geometry: centurion() },
    { posts: [{ behind: 2.4, side: -0.75 }], geometry: bearer('eagle') },
    { posts: [{ behind: 2.4, side: 0.75 }], geometry: bearer('banner') },
  ].map(({ posts, geometry }) => ({ posts, mesh: new THREE.InstancedMesh(geometry, material, posts.length) }))
  const everyone = squads.flatMap(({ posts }) => posts)
  const shade = shadows(everyone.length)
  const object = new THREE.Group()
  for (const mesh of [...squads.map((squad) => squad.mesh), shade]) {
    mesh.frustumCulled = false
    object.add(mesh)
  }
  const length = Math.max(...everyone.map((post) => post.behind)) + 1
  const focus = (object.userData.focus = new THREE.Vector3())

  const [place, flat, size] = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Vector3()]
  const [at, turn, none] = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Quaternion()]
  const up = new THREE.Vector3(0, 1, 0)

  return {
    object,
    enter(stage, random) {
      const march = planMarch(meadow, stage.camera, random)
      if (!march) return null
      object.position.set(0, 0, 0)
      object.scale.setScalar(1)
      turn.setFromAxisAngle(up, -Math.atan2(march.heading.y, march.heading.x))
      let t = 0
      return (dt) => {
        t += dt
        time.value = t
        const front = march.start + t * SPEED
        if (front - length > march.end) return false
        let k = 0
        for (const { mesh, posts } of squads) {
          posts.forEach(({ behind, side }, i) => {
            const s = front - behind
            const x = march.at.x + march.heading.x * s - march.heading.y * side
            const z = march.at.y + march.heading.y * s + march.heading.x * side
            at.set(x, meadow.height(x, z), z)
            // Cada um existe só entre as pontas do caminho.
            const here = THREE.MathUtils.smoothstep(Math.min(s - march.start, march.end - s), 0, 2)
            mesh.setMatrixAt(i, place.compose(at, turn, size.setScalar(SCALE * here)))
            at.y += 0.04
            shade.setMatrixAt(k++, flat.compose(at, none, size))
            if (behind > 8 && behind < 9.5) focus.copy(at)
          })
          mesh.instanceMatrix.needsUpdate = true
        }
        shade.instanceMatrix.needsUpdate = true
        return true
      }
    },
  }
}
