import type { ThemeId } from '../../config'
import { castelo } from './castelo'
import { espaco } from './espaco'
import type { Scenery } from './kit'
import { mar } from './mar'
import { oficina } from './oficina'

export const SCENERIES: Record<ThemeId, () => Scenery> = { oficina, espaco, castelo, mar }
