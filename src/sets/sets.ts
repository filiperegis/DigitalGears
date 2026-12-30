import { COLORS, DEFAULT_SPEED } from '../config'
import { fromRackFrame, meshDistance, pitchRadius } from '../model/meshing'
import { pointAtAngle, type Vec2 } from '../model/vec'
import type { SavedPart } from '../parts/savedBuild'

/** Uma máquina que já vem montada, com uma pergunta para dar vontade de mexer. */
export interface ReadySet {
  id: string
  titulo: string
  /** Uma linha, para a lista. */
  resumo: string
  /** O que olhar com a máquina andando. */
  explicacao: string
  pergunta: string
  resposta: string
  parts: SavedPart[]
  /** Velocidade inicial da manivela (rad/s). */
  speed: number
}

/** Rascunho de uma montagem: cada chamada põe uma peça e devolve onde ela ficou. */
class Plan {
  readonly parts: SavedPart[] = []

  private put(part: Omit<SavedPart, 'id'>): SavedPart {
    const saved = { id: `s${this.parts.length}`, ...part }
    this.parts.push(saved)
    return saved
  }

  gear(teeth: number, { x, z }: Vec2, color: string, level = 0): SavedPart {
    return this.put({ kind: 'spur', x, z, level, teeth, color })
  }

  /** Eixo duplo: `bottom` fica no andar pedido e `top` no de cima. */
  double(bottom: 8 | 24, { x, z }: Vec2, level = 0): SavedPart {
    return this.put({ kind: 'compound', x, z, level, teeth: bottom, smallTeeth: 32 - bottom, color: COLORS.compound })
  }

  pulley(size: PulleySize, { x, z }: Vec2, level = 0): SavedPart {
    return this.put({ kind: 'pulley', x, z, level, radius: PULLEY[size], color: COLORS.pulley })
  }

  gearPulley(size: PulleySize, { x, z }: Vec2): SavedPart {
    return this.put({ kind: 'gearPulley', x, z, level: 0, teeth: 12, radius: PULLEY[size], color: COLORS.pulley })
  }

  /** Cremalheira encostada no pinhão, com ele no meio dos dentes. */
  rack(teeth: 8 | 16, pinion: Vec2, pinionTeeth: number, angle: number): SavedPart {
    const { x, z } = fromRackFrame(pinion, angle, 0, -pitchRadius(pinionTeeth))
    return this.put({ kind: 'rack', x, z, level: 0, teeth, angle, color: COLORS.rack })
  }

  belt(a: SavedPart, b: SavedPart): void {
    this.put({ kind: 'belt', x: 0, z: 0, level: 0, ends: [a.id, b.id] })
  }

  /** `wheels` diz qual roda de cada peça leva a corrente: 0 = de baixo, 1 = de cima. */
  chain(a: SavedPart, b: SavedPart, wheels: [number, number] = [0, 0]): void {
    this.put({ kind: 'chain', x: 0, z: 0, level: 0, ends: [a.id, b.id], endWheels: wheels })
  }

  crank(on: SavedPart): SavedPart[] {
    this.put({ kind: 'crank', x: on.x, z: on.z, level: 0, mountedOn: on.id })
    return this.parts
  }
}

type PulleySize = 'pequena' | 'grande'
const PULLEY: Record<PulleySize, number> = { pequena: pitchRadius(8), grande: pitchRadius(20) }

const [RED, BLUE, YELLOW, GREEN, PURPLE, PINK] = COLORS.gear

/** Lugar em que duas rodas engrenam. Graus: 0 = direita, 90 = fundo da mesa. */
function beside(from: Vec2, teethA: number, teethB: number, degrees: number): Vec2 {
  return pointAtAngle(from, (degrees * Math.PI) / 180, meshDistance(teethA, teethB))
}

function flor(): SavedPart[] {
  const plan = new Plan()
  const middle = plan.gear(24, { x: 0, z: 0 }, YELLOW)
  for (let i = 0; i < 6; i++) {
    const degrees = 30 + i * 60
    const petal = plan.gear(12, beside(middle, 24, 12, degrees), PINK)
    plan.gear(8, beside(petal, 12, 8, degrees), GREEN)
  }
  return plan.crank(middle)
}

function corrida(): SavedPart[] {
  const plan = new Plan()
  const middle = plan.gear(16, { x: 0, z: 0 }, PINK)
  const runners: Array<[number, number, string]> = [
    [32, 90, GREEN],
    [24, 177, BLUE],
    [16, 254, PURPLE],
    [12, 321, YELLOW],
    [8, 19, RED],
  ]
  for (const [teeth, degrees, color] of runners) plan.gear(teeth, beside(middle, 16, teeth, degrees), color)
  return plan.crank(middle)
}

function turbo(): SavedPart[] {
  const plan = new Plan()
  const start = plan.gear(32, { x: -7.5, z: 1.5 }, BLUE)
  const first = plan.double(8, beside(start, 32, 8, 20))
  const second = plan.double(8, beside(first, 24, 8, -25), 1)
  plan.gear(8, beside(second, 24, 8, 25), RED, 2)
  return plan.crank(start)
}

/** Cada degrau é um eixo duplo: entra pela roda grande e sai pela pequena, um andar acima. */
function torre(): SavedPart[] {
  const plan = new Plan()
  // Sobe em zigue-zague para o fundo da mesa: assim nenhum andar tapa os de baixo.
  let step = plan.double(24, { x: 3, z: 9.5 })
  const start = plan.gear(8, beside(step, 24, 8, -30), RED)
  for (let level = 1; level < 5; level++) step = plan.double(24, beside(step, 8, 24, level % 2 ? 150 : 60), level)
  plan.gear(32, beside(step, 8, 32, 100), YELLOW, 5)
  return plan.crank(start)
}

function portao(): SavedPart[] {
  const plan = new Plan()
  const pinion = plan.double(8, { x: 0, z: 0 })
  plan.rack(8, pinion, 8, 0)
  plan.rack(8, pinion, 8, Math.PI)
  return plan.crank(plan.gear(16, beside(pinion, 24, 16, -90), GREEN, 1))
}

function lavar(): SavedPart[] {
  const plan = new Plan()
  const pinion = plan.gear(12, { x: 0, z: 0 }, YELLOW)
  const rack = plan.rack(16, pinion, 12, 0)
  for (const side of [-1, 1]) plan.double(8, fromRackFrame(rack, 0, side * 4.4, pitchRadius(8)))
  return plan.crank(plan.gear(24, beside(pinion, 12, 24, 90), BLUE))
}

function bicicleta(): SavedPart[] {
  const plan = new Plan()
  const pedal = plan.double(24, { x: 0, z: 0 })
  const fast = plan.double(8, { x: 10, z: -2 })
  const strong = plan.gear(24, { x: -10, z: -2 }, GREEN, 1)
  plan.chain(pedal, fast, [0, 0])
  plan.chain(pedal, strong, [1, 0])
  return plan.crank(pedal)
}

function fabrica(): SavedPart[] {
  const plan = new Plan()
  const motor = plan.gear(24, { x: 0, z: 7 }, RED)

  // À esquerda, polias e correias.
  const left = plan.gearPulley('grande', beside(motor, 24, 12, 170))
  const spinner = plan.pulley('pequena', { x: -13, z: 9 }, 1)
  const wheel = plan.pulley('grande', { x: -11, z: -5 }, 1)
  plan.belt(left, spinner)
  plan.belt(left, wheel)
  plan.belt(wheel, plan.pulley('pequena', { x: -3.6, z: -11.5 }, 1))

  // No meio, um trem de engrenagens.
  const middle = plan.gear(16, beside(motor, 24, 16, 90), BLUE)
  const small = plan.gear(8, beside(middle, 16, 8, 120), YELLOW)
  plan.gear(12, beside(small, 8, 12, 90), PINK)

  // À direita, eixo duplo e correntes.
  const right = plan.double(8, beside(motor, 24, 8, 15))
  const far = plan.double(24, { x: 11.5, z: -4.5 })
  plan.chain(right, far, [1, 1])
  plan.gear(16, beside(far, 24, 16, 100), PURPLE)
  return plan.crank(motor)
}

/** Do mais simples ao mais cheio, na ordem em que aparecem na lista. */
export const READY_SETS: ReadySet[] = [
  {
    id: 'flor',
    titulo: 'Flor de engrenagens',
    resumo: 'Uma no meio move doze em volta.',
    explicacao: 'A engrenagem amarela empurra as seis pétalas, e cada pétala empurra uma folhinha verde.',
    pergunta: 'Quais giram para o mesmo lado que a do meio?',
    resposta: 'As verdes. Cada vez que uma engrenagem empurra outra, o sentido inverte: inverteu nas pétalas e desinverteu nas folhas.',
    parts: flor(),
    speed: DEFAULT_SPEED,
  },
  {
    id: 'corrida',
    titulo: 'Corrida de engrenagens',
    resumo: 'Cinco tamanhos, a mesma largada.',
    explicacao: 'A do meio empurra as cinco ao mesmo tempo, um dente de cada vez para todas.',
    pergunta: 'Qual completa mais voltas: a maior ou a menor?',
    resposta: 'A menor. Com 8 dentes ela dá quatro voltas enquanto a de 32 dentes dá uma só.',
    parts: corrida(),
    speed: DEFAULT_SPEED,
  },
  {
    id: 'portao',
    titulo: 'Portão automático',
    resumo: 'Um giro abre os dois lados.',
    explicacao: 'Uma engrenagem pequena fica entre duas cremalheiras. Quando ela gira, uma vai e a outra vem.',
    pergunta: 'Por que as duas cremalheiras andam para lados contrários?',
    resposta: 'Porque cada uma encosta num lado da engrenagem. Enquanto a frente da roda vai para a direita, o fundo vai para a esquerda.',
    parts: portao(),
    speed: DEFAULT_SPEED,
  },
  {
    id: 'bicicleta',
    titulo: 'Bicicleta de duas marchas',
    resumo: 'Um pedal, uma roda rápida e uma forte.',
    explicacao: 'O mesmo pedal move duas correntes: a da direita faz a roda voar, a da esquerda faz a roda ir devagar.',
    pergunta: 'Qual das duas ajuda a subir uma ladeira?',
    resposta: 'A da esquerda. Ela dá só um terço de volta por pedalada, mas empurra com três vezes mais força.',
    parts: bicicleta(),
    speed: DEFAULT_SPEED,
  },
  {
    id: 'lavar',
    titulo: 'Máquina de lavar',
    resumo: 'Gira, para e volta, sem ninguém mandar.',
    explicacao: 'A cremalheira anda até o fim e volta. As duas rodas laranja são o tambor: giram para um lado e depois para o outro.',
    pergunta: 'As duas rodas laranja giram para o mesmo lado ou para lados contrários?',
    resposta: 'Para o mesmo lado, sempre juntas. As duas rolam na mesma cremalheira, como dois pneus do mesmo carro na mesma rua.',
    parts: lavar(),
    speed: 2,
  },
  {
    id: 'turbo',
    titulo: 'Turbo',
    resumo: 'Devagar de um lado, voando do outro.',
    explicacao: 'Cada degrau acelera mais um pouco: 4 vezes, depois 3, depois 3 de novo. Mexa na velocidade e veja a vermelha.',
    pergunta: 'Quantas voltas a vermelha dá enquanto a azul dá uma?',
    resposta: '36! É só multiplicar os degraus: 4 × 3 × 3.',
    parts: turbo(),
    speed: 0.5,
  },
  {
    id: 'torre',
    titulo: 'Torre da paciência',
    resumo: 'A última roda parece parada. Será?',
    explicacao: 'Cada andar gira três vezes mais devagar que o de baixo. Lá no alto, a roda amarela quase não sai do lugar.',
    pergunta: 'Quantas voltas na manivela para a amarela dar uma?',
    resposta: '972! São cinco andares de 3 e um de 4: 3 × 3 × 3 × 3 × 3 × 4. Com uma volta por segundo, levaria 16 minutos.',
    parts: torre(),
    speed: 3,
  },
  {
    id: 'fabrica',
    titulo: 'Fábrica maluca',
    resumo: 'Engrenagens, correias e correntes juntas.',
    explicacao: 'Uma manivela só move a fábrica inteira, por três caminhos: correias, engrenagens e corrente.',
    pergunta: 'Se você tirar a engrenagem azul, o que para?',
    resposta: 'Só o caminho do meio: a amarela e a rosa. As correias e a corrente têm o próprio caminho até o motor. Experimente!',
    parts: fabrica(),
    speed: DEFAULT_SPEED,
  },
]
