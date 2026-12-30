import { COLORS } from '../config'
import { outerRadius, pitchRadius } from '../model/meshing'
import { gearOutline, hubRadius } from '../parts/GearGeometry'
import type { PartSpec } from '../parts/partCatalog'

/** Maior peça da paleta: define a escala, para o tamanho no ícone ser comparável. */
const LARGEST = outerRadius(32)

/** Desenho da peça vista de cima, com os dentes de verdade e o tamanho relativo. */
export function PartIcon({ spec }: { spec: PartSpec }) {
  const radius = radiusOf(spec)
  // Escala amortecida: a de 8 dentes continua visível ao lado da de 32.
  const size = 14 + 18 * (radius / LARGEST)
  const box = radius * 1.04
  return (
    <svg width={size} height={size} viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`} aria-hidden>
      {shapes(spec)}
    </svg>
  )
}

function radiusOf(spec: PartSpec): number {
  switch (spec.kind) {
    case 'spur':
      return outerRadius(spec.teeth)
    case 'compound':
      return outerRadius(Math.max(spec.bottomTeeth, spec.topTeeth))
    case 'bevel':
      return outerRadius(spec.inTeeth)
    case 'pulley':
      return spec.radius * 1.12
    case 'gearPulley':
      return Math.max(outerRadius(spec.teeth), spec.pulleyRadius * 1.12)
    default:
      return 1
  }
}

function shapes(spec: PartSpec) {
  switch (spec.kind) {
    case 'spur':
      return <Gear teeth={spec.teeth} color="#6f8aa5" />
    case 'compound': {
      // Como na mesa: a roda de cima é a mais clara. A menor vem sempre à frente,
      // senão some atrás da maior.
      const bottom = <Gear key="bottom" teeth={spec.bottomTeeth} color="#d95f14" />
      const top = <Gear key="top" teeth={spec.topTeeth} color="#ffb184" />
      return spec.bottomTeeth > spec.topTeeth ? [bottom, top] : [top, bottom]
    }
    case 'bevel':
      return <Gear teeth={spec.inTeeth} color={COLORS.bevel} />
    case 'pulley':
      return <Pulley radius={spec.radius} />
    case 'gearPulley': {
      const gear = <Gear key="gear" teeth={spec.teeth} color="#5b3fc4" />
      const pulley = <Pulley key="pulley" radius={spec.pulleyRadius} />
      return spec.pulleyRadius > pitchRadius(spec.teeth) ? [pulley, gear] : [gear, pulley]
    }
    default:
      return null
  }
}

function Gear({ teeth, color }: { teeth: number; color: string }) {
  const points = gearOutline(teeth)
    .map((p) => `${p.x.toFixed(3)},${p.y.toFixed(3)}`)
    .join(' ')
  return (
    <>
      <polygon points={points} fill={color} />
      <circle r={hubRadius(teeth)} fill="#fff" />
    </>
  )
}

function Pulley({ radius }: { radius: number }) {
  return (
    <>
      <circle r={radius * 1.12} fill={COLORS.pulley} />
      <circle r={radius * 0.86} fill="none" stroke="#fff" strokeWidth={radius * 0.12} />
      <circle r={radius * 0.24} fill="#fff" />
    </>
  )
}
