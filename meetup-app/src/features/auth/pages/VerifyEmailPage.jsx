import { useState } from 'react'
import { useNavigate } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import FormStatus from '../../../components/shared/FormStatus'
import InfoBox from '../../../components/shared/InfoBox'
import Button from '../../../components/ui/Button'
import { ShieldIcon } from '../../../components/ui/icons'
import useAuth from '../../../hooks/useAuth'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'

/** Step 2 of 3: the user opens the link in their email, then confirms here. */
export default function VerifyEmailPage() {
  const { updateUser, signOut } = useAuth()
  const navigate = useNavigate()
  const [pending, setPending] = useState(null) // 'check' | 'resend' | null
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  async function handleCheck() {
    setPending('check')
    setError('')
    setStatus('')
    try {
      // Ask the backend; never assume the email is verified.
      const currentUser = await authService.getCurrentUser()
      updateUser(currentUser)
      if (currentUser?.emailVerified) {
        navigate(ROUTES.profileSetup)
      } else {
        setError('We have not confirmed your email yet. Open the link in your inbox, then try again.')
      }
    } catch (apiError) {
      setError(apiError.message)
    } finally {
      setPending(null)
    }
  }

  async function handleResend() {
    setPending('resend')
    setError('')
    setStatus('')
    try {
      await authService.resendVerification()
      setStatus('We sent a new verification email.')
    } catch (apiError) {
      setError(apiError.message)
    } finally {
      setPending(null)
    }
  }

  async function handleUseAnotherAccount() {
    await signOut()
    navigate(ROUTES.signUp, { replace: true })
  }

  return (
    <AuthLayout>
      <AuthCard
        icon={<ShieldIcon />}
        eyebrow="Your account · 2 of 3"
        title="Verify your email"
        description="Open the verification link we sent to your email, then confirm below."
      >
        <div className="flex flex-col gap-6">
          <FormAlert>{error}</FormAlert>
          <FormStatus>{status}</FormStatus>
          <InfoBox title="No organization access yet">
            Email verification secures your account. It does not grant
            membership in any organization.
          </InfoBox>
          <Button onClick={handleCheck} disabled={pending !== null} aria-busy={pending === 'check'}>
            {pending === 'check' ? 'Checking…' : 'I have verified my email'}
          </Button>
          <Button
            variant="secondary"
            onClick={handleResend}
            disabled={pending !== null}
            aria-busy={pending === 'resend'}
          >
            {pending === 'resend' ? 'Sending…' : 'Resend verification email'}
          </Button>
          <Button variant="secondary" onClick={handleUseAnotherAccount} disabled={pending !== null}>
            Use another account
          </Button>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}
