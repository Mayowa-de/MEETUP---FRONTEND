import { useState } from 'react'
import { Link } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import Button from '../../../components/ui/Button'
import TextField from '../../../components/ui/TextField'
import { PASSWORD_RULE, validateSignUp } from '../validation'

export default function SignUpPage() {
  const [values, setValues] = useState({ fullName: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateSignUp(values)
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementsByName(firstInvalid)[0]?.focus()
      return
    }

    // TODO(FE-AUTH-03): call the register API, then go to the
    // verify-email step (2 of 3) once the backend confirms.
  }

  return (
    <AuthLayout>
      <section
        aria-labelledby="signup-title"
        className="rounded-lg border border-border bg-surface p-6 sm:p-8"
      >
        <p className="text-lg font-semibold text-primary">meetup</p>
        <p className="mt-6 text-xs font-medium tracking-wide text-primary uppercase">
          Your account · 1 of 3
        </p>
        <h1 id="signup-title" className="mt-6 text-[28px] leading-tight font-semibold">
          Create your account
        </h1>
        <p className="mt-5 text-sm text-muted">
          Start with your personal account. Organization access is granted
          separately.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <TextField
            label="Full name"
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            error={errors.fullName}
          />
          <TextField
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            hint={errors.password ? undefined : PASSWORD_RULE}
            error={errors.password}
          />

          <p className="text-xs text-muted">
            By creating an account, you agree to the{' '}
            <a href="#" className="underline hover:text-text">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="underline hover:text-text">
              Privacy Policy
            </a>
            .
          </p>

          <Button type="submit">Create account</Button>
          <Button as={Link} to="/sign-in" variant="secondary">
            Already have an account? Sign in
          </Button>
        </form>
      </section>
    </AuthLayout>
  )
}
