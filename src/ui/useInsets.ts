import { useLayoutEffect, type RefObject } from 'react'
import type { Workshop } from '../Workshop'

/**
 * Mede quanto da borda da tela os controles cobrem e conta para a câmera, que
 * centraliza a mesa no espaço que sobra. Mede em vez de repetir números do CSS:
 * a paleta muda de lado com a orientação e pode ser recolhida.
 */
export function useInsets(ui: RefObject<HTMLElement | null>, workshop: Workshop | null, visible: boolean) {
  useLayoutEffect(() => {
    const root = ui.current
    if (!root || !workshop || !visible) return

    let last = ''
    const portrait = window.matchMedia('(orientation: portrait)')
    const measure = () => {
      const insets = { top: 0, right: 0, bottom: 0, left: 0 }
      for (const element of root.querySelectorAll<HTMLElement>('[data-borda]')) {
        const r = element.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) continue
        const side = element.dataset.borda
        if (side === 'esquerda') insets.left = Math.max(insets.left, r.right)
        // A paleta fica na lateral com a tela deitada e no rodapé com ela em pé.
        else if (side === 'paleta' && !portrait.matches)
          insets.right = Math.max(insets.right, window.innerWidth - r.left)
        else insets.bottom = Math.max(insets.bottom, window.innerHeight - r.top)
      }
      const key = JSON.stringify(insets)
      if (key === last) return
      last = key
      workshop.scene.setInsets(insets)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(root)
    for (const element of root.querySelectorAll('[data-borda]')) observer.observe(element)
    measure()
    return () => observer.disconnect()
  }, [ui, workshop, visible])
}
