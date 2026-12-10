export const ROUTES = {
  signUp: '/sign-up',
  signIn: '/sign-in',
  forgotPassword: '/forgot-password',
  resetLinkSent: '/forgot-password/sent',
  resetPassword: '/reset-password',
  passwordUpdated: '/reset-password/done',

  // Account set-up (steps 2 and 3 of 3)
  verifyEmail: '/verify-email',
  confirmEmail: '/verify-email/confirm',
  profileSetup: '/profile-setup',

  // Signed-in landing page: "Account ready / What would you like to do?"
  home: '/',

  // Next phase (organization onboarding) — screens not built yet.
  createOrganization: '/organizations/new',
  joinOrganization: '/organizations/join',
}
