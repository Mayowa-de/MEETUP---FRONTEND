import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import Button from '../../../components/ui/Button'
import TextField from '../../../components/ui/TextField'
import useAuth from '../../../hooks/useAuth'
import useFormFields from '../../../hooks/useFormFields'
import { ROUTES } from '../../../constants/routes'
import { toFieldErrors } from '../fieldErrors'
import { PASSWORD_RULE, validateSignUp } from '../validation'

export default function SignUpPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const { values, errors, showErrors, handleChange, check } = useFormFields(
    { fullName: '', email: '', password: '' },
    validateSignUp,
  )
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!check()) return

    setPending(true)
    try {
      await register({
        name: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
      })
      // Only move on once the backend has created the account.
      navigate(ROUTES.verifyEmail, { replace: true })
    } catch (error) {
      if (error.status === 409) {
        showErrors({ email: error.message || 'An account with this email already exists.' })
      } else {
        const fieldErrors = toFieldErrors(error.errors, { name: 'fullName' })
        showErrors(fieldErrors)
        if (Object.keys(fieldErrors).length === 0) setFormError(error.message)
      }
      setPending(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard
        eyebrow="Your account · 1 of 3"
        title="Create your account"
        description="Start with your personal account. Organization access is granted separately."
      >
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FormAlert>{formError}</FormAlert>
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

          <Button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Creating account…' : 'Create account'}
          </Button>
          <Button as={Link} to={ROUTES.signIn} variant="secondary">
            Already have an account? Sign in
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
