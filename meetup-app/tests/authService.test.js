import { afterEach, beforeEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ApiError } from '../src/lib/apiClient.js'
import * as authService from '../src/services/authService.js'

// Each test queues fake responses; every request is recorded for checks.
let calls
let responses

function respond(status, body) {
  responses.push({ status, body })
}

beforeEach(() => {
  calls = []
  responses = []
  globalThis.fetch = async (url, options) => {
    calls.push({ url, ...options, body: options.body && JSON.parse(options.body) })
    const next = responses.shift()
    if (next === 'network-down') throw new TypeError('Failed to fetch')
    return new Response(next.body === undefined ? '' : JSON.stringify(next.body), {
      status: next.status,
    })
  }
})

afterEach(async () => {
  // Clear the in-memory token between tests.
  respond(200, {})
  await authService.signOut()
})

const user = { id: 'u-1', email: 'alex@northstar.org', name: 'Alex', emailVerified: true }

describe('requests', () => {
  it('always sends cookies and JSON', async () => {
    respond(200, user)
    await authService.getCurrentUser()
    assert.equal(calls[0].credentials, 'include')
    assert.equal(calls[0].headers.Accept, 'application/json')
    assert.match(calls[0].url, /\/auth\/me$/)
  })

  it('turns a network failure into ApiError with status 0', async () => {
    responses.push('network-down')
    await assert.rejects(authService.getCurrentUser(), (error) => {
      assert.ok(error instanceof ApiError)
      assert.equal(error.status, 0)
      assert.match(error.message, /Unable to reach the server/)
      return true
    })
  })

  it('keeps the API error message, status and field errors', async () => {
    respond(400, {
      message: 'validation failed',
      statusCode: 400,
      errors: [{ field: 'email', message: 'Email must be valid' }],
    })
    await assert.rejects(
      authService.register({ name: 'A', email: 'bad', password: 'x' }),
      { status: 400, message: 'validation failed', errors: [{ field: 'email', message: 'Email must be valid' }] },
    )
  })

  it('falls back to a generic message when the body is not JSON', async () => {
    respond(502, undefined)
    await assert.rejects(authService.getCurrentUser(), {
      status: 502,
      message: 'Something went wrong. Please try again.',
    })
  })
})

describe('session', () => {
  it('register returns the user and uses the new token on later requests', async () => {
    respond(201, { token: 'access-1', user })
    assert.deepEqual(await authService.register({ name: 'Alex', email: user.email, password: 'StrongPass1234' }), user)
    assert.deepEqual(calls[0].body, { name: 'Alex', email: user.email, password: 'StrongPass1234' })

    respond(200, user)
    await authService.getCurrentUser()
    assert.equal(calls[1].headers.Authorization, 'Bearer access-1')
  })

  it('signIn stores the token in memory only', async () => {
    respond(200, { token: 'access-2', user })
    assert.deepEqual(await authService.signIn({ email: user.email, password: 'pw' }), user)
    respond(200, user)
    await authService.getCurrentUser()
    assert.equal(calls[1].headers.Authorization, 'Bearer access-2')
  })

  it('reports an expired session as 401', async () => {
    respond(401, { message: 'Unauthorized - Token', statusCode: 401 })
    await assert.rejects(authService.getCurrentUser(), { status: 401 })
  })

  it('signOut clears the token even when the server call fails', async () => {
    respond(200, { token: 'access-3', user })
    await authService.signIn({ email: user.email, password: 'pw' })

    responses.push('network-down')
    await assert.rejects(authService.signOut())

    respond(401, { statusCode: 401 })
    await assert.rejects(authService.getCurrentUser())
    assert.equal(calls.at(-1).headers.Authorization, undefined)
  })
})

describe('account set-up', () => {
  it('verifyEmail posts the token from the link', async () => {
    respond(200, { message: 'Email verified' })
    await authService.verifyEmail('abc')
    assert.deepEqual(calls[0].body, { token: 'abc' })
    assert.equal(calls[0].method, 'POST')
  })

  it('updateProfile sends only the profile fields', async () => {
    respond(200, user)
    await authService.updateProfile({ name: 'Alex', jobTitle: 'Coach', timezone: 'Africa/Lagos' })
    assert.equal(calls[0].method, 'PATCH')
    assert.deepEqual(calls[0].body, { name: 'Alex', jobTitle: 'Coach', timezone: 'Africa/Lagos' })
  })
})

describe('password recovery', () => {
  it('treats "no such account" (404) as success, so nothing is revealed', async () => {
    respond(404, { message: 'User not found', statusCode: 404 })
    await authService.requestPasswordReset('nobody@nowhere.org')
    assert.deepEqual(calls[0].body, { email: 'nobody@nowhere.org' })
  })

  it('still reports real failures such as rate limiting', async () => {
    respond(429, { message: 'Too many requests.', statusCode: 429 })
    await assert.rejects(authService.requestPasswordReset('a@b.co'), { status: 429 })
  })

  it('resetPassword sends the token and new password', async () => {
    respond(200, { message: 'Password updated' })
    await authService.resetPassword({ token: 't-1', password: 'BrandNewPass2026' })
    assert.deepEqual(calls[0].body, { token: 't-1', password: 'BrandNewPass2026' })
  })

  it('reports an expired reset link', async () => {
    respond(410, { message: 'This reset link has expired.', statusCode: 410 })
    await assert.rejects(authService.resetPassword({ token: 'old', password: 'x' }), { status: 410 })
  })
})
