/**
 * Ponto único de ajuste do app. Mexer aqui muda tudo de forma coerente.
 */

export const APP_NAME = 'DigitalGears'

/**
 * Módulo das engrenagens: o "tamanho do dente".
 * TODAS as engrenagens do app usam o mesmo módulo — por isso quaisquer duas
 * se encaixam, e o que muda é só o número de dentes (igual aos kits de verdade).
 */
export const MODULE = 0.3

/** Espessura (altura) de uma engrenagem no eixo Y. */
export const GEAR_THICKNESS = 0.5

/** Tamanhos de engrenagem comum oferecidos na paleta (número de dentes). */
export const GEAR_SIZES = [8, 12, 16, 24, 32] as const

/** Tamanhos de cremalheira: furos de comprimento (como no catálogo) e dentes. */
export const RACK_SIZES = [
  { studs: 7, teeth: 8 },
  { studs: 10, teeth: 16 },
] as const

/**
 * Metade do lado da mesa de construção, em unidades de mundo.
 *
 * A cremalheira grande tem 21,5 de comprimento e ainda precisa de espaço para
 * correr para os dois lados.
 */
export const TABLE_HALF = 16

/** Passo da grade da mesa. */
export const GRID_STEP = 1

/** Tolerância de encaixe: o quão perto do encaixe perfeito o dedo precisa chegar. */
export const SNAP_TOLERANCE = 1.1

/**
 * Folga aceita entre "distância real" e "distância de encaixe" para registrar
 * um engrenamento (`rebuildMeshConnections`).
 *
 * Uma peça no meio de um trem de três (motor–meio–bandeira) precisa satisfazer
 * dois vizinhos ao mesmo tempo, mas só um deles pode ser o alvo exato do
 * encaixe (`computeSnap`) — o outro fica com a folga residual de onde o
 * PRIMEIRO vizinho grudou. Como os dentes são cosméticos (sem física), essa
 * folga é invisível bem acima do que qualquer arrasto de dedo residual produz;
 * 1e-3 era apertado demais e travava trens de 3+ engrenagens quase colineares.
 */
export const MESH_TOLERANCE = 0.02

/** Folga entre peças que não se tocam. */
export const CLEARANCE = 0.03

/** Altura do dente acima do círculo de passo, em módulos. */
export const ADDENDUM = 0.9

/** Raio do eixo de aço, igual em todas as peças. */
export const SHAFT_RADIUS = 0.2

/** Raio da haste com o espaçador que sustenta as peças de andares altos. */
export const POST_RADIUS = 0.3

/** Quanto a borda da polia passa da linha da correia. */
export const PULLEY_LIP = 0.12

export const BELT_RADIUS = 0.06

/** Metade da largura da corrente, vista de cima. */
export const CHAIN_HALF_WIDTH = 0.17

/** Cremalheira: comprimento de cada ponta sem dentes. */
export const RACK_END = 3.2
/** Cremalheira: da linha de passo até as costas. */
export const RACK_BACK = 1.2
/** Espaço atrás das costas ocupado pelas guias. */
export const RACK_GUIDE = 0.4
/** Distância das guias ao ponto em que o pinhão toca. A cremalheira nunca escapa delas. */
export const RACK_GUIDE_SPREAD = 3.2
/** Num andar alto, distância das costas até os postes das guias. */
export const RACK_POST_OFFSET = 0.6

/** Alturas dos sulcos da polia, a partir do centro dela. O do meio é usado primeiro. */
export const BELT_LANES = [0, 0.14, -0.14] as const

/** Velocidade padrão da manivela no modo "brincar" (rad/s). */
export const DEFAULT_SPEED = 1.2
export const MIN_SPEED = 0.2
export const MAX_SPEED = 4

/** Cores vivas e distintas, para a criança diferenciar as peças de relance. */
export const COLORS = {
  gear: ['#ef5f5f', '#4fa3f0', '#f5b23c', '#5fc98a', '#a97ce8', '#f07ec0'],
  compound: '#ff8a3d',
  bevel: '#37bfc0',
  pulley: '#8c6ff0',
  belt: '#3d4757',
  chain: '#69727d',
  rack: '#465059',
  crank: '#2f3b4c',
  crankHandle: '#f5d33c',
  hub: '#33404f',
  table: '#f4f7fa',
  grid: '#c3d3e2',
  background: '#eaf4fb',
  highlight: '#ffe066',
  invalid: '#ff5252',
  jam: '#ff8a80',
} as const

/** Cenários em volta da mesa, na ordem em que aparecem para escolher. */
export const THEMES = ['oficina', 'espaco', 'castelo', 'mar'] as const
export type ThemeId = (typeof THEMES)[number]

/** Chaves do localStorage. */
export const STORAGE_KEYS = {
  unlocked: 'digitalgears.unlocked',
  builds: 'digitalgears.builds',
  lessonProgress: 'digitalgears.lessonProgress',
  settings: 'digitalgears.settings',
  draft: 'digitalgears.draft',
} as const

/** Versão do formato de save. Subir junto com mudanças incompatíveis. */
export const SAVE_FORMAT_VERSION = 1
