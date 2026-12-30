import castelo from '../assets/temas/capa-castelo.webp'
import espaco from '../assets/temas/capa-espaco.webp'
import mar from '../assets/temas/capa-mar.webp'
import oficina from '../assets/temas/capa-oficina.webp'
import { THEMES, type ThemeId } from '../config'
import { t } from '../i18n/pt'

const COVERS: Record<ThemeId, string> = { oficina, espaco, castelo, mar }

export function ThemesDialog({
  current,
  onChoose,
  onClose,
}: {
  current: ThemeId
  onChoose: (theme: ThemeId) => void
  onClose: () => void
}) {
  return (
    <div className="tela vitrine">
      <div className="cartao largo">
        <div className="topo">
          <div>
            <h1>{t.temas.titulo}</h1>
            <p className="sub">{t.temas.subtitulo}</p>
          </div>
          <button className="link" onClick={onClose}>
            {t.menu.voltar}
          </button>
        </div>
        <div className="temas">
          {THEMES.map((theme) => (
            <button key={theme} className="tema" onClick={() => onChoose(theme)} aria-pressed={theme === current}>
              <img src={COVERS[theme]} alt="" width={480} height={270} />
              <span className="titulo">{t.temas.nomes[theme]}</span>
              <span className="meta">{t.temas.descricoes[theme]}</span>
            </button>
          ))}
        </div>
        <p className="creditos">{t.temas.creditos}</p>
      </div>
    </div>
  )
}
