import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import FormStatus from '../../../components/shared/FormStatus'
import InfoBox from '../../../components/shared/InfoBox'
import Button from '../../../components/ui/Button'
import { CheckIcon } from '../../../components/ui/icons'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'

export default function ResetLinkSentPage() {
  // The email is passed from the previous screen. After a page refresh it
  // is gone, so "Resend" is hidden and the user can enter it again instead.
  const email = useLocation().state?.email
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  async function handleResend() {
    setPending(true)
    setStatus('')
    setError('')
    try {
      await authService.requestPasswordReset(email)
      setStatus('If an account exists, we sent another reset link.')
    } catch (apiError) {
      setError(apiError.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard
        icon={<CheckIcon />}
        eyebrow="Check your inbox"
        title="Reset link sent"
        // Non-enumerating copy: never confirm whether the account exists.
        description={`If an account exists for ${email ?? 'that email'}, a password reset link is on its way.`}
      >
        <div className="flex flex-col gap-6">
          <FormAlert>{error}</FormAlert>
          <FormStatus>{status}</FormStatus>
          <InfoBox title="A secure, single-use link">
            The link expires after 30 minutes. Check your spam folder before
            requesting another email.
          </InfoBox>
          <Button as="a" href="mailto:">
            Open email app
          </Button>
          {email && (
            <Button
              variant="secondary"
              onClick={handleResend}
              disabled={pending}
              aria-busy={pending}
            >
              {pending ? 'Sending…' : 'Resend reset email'}
            </Button>
          )}
          <Button as={Link} to={ROUTES.forgotPassword} variant="secondary">
            Use another email
          </Button>
          <Button as={Link} to={ROUTES.signIn} variant="secondary">
            Back to sign in
          </Button>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}
