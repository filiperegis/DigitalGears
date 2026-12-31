import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { TABLE_HALF } from '../../config'

/** O que um tema entrega à cena: a mesa e tudo que existe em volta dela. */
export interface Scenery {
  /** A mesa tem a superfície em y = 0 e o tampo cobre ±TABLE_EDGE. */
  group: THREE.Group
  background: THREE.Color
  fog?: THREE.Fog | THREE.FogExp2
  sun: { color: number; intensity: number }
  /** Força da luz ambiente, a que os metais refletem. */
  ambient: number
  /** Panorama que os metais refletem no lugar da sala neutra. */
  environment?: THREE.Texture
  /** Cenário com fotos: a cena só troca quando elas chegam, para não piscar vazio. */
  ready?: Promise<void>
  /** Movimento do cenário, com o tempo em segundos. */
  update?(time: number, stage: Stage): void
  /** Só para testes: provoca agora um acontecimento que seria raro. */
  surprise?(name: string, stage: Stage): boolean
  /** Solta o que não está pendurado em `group`. */
  dispose?(): void
}

/** O que o cenário pode saber do que está acontecendo na mesa. */
export interface Stage {
  camera: THREE.PerspectiveCamera
  /** Altura da peça mais alta. */
  ceiling(): number
}

/** Metade do lado do tampo: um pouco além da área em que cabem peças. */
export const TABLE_EDGE = TABLE_HALF + 0.35

const CORNER = 0.9

// -- acaso repetível -----------------------------------------------------------

/** Sorteio com semente fixa: o cenário é sempre o mesmo. */
export function seeded(seed: number): () => number {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

function lattice(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

/** Ruído suave de 0 a 1. */
export function noise(x: number, y: number, z = 0): number {
  const [xi, yi, zi] = [Math.floor(x), Math.floor(y), Math.floor(z)]
  const ease = (v: number) => v * v * (3 - 2 * v)
  const [u, v, w] = [ease(x - xi), ease(y - yi), ease(z - zi)]
  const mix = THREE.MathUtils.lerp
  const plane = (k: number) =>
    mix(
      mix(lattice(xi, yi, k), lattice(xi + 1, yi, k), u),
      mix(lattice(xi, yi + 1, k), lattice(xi + 1, yi + 1, k), u),
      v,
    )
  return mix(plane(zi), plane(zi + 1), w)
}

/** Ruído em várias escalas somadas, de 0 a 1. */
export function fbm(x: number, y: number, z = 0, octaves = 4): number {
  let sum = 0
  let weight = 0.5
  let total = 0
  for (let i = 0; i < octaves; i++) {
    sum += noise(x, y, z) * weight
    total += weight
    weight /= 2
    x = x * 2.03 + 17
    y = y * 2.03 + 31
    z = z * 2.03 + 7
  }
  return sum / total
}

// -- texturas --------------------------------------------------------------------

/** Textura desenhada na hora: nenhum arquivo para baixar. */
export function paint(px: number, draw: (ctx: CanvasRenderingContext2D, px: number) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = px
  draw(canvas.getContext('2d')!, px)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Arquivos de um cenário que só pode aparecer inteiro. */
export class Files {
  private readonly loader = new THREE.TextureLoader()
  private readonly waiting: Array<Promise<void>> = []

  photo(url: string): THREE.Texture {
    let texture!: THREE.Texture
    // Arquivo que falhou não segura o tema: ele aparece sem aquela foto.
    this.waiting.push(new Promise((done) => (texture = this.loader.load(url, () => done(), undefined, () => done()))))
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return texture
  }

  async binary(url: string): Promise<ArrayBuffer> {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`${url}: ${response.status}`)
    return response.arrayBuffer()
  }

  async all(): Promise<void> {
    await Promise.all(this.waiting)
  }
}

const loader = new THREE.TextureLoader()

export function photo(url: string): THREE.Texture {
  const texture = loader.load(url)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

// -- mesa ------------------------------------------------------------------------

/** Quadrado de cantos arredondados, visto de cima. */
export function tableShape(size = TABLE_EDGE, corner = CORNER): THREE.Shape {
  const shape = new THREE.Shape()
  shape.moveTo(-size + corner, -size)
  shape.lineTo(size - corner, -size)
  shape.quadraticCurveTo(size, -size, size, -size + corner)
  shape.lineTo(size, size - corner)
  shape.quadraticCurveTo(size, size, size - corner, size)
  shape.lineTo(-size + corner, size)
  shape.quadraticCurveTo(-size, size, -size, size - corner)
  shape.lineTo(-size, -size + corner)
  shape.quadraticCurveTo(-size, -size, -size + corner, -size)
  return shape
}

/** Laje com a superfície em y = 0. A textura cobre o tampo inteiro uma vez. */
export function slab(
  thickness: number,
  top: THREE.MeshStandardMaterial,
  side: THREE.Material,
  corner = CORNER,
): THREE.Mesh {
  const bevel = 0.09
  const geometry = new THREE.ExtrudeGeometry(tableShape(TABLE_EDGE, corner), {
    depth: thickness - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 4,
    curveSegments: 16,
  })
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, -thickness + bevel, 0)

  // O UV da extrusão vem em unidades da mesa. Vai na geometria, e não na textura,
  // para servir também às fotos, que ainda estão carregando aqui.
  const uv = geometry.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) / (TABLE_EDGE * 2) + 0.5, uv.getY(i) / (TABLE_EDGE * 2) + 0.5)
  }

  const mesh = new THREE.Mesh(geometry, [top, side])
  mesh.receiveShadow = true
  return mesh
}

// -- formas coloridas ------------------------------------------------------------

export interface Place {
  at?: [number, number, number]
  turn?: [number, number, number]
  scale?: number | [number, number, number]
}

/** Junta muitas formas simples, cada uma de uma cor, numa malha só. */
export class Clay {
  private readonly pieces: THREE.BufferGeometry[] = []

  add(geometry: THREE.BufferGeometry, color: THREE.ColorRepresentation, place: Place = {}): this {
    const piece = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    geometry.dispose()
    piece.deleteAttribute('uv')
    const scale = place.scale ?? 1
    piece.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...(place.at ?? [0, 0, 0])),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...(place.turn ?? [0, 0, 0]))),
        typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale),
      ),
    )
    const { r, g, b } = new THREE.Color(color)
    const count = piece.getAttribute('position').count
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) colors.set([r, g, b], i * 3)
    piece.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    this.pieces.push(piece)
    return this
  }

  geometry(): THREE.BufferGeometry {
    const merged = mergeGeometries(this.pieces)
    for (const piece of this.pieces) piece.dispose()
    return merged
  }
}

/** Barra de pontas redondas de `a` até `b`. */
export function rod(clay: Clay, a: THREE.Vector3, b: THREE.Vector3, radius: number, color: string): void {
  const line = b.clone().sub(a)
  const turn = new THREE.Euler().setFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), line.clone().normalize()),
  )
  clay.add(new THREE.CapsuleGeometry(radius, line.length(), 5, 12), color, {
    at: a.clone().add(b).divideScalar(2).toArray(),
    turn: [turn.x, turn.y, turn.z],
  })
}

/**
 * Material do cenário. Bem mais leve que o das peças, porque cobre a tela inteira:
 * não reflete o ambiente, só soma uma claridade fixa para a sombra não ficar preta.
 */
export function matte(options: THREE.MeshLambertMaterialParameters): THREE.MeshLambertMaterial {
  const material = new THREE.MeshLambertMaterial(options)
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight += diffuseColor.rgb * 0.42;\n#include <opaque_fragment>',
    )
  }
  return material
}

/** Material das formas de `Clay`: facetado, com a cor de cada vértice. */
export function clayMaterial(): THREE.MeshLambertMaterial {
  return matte({ vertexColors: true, flatShading: true })
}

/**
 * Bloco de quinas quebradas com 44 triângulos. São centenas nos muros, e a normal
 * emendada entre as faces faz a quina parecer arredondada.
 */
export function chamferedBox(width: number, height: number, depth: number, cut: number): THREE.BufferGeometry {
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

// -- terreno e céu ---------------------------------------------------------------

/*
 * O chão é medido em anéis em volta da mesa: perto dela eles são quase
 * quadrados, para acompanhar a forma do tampo; longe, viram círculos.
 */

/** Quanto o anel `s` é quadrado: 1 junto da mesa, 0 longe. */
function squareness(s: number): number {
  return 1 - THREE.MathUtils.smoothstep(s, 30, 90)
}

/** Distância ao centro na direção dada, para o anel `s`. */
function stretch(s: number, angle: number): number {
  const square = 1 / Math.pow(Math.cos(angle) ** 4 + Math.sin(angle) ** 4, 0.25)
  return s * THREE.MathUtils.lerp(1, square, squareness(s))
}

export function onRing(s: number, angle: number): { x: number; z: number } {
  const r = stretch(s, angle)
  return { x: Math.cos(angle) * r, z: Math.sin(angle) * r }
}

/** O contrário de `onRing`: em que anel está o ponto. */
export function ringOf(x: number, z: number): number {
  const angle = Math.atan2(z, x)
  const r = Math.hypot(x, z)
  let s = r
  for (let i = 0; i < 6; i++) s *= r / stretch(s, angle)
  return s
}

/** Céu: visível por dentro, sem névoa e desenhado só onde nada opaco o cobre. */
export function backdrop(geometry: THREE.BufferGeometry, material: THREE.MeshBasicMaterial): THREE.Mesh {
  material.side = THREE.BackSide
  material.fog = false
  material.depthWrite = false
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = 10
  mesh.frustumCulled = false
  return mesh
}

/** Devolve a memória de vídeo de um cenário que saiu de cena. */
export function discard(root: THREE.Object3D): void {
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return
    if (object instanceof THREE.InstancedMesh) object.dispose()
    object.geometry.dispose()
    for (const material of [object.material].flat() as THREE.Material[]) {
      const extras = Object.values(material.userData)
      for (const value of [...Object.values(material), ...extras]) if (value instanceof THREE.Texture) value.dispose()
      if (material instanceof THREE.ShaderMaterial) {
        for (const { value } of Object.values(material.uniforms)) if (value instanceof THREE.Texture) value.dispose()
      }
      material.dispose()
    }
  })
}
