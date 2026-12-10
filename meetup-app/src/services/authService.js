import { apiRequest, setAccessToken } from '../lib/apiClient'

// Endpoint paths are relative to VITE_API_BASE_URL (which already ends in /api/v1).
const AUTH = {
  register: '/auth/register',
  login: '/auth/login',
  me: '/auth/me',
  logout: '/auth/logout',
  // PROVISIONAL: not yet in docs/openapi.yaml. Confirm with the backend
  // (BE-AUTH-02 / BE-AUTH-03 / BE-AUTH-05) and update these paths and bodies.
  verifyEmail: '/auth/verify-email',
  resendVerification: '/auth/verify-email/resend',
  profile: '/users/me',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
}

/**
 * Requests a password reset email. Used for both the first request and
 * "Resend". The backend answers the same way whether or not the account
 * exists; a 404 is treated as success so the UI never reveals it either.
 */
export async function requestPasswordReset(email) {
  try {
    await apiRequest(AUTH.forgotPassword, { method: 'POST', body: { email } })
  } catch (error) {
    if (error.status !== 404) throw error
  }
}

/** Sets a new password using the single-use token from the reset link. */
export async function resetPassword({ token, password }) {
  return apiRequest(AUTH.resetPassword, {
    method: 'POST',
    body: { token, password },
  })
}

/** Confirms the email using the token from the verification link. */
export async function verifyEmail(token) {
  return apiRequest(AUTH.verifyEmail, { method: 'POST', body: { token } })
}

/** Sends a new verification email to the signed-in user. */
export async function resendVerification() {
  return apiRequest(AUTH.resendVerification, { method: 'POST' })
}

/** Saves the personal profile and returns the updated user. */
export async function updateProfile({ name, jobTitle, timezone }) {
  return apiRequest(AUTH.profile, {
    method: 'PATCH',
    body: { name, jobTitle, timezone },
  })
}

/**
 * Creates the account. The API responds 201 with { token, user },
 * so the new user is signed in straight away.
 */
export async function register({ name, email, password }) {
  const data = await apiRequest(AUTH.register, {
    method: 'POST',
    body: { name, email, password },
  })
  setAccessToken(data?.token)
  return data?.user ?? null
}

/** Signs the user in and keeps the returned access token in memory. */
export async function signIn({ email, password }) {
  const data = await apiRequest(AUTH.login, {
    method: 'POST',
    body: { email, password },
  })
  setAccessToken(data?.token)
  return data?.user ?? null
}

/** Returns the signed-in user, or throws ApiError (401 when signed out). */
export async function getCurrentUser() {
  return apiRequest(AUTH.me)
}

/** Ends the session on the server, then always clears the local token. */
export async function signOut() {
  try {
    await apiRequest(AUTH.logout, { method: 'POST' })
  } finally {
    setAccessToken(null)
  }
}
