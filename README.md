# Moraine — Full-Stack Login Authentication

A complete login flow for **Moraine**, a fictional field-journal app for expedition teams.

**Live demo:** https://moraine-login.netlify.app  ·  **API:** https://moraine-auth-api.onrender.com/api/health
(sign in with `demo@moraine.app` / `Summit@2026`; the first request after the API has been idle can take up to a minute while the free Render instance wakes up)

- **Frontend:** React 18 + Vite 5, React Router 6, Axios, plain CSS. Deploys to **Netlify**.
- **Backend:** Node.js + Express 4, JWT sessions, mock credentials (no database). Deploys to **Render**.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/NivethaVinothiny/moraine-auth)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/NivethaVinothiny/moraine-auth)

Deploy the backend (Render) first, then the frontend (Netlify) — see sections 2–4.

## Features

- Original brand identity (name, logo, topographic artwork, colour palette)
- Responsive split-screen login page; single-column on phones
- Email + password fields with show/hide password toggle
- Client-side validation: empty fields, invalid email format, password minimum 8 characters
- Server-side validation of the same rules
- Clear error messages: unknown email, wrong password, server unreachable, timeout
- "Waking up the server" notice when a sleeping free Render instance is slow to respond
- JWT issued on login; session checked against `/api/auth/me` on page refresh
- Protected `/dashboard` route, logout button, 404 page
- CORS restricted to the frontend origins you configure

## Demo credentials

| Email               | Password      |
| ------------------- | ------------- |
| `demo@moraine.app`  | `Summit@2026` |
| `guide@moraine.app` | `Basecamp#88` |

They are defined in `backend/src/config/users.js`.

## Project structure

```
moraine-auth/
├── backend/
│   ├── server.js                  # entry point (reads env, starts Express)
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── app.js                 # Express app, CORS, error handling
│       ├── config/env.js          # PORT, JWT, CLIENT_ORIGIN parsing
│       ├── config/users.js        # mock users
│       ├── middleware/requireAuth.js
│       └── routes/auth.js         # /login, /me, /logout
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env.example
│   ├── public/favicon.svg
│   └── src/
│       ├── main.jsx               # Router + AuthProvider
│       ├── App.jsx                # routes
│       ├── api/client.js          # Axios instance (uses VITE_API_URL)
│       ├── context/AuthContext.jsx
│       ├── components/            # BrandMark, ProtectedRoute
│       ├── pages/                 # Login, Dashboard, NotFound
│       ├── utils/validation.js
│       └── styles/                # global.css, login.css, dashboard.css
├── netlify.toml                   # Netlify build settings + SPA redirect
├── render.yaml                    # Render Blueprint for the backend
└── README.md
```

## API

Base URL: `http://localhost:5000` locally, your Render URL in production.

| Method | Path               | Body / Header                     | Response                                         |
| ------ | ------------------ | --------------------------------- | ------------------------------------------------ |
| GET    | `/api/health`      | –                                 | `200 { status: "ok" }`                           |
| POST   | `/api/auth/login`  | `{ email, password }`             | `200 { token, user }`, `400` validation, `401` bad credentials |
| GET    | `/api/auth/me`     | `Authorization: Bearer <token>`   | `200 { user }` or `401`                          |
| POST   | `/api/auth/logout` | –                                 | `200 { message }`                                |

---

## 1. Run locally (VS Code terminal)

Requires Node.js 18 or newer (`node -v`).

```bash
git clone https://github.com/<your-username>/moraine-auth.git
cd moraine-auth
```

**Terminal 1 — backend**

```bash
cd backend
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm run dev                 # API on http://localhost:5000
```

**Terminal 2 — frontend** (open a second terminal with the `+` button)

```bash
cd frontend
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm run dev                 # app on http://localhost:5173
```

Open http://localhost:5173 and sign in with the demo account.

Quick API check: `curl http://localhost:5000/api/health`

---

## 2. Deploy the backend to Render (do this first)

1. Push this repo to GitHub.
2. Click the **Deploy to Render** button above (or https://dashboard.render.com → **New +** → **Blueprint**).
3. Connect your GitHub account and select this repository if asked. Render reads `render.yaml`.
4. When asked for `CLIENT_ORIGIN`, enter `http://localhost:5173` for now (you'll update it after Netlify).
5. Click **Apply**. Wait for the deploy to show **Live**.
6. Copy the service URL, e.g. `https://moraine-auth-api.onrender.com`.
7. Check it: open `https://<your-service>.onrender.com/api/health` → `{"status":"ok",...}`.

**Manual alternative (New + → Web Service)** if you prefer not to use the Blueprint:

| Setting        | Value           |
| -------------- | --------------- |
| Root Directory | `backend`       |
| Runtime        | Node            |
| Build Command  | `npm install`   |
| Start Command  | `npm start`     |
| Health Check   | `/api/health`   |
| Instance Type  | Free            |

Environment variables:

| Key              | Value                                              |
| ---------------- | -------------------------------------------------- |
| `NODE_VERSION`   | `20`                                               |
| `NODE_ENV`       | `production`                                       |
| `JWT_SECRET`     | any long random string                             |
| `JWT_EXPIRES_IN` | `2h`                                               |
| `CLIENT_ORIGIN`  | your Netlify URL (step 3), e.g. `https://moraine-login.netlify.app` |

Do not set `PORT`; Render provides it.

---

## 3. Deploy the frontend to Netlify

1. Click the **Deploy to Netlify** button above — it asks for `VITE_API_URL` directly — or go to https://app.netlify.com → **Add new site** → **Import an existing project** → **GitHub**.
2. Select this repository. Netlify reads `netlify.toml`, so the fields fill in automatically:

   | Setting           | Value              |
   | ----------------- | ------------------ |
   | Base directory    | `frontend`         |
   | Build command     | `npm run build`    |
   | Publish directory | `frontend/dist`    |

3. Under **Environment variables** add:

   | Key            | Value                                          |
   | -------------- | ---------------------------------------------- |
   | `VITE_API_URL` | your Render URL, e.g. `https://moraine-auth-api.onrender.com` (no trailing slash, no `/api`) |

4. Click **Deploy**. Optional: **Site configuration → Change site name** to something like `moraine-login`.
5. Copy the site URL, e.g. `https://moraine-login.netlify.app`.

> `VITE_` variables are baked in at build time. If you change `VITE_API_URL`, trigger
> **Deploys → Trigger deploy → Clear cache and deploy site**.

---

## 4. Connect the two (CORS)

1. Render → your service → **Environment** → set `CLIENT_ORIGIN` to your Netlify URL:
   ```
   https://moraine-login.netlify.app,http://localhost:5173
   ```
   (comma-separated, no trailing slashes; keeping localhost lets local dev keep working).
2. Save. Render redeploys automatically.

## 5. Verify the live site

1. Open `https://<your-service>.onrender.com/api/health` — should return `status: ok`. (First hit after 15 min idle can take ~50 s on the free plan.)
2. Open your Netlify URL → you land on `/login`.
3. Click **Sign in** with empty fields → validation messages appear.
4. Enter `demo@moraine.app` / `wrongpass1` → "Incorrect password" error.
5. Click **Use demo** → **Sign in** → you're redirected to `/dashboard`.
6. Refresh the page → you stay signed in (SPA redirect + token check work).
7. Click **Log out** → back on `/login`; visiting `/dashboard` redirects to `/login`.

## Troubleshooting

| Symptom | Fix |
| ------- | --- |
| "We couldn't reach the Moraine server" on the live site | `VITE_API_URL` missing/wrong in Netlify, or `CLIENT_ORIGIN` on Render doesn't exactly match the Netlify URL. Fix, then redeploy (clear cache on Netlify). |
| Browser console shows a CORS error | Same as above — check `CLIENT_ORIGIN` has `https://` and no trailing `/`. |
| 404 when refreshing `/dashboard` on Netlify | Make sure `netlify.toml` is at the repo root (it contains the SPA redirect). |
| First login takes a long time | Free Render instances sleep after 15 min idle; the app shows a "waking up" notice. |
| Login worked, then "session expired" | Tokens last `JWT_EXPIRES_IN` (2h by default), or `JWT_SECRET` changed on redeploy. Sign in again. |

## Security notes

This is a portfolio/demo project. Passwords are plain text in a mock file and the token is kept in
`localStorage`. For a real product, store hashed passwords in a database, use HTTPS-only cookies, and add rate limiting.
