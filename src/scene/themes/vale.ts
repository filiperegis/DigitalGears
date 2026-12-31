import * as THREE from 'three'
import folhosa from '../../assets/temas/castelo/arvore-folhosa.webp'
import pinheiro from '../../assets/temas/castelo/arvore-pinheiro.webp'
import arvoresUrl from '../../assets/temas/castelo/arvores.bin?url'
import ceu from '../../assets/temas/castelo/ceu.webp'
import grama from '../../assets/temas/castelo/grama.webp'
import relevoUrl from '../../assets/temas/castelo/relevo.bin?url'
import terreno from '../../assets/temas/castelo/terreno.webp'
import type { Files } from './kit'

/**
 * O vale em volta do castelo é um lugar de verdade: Ricken, na Suíça. A foto aérea,
 * o relevo e a posição e a altura de cada árvore são do swisstopo; 1 unidade = 4 m.
 *
 * Tudo está em coordenadas polares com o raio em escala logarítmica: cada anel é uma
 * porcentagem maior que o anterior. Assim uma textura só é nítida perto da muralha e
 * chega até as montanhas, a 10 km.
 */
const INNER = 22
const OUTER = 2500
const SECTORS = 384
const RINGS = 150
const HEIGHT_STEP = 1 / 40

export const HAZE = 0xb4cde0
const HAZE_DENSITY = 0.00042

export const valleyFog = () => new THREE.FogExp2(HAZE, HAZE_DENSITY)

/** Alturas do relevo, para o terreno e para a água saber onde é raso. */
export class Relief {
  constructor(private readonly heights: Int16Array) {}

  static async load(files: Files): Promise<Relief> {
    return new Relief(new Int16Array(await files.binary(relevoUrl)))
  }

  at(ring: number, sector: number): number {
    return this.heights[ring * SECTORS + (sector % SECTORS)] * HEIGHT_STEP
  }

  /** Altura do chão num ponto qualquer fora do castelo. */
  heightAt(x: number, z: number): number {
    const ring = THREE.MathUtils.clamp((Math.log(Math.hypot(x, z) / INNER) / Math.log(OUTER / INNER)) * (RINGS - 1), 0, RINGS - 1.001)
    const sector = ((Math.atan2(z, x) / (Math.PI * 2) + 1) % 1) * SECTORS
    const [r, s] = [Math.floor(ring), Math.floor(sector)]
    const mix = THREE.MathUtils.lerp
    return mix(
      mix(this.at(r, s), this.at(r, s + 1), sector - s),
      mix(this.at(r + 1, s), this.at(r + 1, s + 1), sector - s),
      ring - r,
    )
  }

  /** Malha de um trecho dos anéis. `height` decide onde fica cada vértice. */
  mesh(
    from: number,
    to: number,
    height: (ring: number, sector: number) => number,
    first = 0,
    last = SECTORS,
  ): THREE.BufferGeometry {
    const rows = to - from + 1
    const columns = last - first + 1
    const position = new Float32Array(rows * columns * 3)
    const uv = new Float32Array(rows * columns * 2)
    const index: number[] = []
    for (let row = 0; row < rows; row++) {
      const ring = from + row
      const r = INNER * (OUTER / INNER) ** (ring / (RINGS - 1))
      for (let i = 0; i < columns; i++) {
        const k = row * columns + i
        const sector = first + i
        const angle = (sector / SECTORS) * Math.PI * 2
        position.set([Math.cos(angle) * r, height(ring, sector), Math.sin(angle) * r], k * 3)
        uv.set([sector / SECTORS, 1 - ring / (RINGS - 1)], k * 2)
        if (row > 0 && i > 0) index.push(k, k - 1, k - columns, k - columns, k - 1, k - columns - 1)
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geometry.setIndex(index)
    return geometry
  }
}

/** Em fatias, para a placa de vídeo só receber as que a câmera vê. */
export function land(relief: Relief, files: Files): THREE.Mesh[] {
  const map = files.photo(terreno)
  map.wrapS = THREE.RepeatWrapping
  // A foto já traz a luz do sol e as sombras, alinhadas com o sol da cena.
  const material = new THREE.MeshBasicMaterial({ map, toneMapped: false })
  const blades = files.photo(grama)
  blades.colorSpace = THREE.NoColorSpace
  blades.wrapS = blades.wrapT = THREE.RepeatWrapping
  material.userData.blades = blades
  material.onBeforeCompile = (shader) => {
    shader.uniforms.blades = { value: blades }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 place;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nplace = position;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 place;\nuniform sampler2D blades;')
      .replace(
        '#include <map_fragment>',
        /* glsl */ `#include <map_fragment>
        // De perto a foto aérea não tem folhas de grama: um detalhe repetido completa.
        float near = 1.0 - smoothstep(45.0, 130.0, length(place.xz));
        if (near > 0.0) {
          float fine = texture2D(blades, place.xz * 0.23).g + texture2D(blades, place.zx * 0.071).g - 1.0;
          diffuseColor.rgb *= 1.0 + fine * 1.5 * near;
        }`,
      )
  }
  const slices = 12
  const wide = SECTORS / slices
  return Array.from({ length: slices }, (_, i) => {
    const height = (ring: number, sector: number) => relief.at(ring, sector)
    const mesh = new THREE.Mesh(relief.mesh(0, RINGS - 1, height, i * wide, (i + 1) * wide), material)
    // Depois das peças e da mesa: só pinta o que elas não cobrem.
    mesh.renderOrder = 8
    return mesh
  })
}

/** Céu fotografado. A câmera nunca olha muito para cima, então basta uma faixa. */
export function sky(files: Files): THREE.Mesh {
  const [low, high] = [-3, 21].map(THREE.MathUtils.degToRad)
  const columns = 96
  const rows = 8
  const radius = OUTER * 1.3
  const position: number[] = []
  const uv: number[] = []
  const index: number[] = []
  for (let row = 0; row <= rows + 1; row++) {
    // A última fileira fecha a abóbada com a cor do alto da foto.
    const elevation = row > rows ? Math.PI / 2 : THREE.MathUtils.lerp(low, high, row / rows)
    const degrees = THREE.MathUtils.radToDeg(elevation)
    for (let i = 0; i <= columns; i++) {
      const angle = (i / columns) * Math.PI * 2
      const flat = Math.cos(elevation) * radius
      position.push(Math.cos(angle) * flat, Math.sin(elevation) * radius, Math.sin(angle) * flat)
      uv.push(i / columns + 0.5, THREE.MathUtils.clamp((degrees + 1) / 22, 0.002, 0.998))
      if (row > 0 && i > 0) {
        const k = row * (columns + 1) + i
        const under = k - columns - 1
        index.push(k, k - 1, under, under, k - 1, under - 1)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  const map = files.photo(ceu)
  map.wrapS = THREE.RepeatWrapping
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ map, fog: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 10
  return mesh
}

// -- árvores -----------------------------------------------------------------------

/** Vistas guardadas de cada árvore: 12 direções, 4 inclinações e 2 giros do modelo. */
interface TreeKind {
  url: string
  /** Largura e altura do quadro, em alturas de árvore. */
  frame: [number, number]
  /** Cor média das vistas, para trocá-la pela cor da árvore real na foto. */
  mean: [number, number, number]
  /** Parte da altura do quadro que cada inclinação ocupa. O resto é vazio e custaria à toa. */
  tall: [number, number, number, number]
}

const PINE: TreeKind = { url: pinheiro, frame: [0.548, 1.096], mean: [0.253, 0.32, 0.165], tall: [0.92, 0.93, 0.78, 0.52] }
const BROADLEAF: TreeKind = { url: folhosa, frame: [1.3, 1.3], mean: [0.227, 0.292, 0.144], tall: [0.76, 0.88, 1, 1] }

const TREE_FIELDS = 7

/** Onde há uma árvore, para quem anda pelo vale desviar. */
export interface Trunk {
  x: number
  z: number
  height: number
}

export async function trees(files: Files): Promise<{ meshes: THREE.Mesh[]; trunks: Trunk[] }> {
  const data = new Int16Array(await files.binary(arvoresUrl))
  const pines: number[] = []
  const broadleaves: number[] = []
  const trunks: Trunk[] = []
  for (let i = 0; i < data.length; i += TREE_FIELDS) {
    const [x, , z, height, r, g] = data.subarray(i, i + TREE_FIELDS)
    trunks.push({ x: x / 50, z: z / 50, height: height / 100 })
    // Bosques mistos, com as folhosas onde a foto é mais clara.
    const mix = Math.sin(x * 0.0021 + 1) * Math.sin(z * 0.0017) + (r + g - 175) / 60 + Math.sin(i * 12.9) * 0.5
    ;(mix > 0.35 ? broadleaves : pines).push(i)
  }
  return { meshes: [forest(PINE, pines, data, files), forest(BROADLEAF, broadleaves, data, files)], trunks }
}

function forest(kind: TreeKind, picks: number[], data: Int16Array, files: Files): THREE.Mesh {
  // De dentro para fora: as da frente tapam as de trás antes de serem pintadas.
  const reach = (at: number) => Math.hypot(data[at], data[at + 2])
  picks.sort((a, b) => reach(a) - reach(b))
  const place = new Float32Array(picks.length * 4)
  const tint = new Float32Array(picks.length * 4)
  picks.forEach((at, i) => {
    const [x, y, z, height, r, g, b] = data.subarray(at, at + TREE_FIELDS)
    place.set([x / 50, y / 50, z / 50, height / 100], i * 4)
    tint.set([r / 255, g / 255, b / 255, (Math.abs(Math.sin(at * 78.233)) * 43758.5453) % 1], i * 4)
  })
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.setAttribute('place', new THREE.InstancedBufferAttribute(place, 4))
  geometry.setAttribute('tint', new THREE.InstancedBufferAttribute(tint, 4))

  const map = files.photo(kind.url)
  const material = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: map },
      tall: { value: new THREE.Vector4(...kind.tall) },
      frame: { value: new THREE.Vector2(...kind.frame) },
      mean: { value: new THREE.Vector3(...kind.mean) },
      haze: { value: new THREE.Color(HAZE) },
    },
    vertexShader: /* glsl */ `
      attribute vec4 place;
      attribute vec4 tint;
      uniform vec2 frame;
      uniform vec4 tall;
      uniform vec3 mean;
      varying vec2 at;
      varying vec3 dye;
      varying float up;
      varying float air;
      void main() {
        float seed = tint.a;
        float size = place.w;
        vec3 middle = place.xyz + vec3(0.0, size * 0.5, 0.0);
        vec3 toEye = cameraPosition - middle;
        float distance_ = length(toEye);
        toEye /= distance_;
        // Colada na câmera, a árvore taparia o castelo e a foto dela ficaria borrada.
        size *= smoothstep(26.0, 46.0, distance_);

        // A vista guardada mais próxima. O acaso evita que todas troquem juntas.
        float turn = floor(atan(toEye.x, toEye.z) / 6.2831853 * 12.0 + 0.5 + (seed - 0.5) * 0.7);
        float tilt = degrees(asin(clamp(toEye.y, -1.0, 1.0))) + (seed - 0.5) * 8.0;
        float row = step(21.0, tilt) + step(45.0, tilt) + step(71.0, tilt);
        float used = row < 0.5 ? tall.x : row < 1.5 ? tall.y : row < 2.5 ? tall.z : tall.w;
        row += 4.0 * step(0.5, fract(seed * 7.0));
        float y = (position.y - 0.5) * used;
        vec2 inside = vec2(position.x + 0.5, y + 0.5);
        at = vec2((mod(turn, 12.0) + inside.x) / 12.0, 1.0 - (row + 1.0 - inside.y) / 8.0);

        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toEye));
        vec3 above = cross(toEye, right);
        vec3 corner = middle + (right * position.x * frame.x + above * y * frame.y) * size;
        vec4 view_ = viewMatrix * vec4(corner, 1.0);
        gl_Position = projectionMatrix * view_;
        // Vista de cima, a metade de baixo do quadro entraria no chão.
        float push = size * (0.08 + 0.5 * max(toEye.y, 0.0));
        vec4 nearer = projectionMatrix * (view_ * vec4(vec3(1.0 - push / distance_), 1.0));
        gl_Position.z = nearer.z / nearer.w * gl_Position.w;

        // Troca a cor média da vista pela cor desta árvore na foto aérea.
        vec3 wanted = mix(vec3(0.27, 0.35, 0.17), min(tint.rgb, vec3(0.42, 0.47, 0.3)), 0.6);
        dye = pow(wanted / mean, vec3(2.2)) * 1.25;
        up = position.y;
        float d = distance_ * ${HAZE_DENSITY};
        air = 1.0 - exp(-d * d);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform vec3 haze;
      varying vec2 at;
      varying vec3 dye;
      varying float up;
      varying float air;
      void main() {
        vec4 leaf = texture2D(map, at);
        // De longe a folhagem encolhe no mipmap; o limite mais baixo compensa.
        float cover = clamp((leaf.a - 0.32) / max(fwidth(leaf.a), 0.08) + 0.5, 0.0, 1.0);
        if (cover < 0.05) discard;
        vec3 color = leaf.rgb * dye;
        color *= mix(0.62, 1.08, smoothstep(0.05, 0.7, up));
        gl_FragColor = vec4(mix(color, haze, air), cover);
        #include <colorspace_fragment>
      }`,
    alphaToCoverage: true,
    // A transparência só escolhe amostras. Gravada na tela, deixaria ver a página
    // por trás do canvas, como um contorno branco em volta das folhas.
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.ZeroFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 7
  return mesh
}
