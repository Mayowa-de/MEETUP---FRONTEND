import { useState } from 'react'
import { useNavigate } from 'react-router'
import AuthLayout from '../../../layouts/AuthLayout'
import AuthCard from '../../../components/shared/AuthCard'
import FormAlert from '../../../components/shared/FormAlert'
import Button from '../../../components/ui/Button'
import SelectField from '../../../components/ui/SelectField'
import TextField from '../../../components/ui/TextField'
import useAuth from '../../../hooks/useAuth'
import useFormFields from '../../../hooks/useFormFields'
import { ROUTES } from '../../../constants/routes'
import * as authService from '../../../services/authService'
import { toFieldErrors } from '../fieldErrors'
import { validateProfile } from '../validation'

const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
const timezones = Intl.supportedValuesOf?.('timeZone') ?? [browserTimezone]

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

/** Step 3 of 3: personal profile. */
export default function ProfileSetupPage() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const { values, errors, showErrors, handleChange, check } = useFormFields(
    {
      fullName: user?.name ?? '',
      jobTitle: user?.jobTitle ?? '',
      timezone: user?.timezone ?? browserTimezone,
    },
    validateProfile,
  )
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!check()) return

    setPending(true)
    try {
      const savedUser = await authService.updateProfile({
        name: values.fullName.trim(),
        jobTitle: values.jobTitle.trim(),
        timezone: values.timezone,
      })
      updateUser(savedUser)
      navigate(ROUTES.home, { replace: true })
    } catch (error) {
      const fieldErrors = toFieldErrors(error.errors, { name: 'fullName' })
      showErrors(fieldErrors)
      if (Object.keys(fieldErrors).length === 0) setFormError(error.message)
      setPending(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard
        eyebrow="Your account · 3 of 3"
        title="Make it yours"
        description="Add the details your teammates will recognize."
      >
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FormAlert>{formError}</FormAlert>

          {/* Avatar upload is pending backend scope (BE-AUTH-01), so only
              initials are shown and the "Change profile photo" button is hidden. */}
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center self-center rounded-full bg-primary/10 text-lg font-semibold text-primary"
          >
            {initials(values.fullName) || '?'}
          </div>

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
            value={user?.email ?? ''}
            readOnly
            hint={user?.emailVerified ? 'Verified email' : undefined}
            className="h-10 w-full rounded-md border border-border bg-canvas px-3 text-sm text-muted"
          />
          <TextField
            label="Job title"
            name="jobTitle"
            autoComplete="organization-title"
            value={values.jobTitle}
            onChange={handleChange}
            error={errors.jobTitle}
          />
          <SelectField
            label="Timezone"
            name="timezone"
            value={values.timezone}
            onChange={handleChange}
            options={timezones}
            error={errors.timezone}
          />

          <Button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? 'Saving…' : 'Save and continue'}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
