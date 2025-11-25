# PrimeTrade (Assignment)

**Backend repository:** **https://github.com/Iconic-017/Primetrade-backend**

This repository contains a simple full-stack task management app (Backend + Frontend).

- Backend: Express + MongoDB API (JWT auth)
- Frontend: React + Vite (calls backend API)

This README documents how to run the app and the available routes (Google OAuth is intentionally skipped).

**Notes:** The API prefix used by the server is `/api` (e.g. `/api/auth/*`, `/api/tasks/*`).

--

**Prerequisites**

- Node.js (16+ recommended)
- npm or yarn
- MongoDB instance (Atlas or local)

**Environment**

Put the backend env in `Backend/.env`. Required keys used by the app:

- `MONGO_URI` : MongoDB connection string
- `JWT_SECRET` : secret used to sign JWT tokens
- `PORT` : backend server port (default `5000`)
- `CLIENT_URL` : frontend base URL (used for OAuth/redirects if enabled)

Example `Backend/.env` (remove Google keys if present):

```
MONGO_URI=your-mongo-uri
JWT_SECRET=your_jwt_secret
PORT=5000
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:5000
SESSION_SECRET=some_session_secret
```

Frontend uses Vite environment variables (optional) in `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:5000
VITE_SERVER_URL=http://localhost:5000
```

**Install & Run**

Backend (PowerShell):

```powershell
cd Backend
npm install
npm run start    # or `node index.js` / `nodemon index.js`
```

Frontend (PowerShell):

```powershell
cd frontend
npm install
npm run dev      # starts Vite dev server (usually at http://localhost:5173)
```

--

**Backend API (routes)**

Base: `http://localhost:5000/api` (adjust `PORT` / `VITE_API_BASE_URL` as needed)

Authentication routes (no Google/OAuth documented here):

- **POST /api/auth/register** : Register a new user
  - Body (JSON): `{ name, email, password }`
  - Success: `200` JSON `{ token: <jwt> }`
  - Errors: `400` if fields missing or user exists

- **POST /api/auth/login** : Login and receive JWT
  - Body (JSON): `{ email, password }`
  - Success: `200` JSON `{ token: <jwt> }`
  - Errors: `400` invalid credentials

- **GET /api/auth/me** : Get current user's profile (protected)
  - Headers: `Authorization: Bearer <token>` OR `x-auth-token: <token>`
  - Success: `200` JSON user object (password excluded)
  - Errors: `401` when token missing/invalid

Task routes (all protected — require JWT):

- **POST /api/tasks/** : Create a new task
  - Headers: `Authorization: Bearer <token>`
  - Body (JSON): `{ title: string, description?: string, completed?: boolean }`
  - Success: `200` JSON task object (includes `owner` and `createdAt`)

- **GET /api/tasks/** : List tasks for current user
  - Headers: `Authorization: Bearer <token>`
  - Query params:
    - `q` — search string (matches `title`, case-insensitive)
    - `completed` — `true` or `false` (filter by completion)
  - Success: `200` JSON array of tasks

- **PUT /api/tasks/:id** : Update a task (only owner)
  - Headers: `Authorization: Bearer <token>`
  - Body: fields to update (e.g., `{ title, description, completed }`)
  - Success: `200` JSON updated task
  - Errors: `404` if task not found or not owned by user

- **DELETE /api/tasks/:id** : Delete a task (only owner)
  - Headers: `Authorization: Bearer <token>`
  - Success: `200` JSON `{ message: "Deleted" }`
  - Errors: `404` if not found

Task model fields (from `Backend/models/Task.js`):

- `title` (string, required)
- `description` (string)
- `completed` (boolean, default `false`)
- `owner` (ObjectId referencing `User`)
- `createdAt` (date)

Auth middleware

- `Backend/middleware/auth.js` expects a JWT in either `Authorization: Bearer <token>` or `x-auth-token` header. The middleware verifies the token using `process.env.JWT_SECRET` and sets `req.user = { id: <userId> }` on success.

--

**Frontend (client) routes / pages**

The React app provides these pages (React Router):

- `/login` — `frontend/src/pages/Login.jsx` — performs `POST /api/auth/login`, stores token in `localStorage` as `token`.
- `/register` — `frontend/src/pages/Register.jsx` — performs `POST /api/auth/register`, stores token in `localStorage`.
- `/` (root) — `frontend/src/pages/DashBoard.jsx` — protected dashboard showing tasks; interacts with `/api/tasks` endpoints via `frontend/src/services/api.js`.

Client API helper

- `frontend/src/services/api.js` creates an Axios instance with `baseURL` pointing to `${SERVER}/api` and automatically attaches `Authorization: Bearer <token>` when a `token` exists in `localStorage`.

--

Examples

1) Register (curl):

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret"}'
```

2) Login (curl):

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"secret"}'
```

Response will contain `{ "token": "<JWT>" }`. Use that for protected requests:

```bash
curl -H "Authorization: Bearer <token>" http://localhost:5000/api/auth/me
```

3) Create task (curl):

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"Buy milk","description":"2 liters"}'
```

--

**Notes & next steps**

- Google OAuth routes and keys are present in some files/env but are intentionally skipped here; remove or ignore those if you don't plan to use OAuth.
- The project stores JWT in `localStorage` — consider switching to httpOnly cookies for improved security if this is production-facing.
- If you want, I can also:
  - add example Postman collection
  - add a small `docs/` folder with OpenAPI spec
  - update `package.json` scripts for `dev` / `start`

----
