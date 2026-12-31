import * as THREE from 'three'
import { Clay, rod } from './kit'
import { type Flyer, flyer, type Random, Visitors } from './visitantes'

export function spaceVisitors(random?: Random) {
  return new Visitors({ cometa: flyer(comet()), sputnik: flyer(sputnik()), astronauta: flyer(astronaut()) }, random)
}

/** Cauda azul de gás, reta e fina, e cauda clara de poeira, larga e curva. */
function comet(): Flyer {
  const tail = 13
  const geometry = new THREE.PlaneGeometry(1, 2)
  geometry.translate(0.5, 0, 0)
  const material = new THREE.ShaderMaterial({
    uniforms: { away: { value: new THREE.Vector3(-1, 0, 0) }, time: { value: 0 } },
    vertexShader: /* glsl */ `
      uniform vec3 away;
      varying vec2 at;
      varying float reach;
      void main() {
        // O desenho fica sempre de frente para a câmera, com a cauda para trás.
        vec4 head = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(modelMatrix[0].xyz);
        vec3 ray = normalize(head.xyz);
        vec3 back = (viewMatrix * vec4(away, 0.0)).xyz;
        vec3 flat_ = back - ray * dot(back, ray);
        float side = max(length(flat_), 0.001);
        vec3 x = flat_ / side;
        reach = ${tail.toFixed(1)} * mix(0.35, 1.0, side);
        at = vec2(mix(-2.4, reach, position.x), position.y * 3.0);
        gl_Position = projectionMatrix * vec4(head.xyz + (x * at.x + cross(x, ray) * at.y) * size, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float time;
      varying vec2 at;
      varying float reach;
      void main() {
        float r = length(at);
        float core = exp(-r * r * 5.0);
        float coma = exp(-r * r * 1.1) * 0.75;

        float x = max(at.x, 0.0);
        float left = 1.0 - clamp(at.x / reach, 0.0, 1.0);
        float born = smoothstep(-0.5, 0.7, at.x);
        float gasWidth = 0.3 + x * 0.035;
        float gas = exp(-pow((at.y + x * 0.05) / gasWidth, 2.0)) * pow(left, 0.8) * born;
        gas *= 0.85 + 0.15 * sin(x * 2.6 - time * 9.0);
        float dustWidth = 0.55 + x * 0.085;
        float across = (at.y - x * x * 0.011) / dustWidth;
        float dust = exp(-across * across) * pow(left, 1.3) * born * 0.85;
        dust *= 0.8 + 0.2 * sin(across * 7.0 + sin(x * 0.9 - time * 2.0));

        vec3 light = vec3(0.24, 0.62, 1.0) * gas + vec3(1.0, 0.95, 0.82) * dust
          + vec3(0.62, 0.95, 1.0) * coma + vec3(1.0) * core;
        float cover = clamp(gas + dust + coma + core, 0.0, 1.0);
        gl_FragColor = vec4(min(light, vec3(1.0)), cover * 0.92);
      }`,
    // Cobre em vez de só somar luz: somada, a cauda sumiria sobre o gelo claro da mesa.
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    depthWrite: false,
    transparent: true,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return {
    object: mesh,
    pixels: 10,
    tail,
    seconds: [6, 10],
    animate(t, velocity) {
      material.uniforms.time.value = t
      material.uniforms.away.value.copy(velocity).negate()
    },
  }
}

/** Esfera polida de 58 cm com quatro antenas compridas para trás, como a de 1957. */
function sputnik(): Flyer {
  const shell = new Clay()
    .add(new THREE.SphereGeometry(1, 32, 20), '#eef2f6')
    // A emenda das duas metades, presa por parafusos.
    .add(new THREE.TorusGeometry(1.0, 0.045, 8, 40), '#8d99a6', { turn: [0, Math.PI / 2, 0] })
  for (let i = 0; i < 4; i++) {
    const turn = Math.PI / 4 + (i * Math.PI) / 2
    const root = new THREE.Vector3(0.1, Math.sin(turn) * 0.95, Math.cos(turn) * 0.95)
    const tip = new THREE.Vector3(-4.6, Math.sin(turn) * 2.5, Math.cos(turn) * 2.5)
    rod(shell, root, root.clone().lerp(tip, 0.12), 0.17, '#a9b4bf')
    rod(shell, root, tip, 0.075, '#dfe5ea')
  }
  const mesh = new THREE.Mesh(
    shell.geometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.2, envMapIntensity: 3 }),
  )
  mesh.castShadow = true
  const forward = new THREE.Vector3(1, 0, 0)
  const roll = new THREE.Quaternion()
  return {
    object: mesh,
    pixels: 10,
    tail: 5,
    seconds: [11, 17],
    animate(t, velocity) {
      mesh.quaternion.setFromUnitVectors(forward, velocity).multiply(roll.setFromAxisAngle(forward, t * 0.7))
    },
  }
}

/** Traje branco, visor dourado e mochila. Vai girando devagar e acena. */
function astronaut(): Flyer {
  const [suit, grey, red] = ['#f4f5f7', '#8b95a1', '#d8342c']
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const body = new Clay()
    .add(new THREE.CapsuleGeometry(0.42, 0.42, 6, 16), suit, { scale: [1, 1, 0.8] })
    .add(new THREE.SphereGeometry(0.42, 24, 16), suit, { at: [0, 0.88, 0] })
    .add(new THREE.BoxGeometry(0.86, 1.05, 0.4), '#d5dae0', { at: [0, 0.2, -0.48] })
    .add(new THREE.BoxGeometry(0.42, 0.26, 0.14), grey, { at: [0, 0.14, 0.36] })
    .add(new THREE.BoxGeometry(0.1, 0.1, 0.06), red, { at: [-0.1, 0.16, 0.44] })
    .add(new THREE.BoxGeometry(0.1, 0.1, 0.06), '#2f7fd6', { at: [0.1, 0.16, 0.44] })
  const limb = (clay: Clay, a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, r: number, end: THREE.Vector3) => {
    rod(clay, a, b, r, suit)
    rod(clay, b, c, r * 0.92, suit)
    rod(clay, a.clone().lerp(b, 0.5), a.clone().lerp(b, 0.72), r * 1.1, red)
    rod(clay, c, end, r * 1.05, grey)
  }
  limb(body, v(-0.42, 0.42, 0), v(-0.92, 0.2, 0.12), v(-1.2, -0.12, 0.4), 0.17, v(-1.27, -0.24, 0.5))
  limb(body, v(-0.22, -0.5, 0), v(-0.42, -1.08, 0.3), v(-0.52, -1.62, 0.02), 0.22, v(-0.53, -1.76, 0.12))
  limb(body, v(0.22, -0.5, 0), v(0.36, -1.14, 0.12), v(0.58, -1.66, -0.22), 0.22, v(0.6, -1.8, -0.14))

  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, envMapIntensity: 2 })
  const mesh = new THREE.Mesh(body.geometry(), material)
  mesh.castShadow = true

  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 24, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf0a021,
      emissive: 0x5a3000,
      metalness: 0.8,
      roughness: 0.16,
      envMapIntensity: 2.4,
    }),
  )
  visor.scale.set(0.95, 0.78, 0.8)
  visor.position.set(0, 0.9, 0.17)

  const sleeve = new Clay()
  limb(sleeve, v(0, 0, 0), v(0.52, 0.12, 0.08), v(0.78, 0.62, 0.16), 0.17, v(0.82, 0.78, 0.18))
  const arm = new THREE.Mesh(sleeve.geometry(), material)
  arm.castShadow = true
  arm.position.set(0.4, 0.42, 0)

  const object = new THREE.Group()
  object.add(mesh, visor, arm)
  const base = new THREE.Quaternion()
  const drift = new THREE.Quaternion()
  const euler = new THREE.Euler()
  let [lean, spin] = [0, 0.1]
  return {
    object,
    pixels: 13,
    tail: 2,
    seconds: [18, 28],
    depart(_heading, camera, random) {
      // De frente para quem olha, para dar para ver o visor e o aceno.
      base.copy(camera.quaternion)
      lean = (random() - 0.5) * 0.9
      spin = (random() < 0.5 ? -1 : 1) * (0.05 + random() * 0.07)
    },
    animate(t) {
      euler.set(Math.sin(t * 0.31) * 0.3, Math.sin(t * 0.23 + 1) * 0.6, lean + spin * t)
      object.quaternion.copy(base).multiply(drift.setFromEuler(euler))
      // Acena um pouco, descansa, acena de novo.
      const waving = THREE.MathUtils.smoothstep(Math.sin(t * 0.9 - 1), 0, 0.4)
      arm.rotation.z = -0.35 + waving * (0.35 + Math.sin(t * 7) * 0.32)
    },
  }
}
