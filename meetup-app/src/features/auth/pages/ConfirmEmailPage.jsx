import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import Button from '../../../components/ui/Button'
import { ShieldIcon } from '../../../components/ui/icons'
import useAuth from '../../../hooks/useAuth'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'

/**
 * Landing page for the link in the verification email
 * (e.g. /verify-email/confirm?token=...). Sends the token to the backend.
 */
export default function ConfirmEmailPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const { status: sessionStatus, updateUser } = useAuth()
  const [state, setState] = useState(token ? 'pending' : 'error')
  const [message, setMessage] = useState(
    token ? '' : 'This verification link is missing its code. Request a new email.',
  )

  // Verification tokens are single-use, so send each token only once
  // (React's StrictMode runs effects twice in development).
  const sentToken = useRef(null)

  useEffect(() => {
    if (!token || sentToken.current === token) return
    sentToken.current = token
    authService
      .verifyEmail(token)
      .then((result) => {
        if (result?.user) updateUser(result.user)
        setState('success')
      })
      .catch((error) => {
        setMessage(error.message)
        setState('error')
      })
  }, [token, updateUser])

  const signedIn = sessionStatus === 'authenticated'

  const content = {
    pending: { title: 'Verifying your email…', description: 'This only takes a moment.' },
    success: {
      title: 'Email verified',
      description: 'Your email is confirmed. Verification does not grant access to any organization.',
    },
    error: { title: 'We could not verify your email', description: message },
  }[state]

  return (
    <AuthLayout>
      <AuthCard icon={<ShieldIcon />} eyebrow="Your account · 2 of 3" {...content}>
        <div role="status" className="flex flex-col gap-6">
          {state === 'success' && (
            <Button as={Link} to={signedIn ? ROUTES.profileSetup : ROUTES.signIn}>
              {signedIn ? 'Continue to profile' : 'Sign in to continue'}
            </Button>
          )}
          {state === 'error' && (
            <Button as={Link} to={signedIn ? ROUTES.verifyEmail : ROUTES.signIn}>
              {signedIn ? 'Back to verification' : 'Back to sign in'}
            </Button>
          )}
        </div>
      </AuthCard>
    </AuthLayout>
  )
}
