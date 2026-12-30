import * as THREE from 'three'
import { CHAIN_HALF_WIDTH, COLORS, RACK_BACK, RACK_GUIDE_SPREAD, RACK_POST_OFFSET, SHAFT_RADIUS } from '../config'
import { isLink, linkEnds } from '../model/assembly'
import {
  beltPath,
  chainLayout,
  chainPins,
  outerRadius,
  pitchRadius,
  TOOTH_PITCH,
  wheelRim,
  type ChainLayout,
} from '../model/meshing'
import type { Assembly, PartId, PlacedPart, Wheel } from '../model/types'
import { buildBelt, loopTouchGeometry, type BeltShape } from '../parts/BeltGeometry'
import {
  bevelGearGeometry,
  chainLinkGeometry,
  crankArmGeometry,
  crankGripGeometry,
  gearGeometry,
  haloGeometry,
  keyGeometry,
  nutGeometry,
  pulleyGeometry,
  rackArmGeometry,
  rackGeometry,
  rackGuideGeometry,
  rackHaloGeometry,
  rackTouchGeometry,
  shaftGeometry,
  sleeveGeometry,
  standGeometry,
  touchDiscGeometry,
} from '../parts/GearGeometry'

const UP = new THREE.Vector3(0, 1, 0)

/** Comprimento do braço da manivela, em raios da peça em que está montada. */
const CRANK_ARM_FACTOR = 0.72
const CRANK_MIN_ARM = 0.9
/** Quanto o eixo sobra acima da roda. */
const SHAFT_TIP = 0.34
/** A cremalheira é mais alta que a engrenagem: subida para não afundar na mesa. */
const RACK_LIFT = 0.1

export type HighlightKind = 'none' | 'selected' | 'invalid' | 'jam' | 'target'

interface RotatingPiece {
  object: THREE.Object3D
  bodyId: string
  base: THREE.Quaternion
  axis: THREE.Vector3
}

interface PartView {
  root: THREE.Group
  rotating: RotatingPiece[]
  materials: THREE.MeshStandardMaterial[]
  /** Formas invisíveis que recebem o toque. */
  touch: THREE.Object3D[]
  /** Assinatura da geometria: se mudar, a view é reconstruída. */
  signature: string
  halo?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>
  /** Punho da manivela, para o arrasto circular. */
  handle?: THREE.Object3D
  /** Correia: a textura corre junto com a polia `bodyId`. */
  belt?: { shape: BeltShape; bodyId: string; radius: number }
  /** Corrente: um elo por pino, reposicionados conforme a engrenagem `bodyId`. */
  chain?: { links: THREE.InstancedMesh; layout: ChainLayout; bodyId: string; teeth: number; shownAt?: number }
  /** Cremalheira: a parte que desliza; as guias ficam paradas. */
  slider?: { object: THREE.Object3D; guides: THREE.Object3D; partId: PartId }
}

/** Aço dos eixos e ferragens. Compartilhado: não muda de cor nem de realce. */
const STEEL = new THREE.MeshStandardMaterial({ color: 0xc9d0d6, metalness: 1, roughness: 0.28 })
const BRASS = new THREE.MeshStandardMaterial({ color: 0xe8bc55, metalness: 0.6, roughness: 0.35 })
const BLACK = new THREE.MeshStandardMaterial({ color: 0x2c3138, metalness: 0, roughness: 0.6 })
const UNSEEN = new THREE.MeshBasicMaterial({ visible: false })
const SHARED = new Set<THREE.Material>([STEEL, BRASS, BLACK, UNSEEN])

/**
 * Ponte entre o modelo e a cena: cria um Object3D por peça e, a cada frame,
 * aplica o ângulo de cada corpo.
 *
 * A rotação final é sempre `axisRotation(eixo, ângulo) × baseQuaternion`, onde
 * a base é a orientação de montagem da peça. É isso que permite a cônica girar
 * num eixo horizontal sem nenhum caso especial no loop.
 *
 * O toque não testa as malhas visíveis: as rodas têm janelas, e um dedo no vão
 * entre dois raios precisa pegar a roda mesmo assim.
 */
export class PartViews {
  private readonly views = new Map<PartId, PartView>()
  readonly group = new THREE.Group()
  private touchable: THREE.Object3D[] = []

  constructor(private readonly scene: THREE.Scene) {
    scene.add(this.group)
  }

  /** Cria, atualiza e remove views para casar com a montagem. */
  sync(assembly: Assembly): void {
    for (const [partId, view] of this.views) {
      if (!assembly.parts.has(partId)) {
        this.disposeView(view)
        this.views.delete(partId)
      }
    }

    for (const part of assembly.parts.values()) {
      const signature = signatureOf(assembly, part)
      const existing = this.views.get(part.id)
      if (existing && existing.signature === signature) {
        // Arrastar só muda a posição: mover a view pronta em vez de refazer
        // malhas e materiais a cada movimento do dedo.
        this.place(existing, assembly, part)
        continue
      }
      if (existing) {
        this.disposeView(existing)
        this.views.delete(part.id)
      }
      const view = this.buildView(assembly, part)
      view.signature = signature
      this.place(view, assembly, part)
      this.views.set(part.id, view)
      this.group.add(view.root)
    }

    this.touchable = [...this.views.values()].flatMap((view) => view.touch)
  }

  /** Aplica o ângulo de cada corpo. Chamado todo frame. */
  updateAngles(assembly: Assembly): void {
    for (const view of this.views.values()) {
      for (const piece of view.rotating) {
        const body = assembly.bodies.get(piece.bodyId)
        if (!body) continue
        piece.object.quaternion.setFromAxisAngle(piece.axis, body.angle).multiply(piece.base)
      }
      if (view.belt) {
        // A borracha anda exatamente o que a polia desenrola: não escorrega.
        const angle = assembly.bodies.get(view.belt.bodyId)?.angle ?? 0
        view.belt.shape.run(angle * view.belt.radius)
      }
      if (view.slider) {
        const at = assembly.parts.get(view.slider.partId)?.position
        if (at) view.slider.object.position.set(at.x, 0, at.z)
      }
      if (view.chain) runChain(view.chain, assembly.bodies.get(view.chain.bodyId)?.angle ?? 0)
    }
  }

  setHighlight(partId: PartId, kind: HighlightKind): void {
    const view = this.views.get(partId)
    if (!view) return
    const color = HIGHLIGHT[kind]
    for (const material of view.materials) {
      // A cor da peça é como a criança reconhece cada engrenagem: quem mostra a
      // seleção é o anel em volta, e só os erros tingem a peça.
      const tint = kind === 'invalid' ? 0.5 : kind === 'jam' ? 0.25 : view.halo ? 0 : 0.3
      material.emissive.set(color ?? 0x000000)
      material.emissiveIntensity = color === null ? 0 : tint
    }
    if (view.halo) {
      view.halo.visible = color !== null
      if (color !== null) view.halo.material.color.set(color)
    }
  }

  clearHighlights(): void {
    for (const partId of this.views.keys()) this.setHighlight(partId, 'none')
  }

  /** Posição do punho da manivela no mundo. */
  crankHandle(partId: PartId): { position: THREE.Vector3 } | null {
    const handle = this.views.get(partId)?.handle
    return handle ? { position: handle.getWorldPosition(new THREE.Vector3()) } : null
  }

  /**
   * Peça sob o ponteiro, se houver. Uma peça que passa `accepts` ganha das que estão
   * na frente dela: uma corrente por cima não pode roubar o toque da engrenagem.
   */
  pick(
    raycaster: THREE.Raycaster,
    accepts: (partId: PartId) => boolean = () => true,
  ): { partId: PartId; role: string; wheel?: number } | null {
    const hits = raycaster.intersectObjects(this.touchable, false)
    const hit = hits.find((h) => accepts(h.object.userData.partId)) ?? hits[0]
    if (!hit) return null
    const { partId, role, wheel } = hit.object.userData
    return { partId, role: role ?? 'body', wheel }
  }

  dispose(): void {
    for (const view of this.views.values()) this.disposeView(view)
    this.views.clear()
    this.scene.remove(this.group)
  }

  // -------------------------------------------------------------------------

  private disposeView(view: PartView): void {
    view.root.removeFromParent()
    view.belt?.shape.dispose()
    view.chain?.links.dispose()
    view.root.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (!mesh.isMesh) return
      // As geometrias dos caches de GearGeometry são de todo mundo; o resto
      // pertence a esta view e vaza memória de vídeo se não for descartado.
      if (!mesh.geometry.userData.shared) mesh.geometry.dispose()
      const material = mesh.material as THREE.Material
      if (!SHARED.has(material)) material.dispose()
    })
  }

  /** Põe a view no lugar da peça. A manivela segue a peça em que está montada. */
  private place(view: PartView, assembly: Assembly, part: PlacedPart): void {
    // Correia e corrente são desenhadas em coordenadas da mesa.
    if (isLink(part)) return
    if (view.slider) {
      const angle = part.wheels[0].angle ?? 0
      const rail = part.rail ?? part.position
      view.slider.object.position.set(part.position.x, 0, part.position.z)
      view.slider.object.rotation.y = angle
      const { guides } = view.slider
      guides.position.set(rail.x, 0, rail.z)
      guides.rotation.y = angle
      return
    }
    const anchor = (part.mountedOn && assembly.parts.get(part.mountedOn)) || part
    view.root.position.set(anchor.position.x, 0, anchor.position.z)
  }

  private buildView(assembly: Assembly, part: PlacedPart): PartView {
    const view: PartView = {
      root: new THREE.Group(),
      rotating: [],
      materials: [],
      touch: [],
      signature: '',
    }

    if (part.kind === 'belt') this.buildBelt(view, assembly, part)
    else if (part.kind === 'chain') this.buildChain(view, assembly, part)
    else if (part.kind === 'rack') this.buildRack(view, part)
    else if (part.kind === 'crank') this.buildCrank(view, assembly, part)
    else this.buildWheels(view, part)

    if (part.marker === 'alvo') this.addFlag(view, part, view.slider?.object ?? view.root)
    return view
  }

  /** Plástico injetado colorido. */
  private plastic(
    view: PartView,
    color: THREE.ColorRepresentation,
    extra?: THREE.MeshStandardMaterialParameters,
  ) {
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0, ...extra })
    view.materials.push(material)
    return material
  }

  private solid(
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    y = 0,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.y = y
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  private touchShape(
    view: PartView,
    parent: THREE.Object3D,
    partId: PartId,
    geometry: THREE.BufferGeometry,
    y = 0,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, UNSEEN)
    mesh.position.y = y
    mesh.userData.partId = partId
    parent.add(mesh)
    view.touch.push(mesh)
    return mesh
  }

  /**
   * Toda peça de mesa: um eixo de aço, uma ou duas rodas presas nele e, quando a
   * roda de baixo está no alto, o espaçador que a sustenta.
   */
  private buildWheels(view: PartView, part: PlacedPart): void {
    const flat = part.wheels.filter((w) => w.kind !== 'bevelOut')
    const bottom = flat[0]
    const top = flat[flat.length - 1]
    const rotor = new THREE.Group()
    view.root.add(rotor)
    view.rotating.push({ object: rotor, bodyId: bottom.bodyId, base: new THREE.Quaternion(), axis: UP.clone() })

    flat.forEach((wheel) => {
      const i = part.wheels.indexOf(wheel)
      // A roda de cima um pouco mais clara, para as duas não virarem um borrão.
      const color = i === 0 ? part.color : new THREE.Color(part.color).offsetHSL(0, 0, 0.1)
      const geometry =
        wheel.kind === 'pulley'
          ? pulleyGeometry(wheel.radius)
          : part.kind === 'bevel'
            ? bevelGearGeometry(wheel.teeth)
            : gearGeometry(wheel.teeth)
      this.solid(rotor, geometry, this.plastic(view, color), wheel.height)
      const touch = this.touchShape(view, view.root, part.id, touchDiscGeometry(wheelRim(wheel)), wheel.height)
      touch.userData.wheel = i
    })

    if (top !== bottom) {
      const gap = top.height - bottom.height - 0.5
      this.solid(rotor, sleeveGeometry(gap), this.plastic(view, part.color), (top.height + bottom.height) / 2)
    }

    this.solid(rotor, shaftGeometry(top.height + SHAFT_TIP), STEEL)
    const key = this.solid(rotor, keyGeometry(), BRASS, top.height + 0.28)
    key.position.x = SHAFT_RADIUS + 0.03

    const underside = bottom.height - 0.28
    if (underside > 0.1) this.solid(view.root, standGeometry(underside), BLACK)

    // Na altura da roda mais larga: rente à mesa, a perspectiva o descolava das
    // peças altas.
    const widest = flat.reduce((a, b) => (wheelRim(b) > wheelRim(a) ? b : a))
    const halo = new THREE.Mesh(
      haloGeometry(wheelRim(widest)),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false }),
    )
    halo.position.y = widest.height - 0.23
    halo.visible = false
    view.root.add(halo)
    view.halo = halo

    if (part.kind === 'bevel') this.addBevelOutput(view, part)
  }

  /** Roda de saída da cônica: em pé, num eixo horizontal. É a virada de 90°. */
  private addBevelOutput(view: PartView, part: PlacedPart): void {
    const [inWheel, outWheel] = part.wheels
    const angle = part.outAxisAngle ?? 0
    const outAxis = new THREE.Vector3(Math.cos(angle), 0, -Math.sin(angle))
    const y = inWheel.height + pitchRadius(outWheel.teeth)

    // O lado estreito do cone precisa olhar para dentro, na direção da entrada.
    const base = new THREE.Quaternion().setFromUnitVectors(UP, outAxis.clone().negate())
    const output = this.solid(
      view.root,
      bevelGearGeometry(outWheel.teeth),
      this.plastic(view, new THREE.Color(part.color).offsetHSL(0, 0, -0.1)),
    )
    output.position.copy(outAxis).multiplyScalar(pitchRadius(inWheel.teeth)).setY(y)
    view.rotating.push({ object: output, bodyId: outWheel.bodyId, base, axis: outAxis.clone() })

    const post = this.solid(view.root, standGeometry(y), BLACK)
    post.position
      .copy(outAxis)
      .multiplyScalar(pitchRadius(inWheel.teeth) + outerRadius(outWheel.teeth) * 0.55)
  }

  private buildBelt(view: PartView, assembly: Assembly, part: PlacedPart): void {
    const ends = linkEnds(assembly, part)
    if (!ends) return
    const [{ part: a, wheel: wa }, { part: b, wheel: wb }] = ends

    const shape = buildBelt(
      { center: a.position, radius: wa.radius, height: wa.height },
      { center: b.position, radius: wb.radius, height: wb.height },
      part.lane ?? 0,
    )
    if (!shape) return

    this.solid(
      view.root,
      shape.geometry,
      this.plastic(view, 0xffffff, { roughness: 0.75, map: shape.texture }),
    )
    this.touchShape(view, view.root, part.id, shape.touchGeometry)
    view.belt = { shape, bodyId: wa.bodyId, radius: wa.radius }
  }

  /** Elos iguais numa malha instanciada: dezenas deles custam um desenho só. */
  private buildChain(view: PartView, assembly: Assembly, part: PlacedPart): void {
    const ends = linkEnds(assembly, part)
    if (!ends) return
    const [{ part: a, wheel: wa }, { part: b, wheel: wb }] = ends
    const layout = chainLayout(a.position, wa.teeth, b.position, wb.teeth)
    const path = beltPath(a.position, wa.radius, b.position, wb.radius)
    if (!layout || !path) return

    const material = this.plastic(view, part.color, { metalness: 0.75, roughness: 0.36 })
    const links = new THREE.InstancedMesh(chainLinkGeometry(), material, layout.links)
    links.position.y = wa.height
    links.castShadow = true
    links.receiveShadow = true
    // Os elos andam: a esfera calculada na criação ficaria velha.
    links.frustumCulled = false
    view.root.add(links)
    view.chain = { links, layout, bodyId: wa.bodyId, teeth: wa.teeth }
    this.touchShape(view, view.root, part.id, loopTouchGeometry(path.points, wa.height, CHAIN_HALF_WIDTH + 0.06))
  }

  /** A barra que desliza e as duas guias, presas à mesa, que a seguram. */
  private buildRack(view: PartView, part: PlacedPart): void {
    const [{ teeth, height }] = part.wheels
    const y = height + RACK_LIFT

    const slider = new THREE.Group()
    const guides = new THREE.Group()
    view.root.add(slider, guides)
    view.slider = { object: slider, guides, partId: part.id }
    this.solid(slider, rackGeometry(teeth), this.plastic(view, part.color, { roughness: 0.42 }), y)
    this.touchShape(view, slider, part.id, rackTouchGeometry(teeth), y)

    const halo = new THREE.Mesh(
      rackHaloGeometry(teeth),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false }),
    )
    halo.position.y = height - 0.18
    halo.visible = false
    slider.add(halo)
    view.halo = halo

    for (const side of [-1, 1]) {
      const guide = this.solid(guides, rackGuideGeometry(), STEEL, y)
      guide.position.x = side * RACK_GUIDE_SPREAD
      const underside = height - 0.28
      if (underside <= 0.1) continue
      const stand = this.solid(guides, standGeometry(underside), BLACK)
      stand.position.set(side * RACK_GUIDE_SPREAD, 0, RACK_BACK + RACK_POST_OFFSET)
      const arm = this.solid(guides, rackArmGeometry(RACK_POST_OFFSET + 0.2), BLACK, underside + 0.06)
      arm.position.x = side * RACK_GUIDE_SPREAD
      arm.position.z = RACK_BACK + RACK_POST_OFFSET / 2 + 0.05
    }
  }

  private buildCrank(view: PartView, assembly: Assembly, part: PlacedPart): void {
    const target = part.mountedOn ? assembly.parts.get(part.mountedOn) : undefined
    if (!target || !assembly.driverBodyId) return

    const wheel = target.wheels[target.wheels.length - 1]
    const length = Math.max(CRANK_MIN_ARM, wheel.radius * CRANK_ARM_FACTOR)
    const rotor = new THREE.Group()
    rotor.position.y = wheel.height + SHAFT_TIP
    view.root.add(rotor)
    view.rotating.push({
      object: rotor,
      bodyId: assembly.driverBodyId,
      base: new THREE.Quaternion(),
      axis: UP.clone(),
    })

    this.solid(rotor, crankArmGeometry(length), STEEL, 0.05)
    this.solid(rotor, nutGeometry(), BRASS, 0.16)

    const grip = this.solid(rotor, crankGripGeometry(), this.plastic(view, COLORS.crankHandle), 0.14)
    grip.position.x = length
    const tip = this.solid(rotor, nutGeometry(), BRASS, 0.7)
    tip.position.x = length
    tip.scale.setScalar(0.5)

    // O braço também responde ao toque; o punho tem mira própria, em pixels.
    const arm = this.touchShape(view, rotor, part.id, new THREE.BoxGeometry(length, 0.3, 0.5), 0.1)
    arm.position.x = length / 2
    const knob = this.touchShape(view, rotor, part.id, new THREE.CylinderGeometry(0.28, 0.28, 0.6, 12), 0.42)
    knob.position.x = length
    knob.userData.role = 'crankHandle'
    view.handle = knob
  }

  /**
   * Bandeirinha em cima da peça-alvo da lição. É o "faça ESTA girar" —
   * mais claro para uma criança do que qualquer texto.
   */
  private addFlag(view: PartView, part: PlacedPart, parent: THREE.Object3D): void {
    const top = Math.max(...part.wheels.map((w) => w.height)) + SHAFT_TIP
    const pole = this.solid(parent, new THREE.CylinderGeometry(0.05, 0.05, 1.6, 12), STEEL, top + 0.8)
    pole.receiveShadow = false

    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.lineTo(0.95, 0.3)
    shape.lineTo(0, 0.6)
    shape.closePath()
    const cloth = this.solid(
      parent,
      new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }),
      this.plastic(view, 0xe8413c, { roughness: 0.8 }),
      top + 0.95,
    )
    cloth.position.x = 0.04
    // Na cremalheira o mastro vai no corpo, atrás dos dentes.
    if (part.kind === 'rack') pole.position.z = cloth.position.z = 0.62
  }
}

const LINK = new THREE.Object3D()

/** Cada elo vai do seu pino até o seguinte. */
function runChain(chain: NonNullable<PartView['chain']>, angle: number): void {
  if (chain.shownAt === angle) return
  chain.shownAt = angle
  const pins = chainPins(chain.layout, chain.teeth, angle)
  pins.forEach((pin, i) => {
    const next = pins[(i + 1) % pins.length]
    const dx = next.x - pin.x
    const dz = next.z - pin.z
    LINK.position.set(pin.x, 0, pin.z)
    LINK.rotation.y = Math.atan2(-dz, dx)
    LINK.scale.x = Math.hypot(dx, dz) / TOOTH_PITCH
    LINK.updateMatrix()
    chain.links.setMatrixAt(i, LINK.matrix)
  })
  chain.links.instanceMatrix.needsUpdate = true
}

const HIGHLIGHT: Record<HighlightKind, number | null> = {
  none: null,
  selected: 0x2f86e0,
  target: 0x2fb765,
  invalid: 0xff3b3b,
  jam: 0xff5a4a,
}

/**
 * Muda quando a geometria da peça precisa ser refeita: andar, dentes ou, no caso
 * da correia e da corrente, a posição das rodas das pontas. A posição da própria peça fica de
 * fora de propósito (ver `place`).
 */
function signatureOf(assembly: Assembly, part: PlacedPart): string {
  const base = [
    part.kind,
    part.color,
    part.marker ?? '',
    part.bodies.join(','),
    part.outAxisAngle?.toFixed(4) ?? '',
    part.wheels.map((w) => `${w.kind}:${w.teeth}:${w.radius.toFixed(3)}:${w.height.toFixed(3)}`).join(','),
  ]

  if (isLink(part)) {
    base.push(String(part.lane ?? ''))
    for (const { part: end, wheel } of linkEnds(assembly, part) ?? []) {
      const { x, z } = end.position
      base.push(`${wheel.bodyId},${x.toFixed(4)},${z.toFixed(4)},${wheel.radius},${wheel.height}`)
    }
  }

  if (part.kind === 'crank') {
    const target = part.mountedOn ? assembly.parts.get(part.mountedOn) : undefined
    base.push(part.mountedOn ?? '')
    base.push(assembly.driverBodyId ?? '')
    const wheel: Wheel | undefined = target?.wheels[target.wheels.length - 1]
    base.push(wheel ? `${wheel.height},${wheel.radius}` : 'x')
  }

  return base.join('|')
}
