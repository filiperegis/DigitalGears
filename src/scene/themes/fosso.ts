import * as THREE from 'three'
import ondas from '../../assets/temas/castelo/agua.webp'
import type { Files } from './kit'
import type { Relief } from './vale'

export const WATER = -8.6

/** Tamanho do que a água reflete. */
export interface Reflected {
  /** Metade do lado da muralha e altura do topo dela. */
  wall: number
  wallTop: number
  tower: number
  towerRadius: number
  towerTop: number
  stone: THREE.Texture
  /** Quantas unidades cobre uma repetição da textura da pedra. */
  tile: number
  sky: THREE.Texture
  sun: THREE.Vector3
}

/**
 * Água do fosso. O reflexo da muralha é calculado: como o castelo é uma caixa com
 * quatro cilindros, dá para achar onde cada raio refletido bate sem desenhar a cena
 * de novo, que é o que pesaria no tablet.
 */
export function moat(relief: Relief, files: Files, seen: Reflected): { mesh: THREE.Mesh; flow(time: number): void } {
  const rings = 24
  const geometry = relief.mesh(0, rings, () => WATER)
  const position = geometry.getAttribute('position')
  const depth = new Float32Array(position.count)
  const columns = position.count / (rings + 1)
  for (let i = 0; i < position.count; i++) depth[i] = WATER - relief.at(Math.floor(i / columns), i % columns)
  // O primeiro anel do relevo já passa por dentro das quinas; puxado para o centro,
  // ele fecha a água por baixo da muralha.
  for (let i = 0; i < columns; i++) {
    position.setX(i, position.getX(i) * 0.7)
    position.setZ(i, position.getZ(i) * 0.7)
  }
  geometry.setAttribute('depth', new THREE.BufferAttribute(depth, 1))

  const waves = files.photo(ondas)
  waves.colorSpace = THREE.NoColorSpace
  waves.wrapS = waves.wrapT = THREE.RepeatWrapping
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      waves: { value: waves },
      stone: { value: seen.stone },
      sky: { value: seen.sky },
      sun: { value: seen.sun },
    },
    vertexShader: /* glsl */ `
      attribute float depth;
      varying vec3 place;
      varying float deep;
      void main() {
        place = position;
        deep = depth;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      #define WALL ${seen.wall.toFixed(3)}
      #define WALL_TOP ${seen.wallTop.toFixed(3)}
      #define TOWER ${seen.tower.toFixed(3)}
      #define TOWER_R ${seen.towerRadius.toFixed(3)}
      #define TOWER_TOP ${seen.towerTop.toFixed(3)}
      #define TILE ${seen.tile.toFixed(3)}
      uniform float time;
      uniform sampler2D waves;
      uniform sampler2D stone;
      uniform sampler2D sky;
      uniform vec3 sun;
      varying vec3 place;
      varying float deep;

      // Quanto do raio o castelo cobre, de 0 a 1. O topo vai ficando borrado com a
      // distância, como em água de verdade. Devolve a normal e a textura do ponto.
      float covers(float y, float top, float t) {
        float blur = 0.05 + t * 0.045;
        return 1.0 - smoothstep(top - blur, top + blur, y);
      }
      float castle(vec3 o, vec3 d, out vec3 n, out vec2 uv) {
        float best = 1e5;
        float cover = 0.0;
        vec2 inv = 1.0 / (d.xz + vec2(1e-5));
        vec2 a = (-WALL * sign(d.xz) - o.xz) * inv;
        vec2 b = (WALL * sign(d.xz) - o.xz) * inv;
        float enter = max(a.x, a.y);
        float seen = covers(o.y + d.y * enter, WALL_TOP, enter);
        if (enter > 0.0 && enter < min(b.x, b.y) && seen > 0.0) {
          best = enter;
          cover = seen;
          vec3 p = o + d * enter;
          bool side = a.x > a.y;
          n = side ? vec3(-sign(d.x), 0.0, 0.0) : vec3(0.0, 0.0, -sign(d.z));
          uv = (side ? p.zy : p.xy) / TILE;
        }
        for (int i = 0; i < 4; i++) {
          vec2 c = vec2(i < 2 ? -TOWER : TOWER, i == 0 || i == 2 ? -TOWER : TOWER);
          vec2 q = o.xz - c;
          float A = dot(d.xz, d.xz), B = dot(q, d.xz), C = dot(q, q) - TOWER_R * TOWER_R;
          float D = B * B - A * C;
          if (D <= 0.0) continue;
          float t = (-B - sqrt(D)) / A;
          seen = covers(o.y + d.y * t, TOWER_TOP, t);
          if (t < 0.0 || seen <= 0.0 || (t > best && cover >= seen)) continue;
          best = t;
          cover = seen;
          vec3 p = o + d * t;
          n = vec3((p.xz - c) / TOWER_R, 0.0).xzy;
          uv = vec2(atan(n.z, n.x) * TOWER_R, p.y) / TILE;
        }
        return cover;
      }

      void main() {
        vec2 p = place.xz;
        vec2 slope = texture2D(waves, p * 0.055 + vec2(time * 0.006, time * 0.004)).rg
          + texture2D(waves, p.yx * 0.13 - vec2(time * 0.011, time * 0.007)).rg - 1.0;
        vec3 toEye = cameraPosition - place;
        float far = length(toEye);
        toEye /= far;
        vec3 n = normalize(vec3(slope.x * 0.075, 1.0, slope.y * 0.075));
        vec3 r = reflect(-toEye, n);
        r.y = abs(r.y) + 0.02;
        r = normalize(r);

        vec2 uv = vec2(0.0), unused2;
        vec3 face = vec3(0.0, 1.0, 0.0), unused3;
        float hit = castle(place, r, face, uv);
        float shade = castle(place, normalize(sun + vec3(slope.x, 0.0, slope.y) * 0.05), unused3, unused2);
        // Céu borrado de propósito: nítido, a borda das nuvens vira recorte nas ondas.
        vec2 dome = vec2(atan(r.z, r.x) / 6.2831853 + 0.5, asin(r.y) / 3.14159265 + 0.5);
        vec3 mirror = textureLod(sky, dome, 3.5).rgb;
        vec3 wall = texture2D(stone, uv).rgb * (0.34 + 0.75 * max(dot(face, sun), 0.0)) * vec3(0.95, 0.97, 0.92);
        mirror = mix(mirror, wall, hit);

        // Água turva: verde fundo no meio, marrom no raso.
        vec3 body = mix(vec3(0.085, 0.082, 0.045), vec3(0.018, 0.036, 0.026), smoothstep(0.1, 1.4, deep));
        body *= mix(1.0, 0.45, shade);
        float glance = 1.0 - max(dot(toEye, n), 0.0);
        float fresnel = 0.05 + 0.95 * glance * glance * glance * glance * glance;
        vec3 color = mix(body, mirror, clamp(fresnel * 1.1 + 0.13, 0.0, 1.0));
        color += vec3(1.0, 0.94, 0.8) * pow(max(dot(r, sun), 0.0), 420.0) * 2.5 * (1.0 - shade);
        // Faixa clara de lama e espuma onde encosta na margem.
        float edge = smoothstep(0.0, 0.22, deep + slope.x * 0.12);
        gl_FragColor = vec4(color, edge);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return {
    mesh,
    flow(time) {
      material.uniforms.time.value = time
    },
  }
}
