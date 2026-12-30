import { useState } from 'react'
import { t } from '../i18n/pt'
import { READY_SETS, type ReadySet } from '../sets/sets'
import { BuildPicture } from './BuildPicture'

export function ReadySetsDialog({ onChoose, onClose }: { onChoose: (set: ReadySet) => void; onClose: () => void }) {
  return (
    <div className="tela vitrine">
      <div className="cartao largo">
        <div className="topo">
          <div>
            <h1>{t.prontas.titulo}</h1>
            <p className="sub">{t.prontas.subtitulo}</p>
          </div>
          <button className="link" onClick={onClose}>
            {t.menu.voltar}
          </button>
        </div>
        <div className="prontas">
          {READY_SETS.map((set) => (
            <button key={set.id} className="pronta" onClick={() => onChoose(set)}>
              <BuildPicture parts={set.parts} />
              <span>
                <span className="titulo">{set.titulo}</span>
                <span className="meta">{set.resumo}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/** A pergunta da máquina pronta. Recolhida numa etiqueta até alguém querer saber mais. */
export function ReadyPanel({
  set,
  open,
  onOpen,
  onOthers,
}: {
  set: ReadySet
  open: boolean
  onOpen: (open: boolean) => void
  onOthers: () => void
}) {
  const [answered, setAnswered] = useState(false)

  if (!open) {
    return (
      <button className="etiqueta" onClick={() => onOpen(true)} aria-expanded={false}>
        <span className="rotulo-secao">{t.prontas.descubra}</span> {set.pergunta}
      </button>
    )
  }

  return (
    <div className="painel-licao">
      <button className="fechar" onClick={() => onOpen(false)} aria-label={t.prontas.esconder}>
        ✕
      </button>
      <span className="rotulo-secao">{t.prontas.descubra}</span>
      <h2>{set.titulo}</h2>
      <p>{set.explicacao}</p>
      <p>
        <strong>{set.pergunta}</strong>
      </p>
      {answered && <div className="dica">💡 {set.resposta}</div>}
      <div className="acoes">
        {!answered && (
          <button className="botao" onClick={() => setAnswered(true)}>
            💡 {t.prontas.verResposta}
          </button>
        )}
        <button className="botao" onClick={onOthers}>
          🎁 {t.prontas.outras}
        </button>
      </div>
    </div>
  )
}
