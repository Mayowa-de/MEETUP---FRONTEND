Contributing to Meetup — Frontend

Welcome to the Meetup frontend repository.

Meetup is an organizational collaboration and meeting management platform designed to help businesses, churches, schools, communities, and teams organize their activities, manage meetings, collaborate, and turn discussions into actionable results.

This document establishes the engineering standards, contribution guidelines, and collaboration workflow for everyone contributing to the frontend application.

All contributors are expected to follow these guidelines.

1. Project Overview

The Meetup frontend is responsible for delivering the user-facing experience across the platform.

Our product experience is built around the following workflow:

People → Meetings → Discussions → Decisions → Responsibilities → Follow-ups → Results.

The frontend must support a responsive, accessible, consistent, and intuitive experience across supported devices.

Core frontend responsibilities

- User registration, authentication, and account management.
- Organization creation and onboarding.
- Joining organizations through invitations or organization codes.
- Organization workspaces and dashboards.
- Member, department, and team management.
- Meeting management and participation.
- Follow-up tasks and responsibilities.
- Communication and shared resources.
- Administrative interfaces and platform functionality as these phases are introduced.

2. Technology Stack

The frontend application uses the following technologies:

- React.js — UI development.
- TypeScript — Type safety.
- Tailwind CSS — Styling and responsive design.
- Framer Motion — UI animations where appropriate.
- React Router — Application navigation and routing.
- Git and GitHub — Version control and collaboration.

Contributors must follow the existing dependencies and architectural decisions of the repository. Do not introduce additional libraries without discussing the need with the frontend lead.

3. Repository Structure

Meetup follows a feature-oriented frontend architecture.

The proposed organization is:

Meetup-frontend/
meetup-app/
├──docs/
├──e2e/
├──node_modules/
├── public/
├── src/
│   ├── app/
│   │   ├── routes/
│   │   ├── App.jsx 
│   │   └── providers/
│   ├── assets/
│   ├── constants/
│   ├── components/
│   │   ├── ui/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   └── onboarding/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── services/
│   ├── store/
│   ├── styles/
│   ├── utils/
│   └── main.jsx
├── tests/
├── .env.example
├── package.json
└── README.md

The existing repository structure takes precedence. New folders or architectural changes must be discussed with the frontend lead before implementation.

Architectural guidelines

- Organize code around product features.
- Keep reusable components inside shared component directories.
- Keep feature-specific components within their respective features.
- Separate API communication from UI components.
- Reuse existing hooks and utilities where appropriate.
- Avoid unnecessary duplication.
- Keep components focused on a clear responsibility.

4. Branching Strategy

The production branch is:

"master"

The integration branch is:

"development"

All normal feature development must follow this workflow:

master
   |
development
   |
feature/feature-name

Branch naming conventions

Use the following prefixes:

Prefix| Purpose
feature/| New functionality
fix/| Bug fixes
hotfix/| Urgent production fixes
refactor/| Code restructuring
docs/| Documentation
test/| Test-related changes
chore/| Maintenance

Examples:

feature/authentication
feature/organization-onboarding
feature/meeting-dashboard
fix/login-validation
refactor/shared-components
docs/frontend-setup

Always create feature branches from the latest "development" branch.

Do not work directly on "master" or "development".

5. Pull Request Guidelines

All contributions must be submitted through Pull Requests.

Required workflow

1. Update your local development branch.
2. Create a feature branch.
3. Implement the assigned functionality.
4. Test your changes locally.
5. Commit and push your changes.
6. Open a Pull Request targeting "development".
7. Request review from the appropriate reviewer.
8. Address requested changes.
9. Merge only after approval and required checks pass.

Pull Request requirements

Every Pull Request must include:

- A clear title.
- Description of the changes.
- The feature or issue being addressed.
- Screenshots or recordings for significant UI changes.
- Testing performed.
- Any relevant API or design dependencies.

Do not merge your own Pull Request without the required independent review.

6. Commit Message Convention

Meetup uses Conventional Commits.

Format:

type(scope): description

Examples:

feat(auth): implement user registration interface
feat(onboarding): add organization selection
fix(dashboard): correct workspace navigation
refactor(components): improve reusable button component
style(meetings): adjust responsive layout
docs(readme): update installation instructions
test(auth): add login component tests
chore(deps): update dependencies

Use clear, descriptive commit messages.

7. API Integration Guidelines

The backend and frontend repositories are maintained independently.

The official API contract is documented using OpenAPI.

Frontend developers must:

- Refer to the approved OpenAPI specification before integrating endpoints.
- Follow documented request and response structures.
- Use the correct HTTP methods and endpoint paths.
- Respect authentication and authorization requirements.
- Handle loading, success, empty, and error states.
- Avoid hardcoding API response assumptions.
- Coordinate with the backend lead when an API change is required.

API integration principles

- Keep API communication inside the appropriate service modules.
- Avoid making unnecessary API calls directly inside reusable UI components.
- Handle authentication tokens securely.
- Do not expose secret keys or sensitive credentials in frontend code.
- Use environment variables for configurable API base URLs.
- Never assume that hiding a UI element provides backend authorization.

Working before the backend endpoint is ready

Frontend developers may use mock data or mock API responses to develop interfaces independently.

Mock responses must follow the approved OpenAPI contract.

Do not treat mock data as production data.

8. UI/UX and Design Standards

All frontend implementations must align with the approved Meetup design system and Figma specifications.

Contributors must ensure:

- Responsive layouts across supported screen sizes.
- Consistent spacing, typography, and colors.
- Reusable UI components.
- Accessible navigation and interactive elements.
- Clear loading and error feedback.
- Appropriate form validation.
- Consistent visual behaviour across organization workspaces.

Avoid introducing unrelated visual styles or unnecessary animations.

9. Multi-Organization Architecture

Meetup supports multiple organizations within the same platform.

Frontend developers must respect organization boundaries throughout the application.

- Organization-specific information must be displayed only within the appropriate organization context.
- Organization switching must update the active workspace context.
- User permissions must determine which actions are available in the interface.
- Do not assume that every user has the same organizational role.
- Never rely on frontend checks as the only security mechanism.

The backend remains responsible for enforcing authorization and data isolation.

10. Testing and Code Quality

Before submitting a Pull Request:

- Run the available linting checks.
- Run relevant component and integration tests.
- Verify responsive layouts.
- Test navigation and user interactions.
- Check API integration and error handling.
- Ensure the production build succeeds.

Use the scripts already defined in "package.json".

Do not introduce untested functionality into the integration branch.

11. Environment Variables and Security

Never commit:

- API secrets.
- Authentication credentials.
- Private keys.
- Production environment files.
- Sensitive user information.

Use ".env.example" to document the required environment variables without exposing actual values.

Do not commit your local ".env" file.

12. Code Review Expectations

Reviewers should check:

- Correctness and maintainability.
- Component reusability.
- Accessibility and responsiveness.
- API contract compliance.
- Security implications.
- Unnecessary dependencies.
- Testing coverage.

Review feedback must be constructive and technically justified.

13. Collaboration with the Backend Team

Frontend and backend developers must coordinate around the shared API contract.

When an API requirement changes:

1. Discuss the proposed change with both technical leads.
2. Update the OpenAPI specification.
3. Review and agree on the new contract.
4. Update the frontend integration.
5. Update the backend implementation.
6. Test the integration before release.

Do not independently change API expectations without communicating with the backend team.

14. Release and Production Guidelines

The "master" branch represents production-ready code.

Changes must pass the required review and automated checks before being merged into production.

Production deployments must follow the project's approved release process.

15. General Engineering Principles

Every contributor is expected to:

- Write readable and maintainable code.
- Respect the existing architecture.
- Communicate blockers early.
- Avoid unnecessary complexity.
- Document important architectural decisions.
- Protect user data and organizational information.
- Take responsibility for the quality of their contributions.
- Collaborate respectfully with other developers.

Our engineering principle: Build for clarity, maintainability, scalability, and a consistent user experience.

By contributing to Meetup, you agree to follow these guidelines.