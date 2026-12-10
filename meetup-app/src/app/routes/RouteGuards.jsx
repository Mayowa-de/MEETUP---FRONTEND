import { Navigate, Outlet, useLocation } from 'react-router'
import useAuth from '../../hooks/useAuth'
import { ROUTES } from '../../constants/routes'
import { afterSignInRoute } from './landing'

function SessionCheck() {
  return (
    <div role="status" className="flex min-h-screen items-center justify-center text-sm text-muted">
      Checking your session…
    </div>
  )
}

/**
 * Only for signed-in users; everyone else goes to sign-in.
 * This improves navigation only. The backend still enforces authorization.
 */
export function ProtectedRoute() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <SessionCheck />
  if (status !== 'authenticated') {
    return <Navigate to={ROUTES.signIn} replace state={{ from: location }} />
  }
  return <Outlet />
}

/**
 * Only for signed-out users (sign-in, sign-up); signed-in users are sent
 * to their next step (verify email, the page they were sent away from, or
 * the account home). This also performs the redirect right after sign-in,
 * because it re-renders as soon as the session starts.
 */
export function PublicOnlyRoute() {
  const { status, user } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <SessionCheck />
  if (status === 'authenticated') {
    return <Navigate to={afterSignInRoute(user, location.state?.from)} replace />
  }
  return <Outlet />
}
