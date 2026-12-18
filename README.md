# my-app

React frontend for several demos (members-only, photo sharing, stocks, meal tracker). API calls go to a Cloudflare Worker backend (`noisy-cell-af94`).

## Quick setup

1. Start the Worker locally (from the Worker repo):

   ```bash
   npx wrangler dev
   ```

   Default base URL: `http://127.0.0.1:8787`

2. Configure this app’s `.env`:

   ```bash
   REACT_APP_API=http://127.0.0.1:8787
   ```

3. Start the React app:

   ```bash
   npm start
   ```

   App runs on `http://localhost:3000` (CORS on the Worker allows this origin).

4. Sign in / sign up with Firebase Auth. Protected pages send the Firebase ID token as `AuthToken`.

Seed users (optional) are created from the Worker repo with `npm run seed` while the Worker is running.

## Auth (frontend → API)

| Header | When |
|--------|------|
| `AuthToken: <Firebase ID token>` | Most members-only, photo-sharing, and stock routes |
| (none) | Public routes such as listing all groups, Unsplash search, photo file URLs, and meal-tracker |

Helpers in `src/common/hooks/data/`:

- `useProtectedResource` — GET with `AuthToken`
- `postWithCredentials` — POST JSON with `AuthToken`
- `uploadFile` — multipart upload with `AuthToken`
- `deleteWithCredentials` — DELETE with `AuthToken`

Sign-up flow: create Firebase user → `POST /members-only/users` with `{ fullName }` → navigate to members-only.

## API endpoints used by this app

Base URL = `process.env.REACT_APP_API`. Paths below are relative to that.

**Auth** = send `AuthToken`. **Public** = no token.

### Images

| Method | Path | Auth | Notes |
|--------|------|------|-------|
| `POST` | `/images` | Public | Body: `{ "query": "…" }` |

### Members-only

| Method | Path | Auth |
|--------|------|------|
| `POST` | `/members-only/users` | Auth |
| `GET` | `/members-only/groups` | Public |
| `POST` | `/members-only/groups` | Auth |
| `GET` | `/members-only/groups/:id` | Auth |
| `GET` | `/members-only/groups/:id/messages` | Auth |
| `POST` | `/members-only/groups/:id/messages` | Auth |
| `GET` | `/members-only/groups/:id/requests` | Public |
| `POST` | `/members-only/groups/:id/requests` | Auth |
| `POST` | `/members-only/groups/:id/requests/:requestId/accept` | Auth |
| `POST` | `/members-only/groups/:id/requests/:requestId/reject` | Auth |
| `POST` | `/members-only/cancel/request` | Auth |
| `GET` | `/members-only/users/:uid/groups` | Auth |

### Photo sharing

| Method | Path | Auth |
|--------|------|------|
| `GET` | `/photo-sharing/my-photos` | Auth |
| `GET` | `/photo-sharing/shared` | Auth |
| `GET` | `/photo-sharing/users` | Auth |
| `GET` | `/photo-sharing/photos/:id` | Auth |
| `DELETE` | `/photo-sharing/photos/:id` | Auth |
| `POST` | `/photo-sharing/photos/:id/shared-with` | Auth |
| `POST` | `/photo-sharing/upload` | Auth (multipart: `title`, `file`) |
| `GET` | `/photo-sharing/:filename` | Public (image `src` URLs) |

### Stocks

| Method | Path | Auth |
|--------|------|------|
| `GET` | `/stock-trading/user-info` | Auth |
| `GET` | `/stock-trading/stock-history` | Auth |
| `POST` | `/stock-trading/symbol` | Auth |
| `POST` | `/stock-trading/refresh` | Auth |
| `POST` | `/stock-trading/stocks/buy` | Auth |
| `POST` | `/stock-trading/stocks/sell` | Auth |

### Meal tracker

| Method | Path | Auth |
|--------|------|------|
| `GET` | `/meal-tracker/meals` | Public |
| `POST` | `/meal-tracker/meals` | Public |
| `DELETE` | `/meal-tracker/meals/:id` | Public |
| `GET` | `/meal-tracker/ingredients` | Public |
| `POST` | `/meal-tracker/ingredients` | Public |
| `DELETE` | `/meal-tracker/ingredients/:name` | Public |
| `GET` | `/meal-tracker/recipes?search=` | Public |
| `GET` | `/meal-tracker/shopping-list` | Public |

## App routes (UI)

| Path | Feature |
|------|---------|
| `/sign-in`, `/sign-up` | Firebase auth |
| `/members-only`, `/members-only/groups/:id` | Groups |
| `/photo-sharing`, `/photo-sharing/upload-photo`, `/photo-sharing/photos/:id` | Photos |
| `/stocks` | Stock trading (signed-in) |
| `/meal-tracker`, `/meal-tracker/add-ingredient`, `/meal-tracker/recipes`, `/meal-tracker/shopping-list` | Meal tracker |

Full Worker details (secrets, seed, cron) live in the Worker repo’s README—not in this public frontend repo.
