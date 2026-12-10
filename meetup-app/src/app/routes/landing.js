import { ROUTES } from '../../constants/routes'

/**
 * Where a signed-in user should land: accounts that still need to verify
 * their email go to step 2; everyone else goes to the account home.
 */
export function landingRouteFor(user) {
  if (user && user.emailVerified === false) return ROUTES.verifyEmail
  return ROUTES.home
}

/**
 * Where to go right after signing in. `from` is the location a protected
 * route sent the user away from; return them there unless they still have
 * to verify their email.
 */
export function afterSignInRoute(user, from) {
  const landing = landingRouteFor(user)
  if (landing !== ROUTES.home || !from?.pathname) return landing
  return `${from.pathname}${from.search ?? ''}`
}
