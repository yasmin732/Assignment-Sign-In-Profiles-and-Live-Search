# Umoja Community Connect — Personalization Assessment

React + TypeScript frontend implementing live community search, cookie-based authentication, profile editing, protected routes and community membership.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp apps/web/.env.example apps/web/.env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build and type-check

```bash
npm run typecheck
npm run build
```

## API contract

The frontend uses `/api` by default. Set `VITE_API_BASE_URL` to your backend origin plus `/api` when the API is hosted separately (for example `https://your-api.example.com/api`). The backend must implement these endpoints and allow credentialed CORS requests from the frontend origin:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Create account `{ name, email, password }` |
| POST | `/auth/login` | Sign in `{ email, password }` |
| POST | `/auth/logout` | End session |
| GET | `/auth/me` | Restore/check current session |
| PATCH | `/users/:id` | Update profile `{ name, bio, location, skills }` |
| GET | `/communities?search=term` | List/search communities |
| GET | `/communities/:id` | Get community details |
| POST | `/communities/:id/members` | Join `{ userId }` |

Authentication is designed for a server-managed secure, HttpOnly cookie. Requests use `credentials: 'include'`. Do not store passwords or session tokens in localStorage. In production, configure cookies with `HttpOnly`, `Secure`, and an appropriate `SameSite` policy, and configure CORS with the exact frontend origin and credentials enabled.

## Assessment features

1. `src/core/hooks/useDebounce.ts`: reusable debounced value hook.
2. `CommunitiesPage.tsx`: requests results after typing pauses; each effect owns an `AbortController` and aborts obsolete requests on query change/unmount.
3. `AuthProvider.tsx` and `useAuth.ts`: register, login, logout, startup session restore and `refreshMe`.
4. `LoginPage.tsx`, `RegisterPage.tsx`, and `AppShell.tsx`: authentication screens and header controls.
5. `RequireAuth.tsx` and `ProfilePage.tsx`: protected route and controlled profile editor.
6. `JoinButton.tsx` on `CommunityPage.tsx`: authenticated community membership action.

## Important integration note

This ZIP contains the frontend. It cannot create a working authenticated session unless the backend implements the API contract above. The earlier MongoDB API starter described in the project files explicitly did not include password authentication or sign-in routes; those backend routes and secure session handling must be added/deployed separately. Verify the API response shapes and route names against your actual backend before submission.
