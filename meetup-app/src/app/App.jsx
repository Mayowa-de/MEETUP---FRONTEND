import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AuthProvider from './providers/AuthProvider'
import { ProtectedRoute, PublicOnlyRoute } from './routes/RouteGuards'
import SignUpPage from '../features/auth/pages/SignUpPage'
import SignInPage from '../features/auth/pages/SignInPage'
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage'
import ResetLinkSentPage from '../features/auth/pages/ResetLinkSentPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'
import PasswordUpdatedPage from '../features/auth/pages/PasswordUpdatedPage'
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage'
import ConfirmEmailPage from '../features/auth/pages/ConfirmEmailPage'
import ProfileSetupPage from '../features/auth/pages/ProfileSetupPage'
import AccountReadyPage from '../features/auth/pages/AccountReadyPage'
import { ROUTES } from '../constants/routes'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.verifyEmail} element={<VerifyEmailPage />} />
            <Route path={ROUTES.profileSetup} element={<ProfileSetupPage />} />
            <Route path={ROUTES.home} element={<AccountReadyPage />} />
          </Route>

          <Route element={<PublicOnlyRoute />}>
            <Route path={ROUTES.signUp} element={<SignUpPage />} />
            <Route path={ROUTES.signIn} element={<SignInPage />} />
            <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.resetLinkSent} element={<ResetLinkSentPage />} />
          </Route>

          {/* Links opened from email work whether signed in or not. */}
          <Route path={ROUTES.confirmEmail} element={<ConfirmEmailPage />} />
          <Route path={ROUTES.resetPassword} element={<ResetPasswordPage />} />
          <Route path={ROUTES.passwordUpdated} element={<PasswordUpdatedPage />} />

          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
