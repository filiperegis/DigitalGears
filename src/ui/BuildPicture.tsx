import { useMemo, type ReactNode } from 'react'
import { COLORS } from '../config'
import { levelHeight, linkEnds, syncMeshes } from '../model/assembly'
import { applyDriverAngle, solve } from '../model/KinematicSolver'
import { beltPath, rackHalfLength, wheelRim } from '../model/meshing'
import { createAssembly, type Assembly, type PlacedPart, type Wheel } from '../model/types'
import { rackOutline } from '../parts/GearGeometry'
import { restore, type SavedPart } from '../parts/savedBuild'
import { Gear, Pulley } from './PartIcon'

/** A máquina vista de cima, com os dentes encaixados como na mesa. */
export function BuildPicture({ parts }: { parts: SavedPart[] }) {
  const { layers, box } = useMemo(() => draw(parts), [parts])
  return (
    <svg className="planta" viewBox={box} aria-hidden>
      {layers}
    </svg>
  )
}

function draw(parts: SavedPart[]): { layers: ReactNode[]; box: string } {
  const assembly = createAssembly()
  restore(assembly, { parts, driverAngle: 0 })
  syncMeshes(assembly)
  solve(assembly)
  applyDriverAngle(assembly, 0)

  const layers: Array<{ height: number; node: ReactNode }> = []
  const edges = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }
  for (const part of assembly.parts.values()) {
    if (part.ends) {
      const link = drawLink(assembly, part)
      if (link) layers.push(link)
      continue
    }
    part.wheels.forEach((wheel, i) => {
      const angle = wheel.kind === 'rack' ? (wheel.angle ?? 0) : assembly.bodies.get(wheel.bodyId)!.angle
      const turn = (-angle * 180) / Math.PI
      const place = `translate(${part.position.x} ${part.position.z}) rotate(${turn}) scale(1 -1)`
      layers.push({
        height: wheel.height,
        node: (
          <g key={`${part.id}-${i}`} transform={place}>
            {drawWheel(wheel, part, i)}
          </g>
        ),
      })
      const rack = wheel.kind === 'rack' ? rackHalfLength(wheel.teeth) : 0
      const wide = rack ? Math.abs(Math.cos(angle)) * rack + 1 : wheelRim(wheel)
      const tall = rack ? Math.abs(Math.sin(angle)) * rack + 1.3 : wheelRim(wheel)
      edges.left = Math.min(edges.left, part.position.x - wide)
      edges.right = Math.max(edges.right, part.position.x + wide)
      edges.top = Math.min(edges.top, part.position.z - tall)
      edges.bottom = Math.max(edges.bottom, part.position.z + tall)
    })
  }
  layers.sort((a, b) => a.height - b.height)
  const margin = 0.5
  return {
    layers: layers.map((layer) => layer.node),
    box: [
      edges.left - margin,
      edges.top - margin,
      edges.right - edges.left + margin * 2,
      edges.bottom - edges.top + margin * 2,
    ].join(' '),
  }
}

function drawWheel(wheel: Wheel, part: PlacedPart, index: number): ReactNode {
  if (wheel.kind === 'pulley') return <Pulley radius={wheel.radius} />
  if (wheel.kind === 'rack') {
    const points = rackOutline(wheel.teeth).map((p) => `${p.x},${p.y}`)
    return <polygon points={points.join(' ')} fill={COLORS.rack} />
  }
  // Eixo duplo: a roda de cima é mais clara, como na mesa.
  const color = part.kind === 'compound' ? ['#d95f14', '#ffb184'][index] : part.kind === 'gearPulley' ? '#5b3fc4' : part.color
  return <Gear teeth={wheel.teeth} color={color} />
}

function drawLink(assembly: Assembly, link: PlacedPart): { height: number; node: ReactNode } | null {
  const ends = linkEnds(assembly, link)
  if (!ends) return null
  const [a, b] = ends
  const path = beltPath(a.part.position, a.wheel.radius, b.part.position, b.wheel.radius)
  if (!path) return null
  const chain = link.kind === 'chain'
  return {
    height: a.wheel.height + levelHeight(0) / 10,
    node: (
      <polygon
        key={link.id}
        points={path.points.map((p) => `${p.x},${p.z}`).join(' ')}
        fill="none"
        stroke={chain ? COLORS.chain : COLORS.belt}
        strokeWidth={chain ? 0.42 : 0.28}
        strokeDasharray={chain ? '0.62 0.3' : undefined}
      />
    ),
  }
}
