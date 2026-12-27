# Authentication Security Review

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|-------------|------------|
| 1 | 🔴 CRITICAL | [authController.js](backend/controllers/authController.js) | 31-36 | `expiresIn: "10"` does not represent a usable 10-minute or 10-hour session; a short numeric string is interpreted as milliseconds, causing immediate JWT expiration. | 9/10 |
| 2 | 🟠 HIGH | [authController.js](backend/controllers/authController.js) | 6-43 | The login endpoint has no rate limiting, lockout, or brute-force protection, allowing unlimited password guesses. | 9/10 |
| 3 | 🟡 MEDIUM | [LoginForm.jsx](frontend/src/components/LoginForm.jsx) | 20-26 | The JWT is stored in `localStorage`, making it accessible to JavaScript and any script introduced by an XSS vulnerability. | 9/10 |
| 4 | 🟡 MEDIUM | [authController.js](backend/controllers/authController.js) | 31-36 | Logout is browser-only and there is no server-side JWT denylist or session identifier, so a stolen token remains valid until it expires. | 10/10 |
| 5 | 🟡 MEDIUM | [appError.js](backend/utils/appError.js) | 7-21 | The global error handler exposes raw exception messages to API clients, potentially revealing internal database or server details. | 8/10 |

## Positive Controls

- JWT signatures are verified before protected routes are executed.
- Protected sales routes use `verifyToken` followed by `verifyAdmin`.
- Authorization reloads the current user and role from MongoDB instead of trusting a role claim.
- Password comparison uses `bcrypt.compare`.
- Login and invalid-token responses use generic authentication failures.

## Recommended Fixes

1. Set an explicit JWT lifetime, such as `expiresIn: "15m"` or `expiresIn: "1h"`.
2. Add login rate limiting and monitor repeated failures.
3. Prefer an HTTP-only, secure, SameSite cookie for the token, or use short-lived access tokens with refresh-token rotation.
4. Add server-side logout/revocation using a session/JTI denylist or rotating refresh sessions.
5. Return a generic response for internal server errors and log detailed exceptions only on the server.
