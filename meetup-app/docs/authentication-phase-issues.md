# Meetup Authentication Phase — Frontend GitHub Issues

**Status:** Published GitHub issue set for Phase 1  
**Repository:** [MEETUP---FRONTEND](https://github.com/Mayowa-de/MEETUP---FRONTEND)  
**Application:** `meetup-app/` (React 19 + Vite; current source is JavaScript/JSX)  
**Integration target:** `development`  
**Design reference:** [Figma authentication frames](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-180&p=f)  
**Backend contract:** [MEETUP---BACKEND OpenAPI](https://github.com/Mayowa-de/MEETUP---BACKEND/blob/development/docs/openapi.yaml)

**Published issues:** [FE-AUTH-01](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/1) · [FE-AUTH-02](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/2) · [FE-AUTH-03](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/3) · [FE-AUTH-04](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/4) · [FE-AUTH-05](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/5) · [FE-AUTH-06](https://github.com/Mayowa-de/MEETUP---FRONTEND/issues/6)

All six issues carry the existing `enhancement` label. The phase, team, and issue-type labels in each issue body are suggestions for custom labels if the maintainers add them.

The Figma file includes a design system and detailed authentication/account screens, but no embedded Figma Spec/PRD block was present on its only page. Use the linked frames below as the design source. The Figma foundations specify Inter typography, a 4px spacing base, primary blue `#2563EB`, deep navy `#10213A`, canvas `#F6F8FB`, white surfaces, and status colors `#18704A` / `#B42335`.

## Phase goal and boundaries

Deliver the responsive personal-account journey: **Create account (step 1 of 3) → verify email (2 of 3) → profile setup (3 of 3) → account ready**, plus sign-in/session/logout and forgot/reset password. At “Account ready,” the design links onward to create an organization, enter an organization code, or wait for an invitation. Build the account-ready screen and route hooks only; organization setup, code checks, invitation acceptance, membership, and workspace access are the next phase.

The Figma designs show desktop, tablet, and mobile versions. Use the exact frames:

- [Sign up — desktop](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-180&p=f), [tablet](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-912&p=f), [mobile](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-1458&p=f)
- [Sign in — desktop](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-184&p=f), [tablet](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-916&p=f), [mobile](https://www.figma.com/design/LVGn3qtWsJaWPHAtXuTnWd/MEETUP-PROJECT?node-id=4-1462&p=f)
- Recovery screens: forgot password `4:188 / 4:920 / 4:1466`; reset-link sent `4:192 / 4:924 / 4:1470`; reset password `4:5047 / 4:5165 / 4:5239`; password updated `4:5101 / 4:5197 / 4:5271`.
- Account steps: verify email `27:1576 / 27:1711 / 27:1847`; profile setup `27:1578 / 27:1713 / 27:1849`; account next steps `27:1580 / 27:1715 / 27:1851`.

## GitHub team workflow

1. Use the published issues below. They carry the existing `enhancement` label; apply phase, team, type, or priority labels if those labels are configured in the repository.
2. Assign one owner per issue. Branch from latest `development` using `feature/auth-...`, `style/auth-...`, or `test/auth-...`.
3. Work in dependency order: **FE-AUTH-01 + FE-AUTH-02 → FE-AUTH-03 / FE-AUTH-04 / FE-AUTH-05 → FE-AUTH-06**. UI work may use mocks matching the approved contract while backend endpoints are in progress.
4. Target every PR at `development`, link its issue with `Closes #<issue-number>`, include tests and desktop/tablet/mobile screenshots for UI changes, and request independent review.
5. Backend owns the API contract. FE-AUTH-03–05 must follow BE-AUTH-01 and the final OpenAPI payloads; raise contract changes in the paired backend issue.
6. Frontend/backend leads verify register → verify → profile → sign-in → current-user → logout, plus reset-password, after FE-AUTH-06 and the paired backend checks are ready.

## FE-AUTH-01 — Build responsive sign-up and account-completion screens

**Labels:** `phase:authentication`, `team:frontend`, `type:feature`  
**Depends on:** Figma frame review; backend field contract from BE-AUTH-01

### Description

As a new user, I want to create and secure a personal Meetup account and finish my profile so I can reach the account-ready state.

### Scope

- Replace the Vite starter UI with the Figma sign-up screen (step 1 of 3), email-verification screen (2 of 3), profile setup (3 of 3), and account-ready screen.
- Match desktop, tablet, and mobile frames. Use the approved Meetup type, color, and spacing foundations; reuse shared fields/buttons within the current app structure.
- Sign-up fields: full name, email, password. Show the Figma password rule (at least 12 characters with a mix of letters and numbers), terms copy/link, and sign-in route.
- Verification screen includes verify/resend actions and the “email verification does not grant organization access” message.
- Profile setup includes avatar upload affordance (pending BE-AUTH-01 scope confirmation), name, verified email, job title, and timezone. Account-ready options link to future organization paths without implementing those flows.
- Include visible focus, semantic labels, field-level errors, pending/success states, and accessible status feedback.

### Acceptance criteria

- [ ] Screens match linked Figma frames at desktop, tablet, and mobile breakpoints.
- [ ] Account creation → verification → profile setup → account-ready state is represented in the UI.
- [ ] Password guidance matches the designed 12-character, letters-and-numbers rule.
- [ ] User can navigate between sign-up and sign-in; the account-ready screen exposes the designed next-step choices without implementing organization onboarding.
- [ ] Keyboard and assistive-technology users can identify inputs, errors, and action status.
- [ ] PR includes screenshots at all three viewport classes and passes existing lint/build checks.

## FE-AUTH-02 — Build responsive sign-in and password-recovery screens

**Labels:** `phase:authentication`, `team:frontend`, `type:feature`  
**Depends on:** Figma frame review

### Description

As a returning user, I want to sign in or recover my password through clear, responsive screens that match Meetup's approved design.

### Scope

- Implement Figma sign-in, forgot-password, reset-link-sent, reset-password, and password-updated screens for desktop/tablet/mobile.
- Show email and password fields, password visibility behavior where specified by the shared field component, and a forgot-password route.
- Reset-link-sent screen uses non-enumerating copy (“if an account exists”), describes the single-use link and 30-minute expiry, and includes resend/back-to-sign-in actions.
- Reset-password screen has new-password and confirmation fields, policy help, mismatch/invalid/expired-link errors, and a completion state.

### Acceptance criteria

- [ ] All five screens follow their linked Figma frames across the three viewport classes.
- [ ] Recovery confirmation does not reveal whether an account exists.
- [ ] Reset UI communicates a 30-minute, single-use reset link and enforces matching passwords client-side.
- [ ] Loading, validation, expired-link, server-error, and success states are accessible and clear.
- [ ] PR includes desktop/tablet/mobile screenshots and passes existing lint/build checks.

## FE-AUTH-03 — Integrate registration, verification, and profile setup APIs

**Labels:** `phase:authentication`, `team:frontend`, `type:feature`  
**Depends on:** FE-AUTH-01, BE-AUTH-01, BE-AUTH-02, BE-AUTH-03

### Description

As a new user, I want the account screens to create my account, verify my email, and save my personal profile using the documented backend API.

### Scope

- Create an auth service/API layer separate from presentational components, with API base URL configured through a documented environment variable.
- Integrate registration, verify/resend verification, and profile setup endpoints using the final OpenAPI contract.
- Map backend validation and duplicate-email errors to the correct fields/form; disable repeat submissions while pending.
- Support the agreed avatar upload behavior, or hide the upload affordance if BE-AUTH-01 excludes uploads.
- Navigate to the designed next step only after the backend confirms each step. Do not treat email verification as organization authorization.

### Acceptance criteria

- [ ] Requests and responses match the final OpenAPI schemas.
- [ ] Validation, duplicate account, network, verification, and profile-save failures render actionable feedback.
- [ ] Session behavior and step transitions follow backend responses; no API success is inferred locally.
- [ ] No password, token, or private API value is logged or placed in a URL.
- [ ] Service and flow behavior has automated coverage.

## FE-AUTH-04 — Integrate sign-in, session restoration, current user, and logout

**Labels:** `phase:authentication`, `team:frontend`, `type:feature`  
**Depends on:** FE-AUTH-02, BE-AUTH-01, BE-AUTH-04

### Description

As a returning user, I want to establish and restore my session, access my own account state, and sign out so the app responds consistently to authentication.

### Scope

- Integrate sign-in, current-user, and logout operations in the shared auth service/provider.
- Follow the backend-approved cookie/token transport and storage policy; do not invent localStorage persistence.
- Restore the current user on app load and handle invalid/expired sessions by returning to the signed-out state.
- Add the agreed signed-in/signed-out route handling. Client route guards improve navigation but do not replace backend authorization.
- Logout calls the API, clears client auth state, and routes to sign-in.

### Acceptance criteria

- [ ] Successful sign-in establishes the approved session and reaches the agreed post-login route.
- [ ] Invalid credentials produce the generic backend error without revealing account existence.
- [ ] Session restoration and expiration match the backend contract.
- [ ] Logout clears client state and subsequent protected navigation returns to signed-out state.
- [ ] Automated coverage exercises provider state, current-user failure, and logout.

## FE-AUTH-05 — Integrate forgot-password and password-reset APIs

**Labels:** `phase:authentication`, `team:frontend`, `type:feature`  
**Depends on:** FE-AUTH-02, BE-AUTH-01, BE-AUTH-05

### Description

As a user who cannot sign in, I want to request a reset link and set a new password using the secure recovery flow.

### Scope

- Integrate forgot-password request, resend, and reset-token submission using the approved endpoints.
- Preserve non-enumerating feedback regardless of account existence.
- Handle invalid, expired, reused-token, password-policy, and server failures; show the Figma password-updated confirmation on success.
- Route back to sign-in after reset. Do not imply that password reset grants or changes organization access.

### Acceptance criteria

- [ ] UI sends the documented request bodies and handles all documented responses.
- [ ] User receives the same request confirmation irrespective of account existence.
- [ ] Expired, invalid, or already-used links show recovery guidance rather than a false success.
- [ ] Successful reset follows the backend's session policy and routes to sign-in.
- [ ] Automated coverage exercises request, reset, and error handling.

## FE-AUTH-06 — Verify authentication accessibility, responsive behavior, and end-to-end flow

**Labels:** `phase:authentication`, `team:frontend`, `type:test`  
**Depends on:** FE-AUTH-01–05

### Description

As the delivery team, we need repeatable checks that the whole account flow matches Figma and works against the backend contract.

### Scope

- Cover screen/form states, service behavior, route/session transitions, and password recovery with the repository's available test setup.
- Verify layouts at desktop, tablet, and mobile sizes, including long email addresses and validation messages.
- Complete the end-to-end flow against the agreed local/staging API and record the environment/setup steps without secrets.
- Confirm the existing React/Vite implementation remains dependency-light; discuss new libraries with the frontend lead before adding them.

### Acceptance criteria

- [ ] Register → verify → profile setup → account-ready is verified with backend responses.
- [ ] Sign-in → current user → logout and forgot/reset-password are verified against the approved API.
- [ ] Tests cover pending, success, validation, backend/network failure, expired link/session, and sign-out states.
- [ ] Keyboard navigation, focus visibility, labels, and error/status announcements are checked.
- [ ] Desktop/tablet/mobile screenshots are attached to the PR; `npm run lint` and `npm run build` pass.

## Definition of done

- All six issues close through reviewed PRs into `development`.
- Auth screens match the named Figma frames and responsive variants.
- API behavior follows the backend OpenAPI contract.
- Organization creation, organization-code lookup, invitation acceptance, and workspace authorization remain a separately planned next phase.
