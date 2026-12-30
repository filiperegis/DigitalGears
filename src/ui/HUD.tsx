import { useEffect, useRef, useState } from 'react'
import { MAX_SPEED, MIN_SPEED } from '../config'
import { t } from '../i18n/pt'
import type { Tool, WorkshopState } from '../Workshop'
import { ConfirmButton } from './ConfirmButton'

const TOOLS: Record<Tool, { icon: string; label: string }> = {
  move: { icon: '✋', label: t.hud.mover },
  crank: { icon: '🎡', label: t.hud.manivela },
  belt: { icon: '🔗', label: t.hud.correia },
  delete: { icon: '🗑️', label: t.hud.apagar },
}

export interface MainMenuActions {
  onMenu: () => void
  onToggleSound: () => void
  onClear?: () => void
  onSave?: () => void
  onOpen?: () => void
}

/** O que se usa de vez em quando fica guardado atrás de um botão só. */
export function MainMenu({
  soundOn,
  empty,
  actions,
}: {
  soundOn: boolean
  empty: boolean
  actions: MainMenuActions
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  // Tocar em qualquer outro lugar fecha, inclusive na mesa.
  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('pointerdown', close)
    return () => window.removeEventListener('pointerdown', close)
  }, [open])

  const run = (action: () => void) => () => {
    setOpen(false)
    action()
  }

  return (
    <div className="menu" ref={root}>
      <button
        className="redondo"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={t.hud.menu}
        title={t.hud.menu}
      >
        <span className="icone">☰</span>
      </button>
      {open && (
        <div className="menu-lista">
          <button className="menu-item" onClick={run(actions.onMenu)}>
            <span className="icone">📚</span> {t.hud.menuPrincipal}
          </button>
          {actions.onSave && (
            <button className="menu-item" onClick={run(actions.onSave)} disabled={empty}>
              <span className="icone">💾</span> {t.hud.salvar}
            </button>
          )}
          {actions.onOpen && (
            <button className="menu-item" onClick={run(actions.onOpen)}>
              <span className="icone">📂</span> {t.hud.abrir}
            </button>
          )}
          {actions.onClear && (
            <ConfirmButton
              className="menu-item"
              question={t.hud.confirmarLimpar}
              onConfirm={run(actions.onClear)}
              disabled={empty}
            >
              <span className="icone">🧹</span> {t.hud.limpar}
            </ConfirmButton>
          )}
          <button className="menu-item" onClick={actions.onToggleSound} aria-pressed={soundOn}>
            <span className="icone">{soundOn ? '🔊' : '🔇'}</span> {t.hud.som}{' '}
            {soundOn ? t.hud.ligado : t.hud.desligado}
          </button>
        </div>
      )}
    </div>
  )
}

/** Ferramentas em pé, na lateral. Só aparece quando há mais de uma. */
export function ToolBar({
  tools,
  current,
  onTool,
}: {
  /** Ferramentas liberadas além de mover. */
  tools: Tool[]
  current: Tool
  onTool: (tool: Tool) => void
}) {
  if (tools.length === 0) return null
  return (
    <div className="ferramentas" role="toolbar" aria-label={t.hud.ferramentas}>
      {(['move', ...tools] as Tool[]).map((tool) => {
        const active = current === tool
        return (
          <button
            key={tool}
            className={`ferramenta ${active ? 'ativo' : ''} ${tool === 'delete' ? 'perigo' : ''}`}
            onClick={() => onTool(active ? 'move' : tool)}
            aria-pressed={active}
          >
            <span className="icone">{TOOLS[tool].icon}</span>
            {TOOLS[tool].label}
          </button>
        )
      })}
    </div>
  )
}

export function FrameButton({ onFrame }: { onFrame: () => void }) {
  return (
    <button className="redondo" onClick={onFrame} aria-label={t.hud.enquadrar} title={t.hud.enquadrar}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.6" fill="currentColor" />
      </svg>
    </button>
  )
}

/** Brincar / pausar. A velocidade só aparece com a máquina andando. */
export function PlayBar({
  state,
  onTogglePlay,
  onSpeed,
}: {
  state: WorkshopState
  onTogglePlay: () => void
  onSpeed: (value: number) => void
}) {
  const canPlay = state.hasCrank && !state.jammed
  const running = state.playing && canPlay
  return (
    <div className="tocador">
      <button className={`tocar ${canPlay ? '' : 'apagado'}`} onClick={onTogglePlay}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
          <path d={running ? 'M5 3h4v14H5zM11 3h4v14h-4z' : 'M5 2.5v15l12-7.5z'} fill="currentColor" />
        </svg>
        {running ? t.hud.pausar : t.hud.brincar}
      </button>
      {running && (
        <label className="velocidade">
          <span aria-hidden>🐢</span>
          <input
            type="range"
            min={MIN_SPEED}
            max={MAX_SPEED}
            step={0.1}
            value={state.speed}
            onChange={(event) => onSpeed(Number(event.target.value))}
            aria-label={t.hud.velocidade}
          />
          <span aria-hidden>🐇</span>
        </label>
      )}
    </div>
  )
}
