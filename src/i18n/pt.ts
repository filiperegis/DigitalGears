import { APP_NAME } from '../config'

/** Todo texto visível do app, num lugar só. */
export const t = {
  appName: APP_NAME,
  tagline: 'Oficina de engrenagens',

  paywall: {
    titulo: `Bem-vindo à ${APP_NAME}!`,
    subtitulo: 'Monte máquinas de engrenagens em 3D e veja elas funcionarem.',
    bullets: [
      'Engrenagens, eixos duplos, cônicas, polias e correias',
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
    apagar: 'Apagar',
    limpar: 'Limpar mesa',
    confirmarLimpar: 'Limpar tudo?',
    salvar: 'Salvar',
    abrir: 'Abrir',
    som: 'Som',
    ligado: 'ligado',
    desligado: 'desligado',
    menu: 'Menu',
    menuPrincipal: 'Lições e modos',
    pecas: 'Peças',
    esconderPecas: 'Esconder peças',
    enquadrar: 'Centralizar',
    ferramentas: 'Ferramentas',
    faltaManivela: 'Primeiro escolha a Manivela e toque numa engrenagem.',
  },

  mesa: {
    naoCabe: 'Aí não cabe: bateria em outra peça.',
  },

  correia: {
    segunda: 'Agora toque na outra polia.',
    semPolia: 'Correias ligam duas polias.',
    repetida: 'Essas polias já estão ligadas.',
    cheia: 'Os três sulcos dessa polia já têm correia.',
    altura: 'Essas polias estão em alturas diferentes: a correia escaparia.',
    atravessa: 'Tem alguma coisa no caminho da correia.',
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

  dicas: {
    comecar: 'Toque numa peça para colocar na mesa.',
    gestos: 'Um dedo gira a mesa. Dois dedos movem, aproximam e giram.',
    manivela: 'Agora escolha a Manivela e toque numa engrenagem.',
    instalar:
      'No iPad, toque em Compartilhar e em Adicionar à Tela de Início: o app abre em tela cheia e suas máquinas ficam guardadas.',
  },
} as const
