import { useCallback, useEffect, useMemo, useState } from 'react'
import * as authService from '../../services/authService'
import { AuthContext } from './authContext'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading')

  // Restore the session on app load. Any failure (401, expired session,
  // network error) leaves the app in the signed-out state.
  useEffect(() => {
    let cancelled = false

    authService
      .getCurrentUser()
      .then((currentUser) => {
        if (cancelled) return
        setUser(currentUser)
        setStatus('authenticated')
      })
      .catch(() => {
        if (cancelled) return
        setUser(null)
        setStatus('unauthenticated')
      })

    return () => {
      cancelled = true
    }
  }, [])

  const signIn = useCallback(async (credentials) => {
    const signedInUser = await authService.signIn(credentials)
    setUser(signedInUser)
    setStatus('authenticated')
    return signedInUser
  }, [])

  const register = useCallback(async (details) => {
    const newUser = await authService.register(details)
    setUser(newUser)
    setStatus('authenticated')
    return newUser
  }, [])

  // Lets screens store the latest user returned by the API (e.g. after
  // verifying email or saving the profile) without another round trip.
  const updateUser = useCallback((nextUser) => {
    setUser((current) => ({ ...current, ...nextUser }))
  }, [])

  const signOut = useCallback(async () => {
    try {
      await authService.signOut()
    } finally {
      // Clear local state even if the server call fails.
      setUser(null)
      setStatus('unauthenticated')
    }
  }, [])

  const value = useMemo(
    () => ({ user, status, signIn, register, updateUser, signOut }),
    [user, status, signIn, register, updateUser, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
