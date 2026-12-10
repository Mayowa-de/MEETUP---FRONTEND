import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import Button from '../../../components/ui/Button'
import TextField from '../../../components/ui/TextField'
import { LockIcon } from '../../../components/ui/icons'
import useAuth from '../../../hooks/useAuth'
import useFormFields from '../../../hooks/useFormFields'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'
import { toFieldErrors } from '../fieldErrors'
import { validateResetPassword } from '../validation'

const PASSWORD_HINT = 'At least 12 characters, including letters and numbers.'

// Statuses the backend may use for an expired, invalid or already-used token
// (when no field errors are included). Confirm against BE-AUTH-05.
const INVALID_LINK_STATUSES = [400, 404, 410]

function InvalidLink() {
  return (
    <AuthCard
      icon={<LockIcon className="size-5" />}
      eyebrow="Account recovery"
      title="This reset link is not valid"
      description="The link may have expired, already been used, or been copied incorrectly. Reset links last 30 minutes and work once."
    >
      <div className="flex flex-col gap-6">
        <Button as={Link} to={ROUTES.forgotPassword}>
          Request a new link
        </Button>
        <Button as={Link} to={ROUTES.signIn} variant="secondary">
          Back to sign in
        </Button>
      </div>
    </AuthCard>
  )
}

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const navigate = useNavigate()
  const { status: sessionStatus, signOut } = useAuth()
  const { values, errors, showErrors, handleChange, check } = useFormFields(
    { password: '', confirmPassword: '' },
    validateResetPassword,
  )
  const [linkInvalid, setLinkInvalid] = useState(false)
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!check()) return

    setPending(true)
    try {
      await authService.resetPassword({ token, password: values.password })
    } catch (error) {
      setPending(false)
      const fieldErrors = toFieldErrors(error.errors, { newPassword: 'password' })
      if (Object.keys(fieldErrors).length > 0) {
        showErrors(fieldErrors) // e.g. the password breaks the server's policy
      } else if (INVALID_LINK_STATUSES.includes(error.status)) {
        setLinkInvalid(true) // expired, invalid or already-used token
      } else {
        setFormError(error.message) // network or server failure
      }
      return
    }

    // A reset ends existing sessions on the server, so clear any local one
    // too. Resetting a password never grants or changes organization access.
    if (sessionStatus === 'authenticated') await signOut()
    navigate(ROUTES.passwordUpdated, { replace: true })
  }

  return (
    <AuthLayout>
      {!token || linkInvalid ? (
        <InvalidLink />
      ) : (
        <AuthCard
          icon={<LockIcon className="size-5" />}
          eyebrow="Account recovery"
          title="Choose a new password"
          description="Create a strong password you have not used before."
        >
          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
            <FormAlert>{formError}</FormAlert>
            <TextField
              label="New password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={handleChange}
              hint={errors.password ? undefined : PASSWORD_HINT}
              error={errors.password}
            />
            <TextField
              label="Confirm password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
            <Button type="submit" disabled={pending} aria-busy={pending}>
              {pending ? 'Updating…' : 'Update password'}
            </Button>
            <Button as={Link} to={ROUTES.signIn} variant="secondary">
              Back to sign in
            </Button>
          </form>
        </AuthCard>
      )}
    </AuthLayout>
  )
}
