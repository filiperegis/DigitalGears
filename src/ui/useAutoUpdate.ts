import { useEffect, useState } from 'react'

/**
 * Recarrega quando uma versão nova assume, mas só com o menu aberto.
 *
 * O service worker já se atualiza sozinho, só que a página continua rodando o
 * código antigo até ser reaberta. No iPad isso significava abrir o app duas
 * vezes para ver uma correção.
 */
export function useAutoUpdate(safeToReload: boolean) {
  const [stale, setStale] = useState(false)

  useEffect(() => {
    const worker = navigator.serviceWorker
    // Sem controlador é a primeira visita: assumir o controle não é atualização.
    if (!worker?.controller) return
    const onChange = () => setStale(true)
    worker.addEventListener('controllerchange', onChange)
    return () => worker.removeEventListener('controllerchange', onChange)
  }, [])

  useEffect(() => {
    if (stale && safeToReload) window.location.reload()
  }, [stale, safeToReload])
}
