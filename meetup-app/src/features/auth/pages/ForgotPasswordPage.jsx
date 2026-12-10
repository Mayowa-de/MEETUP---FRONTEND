import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import Button from '../../../components/ui/Button'
import TextField from '../../../components/ui/TextField'
import useFormFields from '../../../hooks/useFormFields'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'
import { validateForgotPassword } from '../validation'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { values, errors, handleChange, check } = useFormFields(
    { email: '' },
    validateForgotPassword,
  )
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!check()) return

    const email = values.email.trim()
    setPending(true)
    try {
      await authService.requestPasswordReset(email)
      // Same confirmation whether or not the account exists.
      navigate(ROUTES.resetLinkSent, { state: { email } })
    } catch (error) {
      // Only real failures (network, rate limit, server) land here.
      setFormError(error.message)
      setPending(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard
        eyebrow="Account recovery"
        title="Forgot your password?"
        description="Enter your account email and we will send you a secure reset link."
      >
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FormAlert>{formError}</FormAlert>
          <TextField
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Sending…' : 'Send reset link'}
          </Button>
          <Button as={Link} to={ROUTES.signIn} variant="secondary">
            Back to sign in
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
