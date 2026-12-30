import { useEffect, useRef, useState, type ReactNode } from 'react'
import { MAX_SPEED, MIN_SPEED } from '../config'
import { t } from '../i18n/pt'
import type { Tool, WorkshopState } from '../Workshop'
import { ConfirmButton } from './ConfirmButton'

/** Laço em volta de duas rodas: liso é correia, tracejado são os elos da corrente. */
function LoopIcon({ links = false }: { links?: boolean }) {
  return (
    <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden>
      <path
        d="M8 3 L23.5 5.6 A4.5 4.5 0 0 1 23.5 14.4 L8 17 A7 7 0 0 1 8 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={links ? 3.4 : 2.2}
        strokeDasharray={links ? '2.7 1.6' : undefined}
      />
      <circle cx="8.4" cy="10" r="2.6" fill="currentColor" />
      <circle cx="22.8" cy="10" r="1.7" fill="currentColor" />
    </svg>
  )
}

const TOOLS: Record<Tool, { icon: ReactNode; label: string }> = {
  move: { icon: '✋', label: t.hud.mover },
  crank: { icon: '🎡', label: t.hud.manivela },
  belt: { icon: <LoopIcon />, label: t.hud.correia },
  chain: { icon: <LoopIcon links />, label: t.hud.corrente },
  delete: { icon: '🗑️', label: t.hud.apagar },
}

export interface MainMenuActions {
  onMenu: () => void
  onToggleSound: () => void
  onThemes: () => void
  onReady?: () => void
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
            <span className="icone">🏠</span> {t.hud.menuPrincipal}
          </button>
          {actions.onReady && (
            <button className="menu-item" onClick={run(actions.onReady)}>
              <span className="icone">🎁</span> {t.hud.prontas}
            </button>
          )}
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
          <button className="menu-item" onClick={run(actions.onThemes)}>
            <span className="icone">🎨</span> {t.hud.temas}
          </button>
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

/** Só aparece com uma cremalheira selecionada: é a única peça que tem lado. */
export function TurnButton({ onTurn }: { onTurn: () => void }) {
  return (
    <button className="virar" onClick={onTurn}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M19 12a7 7 0 1 1-2.6-5.4M17 2.8v4.4h-4.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {t.hud.virar}
    </button>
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
