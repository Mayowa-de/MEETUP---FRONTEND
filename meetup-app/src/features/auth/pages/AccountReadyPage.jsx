import { Link, Navigate, useNavigate } from 'react-router'
import { landingRouteFor } from '../../../app/routes/landing'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import InfoBox from '../../../components/shared/InfoBox'
import Button from '../../../components/ui/Button'
import useAuth from '../../../hooks/useAuth'
import { ROUTES } from '../../../constants/routes'

/**
 * Signed-in landing page once the account is set up. The organization
 * options link to the next phase; those flows are not built here.
 */
export default function AccountReadyPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate(ROUTES.signIn, { replace: true })
  }

  // Not ready yet: finish verifying the email first.
  if (landingRouteFor(user) !== ROUTES.home) {
    return <Navigate to={landingRouteFor(user)} replace />
  }

  return (
    <AuthLayout>
      <AuthCard
        eyebrow="Account ready"
        title="What would you like to do?"
        description="Your personal account is set up. You do not have organization access yet."
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">Start a new organization</h2>
            <p className="text-sm text-muted">
              Set up your organization, choose its tools and invite your people.
            </p>
            <Button as={Link} to={ROUTES.createOrganization}>
              Create an organization
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">Already an active member?</h2>
            <p className="text-sm text-muted">
              Enter your organization code to locate your existing membership.
              A code does not let you join.
            </p>
            <Button as={Link} to={ROUTES.joinOrganization} variant="secondary">
              Enter organization code
            </Button>
          </div>

          <InfoBox title="Waiting for an invitation?">
            Open the invitation sent to your email address. You will have no
            workspace access until you verify your account and accept it.
          </InfoBox>

          <Button variant="secondary" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}
