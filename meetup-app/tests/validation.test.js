import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  PASSWORD_RULE,
  validateForgotPassword,
  validateProfile,
  validateResetPassword,
  validateSignIn,
  validateSignUp,
} from '../src/features/auth/validation.js'

describe('validateSignUp', () => {
  it('accepts a complete, valid form', () => {
    const errors = validateSignUp({
      fullName: 'Alex Morgan',
      email: 'alex@northstar.org',
      password: 'StrongPass1234',
    })
    assert.deepEqual(errors, {})
  })

  it('reports every empty field', () => {
    assert.deepEqual(validateSignUp({ fullName: ' ', email: '', password: '' }), {
      fullName: 'Enter your full name.',
      email: 'Enter your email address.',
      password: PASSWORD_RULE,
    })
  })

  it('rejects a malformed email', () => {
    const { email } = validateSignUp({ fullName: 'A', email: 'alex@', password: 'StrongPass1234' })
    assert.equal(email, 'Enter a valid email address.')
  })

  it('accepts a very long email address', () => {
    const email = `${'a'.repeat(60)}@${'sub.'.repeat(10)}northstar.org`
    assert.equal(validateSignUp({ fullName: 'A', email, password: 'StrongPass1234' }).email, undefined)
  })

  it('enforces the 12-character, letters-and-numbers rule', () => {
    const check = (password) => validateSignUp({ fullName: 'A', email: 'a@b.co', password }).password
    assert.equal(check('Short1'), PASSWORD_RULE, 'too short')
    assert.equal(check('onlylettersxx'), PASSWORD_RULE, 'no numbers')
    assert.equal(check('123456789012'), PASSWORD_RULE, 'no letters')
    assert.equal(check('letters12345'), undefined, 'exactly 12 with both')
  })
})

describe('validateSignIn', () => {
  it('only requires both fields; the server decides the rest', () => {
    assert.deepEqual(validateSignIn({ email: 'a@b.co', password: 'x' }), {})
    assert.deepEqual(validateSignIn({ email: '', password: '' }), {
      email: 'Enter your email address.',
      password: 'Enter your password.',
    })
  })
})

describe('validateProfile', () => {
  it('requires a name and a timezone', () => {
    assert.deepEqual(validateProfile({ fullName: '', timezone: '' }), {
      fullName: 'Enter your full name.',
      timezone: 'Choose your timezone.',
    })
    assert.deepEqual(validateProfile({ fullName: 'Alex', timezone: 'Africa/Lagos' }), {})
  })
})

describe('validateForgotPassword', () => {
  it('checks the email only', () => {
    assert.deepEqual(validateForgotPassword({ email: 'nope' }), {
      email: 'Enter a valid email address.',
    })
    assert.deepEqual(validateForgotPassword({ email: ' alex@northstar.org ' }), {})
  })
})

describe('validateResetPassword', () => {
  it('requires a strong password and a matching confirmation', () => {
    assert.deepEqual(validateResetPassword({ password: 'weak', confirmPassword: '' }), {
      password: PASSWORD_RULE,
      confirmPassword: 'Confirm your new password.',
    })
    assert.deepEqual(
      validateResetPassword({ password: 'StrongPass1234', confirmPassword: 'StrongPass1235' }),
      { confirmPassword: 'Passwords do not match.' },
    )
    assert.deepEqual(
      validateResetPassword({ password: 'StrongPass1234', confirmPassword: 'StrongPass1234' }),
      {},
    )
  })
})
