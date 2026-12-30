import { useEffect, useState } from 'react'
import { t } from '../i18n/pt'
import type { LessonState } from '../modes/LessonMode'

/**
 * O desafio. Aberto para ler, recolhido numa etiqueta para brincar: quem abre e
 * fecha é o App, que recolhe sozinho no primeiro toque na mesa.
 */
export function LessonPanel({
  state,
  open,
  onOpen,
  hasNext,
  onRestart,
  onNext,
  onExit,
}: {
  state: LessonState
  open: boolean
  onOpen: (open: boolean) => void
  hasNext: boolean
  onRestart: () => void
  onNext: () => void
  onExit: () => void
}) {
  const [dicaVisivel, setDicaVisivel] = useState(false)

  // Cada lição começa sem dica na tela.
  useEffect(() => setDicaVisivel(false), [state.lesson.id])

  if (state.completed) {
    return (
      <div className="painel-licao pronto">
        <strong>{state.alreadyDone ? t.licao.jaFeita : t.licao.conseguiu}</strong>
        <div className="acoes">
          <button className="botao" onClick={onRestart}>
            {t.licao.recomecar}
          </button>
          <button className={`botao ${hasNext ? '' : 'destaque'}`} onClick={onExit}>
            {t.licao.sair}
          </button>
          {hasNext && (
            <button className="botao destaque" onClick={onNext}>
              {t.licao.proxima}
            </button>
          )}
        </div>
      </div>
    )
  }

  if (!open) {
    return (
      <button className="etiqueta" onClick={() => onOpen(true)} aria-expanded={false}>
        <span className="rotulo-secao">{t.licao.objetivo}</span> {state.lesson.titulo}
      </button>
    )
  }

  return (
    <div className="painel-licao">
      <button className="fechar" onClick={() => onOpen(false)} aria-label={t.licao.minimizar}>
        ✕
      </button>
      <span className="rotulo-secao">{t.licao.objetivo}</span>
      <h2>{state.lesson.titulo}</h2>
      <p>{state.lesson.explicacao}</p>

      {dicaVisivel && <div className="dica">💡 {state.lesson.dica}</div>}

      <div className="acoes">
        {!dicaVisivel && (
          <button className="botao" onClick={() => setDicaVisivel(true)}>
            💡 {t.licao.verDica}
          </button>
        )}
        <button className="botao" onClick={onRestart}>
          {t.licao.recomecar}
        </button>
      </div>
    </div>
  )
}
