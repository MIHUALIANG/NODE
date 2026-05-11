# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Backend (Express, port 3000)
cd server && npm start          # start server (node app.js)

# Frontend (Vite dev server, port 5173)
cd client && npm run dev        # dev server with HMR
cd client && npm run build      # production build to client/dist
```

No test suite or linter is configured.

## Architecture

**Dark Diary** — a personal diary app with a Vue 3 SPA frontend and Express JSON-file backend. No database; all data stored as JSON files on disk.

### Frontend → Backend communication

Vite proxies `/api/*` to `http://localhost:3000`, stripping the `/api` prefix. All frontend API calls use `baseURL: "/api"`, so a call to `api.get("/entries")` hits `http://localhost:3000/entries`. `getImageUrl(path)` returns `/api/images/{path}` which proxies to Express's static `/images` mount.

Image upload sends raw `multipart/form-data` to `/api/upload` — no user-id header needed (the backend stores by year, not by user).

### Auth flow

- Registration/login via `POST /users/register` and `POST /users/login` (registration requires `username`, `password`, AND `email`).
- On success, the frontend stores `isLoggedIn` and `user` (id, username, email) in `sessionStorage`.
- Router guard in `client/src/router/index.js` redirects unauthenticated users to `/` (login page). Logged-in users hitting `/` get redirected to `/home`.
- The sidebar in `App.vue` checks `sessionStorage` on mount and on route change to control visibility.
- Every entries API call reads `user.id` from `sessionStorage` and passes it as `userId` query param or body field.

### Data storage (server)

```
server/
├── users.json                    # all registered users (plaintext passwords)
├── data/users/{userId}/
│   ├── index.json                # array of index entries (id, date, title, type, mood)
│   └── entries/{id}.json         # full entry objects
└── images/{year}/img_{ts}.ext    # uploaded images organized by year
```

`FileStore` (`server/utils/fileStore.js`) constructs base path as `{dataPath}/users/{userId}`. On `writeFile`, it writes to a `.tmp` file first then renames (atomic write). On `readFile`, returns `null` for missing files. Entry IDs use `{YYYYMMDD}-{NNN}` format from `generateSimpleId()`.

### Key routes

| Method | Path | Notes |
|--------|------|-------|
| GET | `/entries?userId=` | Reads index.json, returns reversed |
| GET | `/entries/:id?userId=` | Reads `entries/{id}.json` |
| POST | `/entries` | Requires `date`, `content`, `userId` in body |
| PUT | `/entries/:id` | Requires `userId` in body; merges fields |
| DELETE | `/entries/:id?userId=` | Deletes file, updates index |
| POST | `/upload` | Multer, 10MB limit, images only (jpeg/jpg/png/gif/webp) |
| POST | `/users/register` | Requires username, password, email |
| POST | `/users/login` | Requires username, password |

### Frontend structure

- **Views** (`client/src/views/`): `Login.vue` (login/register flip-card), `Home.vue` (dashboard with charts), `Records.vue` (entry list with search), `Editor.vue` (create/edit entry — also used for editing via `/editor/:id`), `Detail.vue` (read-only entry view).
- **Components** (`client/src/components/`): `EntryCard.vue`, `MoodSelector.vue`, `MoodTag.vue`.
- **API layer** (`client/src/api/entries.js`): All API functions and `getCurrentUser()` live here. Users API is `usersApi`, entries API is `entriesApi`, upload API is `uploadApi`. The response interceptor unwraps `response.data` automatically.
- **Styling**: Tailwind with custom "finance" utility classes defined in `client/src/styles/main.css`. Design system is light-themed (white cards, blue accents) despite the "Dark Diary" name.

### Important deviations from documentation

The README and PROJECT_DETAILS.md describe an earlier dark-theme, per-user-image-storage, localStorage-based design. The actual code differs:
- **Theme**: Light theme (white cards, `#FFFFFF` bg), not dark.
- **Session storage**: Uses `sessionStorage`, not `localStorage`.
- **Image storage**: Organized by year under `images/{year}/`, not by user.
- **FileStore base path**: Data goes to `data/users/{userId}/`, not `data/{userId}/`.
- **Registration**: Requires `email` field in addition to username/password.
- **Vite proxy**: All API calls use `/api` prefix which Vite strips — no `http://localhost:3000` hardcoded in the frontend.
- **PUT /entries/:id**: Merges fields (empty strings treated as "keep existing").
