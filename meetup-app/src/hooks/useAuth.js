import { useContext } from 'react'
import { AuthContext } from '../app/providers/authContext'

/** Access the current user, session status, signIn and signOut. */
export default function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>.')
  }
  return context
}
