import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('luxjuris_current_user') || 'null')
    } catch {
      return null
    }
  })()

  return user ? children : <Navigate to="/" replace />
}
