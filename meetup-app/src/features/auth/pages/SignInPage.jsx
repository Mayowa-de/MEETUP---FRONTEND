import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import InfoBox from '../../../components/shared/InfoBox'
import Button from '../../../components/ui/Button'
import TextField from '../../../components/ui/TextField'
import useAuth from '../../../hooks/useAuth'
import useFormFields from '../../../hooks/useFormFields'
import { ROUTES } from '../../../constants/routes'
import { afterSignInRoute } from '../../../app/routes/landing'
import { toFieldErrors } from '../fieldErrors'
import { validateSignIn } from '../validation'

export default function SignInPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { values, errors, showErrors, handleChange, check } = useFormFields(
    { email: '', password: '' },
    validateSignIn,
  )
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!check()) return

    setPending(true)
    try {
      const signedInUser = await signIn({
        email: values.email.trim(),
        password: values.password,
      })
      navigate(afterSignInRoute(signedInUser, location.state?.from), { replace: true })
    } catch (error) {
      // Show the server's generic message; never reveal whether the account exists.
      showErrors(toFieldErrors(error.errors))
      setFormError(error.message)
      setPending(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard
        eyebrow="Welcome back"
        title="Sign in to Meetup"
        description="Use your personal account to securely access your organization."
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
          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Button as={Link} to={ROUTES.forgotPassword} variant="secondary">
            Forgot password?
          </Button>
          <Button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Signing in…' : 'Sign in'}
          </Button>

          <InfoBox title="Have an invitation?">
            Sign in with the invited email address. We will resume your
            invitation before you enter a workspace.
          </InfoBox>

          <Button as={Link} to={ROUTES.signUp} variant="secondary">
            Create an account
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
