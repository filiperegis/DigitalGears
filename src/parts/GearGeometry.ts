import * as THREE from 'three'
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {
  ADDENDUM,
  BELT_LANES,
  BELT_RADIUS,
  CHAIN_HALF_WIDTH,
  MODULE,
  PULLEY_LIP,
  RACK_BACK,
  SHAFT_RADIUS,
} from '../config'
import {
  outerRadius,
  pitchRadius,
  rackHalfLength,
  rackToothedHalf,
  rootRadius,
  TOOTH_PITCH,
} from '../model/meshing'

/**
 * Modelos das rodas, feitos como peças injetadas de verdade: coroa dentada, alma
 * mais fina com janelas, cubo reforçado e furo justo no eixo de aço.
 *
 * Quem resolve o movimento é o solver, mas os dentes são sólidos convincentes: o
 * perfil é uma evolvente, a curva das engrenagens reais, e um dente rola sobre o
 * outro sem invadi-lo (há teste para isso).
 *
 * Todas as geometrias são cacheadas e compartilhadas entre as peças.
 */

/** Espessura visível da roda. Menor que o andar, para sobrar luz embaixo dela. */
export const WHEEL_THICKNESS = 0.42
const WEB_THICKNESS = 0.18
const HUB_THICKNESS = 0.54

/** Ângulo de pressão: 25° em vez de 20° para o dente da engrenagem de 8 ficar forte. */
const PRESSURE_ANGLE = THREE.MathUtils.degToRad(25)
/** Folga entre dentes, em módulos, como em qualquer par real. */
const BACKLASH = 0.1

const TAU = Math.PI * 2
const cache = new Map<string, THREE.BufferGeometry>()

function cached(key: string, build: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let geometry = cache.get(key)
  if (!geometry) {
    geometry = build()
    // Avisa a PartViews para não descartar: é de todo mundo.
    geometry.userData.shared = true
    cache.set(key, geometry)
  }
  return geometry
}

function polar(radius: number, angle: number): THREE.Vector2 {
  return new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius)
}

/** Raio do cubo central. */
export function hubRadius(teeth: number): number {
  return Math.min(rootRadius(teeth) * 0.6, 0.36 + teeth * 0.007)
}

// ---------------------------------------------------------------------------
// Dentes
// ---------------------------------------------------------------------------

/**
 * Contorno da engrenagem no plano XY, com um dente centrado no ângulo 0 — é essa
 * a referência que a fase de engrenamento assume.
 */
export function gearOutline(teeth: number, flankSamples = 6): THREE.Vector2[] {
  const rPitch = pitchRadius(teeth)
  const rBase = rPitch * Math.cos(PRESSURE_ANGLE)
  const rTip = outerRadius(teeth)
  const rRoot = rootRadius(teeth)
  const pitch = TAU / teeth

  const involute = (angle: number) => Math.tan(angle) - angle
  const halfAtPitch = pitch / 4 - (BACKLASH * MODULE) / 2 / rPitch
  /** Meia largura angular do dente no raio dado. */
  const half = (radius: number): number => {
    if (radius <= rBase) {
      // Abaixo do círculo de base não existe evolvente. O pé afina um pouco, o
      // rebaixo que a fresa deixa em engrenagens de poucos dentes.
      return half(rBase * 1.0000001) - ((rBase - radius) / rBase) * 0.16
    }
    return halfAtPitch + involute(PRESSURE_ANGLE) - involute(Math.acos(rBase / radius))
  }

  const start = rRoot + 0.02
  const flank = Array.from(
    { length: flankSamples + 1 },
    (_, i) => start + ((rTip - 0.012 - start) * i) / flankSamples,
  )
  const points: THREE.Vector2[] = []
  for (let i = 0; i < teeth; i++) {
    const center = i * pitch
    const rootHalf = half(start) + 0.02 / rRoot
    // Fundo do vão, vindo do meio dele até o pé do dente.
    points.push(polar(rRoot, center - pitch / 2), polar(rRoot, center - rootHalf))
    for (const r of flank) points.push(polar(r, center - half(r)))
    // Ponta com os cantos quebrados.
    const tip = half(rTip) * 0.8
    points.push(polar(rTip, center - tip), polar(rTip, center), polar(rTip, center + tip))
    for (const r of [...flank].reverse()) points.push(polar(r, center + half(r)))
    points.push(polar(rRoot, center + rootHalf))
  }
  return points
}

// ---------------------------------------------------------------------------
// Blocos de construção
// ---------------------------------------------------------------------------

/** Extruda um contorno e o deita na mesa, centrado na altura 0. */
function slab(
  shape: THREE.Shape,
  thickness: number,
  bevel: number,
  detail = { bevelSegments: 2, curveSegments: 32 },
): THREE.BufferGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    // O chanfro come o material em vez de engordar o dente.
    bevelOffset: -bevel,
    ...detail,
  })
  // +Z vira +Y, então girar o corpo em torno de +Y gira a roda no próprio plano.
  geometry.translate(0, 0, -thickness / 2 + bevel)
  geometry.rotateX(-Math.PI / 2)
  return geometry
}

/** Sólido de revolução em torno de +Y. `profile` são pares [raio, altura]. */
function turned(profile: [number, number][], segments = 48): THREE.BufferGeometry {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  )
}

function circle(radius: number): THREE.Path {
  return new THREE.Path().absarc(0, 0, radius, 0, TAU, true)
}

/** Junta tudo numa malha só, com aresta viva onde a peça tem aresta. */
function weld(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const plain = parts.map((part) => {
    const flat = part.index ? part.toNonIndexed() : part
    flat.deleteAttribute('uv')
    return flat
  })
  const welded = toCreasedNormals(mergeGeometries(plain), THREE.MathUtils.degToRad(18))
  for (const part of [...parts, ...plain]) part.dispose()
  return welded
}

function hub(radius: number): THREE.BufferGeometry {
  const h = HUB_THICKNESS / 2
  const c = 0.035
  return turned([
    [SHAFT_RADIUS, -h],
    [radius - c, -h],
    [radius, -h + c],
    [radius, h - c],
    [radius - c, h],
    [SHAFT_RADIUS, h],
  ])
}

/** Disco fino entre o cubo e a coroa, vazado como numa peça real. */
function web(inner: number, outer: number): THREE.BufferGeometry {
  const shape = new THREE.Shape().absarc(0, 0, outer + 0.04, 0, TAU, false)
  shape.holes.push(circle(inner - 0.04))
  const span = outer - inner

  if (span > 1.1) {
    // Janelas entre raios de lados paralelos.
    const count = outer > 3.4 ? 6 : 5
    const arm = 0.2
    const r1 = inner + 0.24
    const r2 = outer - 0.16
    for (let i = 0; i < count; i++) {
      const from = (i / count) * TAU
      const to = ((i + 1) / count) * TAU
      const a1 = Math.asin(arm / r1)
      const a2 = Math.asin(arm / r2)
      if (to - from - a1 * 2 < 0.1) continue
      const hole = new THREE.Path()
      const outerCorner = 0.16 / r2
      hole.moveTo(...polar(r1, from + a1).toArray())
      hole.lineTo(...polar(r2 - 0.16, from + Math.asin(arm / (r2 - 0.16))).toArray())
      hole.quadraticCurveTo(...polar(r2, from + a2).toArray(), ...polar(r2, from + a2 + outerCorner).toArray())
      for (let k = 1; k <= 8; k++) {
        const a = from + a2 + outerCorner + ((to - from - 2 * (a2 + outerCorner)) * k) / 8
        hole.lineTo(...polar(r2, a).toArray())
      }
      const back = r2 - 0.16
      hole.quadraticCurveTo(...polar(r2, to - a2).toArray(), ...polar(back, to - Math.asin(arm / back)).toArray())
      hole.lineTo(...polar(r1, to - a1).toArray())
      for (let k = 1; k < 5; k++) {
        const a = to - a1 - ((to - from - 2 * a1) * k) / 5
        hole.lineTo(...polar(r1, a).toArray())
      }
      hole.closePath()
      shape.holes.push(hole)
    }
  } else if (span > 0.45) {
    const middle = (inner + outer) / 2
    const radius = span * 0.32
    for (let i = 0; i < 6; i++) {
      const c = polar(middle, (i / 6) * TAU)
      shape.holes.push(new THREE.Path().absarc(c.x, c.y, radius, 0, TAU, true))
    }
  }
  return slab(shape, WEB_THICKNESS, 0.02)
}

// ---------------------------------------------------------------------------
// Rodas
// ---------------------------------------------------------------------------

/** Engrenagem deitada: eixo de rotação em +Y, centrada na origem. */
export function gearGeometry(teeth: number): THREE.BufferGeometry {
  return cached(`gear|${teeth}`, () => {
    const shape = new THREE.Shape(gearOutline(teeth))
    const hubR = hubRadius(teeth)
    const rimInner = rootRadius(teeth) - 0.3
    const solid = rimInner - hubR < 0.25
    shape.holes.push(circle(solid ? SHAFT_RADIUS : rimInner))
    const parts = [slab(shape, WHEEL_THICKNESS, 0.03), hub(hubR)]
    if (!solid) parts.push(web(hubR, rimInner))
    return weld(parts)
  })
}

/** Engrenagem cônica: a mesma engrenagem, afunilada ao longo do eixo. */
export function bevelGearGeometry(teeth: number, taper = 0.45): THREE.BufferGeometry {
  return cached(`bevel|${teeth}`, () => {
    const geometry = gearGeometry(teeth).clone()
    const position = geometry.attributes.position
    for (let i = 0; i < position.count; i++) {
      const y = position.getY(i)
      const scale = 1 - taper * THREE.MathUtils.clamp(y / WHEEL_THICKNESS + 0.5, 0, 1)
      position.setXYZ(i, position.getX(i) * scale, y * 1.4, position.getZ(i) * scale)
    }
    geometry.computeVertexNormals()
    return geometry
  })
}

/** Polia de três sulcos. A correia corre com o centro exatamente em `radius`. */
export function pulleyGeometry(radius: number): THREE.BufferGeometry {
  return cached(`pulley|${radius.toFixed(3)}`, () => {
    const h = 0.25
    const lip = radius + PULLEY_LIP
    const ridge = radius + 0.03
    const floor = radius - BELT_RADIUS
    const inner = radius - 0.3
    // Cubo estreito na polia pequena, para sobrar lugar para os furos: sem eles
    // um disco liso gira e ninguém vê.
    const hubR = Math.min(0.5, inner * 0.42)

    const profile: [number, number][] = [
      [inner, -h],
      [lip - 0.02, -h],
      [lip, -h + 0.015],
    ]
    const lanes = [...BELT_LANES].sort((a, b) => a - b)
    lanes.forEach((y, i) => {
      const w = BELT_RADIUS * 0.95
      const before = i === 0 ? lip : ridge
      const after = i === lanes.length - 1 ? lip : ridge
      profile.push([before, y - w], [floor + 0.015, y - w * 0.6], [floor, y], [floor + 0.015, y + w * 0.6], [after, y + w])
    })
    profile.push([lip, h - 0.015], [lip - 0.02, h], [inner, h], [inner, -h])
    return weld([turned(profile, 72), hub(hubR), web(hubR, inner)])
  })
}

/** Luva que une as duas rodas de uma peça de dois andares. */
export function sleeveGeometry(length: number): THREE.BufferGeometry {
  return cached(`sleeve|${length.toFixed(3)}`, () => {
    const h = length / 2
    return weld([turned([[0.38, -h], [0.32, -h + 0.1], [0.32, h - 0.1], [0.38, h]])])
  })
}

// ---------------------------------------------------------------------------
// Cremalheira
// ---------------------------------------------------------------------------

/** Altura da peça, um pouco maior que a da engrenagem, como na de verdade. */
const RACK_THICKNESS = 0.62
/** Onde a parte dentada termina e começa a ponta com o furo redondo. */
const RACK_TIP_LENGTH = 1.75
const RACK_ROOT = -1.25 * MODULE

/**
 * Contorno visto de cima: `x` ao longo da peça, `y` para o lado dos dentes, com a
 * linha de passo em y = 0. O flanco é reto: é a evolvente de uma roda infinita.
 */
export function rackOutline(teeth: number, half = rackHalfLength(teeth)): THREE.Vector2[] {
  const toothed = rackToothedHalf(teeth)
  const slope = Math.tan(PRESSURE_ANGLE)
  const tip = ADDENDUM * MODULE
  const halfAt = (y: number) => TOOTH_PITCH / 4 - (BACKLASH * MODULE) / 2 - y * slope
  const points = [new THREE.Vector2(-half, -RACK_BACK)]
  // Ombro arredondado: deixa a engrenagem chegar até o último dente.
  const shoulder = [
    [0.75, 0],
    [0.55, -0.03],
    [0.35, -0.11],
    [0.18, -0.23],
    [0.05, RACK_ROOT],
  ]
  points.push(new THREE.Vector2(-half, 0))
  for (const [x, y] of shoulder) points.push(new THREE.Vector2(-toothed - x, y))
  for (let i = 0; i < teeth; i++) {
    const x = (i - (teeth - 1) / 2) * TOOTH_PITCH
    points.push(
      new THREE.Vector2(x - halfAt(RACK_ROOT), RACK_ROOT),
      new THREE.Vector2(x - halfAt(tip - 0.03), tip - 0.03),
      new THREE.Vector2(x - halfAt(tip) * 0.8, tip),
      new THREE.Vector2(x + halfAt(tip) * 0.8, tip),
      new THREE.Vector2(x + halfAt(tip - 0.03), tip - 0.03),
      new THREE.Vector2(x + halfAt(RACK_ROOT), RACK_ROOT),
    )
  }
  for (const [x, y] of [...shoulder].reverse()) points.push(new THREE.Vector2(toothed + x, y))
  points.push(new THREE.Vector2(half, 0), new THREE.Vector2(half, -RACK_BACK))
  return points
}

/**
 * Cremalheira no formato da peça de montar: dentes no meio, um furo em cruz de cada
 * lado deles e as pontas arredondadas com furo redondo. Corre ao longo de +X, com
 * os dentes para −Z.
 */
export function rackGeometry(teeth: number): THREE.BufferGeometry {
  return cached(`rack|${teeth}`, () => {
    const half = rackHalfLength(teeth)
    const inner = half - RACK_TIP_LENGTH
    const body = new THREE.Shape(rackOutline(teeth, inner))
    for (const side of [-1, 1]) body.holes.push(crossHole(side * (rackToothedHalf(teeth) + 0.8), -0.62))

    // As pontas são recortadas de lado: a curva e os furos aparecem de frente.
    const h = RACK_THICKNESS / 2
    const tip = new THREE.Shape()
    tip.moveTo(0, -h)
    tip.lineTo(RACK_TIP_LENGTH - h, -h)
    tip.absarc(RACK_TIP_LENGTH - h, 0, h, -Math.PI / 2, Math.PI / 2, false)
    tip.lineTo(0, h)
    tip.closePath()
    tip.holes.push(new THREE.Path().absarc(RACK_TIP_LENGTH - h - 0.02, 0, 0.2, 0, TAU, true))
    const pocket = new THREE.Path()
    pocket.moveTo(0.2, -0.19)
    pocket.lineTo(0.2, 0.19)
    pocket.lineTo(0.92, 0.19)
    pocket.quadraticCurveTo(1.08, 0, 0.92, -0.19)
    pocket.closePath()
    tip.holes.push(pocket)

    const bevel = 0.03
    const ends = [0, Math.PI].map((turn) => {
      const end = new THREE.ExtrudeGeometry(tip, {
        depth: RACK_BACK - bevel * 2,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelOffset: -bevel,
        bevelSegments: 2,
        curveSegments: 20,
      })
      end.translate(0, 0, -(RACK_BACK - bevel * 2) / 2)
      // Um pouco para dentro do corpo, para a emenda não abrir uma fresta.
      end.translate(inner - 0.04, 0, 0)
      end.rotateY(turn)
      end.translate(0, 0, RACK_BACK / 2)
      return end
    })
    return weld([slab(body, RACK_THICKNESS, bevel), ...ends])
  })
}

function crossHole(x: number, y: number): THREE.Path {
  const a = 0.09
  const b = 0.27
  const corners: [number, number][] = [
    [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b],
    [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a], [-a, b],
  ]
  return new THREE.Path(corners.map(([dx, dy]) => new THREE.Vector2(x + dx, y + dy)))
}

/**
 * Guia presa à mesa: abraça as costas da cremalheira e só a deixa deslizar. Fica
 * centrada em x = 0, no mesmo referencial da peça.
 */
export function rackGuideGeometry(): THREE.BufferGeometry {
  return cached('rackGuide', () => {
    const block = (y: number, height: number, z1: number, z2: number) =>
      new THREE.BoxGeometry(0.7, height, z2 - z1).translate(0, y, (z1 + z2) / 2)
    const h = RACK_THICKNESS / 2 + 0.03
    const wall = RACK_BACK + 0.03
    return weld([
      block(0, h * 2 + 0.16, wall, wall + 0.2),
      block(h + 0.04, 0.08, wall - 0.28, wall + 0.1),
    ])
  })
}

/** Braço que liga a guia ao poste, nos andares altos. */
export function rackArmGeometry(length: number): THREE.BufferGeometry {
  return cached(`rackArm|${length.toFixed(3)}`, () => weld([new THREE.BoxGeometry(0.34, 0.12, length)]))
}

/** Moldura de seleção em volta da cremalheira. */
export function rackHaloGeometry(teeth: number): THREE.BufferGeometry {
  return cached(`rackHalo|${teeth}`, () => {
    const half = rackHalfLength(teeth)
    const frame = (grow: number, path: THREE.Path) => {
      const [x, top, bottom] = [half + grow, ADDENDUM * MODULE + grow, -RACK_BACK - 0.2 - grow]
      path.moveTo(-x, bottom)
      path.lineTo(x, bottom)
      path.lineTo(x, top)
      path.lineTo(-x, top)
      path.closePath()
      return path
    }
    const shape = frame(0.24, new THREE.Shape()) as THREE.Shape
    shape.holes.push(frame(0.08, new THREE.Path()))
    return new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2)
  })
}

export function rackTouchGeometry(teeth: number): THREE.BufferGeometry {
  return cached(`rackTouch|${teeth}`, () =>
    new THREE.BoxGeometry(rackHalfLength(teeth) * 2, 0.7, RACK_BACK + 0.4).translate(0, 0, RACK_BACK / 2),
  )
}

// ---------------------------------------------------------------------------
// Corrente
// ---------------------------------------------------------------------------

/**
 * Um elo: o pino, que cai no vão do dente, e as duas chapas até o pino seguinte, em
 * x = passo. As chapas saem por dentro e chegam por fora das do elo vizinho.
 */
export function chainLinkGeometry(): THREE.BufferGeometry {
  return cached('chainLink', () => {
    const r = CHAIN_HALF_WIDTH
    const plate = (from: number, to: number) => {
      const shape = new THREE.Shape()
      shape.absarc(from, 0, r, Math.PI / 2, Math.PI * 1.5, false)
      shape.absarc(to, 0, r, -Math.PI / 2, Math.PI / 2, false)
      shape.closePath()
      // São dezenas de elos pequenos na tela, e cada um é desenhado duas vezes por
      // causa da sombra: com o detalhe das rodas, uma corrente pesa mais que o resto.
      return slab(shape, 0.055, 0.012, { bevelSegments: 1, curveSegments: 12 })
    }
    const middle = TOOTH_PITCH / 2
    const parts: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(0.12, 0.12, 0.7, 14)]
    for (const side of [-1, 1]) {
      parts.push(plate(0, middle).translate(0, side * 0.26, 0))
      parts.push(plate(middle, TOOTH_PITCH).translate(0, side * 0.31, 0))
    }
    return weld(parts)
  })
}

// ---------------------------------------------------------------------------
// Ferragens
// ---------------------------------------------------------------------------

/** Eixo de aço com chanfro na ponta, da mesa (y = 0) até `length`. */
export function shaftGeometry(length: number): THREE.BufferGeometry {
  return cached(`shaft|${length.toFixed(3)}`, () => {
    const r = SHAFT_RADIUS - 0.005
    return weld([turned([[0, 0], [r, 0], [r, length - 0.05], [r - 0.05, length], [0, length]], 32)])
  })
}

/** Espaçador que segura uma roda alta, com a base parafusada na mesa. */
export function standGeometry(height: number): THREE.BufferGeometry {
  return cached(`stand|${height.toFixed(3)}`, () =>
    weld([
      turned([
        [0.29, 0],
        [0.29, 0.03],
        [0.27, 0.05],
        [0.27, height - 0.03],
        [0.24, height],
        [SHAFT_RADIUS, height],
      ], 32),
    ]),
  )
}

/** Chaveta: o detalhe que deixa ver o eixo girando preso à roda. */
export function keyGeometry(): THREE.BufferGeometry {
  return cached('key', () => new THREE.BoxGeometry(0.13, 0.06, 0.09))
}

/** Braço da manivela, com as duas pontas redondas, do eixo até `length`. */
export function crankArmGeometry(length: number): THREE.BufferGeometry {
  return cached(`arm|${length.toFixed(3)}`, () => {
    const shape = new THREE.Shape()
    shape.absarc(0, 0, 0.3, Math.PI / 2, Math.PI * 1.5, false)
    shape.lineTo(length, -0.2)
    shape.absarc(length, 0, 0.2, -Math.PI / 2, Math.PI / 2, false)
    shape.closePath()
    return weld([slab(shape, 0.14, 0.025)])
  })
}

/** Punho torneado, de y = 0 a 0,55. Gordinho de propósito: é o alvo do dedo. */
export function crankGripGeometry(): THREE.BufferGeometry {
  return cached('grip', () =>
    weld([
      turned([
        [0, 0],
        [0.17, 0],
        [0.2, 0.04],
        [0.19, 0.12],
        [0.23, 0.3],
        [0.22, 0.44],
        [0.15, 0.53],
        [0, 0.55],
      ], 32),
    ]),
  )
}

/** Porca que prende a manivela ao eixo. */
export function nutGeometry(): THREE.BufferGeometry {
  return cached('nut', () => weld([new THREE.CylinderGeometry(0.17, 0.17, 0.1, 6)]))
}

/** Cilindro simples e invisível, usado só para o toque. */
export function touchDiscGeometry(radius: number): THREE.BufferGeometry {
  return cached(`touch|${radius.toFixed(3)}`, () => new THREE.CylinderGeometry(radius, radius, 0.5, 24))
}

/** Anel de luz em volta da peça selecionada. */
export function haloGeometry(radius: number): THREE.BufferGeometry {
  return cached(`halo|${radius.toFixed(3)}`, () =>
    new THREE.RingGeometry(radius + 0.08, radius + 0.24, 64).rotateX(-Math.PI / 2),
  )
}

