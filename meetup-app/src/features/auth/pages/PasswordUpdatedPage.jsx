import { Link } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import Button from '../../../components/ui/Button'
import { CheckIcon } from '../../../components/ui/icons'
import { ROUTES } from '../../../constants/routes'

// NOTE: copy follows the pattern of the other recovery screens; check it
// against the Figma "Password updated" frame (node 4:5101).
export default function PasswordUpdatedPage() {
  return (
    <AuthLayout>
      <AuthCard
        icon={<CheckIcon className="size-5" />}
        eyebrow="Account recovery"
        title="Password updated"
        description="Your password has been changed. Sign in with your new password to continue."
      >
        <Button as={Link} to={ROUTES.signIn} replace>
          Sign in
        </Button>
      </AuthCard>
    </AuthLayout>
  )
}
