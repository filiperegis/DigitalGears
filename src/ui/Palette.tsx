import { useState } from 'react'
import { t } from '../i18n/pt'
import { PALETTE, type PaletteItem } from '../parts/partCatalog'
import { PartIcon } from './PartIcon'

/**
 * Paleta de peças. Tocar cria a peça na mesa já selecionada — é mais tolerante
 * no dedo do que arrastar de um menu HTML para dentro do WebGL.
 *
 * Fica em pé na lateral com a tela deitada e no rodapé com a tela em pé, sempre
 * no lado que sobra. Dá para recolher e ficar só com a mesa.
 */
export function Palette({
  allowed,
  onPick,
}: {
  /** Ids liberados; `null` libera tudo (Modo Livre). */
  allowed: string[] | null
  onPick: (item: PaletteItem) => void
}) {
  const [open, setOpen] = useState(true)
  const items = allowed === null ? PALETTE : PALETTE.filter((item) => allowed.includes(item.id))
  if (items.length === 0) return null

  if (!open) {
    return (
      <button className="redondo rotulado" onClick={() => setOpen(true)}>
        <span className="icone" aria-hidden>
          ⚙️
        </span>
        {t.hud.pecas}
      </button>
    )
  }

  return (
    <div className="paleta" role="toolbar" aria-label={t.hud.pecas}>
      <div className="pecas">
        {items.map((item) => (
          <button
            key={item.id}
            className="peca"
            onClick={() => onPick(item)}
            title={item.hint}
            aria-label={`${item.label}, ${item.hint}`}
          >
            <span className="desenho">
              <PartIcon spec={item.spec} />
            </span>
            <span className="rotulo">{item.label}</span>
            {item.spec.kind === 'compound' && <span className="hint">{item.hint}</span>}
          </button>
        ))}
      </div>
      <button
        className="recolher"
        onClick={() => setOpen(false)}
        aria-label={t.hud.esconderPecas}
        title={t.hud.esconderPecas}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
