import type { Relief, Trunk } from './vale'
import { dragon } from './dragao'
import { legion, Meadow } from './legiao'
import { flyer, type Random, Visitors } from './visitantes'

export function castleVisitors(relief: Relief, trunks: Trunk[], random?: Random) {
  return new Visitors({ dragao: flyer(dragon()), legiao: legion(new Meadow(relief, trunks)) }, random)
}
