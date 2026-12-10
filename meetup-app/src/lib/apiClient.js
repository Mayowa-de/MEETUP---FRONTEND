// import.meta.env only exists under Vite; the optional chain lets the Node
// unit tests (npm test) load this file too.
const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

// The access token is kept in memory only (never localStorage).
// The backend keeps the longer-lived refresh session in an HTTP-only cookie.
let accessToken = null

export function setAccessToken(token) {
  accessToken = token ?? null
}

/** Error thrown for any non-2xx response, shaped like the API's ErrorResponse. */
export class ApiError extends Error {
  constructor({ message, statusCode, errors }) {
    super(message || 'Something went wrong. Please try again.')
    this.name = 'ApiError'
    this.status = statusCode ?? 0
    this.errors = errors ?? []
  }
}

/**
 * Sends a JSON request to the Meetup API.
 * Cookies are always included so the backend's session cookie travels with it.
 */
export async function apiRequest(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError({
      message: 'Unable to reach the server. Check your connection and try again.',
      statusCode: 0,
    })
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError({
      message: data?.message,
      statusCode: data?.statusCode ?? response.status,
      errors: data?.errors,
    })
  }

  return data
}
