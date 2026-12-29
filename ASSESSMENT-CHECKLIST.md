# Assessment checklist

- [x] Reusable `useDebounce` hook.
- [x] Live search runs after a 350 ms pause while typing.
- [x] `AbortController` cancels the previous search when the query changes or the page unmounts.
- [x] `AuthProvider` and `useAuth` context.
- [x] Login, registration, logout, startup session restoration, and `refreshMe`.
- [x] Login and registration pages.
- [x] Header displays sign-in/register or profile/sign-out actions.
- [x] `RequireAuth` protects `/profile` and returns the user to the requested page after login.
- [x] Profile editor uses controlled inputs and submits changes to the API.
- [x] `JoinButton` submits community membership for the signed-in user.

## Before submitting

- [ ] Confirm the backend has the authentication endpoints listed in README.md.
- [ ] Confirm the backend uses an HttpOnly session cookie and credentialed CORS.
- [ ] Set `VITE_API_BASE_URL` if the API is not proxied from `http://localhost:3000`.
- [ ] Run `npm install`, `npm run typecheck`, and `npm run build`.
- [ ] Test registration, sign-in, refresh, profile update, sign-out, search cancellation, and joining a community in the browser.
