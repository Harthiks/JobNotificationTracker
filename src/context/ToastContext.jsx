import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timeoutRef = useRef(null)

  const showToast = useCallback((message) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setToast(message)
    timeoutRef.current = setTimeout(() => {
      setToast(null)
      timeoutRef.current = null
    }, 2500)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="app-toast" role="status">
          {toast}
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  return ctx || (() => {})
}
