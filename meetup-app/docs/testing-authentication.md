# Testing the authentication flow (FE-AUTH-06)

This guide covers the repeatable checks for the personal-account journey:
sign up → verify email → profile setup → account ready, sign in / session /
sign out, and forgot / reset password.

No new dependencies were added. Unit tests use Node's built-in test runner
(`node:test`, Node 22.15+). A browser test tool such as Vitest or Playwright
should be discussed with the frontend lead before it is added.

## 1. Automated checks

```bash
npm test        # unit tests in tests/
npm run lint
npm run build
```

| File | What it covers |
|---|---|
| `tests/validation.test.js` | Every form's client-side rules: empty fields, malformed and very long emails, the 12-character letters-and-numbers password rule, password confirmation |
| `tests/routing.test.js` | Where a signed-in user lands (unverified → verify email, otherwise account home) and mapping API field errors onto form fields |
| `tests/authService.test.js` | API calls with a fake `fetch`: cookies always sent, token kept in memory, network failure (status 0), API error shape, non-JSON errors, expired session (401), sign-out clears the token even if the server call fails, verify email, profile update, forgot password never reveals whether an account exists (404 treated as success) but still reports rate limits, reset password, expired reset link |

Screen and route behaviour (pending text, redirects, focus) is checked by hand
with the steps below until a browser test tool is approved.

## 2. Running against an API

Copy `.env.example` to `.env` and point `VITE_API_BASE_URL` at the API.

**Real backend (local or staging):** set `VITE_API_BASE_URL` to its `/api/v1`
URL. The backend must allow the frontend origin with credentials (CORS).
Do not commit `.env` or put real passwords in this document.

**Local mock** (when the backend is not ready):

```bash
npm run mock-api   # http://localhost:5000/api/v1, allows http://localhost:5173
npm run dev        # in a second terminal
```

`MOCK_PORT` and `MOCK_ORIGIN` change the port and the allowed frontend origin.
The mock keeps data in memory; restarting it resets everything.

### Mock test data

All values below exist only inside the mock.

| Input | Behaviour |
|---|---|
| `alex@northstar.org` / `StrongPass1234` | Verified account that already exists (sign in; sign up → "Email already exists") |
| Any new email on sign up | Creates an **unverified** account and signs it in |
| `/verify-email/confirm?token=token-for-<email>` | Verifies that new account (the "email link") |
| `/verify-email/confirm?token=good-token` | Verifies `alex@northstar.org` |
| Any other verify token | "We could not verify your email" |
| Forgot password with `ratelimited@northstar.org` | 429 "Too many requests" |
| Forgot password with an existing email | Creates reset token `reset-for-<email>` |
| `/reset-password?token=reset-for-<email>` | Valid, single-use reset link |
| `/reset-password?token=server-error` | 500 server error |
| Any other reset token, or a used one | "This reset link is not valid" |
| A new password containing the word "password" | Server-side field error on the password |

## 3. Manual end-to-end checklist

Run at desktop (1440px), tablet (768px) and mobile (375px). Attach a
screenshot of each size to the PR.

**Register → verify → profile → account ready**
- [ ] Empty sign-up shows an error under each field and focus moves to the first one.
- [ ] Existing email shows "Email already exists" under the email field.
- [ ] New email → "Creating account…" → Verify your email (step 2 of 3).
- [ ] "I have verified my email" before verifying shows the not-confirmed alert.
- [ ] Resend shows "We sent a new verification email."
- [ ] A bad verification link shows the error state; a good one shows "Email verified".
- [ ] Profile setup is pre-filled with the name and verified email; an empty name shows an error; Save → account ready.
- [ ] Account ready shows Create an organization, Enter organization code and the invitation note (these link to next-phase routes).

**Sign in → current user → sign out**
- [ ] Empty fields show field errors; a wrong password shows one generic alert.
- [ ] Sign in → account ready (unverified accounts → verify email).
- [ ] Reload keeps the session ("Checking your session…" then the same page).
- [ ] Signed-out users opening `/` or `/profile-setup` go to sign in, then back after signing in.
- [ ] Signed-in users opening `/sign-in` or `/sign-up` go to their next step.
- [ ] Sign out → sign in; protected pages now redirect.

**Forgot / reset password**
- [ ] Existing and unknown emails show the same "If an account exists…" message.
- [ ] Rate limit or server failure shows an alert and stays on the form.
- [ ] Resend shows "If an account exists, we sent another reset link."
- [ ] Missing, invalid, expired or reused reset links show "This reset link is not valid".
- [ ] Mismatched passwords show "Passwords do not match."; a server-rejected password shows its message under the field.
- [ ] Valid reset → Password updated; the new password signs in and the old one does not.
- [ ] With the API stopped, any form shows "Unable to reach the server…".

**Layout**
- [ ] No horizontal scrolling at any size, including a 100-character email on "Reset link sent", verify email and profile setup.
- [ ] Validation messages wrap inside the card.
- [ ] The navy side panel shows from 1024px up and is hidden below.

**Accessibility**
- [ ] Tab reaches every field, link and button in visual order, each with a visible blue focus ring.
- [ ] Every field has a visible label; errors are linked to their field (`aria-describedby`, `aria-invalid`).
- [ ] Form errors are announced (`role="alert"`); success and progress messages use `role="status"`.
- [ ] Each page has one `h1`; decorative icons are hidden from screen readers.
- [ ] Buttons show pending text ("Signing in…", "Sending…") and are disabled while waiting.

## 4. Last run

Run on 2026-12-10 against the local mock (backend not yet available):

- `npm test`: 31 passed. `npm run lint` and `npm run build`: pass.
- All 12 screens checked at 375px, 768px and 1440px: no horizontal scrolling.
- Found and fixed:
  - A long email on "Reset link sent" pushed the card wider than a phone screen.
  - After signing in, users went to the account home instead of back to the
    protected page they had asked for.
- Labels, error wiring, headings, icons and keyboard focus checked on every screen: no issues.
- Every item in the end-to-end checklist passed against the mock.

**Still to do with the backend team:** repeat section 3 against the real API
once BE-AUTH-01 to 05 are ready, and confirm the provisional endpoints
(`/auth/verify-email`, `/auth/verify-email/resend`, `PATCH /users/me`,
`/auth/forgot-password`, `/auth/reset-password`), the `emailVerified` field on
the user, and the status codes used for expired reset links (the frontend
treats 400, 404 and 410 as "link not valid").
