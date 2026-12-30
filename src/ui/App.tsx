import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ThemeId } from '../config'
import { t } from '../i18n/pt'
import { PointerController } from '../input/PointerController'
import { FreeMode } from '../modes/FreeMode'
import { LessonMode, type LessonState } from '../modes/LessonMode'
import type { PaletteItem } from '../parts/partCatalog'
import { audio } from '../services/audio'
import { entitlement } from '../services/EntitlementService'
import { Storage } from '../services/Storage'
import type { ReadySet } from '../sets/sets'
import { Workshop, type SavedBuild, type Tool, type WorkshopState } from '../Workshop'
import { BuildsDialog } from './BuildsDialog'
import { FrameButton, MainMenu, PlayBar, ToolBar, TurnButton } from './HUD'
import { LessonPanel } from './LessonPanel'
import { MenuScreen } from './MenuScreen'
import { Palette } from './Palette'
import { Paywall } from './Paywall'
import { Toast } from './Toast'
import { ReadyPanel, ReadySetsDialog } from './ReadySets'
import { ThemesDialog } from './ThemesDialog'
import { useAutoUpdate } from './useAutoUpdate'
import { useInsets } from './useInsets'

type Screen = 'menu' | 'play'
type Mode = 'free' | 'lesson'

const FREE_TOOLS: Tool[] = ['crank', 'belt', 'chain', 'delete']

export function App() {
  const container = useRef<HTMLDivElement>(null)
  const ui = useRef<HTMLDivElement>(null)
  const workshopRef = useRef<Workshop | null>(null)
  const lessonModeRef = useRef<LessonMode | null>(null)
  const freeModeRef = useRef<FreeMode | null>(null)

  const [unlocked, setUnlocked] = useState(() => entitlement.isUnlocked())
  const [ready, setReady] = useState(false)
  const [state, setState] = useState<WorkshopState | null>(null)
  const [screen, setScreen] = useState<Screen>('menu')
  const [mode, setMode] = useState<Mode>('free')
  const [lessonState, setLessonState] = useState<LessonState | null>(null)
  const [dialog, setDialog] = useState<'save' | 'open' | 'ready' | 'themes' | null>(null)
  const [builds, setBuilds] = useState<SavedBuild[]>([])
  const [readySet, setReadySet] = useState<ReadySet | null>(null)
  const [readyOpen, setReadyOpen] = useState(false)
  const [theme, setTheme] = useState(() => Storage.settings().theme)
  const [soundOn, setSoundOn] = useState(() => Storage.settings().soundOn)
  const [lessonOpen, setLessonOpen] = useState(true)

  useAutoUpdate(!unlocked || (screen === 'menu' && dialog === null))
  useInsets(ui, workshopRef.current, ready && screen === 'play')

  // O palco 3D só nasce depois do desbloqueio: nada de criar contexto WebGL
  // atrás de uma tela que cobre tudo.
  useEffect(() => {
    if (!unlocked || !container.current || workshopRef.current) return

    const workshop = new Workshop(container.current, Storage.settings().theme)
    const lessons = new LessonMode(workshop)
    const free = new FreeMode(workshop)

    workshop.onAssemblyChanged = () => {
      lessons.check()
      free.autosave()
    }
    lessons.onStateChange = setLessonState

    workshopRef.current = workshop
    lessonModeRef.current = lessons
    freeModeRef.current = free

    const unsubscribe = workshop.subscribe(setState)
    const pointer = new PointerController(workshop)
    setState(workshop.getState())
    setReady(true)

    // Alça de depuração: só existe em dev, e serve para inspecionar a montagem
    // e dirigir o app de fora nos testes de navegador.
    if (import.meta.env.DEV) {
      ;(window as unknown as Record<string, unknown>).__dg = { workshop, lessons, free }
    }

    return () => {
      unsubscribe()
      pointer.dispose()
      workshop.dispose()
      workshopRef.current = null
      lessonModeRef.current = null
      freeModeRef.current = null
      setReady(false)
    }
  }, [unlocked])

  // Ronronar acompanha a máquina: liga quando gira, cala quando para ou trava.
  useEffect(() => {
    if (!state) return
    const running = screen === 'play' && state.playing && state.hasCrank && !state.jammed
    audio.setPurr(running ? state.speed : 0)
  }, [state, screen, soundOn])

  useEffect(() => () => audio.stopPurr(), [])

  const openLesson = useCallback((id: string) => {
    freeModeRef.current?.leave()
    lessonModeRef.current?.load(id)
    setLessonOpen(true)
    setMode('lesson')
    setScreen('play')
  }, [])

  const openFreeMode = useCallback(() => {
    lessonModeRef.current?.exit()
    freeModeRef.current?.enter()
    setLessonState(null)
    setMode('free')
    setScreen('play')
  }, [])

  const openReady = useCallback((set: ReadySet) => {
    lessonModeRef.current?.exit()
    if (freeModeRef.current?.openReady(set)) setReadySet(set)
    // Recolhido: a primeira coisa a ver é a máquina andando, com a pergunta em cima.
    setReadyOpen(false)
    setLessonState(null)
    setMode('free')
    setScreen('play')
    setDialog(null)
  }, [])

  const chooseTheme = useCallback((next: ThemeId) => {
    workshopRef.current?.scene.setTheme(next)
    Storage.saveSettings({ ...Storage.settings(), theme: next })
    setTheme(next)
    setDialog(null)
  }, [])

  const pickPart = useCallback((item: PaletteItem) => {
    setLessonOpen(false)
    setReadyOpen(false)
    const created = workshopRef.current?.spawn(item.spec)
    if (created) audio.click(700)
  }, [])

  const tools = useMemo<Tool[]>(() => {
    if (mode === 'free') return FREE_TOOLS
    return lessonState?.lesson.ferramentas ?? []
  }, [mode, lessonState?.lesson.ferramentas])

  const allowedParts = useMemo<string[] | null>(() => {
    if (mode === 'free') return null
    return lessonState?.lesson.pecasDisponiveis ?? []
  }, [mode, lessonState?.lesson.pecasDisponiveis])

  function toggleSound() {
    const next = !soundOn
    setSoundOn(next)
    audio.setEnabled(next)
    Storage.saveSettings({ ...Storage.settings(), soundOn: next })
    if (next) audio.click()
  }

  function collapsePanels() {
    setLessonOpen(false)
    setReadyOpen(false)
  }

  function openDialog(kind: 'save' | 'open') {
    setBuilds(freeModeRef.current?.list() ?? [])
    setDialog(kind)
  }

  if (!unlocked) {
    return <Paywall onUnlocked={() => setUnlocked(true)} />
  }

  const workshop = workshopRef.current

  function togglePlay() {
    if (!workshop || !state) return
    if (!state.hasCrank) workshop.toast(t.hud.faltaManivela)
    else if (!state.jammed) workshop.setPlaying(!state.playing)
  }

  return (
    <>
      {/* O primeiro toque na mesa recolhe o enunciado: a tela passa a ser dela. */}
      <div className="palco" ref={container} onPointerDown={collapsePanels} />

      {ready && workshop && state && screen === 'play' && (
        <div className={`ui ${state.dragging ? 'arrastando' : ''}`} ref={ui}>
          <div className="lateral" data-borda="esquerda">
            <MainMenu
              soundOn={soundOn}
              empty={state.partCount === 0}
              actions={{
                onMenu: () => setScreen('menu'),
                onToggleSound: toggleSound,
                onThemes: () => setDialog('themes'),
                ...(mode === 'free' && {
                  onReady: () => setDialog('ready'),
                  onClear: () => {
                    setReadySet(null)
                    workshop.clear()
                  },
                  onSave: () => openDialog('save'),
                  onOpen: () => openDialog('open'),
                }),
              }}
            />
            <ToolBar tools={tools} current={state.tool} onTool={(tool) => workshop.setTool(tool)} />
            <FrameButton onFrame={() => workshop.scene.center()} />
          </div>

          <div className="alto">
            {mode === 'lesson' && lessonState && (
              <LessonPanel
                state={lessonState}
                open={lessonOpen}
                onOpen={setLessonOpen}
                hasNext={lessonModeRef.current?.next() !== null}
                onRestart={() => lessonModeRef.current?.restart()}
                onNext={() => {
                  const next = lessonModeRef.current?.next()
                  if (next) openLesson(next.id)
                }}
                onExit={() => setScreen('menu')}
              />
            )}
            {mode === 'free' && readySet && state.partCount > 0 && (
              <ReadyPanel
                key={readySet.id}
                set={readySet}
                open={readyOpen}
                onOpen={setReadyOpen}
                onOthers={() => setDialog('ready')}
              />
            )}
            {state.jammed && !(mode === 'lesson' && lessonOpen) && (
              <div className="faixa travou" role="alert">
                <strong>{t.travou.titulo}</strong>
                <small>{t.travou.motivo}</small>
              </div>
            )}
            {mode === 'free' && state.partCount === 0 && (
              <div className="faixa">
                <strong>{t.dicas.comecar}</strong>
                <small>{t.dicas.gestos}</small>
              </div>
            )}
            {mode === 'free' && state.partCount > 1 && !state.hasCrank && state.tool !== 'crank' && (
              <div className="faixa">
                <strong>{t.dicas.manivela}</strong>
              </div>
            )}
          </div>

          <div className="base" data-borda="base">
            {state.canTurn && state.selectedPartId && (
              <TurnButton onTurn={() => workshop.turnRack(state.selectedPartId!)} />
            )}
            <PlayBar
              state={state}
              onTogglePlay={togglePlay}
              onSpeed={(value) => workshop.setSpeed(value)}
            />
          </div>

          <div className="lado-pecas" data-borda="paleta">
            <Palette allowed={allowedParts} onPick={pickPart} />
          </div>
        </div>
      )}

      {state && <Toast message={state.message} messageKey={state.messageKey} />}

      {screen === 'menu' && dialog === null && (
        <MenuScreen
          onLesson={openLesson}
          onFreeMode={openFreeMode}
          onReady={() => setDialog('ready')}
          onThemes={() => setDialog('themes')}
          onClose={() => setScreen('play')}
          canClose={ready && (mode === 'free' ? true : lessonState !== null)}
        />
      )}

      {dialog === 'themes' && <ThemesDialog current={theme} onChoose={chooseTheme} onClose={() => setDialog(null)} />}

      {dialog === 'ready' && <ReadySetsDialog onChoose={openReady} onClose={() => setDialog(null)} />}

      {(dialog === 'save' || dialog === 'open') && (
        <BuildsDialog
          mode={dialog}
          builds={builds}
          suggestedName={freeModeRef.current?.suggestName() ?? 'Máquina 1'}
          onSave={(name) => {
            freeModeRef.current?.save(name)
            setDialog(null)
          }}
          onOpen={(name) => {
            freeModeRef.current?.open(name)
            setReadySet(null)
            setDialog(null)
          }}
          onDelete={(name) => {
            freeModeRef.current?.remove(name)
            setBuilds(freeModeRef.current?.list() ?? [])
          }}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  )
}
