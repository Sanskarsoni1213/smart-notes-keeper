import { useEffect, useState } from 'react'

/**
 * Toast — Slide-in notification with auto-dismiss.
 * Types: success (green), info (blue), error (red).
 */
function Toast({ message, type = 'success' }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Trigger entrance animation on mount
    requestAnimationFrame(() => setVisible(true))
    const timer = setTimeout(() => setVisible(false), 2600)
    return () => clearTimeout(timer)
  }, [])

  const icons = { success: '✅', info: 'ℹ️', error: '🗑️' }

  return (
    <div className={`toast toast-${type} ${visible ? 'toast-visible' : ''}`}>
      <span className="toast-icon">{icons[type]}</span>
      <span className="toast-msg">{message}</span>
    </div>
  )
}

export default Toast
