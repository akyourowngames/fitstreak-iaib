import { useEffect } from 'react'
import { Icon } from './Icon'

export interface ToastData {
  id: number
  message: string
  action?: { label: string; run: () => void }
}

interface ToastProps {
  toast: ToastData | null
  onDismiss: () => void
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(onDismiss, 5000)
    return () => window.clearTimeout(timer)
  }, [toast, onDismiss])

  if (!toast) return null

  return (
    <div className="toast" role="status" key={toast.id}>
      <span className="toast-icon" aria-hidden="true">
        <Icon name="check" size={15} />
      </span>
      <span className="toast-message">{toast.message}</span>
      {toast.action && (
        <button
          type="button"
          className="toast-action"
          onClick={() => {
            toast.action?.run()
            onDismiss()
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button type="button" className="toast-close" onClick={onDismiss} aria-label="Dismiss message">
        <Icon name="x" size={13} />
      </button>
    </div>
  )
}
