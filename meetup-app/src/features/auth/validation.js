const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const PASSWORD_RULE =
  'Use at least 12 characters with a mix of letters and numbers.'

/** Client-side checks for the sign-up form. Returns { field: message }. */
export function validateSignUp({ fullName, email, password }) {
  const errors = {}

  if (!fullName.trim()) {
    errors.fullName = 'Enter your full name.'
  }

  if (!email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (
    password.length < 12 ||
    !/[a-zA-Z]/.test(password) ||
    !/[0-9]/.test(password)
  ) {
    errors.password = PASSWORD_RULE
  }

  return errors
}
