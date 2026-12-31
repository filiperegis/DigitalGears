import * as THREE from 'three'
import causticas from '../../assets/temas/mar/causticas.webp'
import type { Files } from './kit'

/** Mesma direção do sol de `SceneManager`. */
const SUN = new THREE.Vector3(8, 16, 10).normalize()

/** Raio da área em volta da mesa que tem sombra. */
const SHADED = 50
const SHADOW_PIXELS = 2048

/**
 * Tudo que é debaixo d'água usa estas funções: a rede de luz das ondas, a sombra
 * parada do cenário e o azul que engole primeiro o vermelho e depois o resto.
 */
const WATER = /* glsl */ `
  uniform float time;
  uniform sampler2D caustics;
  const vec3 SUN = vec3(${SUN.toArray().map((v) => v.toFixed(5)).join(', ')});

  // A luz desce inclinada: o desenho no fundo é o mesmo da superfície, deslocado.
  vec3 causticLight(vec3 p) {
    vec2 q = p.xz - SUN.xz / SUN.y * p.y;
    vec3 a = texture2D(caustics, q * 0.047 + time * vec2(0.010, 0.006)).rgb;
    vec3 b = texture2D(caustics, q.yx * 0.036 - time * vec2(0.007, 0.011) + 0.37).rgb;
    a *= a;
    b *= b;
    vec3 light = 3.1 * min(a, b) + 0.9 * a * b;
    // Um resto de arco-íris na borda da luz; inteiro, pareceria enfeite.
    light = mix(vec3(light.g), light, 0.55);
    // De longe os riscos se misturam, e a areia para de tremer.
    return 0.62 + light * exp(-0.011 * max(distance(p, cameraPosition) - 25.0, 0.0)) * 1.15;
  }

  // Cor da água na direção do olhar: funda embaixo, clara para cima.
  vec3 waterColor(vec3 dir) {
    vec3 c = mix(vec3(0.006, 0.080, 0.130), vec3(0.020, 0.235, 0.330), smoothstep(-0.85, -0.12, dir.y));
    c = mix(c, vec3(0.120, 0.540, 0.640), smoothstep(-0.20, 0.26, dir.y));
    return c * (0.86 + 0.28 * max(dot(dir, normalize(vec3(SUN.x, 0.0, SUN.z))), 0.0));
  }

  vec3 underwater(vec3 color, vec3 p) {
    vec3 ray = p - cameraPosition;
    float d = length(ray);
    // Conta a distância a partir da mesa: afastar a câmera não apaga o recife.
    float path = max(d - length(cameraPosition) * 0.92, 0.0) + 4.0;
    vec3 through = exp(-path * vec3(0.0300, 0.0150, 0.0130));
    return color * through + waterColor(ray / d) * (1.0 - exp(-path * 0.0190));
  }
`

const LIT = /* glsl */ `
  uniform highp sampler2DShadow shade;
  uniform mat4 shadeFrom;

  float sunlight(vec3 p, vec3 n) {
    vec4 s = shadeFrom * vec4(p + n * 0.12, 1.0);
    if (max(abs(s.x - 0.5), abs(s.y - 0.5)) > 0.495) return 1.0;
    // Debaixo d'água a sombra é macia, e mais ainda longe de quem a faz.
    const float r = 0.0021;
    float z = s.z - 0.0012;
    // De longe, duas amostras bastam.
    if (distance(p, cameraPosition) > 70.0) {
      return 0.5 * (texture(shade, vec3(s.xy + r * 0.6, z)) + texture(shade, vec3(s.xy - r * 0.6, z)));
    }
    return 0.25 * (texture(shade, vec3(s.xy + vec2(r, 0.4 * r), z)) + texture(shade, vec3(s.xy + vec2(-0.4 * r, r), z))
      + texture(shade, vec3(s.xy + vec2(-r, -0.4 * r), z)) + texture(shade, vec3(s.xy + vec2(0.4 * r, -r), z)));
  }

  vec3 shine(vec3 albedo, vec3 p, vec3 n, float open) {
    vec3 deep = exp(p.y * vec3(0.026, 0.006, 0.004));
    float facing = max(dot(n, SUN), 0.0);
    vec3 sun = vec3(1.98, 1.76, 1.50) * facing * sunlight(p, n) * causticLight(p);
    vec3 sky = mix(vec3(0.13, 0.17, 0.16), vec3(0.42, 0.52, 0.54), n.y * 0.5 + 0.5) * open;
    return underwater(albedo * (sun + sky) * deep, p);
  }
`

export class Water {
  readonly uniforms = {
    time: { value: 0 },
    caustics: { value: null as THREE.Texture | null },
    shade: { value: null as THREE.DepthTexture | null },
    shadeFrom: { value: new THREE.Matrix4() },
  }
  private target: THREE.WebGLRenderTarget | null = null
  private readonly end = new AbortController()

  constructor(files: Files) {
    const map = files.photo(causticas)
    map.colorSpace = THREE.NoColorSpace
    map.wrapS = map.wrapT = THREE.RepeatWrapping
    this.uniforms.caustics.value = map
  }

  /** Material do cenário. `surface` devolve a cor (linear), a normal e a abertura para o céu. */
  material(
    vertexShader: string,
    fragmentShader: string,
    uniforms: Record<string, THREE.IUniform> = {},
    options: THREE.ShaderMaterialParameters = {},
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      ...options,
      uniforms: { ...this.uniforms, ...uniforms },
      vertexShader,
      fragmentShader: `${WATER}\n${LIT}\n${fragmentShader}`,
    })
  }

  /** Só a cor da água, para o que não recebe sol: fundo, bolhas, raios de luz. */
  plain(
    vertexShader: string,
    fragmentShader: string,
    options: THREE.ShaderMaterialParameters = {},
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      ...options,
      uniforms: { time: this.uniforms.time, caustics: this.uniforms.caustics },
      vertexShader,
      fragmentShader: `${WATER}\n${fragmentShader}`,
    })
  }

  /** Faz a luz das ondas dançar num material comum que recebe a sombra das peças. */
  ripple(material: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { time: this.uniforms.time, caustics: this.uniforms.caustics })
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 place;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nplace = (modelMatrix * vec4(transformed, 1.0)).xyz;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 place;\n${WATER}`)
        .replace(
          '#include <lights_fragment_end>',
          `#include <lights_fragment_end>
          reflectedLight.directDiffuse *= mix(vec3(1.0), causticLight(place), 0.75);`,
        )
    }
    return material
  }

  /**
   * Desenha uma vez, do ponto de vista do sol, a sombra do que não se mexe. Fazer
   * isso a cada quadro custaria mais que o resto do cenário inteiro.
   */
  bakeShadows(casters: THREE.Object3D[]): THREE.Object3D {
    const trigger = new THREE.Mesh(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(9), 3)),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
    )
    trigger.frustumCulled = false
    trigger.renderOrder = -100
    const depth = new THREE.DepthTexture(SHADOW_PIXELS, SHADOW_PIXELS)
    depth.compareFunction = THREE.LessEqualCompare
    depth.minFilter = depth.magFilter = THREE.LinearFilter
    this.target = new THREE.WebGLRenderTarget(SHADOW_PIXELS, SHADOW_PIXELS, { depthTexture: depth })
    this.uniforms.shade.value = depth

    const eye = new THREE.OrthographicCamera(-SHADED, SHADED, SHADED, -SHADED, 1, 160)
    const middle = new THREE.Vector3(0, -6, 0)
    eye.position.copy(middle).addScaledVector(SUN, 80)
    eye.lookAt(middle)
    eye.updateMatrixWorld()
    const half = new THREE.Matrix4().makeScale(0.5, 0.5, 0.5).premultiply(new THREE.Matrix4().makeTranslation(0.5, 0.5, 0.5))
    this.uniforms.shadeFrom.value.copy(half).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse)

    let [done, watching] = [false, false]
    trigger.onBeforeRender = (renderer) => {
      if (done || !this.target) return
      done = true
      if (!watching) {
        watching = true
        // O iPad pode apagar a memória de vídeo com o app em segundo plano: assa de novo.
        const again = () => (done = false)
        renderer.domElement.addEventListener('webglcontextrestored', again, { signal: this.end.signal })
      }
      const stage = new THREE.Scene()
      // `add` tiraria os objetos da cena de verdade.
      stage.children = casters
      const plain = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false })
      stage.overrideMaterial = plain
      const [before, shadows] = [renderer.getRenderTarget(), renderer.shadowMap.autoUpdate]
      renderer.shadowMap.autoUpdate = false
      renderer.setRenderTarget(this.target)
      renderer.clear()
      renderer.render(stage, eye)
      renderer.setRenderTarget(before)
      renderer.shadowMap.autoUpdate = shadows
      stage.children = []
      plain.dispose()
    }
    return trigger
  }

  dispose(): void {
    this.end.abort()
    this.target?.dispose()
    this.target = null
  }
}

/** Panorama azul que o aço das peças reflete: superfície clara em cima, fundo escuro embaixo. */
export function blueRoom(): THREE.DataTexture {
  const [width, height] = [64, 32]
  const data = new Uint8Array(width * height * 4)
  const stops: Array<[number, THREE.Color]> = [
    [-1, new THREE.Color(0x5f7d78)],
    [-0.15, new THREE.Color(0x2f7f97)],
    [0.25, new THREE.Color(0x6cc3d2)],
    [1, new THREE.Color(0xf2ffff)],
  ]
  const tint = new THREE.Color()
  for (let y = 0; y < height; y++) {
    const up = Math.sin(((y + 0.5) / height - 0.5) * Math.PI)
    const above = Math.max(1, stops.findIndex(([at]) => at >= up))
    const [[from, a], [to, b]] = [stops[above - 1], stops[above]]
    tint.lerpColors(a, b, (up - from) / (to - from)).convertLinearToSRGB()
    for (let x = 0; x < width; x++) {
      data.set([tint.r * 255, tint.g * 255, tint.b * 255, 255], (y * width + x) * 4)
    }
  }
  const texture = new THREE.DataTexture(data, width, height)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.minFilter = texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

// -- o que flutua ------------------------------------------------------------------

/** O azul lá longe, com a claridade da superfície tremendo no alto. */
export function openWater(water: Water): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(400, 32, 24),
    water.plain(
      /* glsl */ `
      varying vec3 dir;
      void main() {
        dir = position;
        // Acompanha a câmera: não existe "chegar perto" do infinito.
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }`,
      /* glsl */ `
      varying vec3 dir;
      void main() {
        vec3 d = normalize(dir);
        vec3 color = waterColor(d);
        float up = smoothstep(0.03, 0.4, d.y);
        vec2 q = d.xz / (d.y + 0.12);
        vec3 a = texture2D(caustics, q * 0.11 + time * vec2(0.012, 0.007)).rgb;
        color += vec3(0.30, 0.62, 0.66) * a * a * up * 0.8;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
      { side: THREE.BackSide, depthWrite: false },
    ),
  )
  mesh.renderOrder = 10
  mesh.frustumCulled = false
  return mesh
}

/** Raios de sol descendo pela água. Ficam em volta: na frente das peças, atrapalhariam. */
export function sunbeams(water: Water, feet: Array<{ x: number; z: number; wide: number }>, floor: number): THREE.Mesh {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  const foot = new Float32Array(feet.flatMap(({ x, z, wide }) => [x, floor, z, wide]))
  geometry.setAttribute('foot', new THREE.InstancedBufferAttribute(foot, 4))
  geometry.instanceCount = feet.length
  const mesh = new THREE.Mesh(
    geometry,
    water.plain(
      /* glsl */ `
      attribute vec4 foot;
      varying vec2 at;
      varying float seed;
      const vec3 SUN = vec3(${SUN.toArray().map((v) => v.toFixed(5)).join(', ')});
      void main() {
        at = vec2(position.x * 2.0, position.y);
        seed = foot.x * 0.37 + foot.z * 0.71;
        vec3 middle = foot.xyz + SUN * position.y * 40.0;
        vec3 side = normalize(cross(SUN, cameraPosition - middle));
        gl_Position = projectionMatrix * viewMatrix * vec4(middle + side * position.x * foot.w * (1.0 - 0.45 * position.y), 1.0);
      }`,
      /* glsl */ `
      varying vec2 at;
      varying float seed;
      void main() {
        float edge = 1.0 - at.x * at.x;
        float streaks = texture2D(caustics, vec2(at.x * 0.13 + seed, seed * 0.3 + time * 0.006)).r;
        float breath = 0.6 + 0.4 * sin(time * 0.35 + seed * 9.0);
        float long_ = smoothstep(0.0, 0.12, at.y) * (1.0 - smoothstep(0.35, 1.0, at.y));
        gl_FragColor = vec4(vec3(0.50, 0.92, 0.95), edge * edge * (0.25 + streaks) * breath * long_ * 0.13);
      }`,
      { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending },
    ),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 12
  return mesh
}

/** Fios de bolhas que saem do fundo e a poeira que fica suspensa na água. */
export function specks(
  water: Water,
  vents: Array<{ x: number; z: number }>,
  dust: Array<{ x: number; y: number; z: number }>,
  floor: number,
  random: () => number,
): THREE.Points {
  const each = 16
  const count = vents.length * each + dust.length
  const position = new Float32Array(count * 3)
  const look = new Float32Array(count * 3)
  for (let i = 0; i < vents.length * each; i++) {
    const { x, z } = vents[Math.floor(i / each)]
    position.set([x + (random() - 0.5) * 0.7, floor, z + (random() - 0.5) * 0.7], i * 3)
    look.set([0.05 + random() ** 2 * 0.17, random(), 1], i * 3)
  }
  dust.forEach(({ x, y, z }, i) => {
    position.set([x, y, z], (vents.length * each + i) * 3)
    look.set([0.03 + random() * 0.04, random(), 0], (vents.length * each + i) * 3)
  })
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('look', new THREE.BufferAttribute(look, 3))
  const material = water.plain(
    /* glsl */ `
      attribute vec3 look;
      uniform float time;
      uniform float pixels;
      varying float fade;
      varying float bubble;
      varying vec3 place;
      void main() {
        bubble = look.z;
        vec3 p = position;
        float k = fract(look.y + time * (0.05 + look.x * 0.2));
        if (bubble > 0.5) {
          p.y += k * 15.0;
          p.x += sin(time * 2.1 + look.y * 40.0) * 0.16 * k;
          p.z += cos(time * 1.8 + look.y * 31.0) * 0.16 * k;
          fade = smoothstep(0.0, 0.04, k) * (1.0 - smoothstep(0.7, 1.0, k));
        } else {
          p += vec3(sin(time * 0.11 + look.y * 50.0), sin(time * 0.07 + look.y * 90.0), cos(time * 0.09 + look.y * 70.0)) * 0.9;
          fade = 0.45;
        }
        place = p;
        vec4 seen = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * seen;
        gl_PointSize = max(look.x * (1.0 + k * 0.8 * bubble) * pixels / -seen.z, 1.5);
      }`,
    /* glsl */ `
      varying float fade;
      varying float bubble;
      varying vec3 place;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p) * 2.0;
        if (d > 1.0) discard;
        float alpha = 1.0 - smoothstep(0.2, 1.0, d);
        vec3 color = vec3(0.62, 0.80, 0.80);
        if (bubble > 0.5) {
          // Borda clara em cima, reflexo do sol e miolo quase invisível.
          float rim = smoothstep(0.55, 0.92, d) * (1.0 - smoothstep(0.94, 1.0, d));
          float glint = 1.0 - smoothstep(0.03, 0.15, length(p - vec2(0.13, -0.19)));
          alpha = 0.07 + rim * (0.35 + 0.5 * (0.5 - p.y)) + glint;
          color = vec3(0.80, 0.97, 1.0);
        }
        gl_FragColor = vec4(underwater(color, place), alpha * fade);
        #include <colorspace_fragment>
      }`,
    { transparent: true, depthWrite: false },
  )
  material.uniforms.pixels = { value: 1650 }
  const points = new THREE.Points(geometry, material)
  points.onBeforeRender = (renderer) => {
    material.uniforms.pixels.value = renderer.domElement.height * 1.2
  }
  points.frustumCulled = false
  points.renderOrder = 13
  return points
}
