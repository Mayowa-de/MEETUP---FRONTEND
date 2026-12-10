import { createContext } from 'react'

/**
 * status: 'loading'         – checking for an existing session on app load
 *         'authenticated'   – user is signed in
 *         'unauthenticated' – no valid session
 */
export const AuthContext = createContext(null)
