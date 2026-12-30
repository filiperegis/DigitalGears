import { t } from '../i18n/pt'
import { LESSONS, lessonOfTheDay, unlockedLessons } from '../lessons/lessons'
import { Storage } from '../services/Storage'

/** iPad ou iPhone aberto no navegador, e não pelo ícone da tela de início. */
function canInstallOnIOS(): boolean {
  // O iPad se apresenta como Mac; o que o entrega é a tela de toque.
  const ios = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
  return ios && !window.matchMedia('(display-mode: standalone)').matches
}

/** Menu principal: lição do dia em destaque, trilha completa e modo livre. */
export function MenuScreen({
  onLesson,
  onFreeMode,
  onReady,
  onThemes,
  onClose,
  canClose,
}: {
  onLesson: (id: string) => void
  onFreeMode: () => void
  onReady: () => void
  onThemes: () => void
  onClose: () => void
  canClose: boolean
}) {
  const completed = Storage.completedLessons()
  const today = lessonOfTheDay()
  const unlocked = unlockedLessons(completed, today)

  return (
    <div className="tela vitrine">
      <div className="cartao largo">
        <div className="topo">
          <div>
            <h1>
              {t.appName} <span aria-hidden>⚙️</span>
            </h1>
            <p className="sub">{t.tagline}</p>
          </div>
          {canClose && (
            <button className="link" onClick={onClose}>
              {t.menu.voltar}
            </button>
          )}
        </div>

        <div className="acoes">
          <button className="botao destaque" onClick={() => onLesson(today.id)}>
            <span className="icone">📅</span>
            <span>
              {t.menu.licaoDoDia}: {today.titulo}
            </span>
          </button>
          <button className="botao" onClick={onFreeMode}>
            <span className="icone">🧰</span>
            <span>{t.menu.modoLivre}</span>
          </button>
          <button className="botao" onClick={onReady}>
            <span className="icone">🎁</span>
            <span>{t.menu.prontas}</span>
          </button>
          <button className="botao" onClick={onThemes}>
            <span className="icone">🎨</span>
            <span>{t.menu.temas}</span>
          </button>
        </div>

        <div className="lista">
          {LESSONS.map((lesson, index) => {
            const done = completed.includes(lesson.id)
            const open = unlocked.has(lesson.id)
            return (
              <button
                key={lesson.id}
                className={`item-lista ${open ? '' : 'bloqueado'}`}
                onClick={() => open && onLesson(lesson.id)}
                disabled={!open}
              >
                <span>
                  <span className="titulo">
                    {index + 1}. {lesson.titulo}
                  </span>
                  <br />
                  <span className="meta">
                    {done ? t.menu.concluida : open ? lesson.explicacao.slice(0, 52) + '…' : t.menu.bloqueada}
                  </span>
                </span>
                {lesson.id === today.id && <span className="emblema hoje">{t.menu.hoje}</span>}
                {done && <span className="emblema">✓</span>}
              </button>
            )
          })}
        </div>

        {canInstallOnIOS() && <p className="aviso">{t.dicas.instalar}</p>}
      </div>
    </div>
  )
}
