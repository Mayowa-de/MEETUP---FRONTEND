import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { afterSignInRoute, landingRouteFor } from '../src/app/routes/landing.js'
import { toFieldErrors } from '../src/features/auth/fieldErrors.js'
import { ROUTES } from '../src/constants/routes.js'

describe('landingRouteFor', () => {
  it('sends unverified accounts to verify their email first', () => {
    assert.equal(landingRouteFor({ emailVerified: false }), ROUTES.verifyEmail)
  })

  it('sends verified accounts to the account home', () => {
    assert.equal(landingRouteFor({ emailVerified: true }), ROUTES.home)
  })

  it('does not block users when the backend omits emailVerified', () => {
    assert.equal(landingRouteFor({ id: 'u-1' }), ROUTES.home)
    assert.equal(landingRouteFor(null), ROUTES.home)
  })
})

describe('afterSignInRoute', () => {
  const verified = { emailVerified: true }

  it('returns the user to the protected page they asked for', () => {
    assert.equal(afterSignInRoute(verified, { pathname: '/profile-setup', search: '' }), '/profile-setup')
    assert.equal(afterSignInRoute(verified, { pathname: '/x', search: '?tab=2' }), '/x?tab=2')
  })

  it('goes to the account home when there is no earlier page', () => {
    assert.equal(afterSignInRoute(verified, undefined), ROUTES.home)
  })

  it('still sends unverified accounts to verify their email first', () => {
    assert.equal(
      afterSignInRoute({ emailVerified: false }, { pathname: '/profile-setup' }),
      ROUTES.verifyEmail,
    )
  })
})

describe('toFieldErrors', () => {
  it('maps API field errors onto form fields', () => {
    const apiErrors = [
      { field: 'name', message: 'Name is required' },
      { field: 'email', message: 'Email must be valid' },
    ]
    assert.deepEqual(toFieldErrors(apiErrors, { name: 'fullName' }), {
      fullName: 'Name is required',
      email: 'Email must be valid',
    })
  })

  it('returns no errors when the API sent none', () => {
    assert.deepEqual(toFieldErrors(undefined), {})
    assert.deepEqual(toFieldErrors([]), {})
  })
})
