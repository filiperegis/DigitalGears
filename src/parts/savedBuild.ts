import { RACK_SIZES } from '../config'
import {
  addBelt,
  addBevelGear,
  addChain,
  addCompoundGear,
  addGearPulley,
  addPulley,
  addRack,
  addSpurGear,
  attachCrank,
  removePart,
} from '../model/assembly'
import { pitchRadius } from '../model/meshing'
import { tryLink } from '../model/placement'
import type { Assembly, PartId, PlacedPart } from '../model/types'
import type { Vec2 } from '../model/vec'
import type { PartSpec } from './partCatalog'

export interface SavedPart {
  id: PartId
  kind: PlacedPart['kind']
  x: number
  z: number
  level: number
  teeth?: number
  smallTeeth?: number
  outTeeth?: number
  radius?: number
  color?: string
  ends?: [PartId, PartId]
  endWheels?: [number, number]
  angle?: number
  mountedOn?: PartId
  outAxisAngle?: number
}

export interface SavedBuild {
  v: number
  name: string
  savedAt: number
  parts: SavedPart[]
  driverAngle: number
}

/** Cria a peça no lugar pedido, sem conferir se cabe. */
export function addPart(assembly: Assembly, spec: PartSpec, position: Vec2, level = 0): PlacedPart {
  switch (spec.kind) {
    case 'spur':
      return addSpurGear(assembly, position, spec.teeth, level)
    case 'compound':
      return addCompoundGear(assembly, position, spec.bottomTeeth, spec.topTeeth, level)
    case 'bevel':
      return addBevelGear(assembly, position, spec.inTeeth, spec.outTeeth)
    case 'pulley':
      return addPulley(assembly, position, spec.radius, level)
    case 'gearPulley':
      return addGearPulley(assembly, position, spec.teeth, spec.pulleyRadius, level)
    case 'rack':
      return addRack(assembly, position, spec.teeth, spec.angle, level)
  }
}

/** Troca tudo que está na montagem pela máquina guardada. Quem chama resolve a cinemática. */
export function restore(assembly: Assembly, build: Pick<SavedBuild, 'parts' | 'driverAngle'>): void {
  for (const partId of [...assembly.parts.keys()]) removePart(assembly, partId)
  assembly.driverAngle = build.driverAngle ?? 0

  // Ids antigos → ids novos, para as correias e a manivela reencontrarem as peças.
  const remap = new Map<PartId, PartId>()

  for (const saved of build.parts) {
    const spec = specOf(saved)
    if (!spec) continue
    const part = addPart(assembly, spec, { x: saved.x, z: saved.z }, saved.level)
    if (saved.color) part.color = saved.color
    remap.set(saved.id, part.id)
  }

  for (const saved of build.parts) {
    if ((saved.kind !== 'belt' && saved.kind !== 'chain') || !saved.ends) continue
    const a = remap.get(saved.ends[0])
    const b = remap.get(saved.ends[1])
    if (!a || !b) continue
    // Máquinas antigas podem ter correias que hoje seriam recusadas: ficam como
    // foram montadas, em vez de a criança perder a peça.
    const link = tryLink(assembly, saved.kind, a, b, saved.endWheels)
    if (typeof link !== 'string') continue
    if (saved.kind === 'chain') addChain(assembly, a, b, saved.endWheels)
    else addBelt(assembly, a, b)
  }

  for (const saved of build.parts) {
    if (saved.kind !== 'crank' || !saved.mountedOn) continue
    const target = remap.get(saved.mountedOn)
    if (target) attachCrank(assembly, target)
  }
}

function specOf(saved: SavedPart): PartSpec | null {
  switch (saved.kind) {
    case 'spur':
      return { kind: 'spur', teeth: saved.teeth ?? 12 }
    case 'compound':
      return { kind: 'compound', bottomTeeth: saved.teeth ?? 24, topTeeth: saved.smallTeeth ?? 8 }
    case 'bevel':
      return { kind: 'bevel', inTeeth: saved.teeth ?? 16, outTeeth: saved.outTeeth ?? 16 }
    case 'pulley':
      return { kind: 'pulley', radius: saved.radius ?? pitchRadius(12) }
    case 'gearPulley':
      return {
        kind: 'gearPulley',
        teeth: saved.teeth ?? 12,
        pulleyRadius: saved.radius ?? pitchRadius(8),
      }
    case 'rack':
      return { kind: 'rack', teeth: saved.teeth ?? RACK_SIZES[0].teeth, angle: saved.angle }
    default:
      return null
  }
}

/**
 * A máquina descrita sem o que muda enquanto ela anda (ângulo da manivela, lugar da
 * cremalheira no trilho) nem os ids. Duas máquinas iguais dão o mesmo texto.
 */
export function signature(parts: SavedPart[]): string {
  const round = (value: number) => Math.round(value * 10) / 10 + 0
  const own = new Map(
    parts
      .filter((part) => !part.ends && !part.mountedOn)
      .map((part) => {
        const angle = part.angle ?? 0
        const place =
          part.kind === 'rack'
            ? [round(part.x * Math.sin(angle) + part.z * Math.cos(angle)), round(Math.cos(angle)), round(Math.sin(angle))]
            : [round(part.x), round(part.z)]
        return [part.id, [part.kind, part.level, part.teeth, part.smallTeeth, round(part.radius ?? 0), ...place].join(' ')]
      }),
  )
  const links = parts
    .filter((part) => part.ends || part.mountedOn)
    .map((part) => [part.kind, ...(part.ends ?? [part.mountedOn!]).map((id) => own.get(id)).sort()].join(' + '))
  return [...own.values(), ...links].sort().join('\n')
}
