import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ title, children, close }: {
  title: string; children: ReactNode; close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    element.querySelector('input')?.focus()
    return () => element.close()
  }, [])

  return <dialog ref={dialog} aria-labelledby="modal-heading" onCancel={close}
    onClick={event => { if (event.target === dialog.current) close() }}>
    <div className="dialog-content">
      <div className="dialog-heading">
        <h2 id="modal-heading">{title}</h2>
        <button className="icon-btn" onClick={close} aria-label="Закрыть"><X /></button>
      </div>
      {children}
    </div>
  </dialog>
}
