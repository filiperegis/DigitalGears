import * as THREE from 'three'
import barrada from '../../assets/temas/galaxia-barrada.webp'
import espiral from '../../assets/temas/galaxia-espiral.webp'
import rodamoinho from '../../assets/temas/galaxia-rodamoinho.webp'
import sombrero from '../../assets/temas/galaxia-sombrero.webp'
import caronte from '../../assets/temas/caronte.webp'
import nebulosa from '../../assets/temas/nebulosa.webp'
import plutao from '../../assets/temas/plutao.webp'
import { backdrop, clayMaterial, fbm, noise, photo, seeded, slab, TABLE_EDGE, type Scenery } from './kit'
import { Visitors, type VisitorId } from './visitantes'

const SKY = 300
/** Inclinação da Via Láctea: ela passa por baixo da mesa, onde a câmera olha. */
const MILKY_WAY = new THREE.Vector3(0.46, 0.5, 0.73).normalize()

/**
 * Um pedaço de Plutão solto no espaço. O tampo é a foto da sonda New Horizons, e
 * as galáxias são fotos do Hubble e do James Webb (créditos no diálogo de temas).
 */
export function espaco(): Scenery {
  const group = new THREE.Group()
  group.add(
    slab(
      0.7,
      new THREE.MeshStandardMaterial({ map: photo(plutao), roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0xa8998a, roughness: 0.95 }),
    ),
    rock(),
    nebulaSky(),
  )

  const stars = starField()
  group.add(stars)

  // Direção (giro, altura em graus) e largura aparente. A câmera quase sempre olha
  // para baixo, então o mais bonito fica abaixo do horizonte.
  const galaxies = [
    galaxy(barrada, -26, -26, 38, 584 / 1024, 0.2),
    galaxy(rodamoinho, 30, -31, 30, 1, 0),
    galaxy(sombrero, 76, -20, 32, 574 / 1024, -0.3),
    galaxy(espiral, -80, -34, 32, 1, 0.5),
    galaxy(nebulosa, 178, -8, 64, 593 / 1024, 0),
    galaxy(rodamoinho, -132, -30, 24, 1, 2),
    galaxy(barrada, 124, -38, 36, 584 / 1024, 1.1),
    galaxy(sombrero, -20, 14, 22, 574 / 1024, 0.25),
    galaxy(espiral, 40, 8, 18, 1, 1.4),
  ]
  group.add(...galaxies)

  const moon = galaxy(caronte, 58, -47, 13, 1, 0.3)
  const face = moon.material as THREE.MeshBasicMaterial
  face.blending = THREE.NormalBlending
  face.opacity = 1
  moon.renderOrder = -6
  group.add(moon)

  const visitors = new Visitors()
  group.add(visitors.group)

  const twinkle = (stars.material as THREE.ShaderMaterial).uniforms.time
  return {
    group,
    background: new THREE.Color(0x060817),
    sun: { color: 0xfff6ea, intensity: 2.3 },
    ambient: 0.36,
    update(time, stage) {
      twinkle.value = time
      visitors.update(time, stage)
    },
    surprise: (name, stage) => visitors.send(name as VisitorId, stage),
  }
}

function direction(azimuth: number, elevation: number): THREE.Vector3 {
  const a = THREE.MathUtils.degToRad(azimuth)
  const e = THREE.MathUtils.degToRad(elevation)
  return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e))
}

function galaxy(
  url: string,
  azimuth: number,
  elevation: number,
  degrees: number,
  aspect: number,
  spin: number,
): THREE.Mesh {
  const distance = SKY * 0.9
  const width = 2 * distance * Math.tan(THREE.MathUtils.degToRad(degrees / 2))
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, width * aspect),
    // Somar luz faz o preto da foto desaparecer no céu.
    new THREE.MeshBasicMaterial({
      map: photo(url),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      opacity: 0.95,
    }),
  )
  mesh.position.copy(direction(azimuth, elevation)).multiplyScalar(distance)
  mesh.lookAt(0, 0, 0)
  mesh.rotateZ(spin)
  mesh.renderOrder = -8
  return mesh
}

/** Estrelas de tamanhos e cores diferentes, mais juntas na Via Láctea, que cintilam. */
function starField(): THREE.Points {
  const random = seeded(41)
  const count = 5200
  const position = new Float32Array(count * 3)
  const color = new Float32Array(count * 3)
  const look = new Float32Array(count * 2)
  const tints = ['#ffffff', '#cfe0ff', '#ffe9c9', '#ffd0b0', '#b9d2ff'].map((c) => new THREE.Color(c))
  const v = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    do v.set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1)
    while (v.lengthSq() > 1 || v.lengthSq() < 0.01)
    v.normalize()
    if (i % 2) v.addScaledVector(MILKY_WAY, -v.dot(MILKY_WAY) * (0.75 + random() * 0.25)).normalize()
    v.multiplyScalar(SKY * 0.96).toArray(position, i * 3)
    tints[Math.floor(random() * tints.length)].toArray(color, i * 3)
    // Muitas pequenas, poucas grandes.
    look.set([1.1 + 3.6 * random() ** 9 + random() * 0.8, random() * 20], i * 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3))
  geometry.setAttribute('look', new THREE.BufferAttribute(look, 2))
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, density: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute vec2 look;
      uniform float time;
      uniform float density;
      varying vec3 tint;
      void main() {
        float glow = 0.72 + 0.28 * sin(time * (0.6 + fract(look.y) * 1.6) + look.y);
        tint = color * glow;
        gl_PointSize = look.x * density * 1.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 tint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(tint * pow(max(1.0 - d, 0.0), 1.6) * 1.5, 1.0);
      }`,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  })
  const stars = new THREE.Points(geometry, material)
  stars.renderOrder = -9
  stars.frustumCulled = false
  return stars
}

/** Nuvens coloridas do fundo, calculadas uma vez e guardadas numa textura. */
function nebulaSky(): THREE.Mesh {
  const [w, h] = [768, 384]
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(w, h)
  const d = new THREE.Vector3()
  const random = seeded(99)
  for (let y = 0; y < h; y++) {
    const theta = ((y + 0.5) / h) * Math.PI
    for (let x = 0; x < w; x++) {
      const phi = (x / w) * Math.PI * 2
      d.set(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta))
      const across = d.dot(MILKY_WAY)
      const clouds = fbm(d.x * 3 + 9, d.y * 3 + 9, d.z * 3 + 9)
      const wisps = fbm(d.x * 7 + 40, d.y * 7 + 40, d.z * 7 + 40, 3)
      const hue = noise(d.x * 1.6 + 5, d.y * 1.6 + 5, d.z * 1.6 + 5)
      const band = Math.exp(-((across / 0.26) ** 2)) * (0.35 + wisps)
      const dust = Math.exp(-((across / 0.07) ** 2)) * wisps * 0.7
      const cloud = Math.max(clouds - 0.46, 0) * 3
      const light = band * (1 - dust)
      const grain = (random() - 0.5) * 3
      image.data.set(
        [
          5 + light * 52 + cloud * (20 + hue * 95) + grain,
          7 + light * 48 + cloud * (28 + (1 - hue) * 42) + grain,
          20 + light * 74 + cloud * 105 + grain,
          255,
        ],
        (y * w + x) * 4,
      )
    }
  }
  ctx.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return backdrop(
    new THREE.SphereGeometry(SKY, 48, 32),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  )
}

/** A rocha embaixo do tampo, que vai afinando como uma ilha arrancada do chão. */
function rock(): THREE.Mesh {
  const levels = 12
  const around = 88
  const depth = 13
  const point = (level: number, i: number) => {
    const k = level / levels
    const angle = (i / around) * Math.PI * 2
    const square = 1 / Math.pow(Math.cos(angle) ** 8 + Math.sin(angle) ** 8, 1 / 8)
    const taper = Math.pow(1 - k, 0.62)
    const rough = level === 0 ? 0 : (fbm(Math.cos(angle) * 3 + 20, Math.sin(angle) * 3 + 20, k * 5) - 0.5) * 0.5
    const r = TABLE_EDGE * THREE.MathUtils.lerp(square, 1, Math.min(k * 1.8, 1)) * (taper + rough * (1 - k)) - 0.12
    const drop = level === 0 ? 0 : (noise(Math.cos(angle) * 6 + 5, Math.sin(angle) * 6 + 5, k * 3) - 0.5) * 1.6
    return new THREE.Vector3(Math.cos(angle) * r, -0.6 - k * depth + drop, Math.sin(angle) * r)
  }
  const positions: number[] = []
  const colors: number[] = []
  const [ice, rust, dark] = [new THREE.Color('#c9b9a6'), new THREE.Color('#7a4130'), new THREE.Color('#3a2a2c')]
  const tint = new THREE.Color()
  const face = (...points: THREE.Vector3[]) => {
    const y = (points[0].y + points[1].y + points[2].y) / 3
    const spot = noise(points[0].x * 0.35 + 50, y * 0.8 + 50, points[0].z * 0.35 + 50)
    tint.lerpColors(ice, rust, THREE.MathUtils.clamp((-y - 0.8) / 2.6 + spot - 0.4, 0, 1))
    tint.lerp(dark, THREE.MathUtils.clamp((-y - 5) / 8, 0, 0.8))
    for (const p of points) {
      positions.push(p.x, p.y, p.z)
      colors.push(tint.r, tint.g, tint.b)
    }
  }
  for (let level = 0; level < levels; level++) {
    for (let i = 0; i < around; i++) {
      const [a, b] = [point(level, i), point(level, (i + 1) % around)]
      const [c, d] = [point(level + 1, i), point(level + 1, (i + 1) % around)]
      face(a, b, c)
      face(b, d, c)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  const material = clayMaterial()
  material.side = THREE.DoubleSide
  return new THREE.Mesh(geometry, material)
}
