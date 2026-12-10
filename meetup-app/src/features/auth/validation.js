const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const PASSWORD_RULE =
  'Use at least 12 characters with a mix of letters and numbers.'

function emailError(email) {
  if (!email.trim()) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(email.trim())) return 'Enter a valid email address.'
  return undefined
}

function isStrongPassword(password) {
  return password.length >= 12 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password)
}

function withoutEmpty(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

/** Client-side checks for the sign-up form. Returns { field: message }. */
export function validateSignUp({ fullName, email, password }) {
  return withoutEmpty({
    fullName: fullName.trim() ? undefined : 'Enter your full name.',
    email: emailError(email),
    password: isStrongPassword(password) ? undefined : PASSWORD_RULE,
  })
}

/** Sign-in only checks that both fields are filled; the server decides the rest. */
export function validateSignIn({ email, password }) {
  return withoutEmpty({
    email: emailError(email),
    password: password ? undefined : 'Enter your password.',
  })
}

export function validateProfile({ fullName, timezone }) {
  return withoutEmpty({
    fullName: fullName.trim() ? undefined : 'Enter your full name.',
    timezone: timezone ? undefined : 'Choose your timezone.',
  })
}

export function validateForgotPassword({ email }) {
  return withoutEmpty({ email: emailError(email) })
}

export function validateResetPassword({ password, confirmPassword }) {
  return withoutEmpty({
    password: isStrongPassword(password) ? undefined : PASSWORD_RULE,
    confirmPassword: !confirmPassword
      ? 'Confirm your new password.'
      : confirmPassword !== password
        ? 'Passwords do not match.'
        : undefined,
  })
}
