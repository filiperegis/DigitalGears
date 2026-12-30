import { useEffect, useState, type ReactNode } from 'react'

/** Botão de ação sem volta: o primeiro toque pergunta, o segundo confirma. */
export function ConfirmButton({
  className,
  children,
  question,
  onConfirm,
  disabled,
  label,
}: {
  className: string
  children: ReactNode
  question: string
  onConfirm: () => void
  disabled?: boolean
  label?: string
}) {
  const [asking, setAsking] = useState(false)

  useEffect(() => {
    if (!asking) return
    const timer = window.setTimeout(() => setAsking(false), 3000)
    return () => window.clearTimeout(timer)
  }, [asking])

  return (
    <button
      className={`${className} ${asking ? 'confirmar' : ''}`}
      disabled={disabled}
      aria-label={asking ? question : label}
      onClick={() => {
        setAsking(!asking)
        if (asking) onConfirm()
      }}
    >
      {asking ? <span>{question}</span> : children}
    </button>
  )
}
