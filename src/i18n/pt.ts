import { APP_NAME } from '../config'

/** Todo texto visível do app, num lugar só. */
export const t = {
  appName: APP_NAME,
  tagline: 'Oficina de engrenagens',

  paywall: {
    titulo: `Bem-vindo à ${APP_NAME}!`,
    subtitulo: 'Monte máquinas de engrenagens em 3D e veja elas funcionarem.',
    bullets: [
      'Engrenagens, eixos duplos, cremalheiras, polias, correias e correntes',
      'Uma lição nova por dia, com desafios de verdade',
      'Modo livre: mesa vazia, invente o que quiser',
    ],
    comprar: 'Desbloquear tudo',
    comprando: 'Desbloqueando…',
    restaurar: 'Já comprei',
    compraUnica: 'Compra única. Sem assinatura.',
    aviso:
      'Nesta versão de desenvolvimento a compra é simulada: nada é cobrado e o desbloqueio fica só neste aparelho.',
    semCompra: 'Não achamos uma compra neste aparelho.',
  },

  menu: {
    licaoDoDia: 'Lição do dia',
    licoes: 'Lições',
    modoLivre: 'Modo livre',
    prontas: 'Máquinas prontas',
    temas: 'Temas',
    voltar: 'Voltar',
    concluida: 'Concluída',
    bloqueada: 'Termine a anterior',
    hoje: 'Hoje',
  },

  hud: {
    brincar: 'Brincar',
    pausar: 'Pausar',
    velocidade: 'Velocidade',
    mover: 'Mover',
    manivela: 'Manivela',
    correia: 'Correia',
    corrente: 'Corrente',
    virar: 'Virar',
    apagar: 'Apagar',
    limpar: 'Limpar mesa',
    confirmarLimpar: 'Limpar tudo?',
    salvar: 'Salvar',
    abrir: 'Abrir',
    prontas: 'Máquinas prontas',
    temas: 'Temas',
    som: 'Som',
    ligado: 'ligado',
    desligado: 'desligado',
    menu: 'Menu',
    menuPrincipal: 'Tela inicial',
    pecas: 'Peças',
    esconderPecas: 'Esconder peças',
    enquadrar: 'Centralizar',
    ferramentas: 'Ferramentas',
    faltaManivela: 'Primeiro escolha a Manivela e toque numa engrenagem.',
  },

  mesa: {
    naoCabe: 'Aí não cabe: bateria em outra peça.',
    manivelaOnde: 'A manivela vai numa engrenagem ou polia.',
  },

  correia: {
    segunda: 'Agora toque na outra polia.',
    semRoda: 'Correias ligam duas polias.',
    repetida: 'Essas polias já estão ligadas.',
    cheia: 'Os três sulcos dessa polia já têm correia.',
    altura: 'Essas polias estão em alturas diferentes: a correia escaparia.',
    perto: 'Essas polias estão perto demais para uma correia.',
    atravessa: 'Tem uma peça no caminho da correia.',
  },

  corrente: {
    segunda: 'Agora toque na outra engrenagem.',
    semRoda: 'A corrente liga duas engrenagens.',
    repetida: 'Essas engrenagens já têm uma corrente entre elas.',
    cheia: 'Essa engrenagem já tem uma corrente.',
    altura: 'Essas engrenagens estão em alturas diferentes: a corrente escaparia.',
    perto: 'Essas engrenagens estão perto demais para uma corrente.',
    atravessa: 'Tem uma peça no caminho da corrente.',
  },

  cremalheira: {
    presa: 'A cremalheira está presa: tire o que está no caminho dela.',
    semVolta: 'Não há espaço para virar a cremalheira aqui.',
  },

  travou: {
    titulo: 'A máquina travou! 🛑',
    motivo: 'Um círculo de engrenagens não consegue girar. Tire uma peça.',
  },

  licao: {
    objetivo: 'Desafio',
    dica: 'Dica',
    verDica: 'Ver dica',
    recomecar: 'Recomeçar',
    proxima: 'Próxima lição',
    conseguiu: 'Você conseguiu! 🎉',
    jaFeita: 'Você já tinha resolvido esta. Boa!',
    sair: 'Outras lições',
    minimizar: 'Esconder o desafio',
  },

  livre: {
    minhasMaquinas: 'Minhas máquinas',
    nenhuma: 'Nenhuma máquina salva ainda.',
    nome: 'Nome da máquina',
    salvar: 'Salvar',
    abrir: 'Abrir',
    apagar: 'Apagar',
    confirmarApagar: 'Apagar?',
    cancelar: 'Cancelar',
  },

  prontas: {
    titulo: 'Máquinas prontas',
    subtitulo: 'Escolha uma para ver funcionando. Depois mexa à vontade: tire, troque e invente.',
    descubra: 'Descubra',
    verResposta: 'Ver resposta',
    outras: 'Outras máquinas',
    esconder: 'Esconder a pergunta',
    guardada: (nome: string) => `A sua máquina ficou guardada em Abrir: "${nome}".`,
    semEspaco: 'Não consegui guardar a sua máquina. Limpe a mesa para abrir uma pronta.',
  },

  temas: {
    titulo: 'Temas',
    subtitulo: 'Onde vai ficar a sua oficina?',
    nomes: {
      oficina: 'Oficina',
      espaco: 'Espaço',
      castelo: 'Castelo',
      mar: 'Fundo do mar',
    },
    descricoes: {
      oficina: 'A bancada de madeira',
      espaco: 'Um pedaço de Plutão entre galáxias',
      castelo: 'Uma muralha num vale da Suíça',
      mar: 'Um templo romano afundado num recife',
    },
    creditos:
      'As fotos do Espaço são de verdade. Plutão e a lua Caronte: sonda New Horizons (NASA, Johns Hopkins APL, Southwest Research Institute). Galáxias e nebulosa: telescópios Hubble e James Webb (NASA, ESA, CSA, STScI). O vale do Castelo também existe: fica em Ricken, na Suíça (foto aérea e relevo: © swisstopo). Pedras, madeira, céu e árvores do Castelo: fotos e modelos do Poly Haven. No Fundo do mar, os corais e a estrela-do-mar são de verdade, copiados em 3D pelo museu Smithsonian; os peixes são fotos de mergulhadores do iNaturalist; areia, mármore, pedras e o busto são do Poly Haven.',
  },

  dicas: {
    comecar: 'Toque numa peça para colocar na mesa.',
    gestos: 'Um dedo gira a mesa. Dois dedos movem, aproximam e giram.',
    manivela: 'Agora escolha a Manivela e toque numa engrenagem.',
    instalar:
      'No iPad, toque em Compartilhar e em Adicionar à Tela de Início: o app abre em tela cheia e suas máquinas ficam guardadas.',
  },
} as const
