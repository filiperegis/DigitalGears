import { t } from '../i18n/pt'
import { signature } from '../parts/savedBuild'
import { Storage } from '../services/Storage'
import { READY_SETS, type ReadySet } from '../sets/sets'
import type { SavedBuild, Workshop } from '../Workshop'

/**
 * Modo Livre: mesa aberta. A montagem em si vive no Workshop; aqui ficam as
 * montagens salvas e o rascunho, que devolve a mesa como ela foi deixada depois
 * de uma lição, de fechar o app ou de o Safari descartar a aba.
 */
export class FreeMode {
  private active = false

  constructor(private readonly workshop: Workshop) {}

  enter(): void {
    if (this.active) return
    const draft = Storage.draft()
    if (draft) this.workshop.load(draft)
    else this.workshop.clear()
    this.workshop.scene.frameOn('maquina')
    this.active = true
  }

  /** Chamar ANTES de uma lição limpar a mesa, para ela não virar o rascunho. */
  leave(): void {
    this.active = false
  }

  autosave(): void {
    if (this.active) Storage.saveDraft(this.workshop.serialize(''))
  }

  list(): SavedBuild[] {
    return Storage.listBuilds()
  }

  save(name: string): boolean {
    const trimmed = name.trim()
    if (!trimmed) return false
    const ok = Storage.saveBuild(this.workshop.serialize(trimmed))
    this.workshop.toast(ok ? `"${trimmed}" salva!` : 'Não deu para salvar.')
    return ok
  }

  open(name: string): boolean {
    const build = this.list().find((b) => b.name === name)
    if (!build) return false
    this.workshop.load(build)
    this.workshop.toast(`"${name}" carregada.`)
    return true
  }

  /**
   * Põe uma máquina pronta na mesa, já funcionando. A máquina que estava nela é
   * guardada antes, se ainda não estiver: ninguém pediu para apagá-la.
   */
  openReady(set: ReadySet): boolean {
    this.enter()
    const kept = this.keepCurrent()
    if (kept === false) {
      this.workshop.toast(t.prontas.semEspaco)
      return false
    }
    this.workshop.load({ ...this.workshop.serialize(set.titulo), parts: set.parts, driverAngle: 0 })
    this.workshop.setSpeed(set.speed)
    this.workshop.setPlaying(true)
    if (kept) this.workshop.toast(t.prontas.guardada(kept))
    return true
  }

  /** Nome com que a máquina foi guardada, `null` se não precisava, `false` se não deu. */
  private keepCurrent(): string | null | false {
    const { parts } = this.workshop.serialize('')
    // Uma peça sozinha não é uma máquina.
    if (parts.length < 2) return null
    const current = signature(parts)
    if ([...READY_SETS, ...this.list()].some((known) => signature(known.parts) === current)) return null
    const name = this.suggestName()
    return Storage.saveBuild(this.workshop.serialize(name)) ? name : false
  }

  remove(name: string): void {
    Storage.deleteBuild(name)
  }

  /** Nome sugerido para a próxima montagem, sem colidir com as existentes. */
  suggestName(): string {
    const taken = new Set(this.list().map((b) => b.name))
    for (let i = 1; i < 100; i++) {
      const name = `Máquina ${i}`
      if (!taken.has(name)) return name
    }
    return `Máquina ${Date.now()}`
  }
}
