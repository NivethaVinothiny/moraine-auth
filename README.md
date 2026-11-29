# Canvas Diaries Studio

A creative business dashboard for a studio that makes personalised invitations, murals, welcome boards, custom artwork and event art.

**Live site:** https://moraine-login.netlify.app  ·  **API health:** https://moraine-auth-api.onrender.com/api/health
Sign in with `studio@canvasdiaries.com` / `Canvas@2026`. The first request after the API has been idle can take up to a minute while the free Render instance wakes up.

- **Frontend:** React 18 + Vite 5, React Router 6, Axios, plain CSS, self-hosted fonts. Deployed on **Netlify**.
- **Backend:** Node.js + Express 4, JWT sessions, mock users and mock studio data (no database). Deployed on **Render**.

## Features

**Login**
- Studio-branded, responsive split-screen login with original artwork; single column on phones
- Email + password with show/hide toggle
- Validation for empty fields, invalid email and passwords under 8 characters (client and server)
- Clear errors for unknown email, wrong password, unreachable server and timeouts
- "Waking up the server" notice for slow cold starts
- Returns you to the page you originally asked for after signing in

**Studio dashboard** (protected, under `/dashboard`)
- **Dashboard:** welcome section, overview cards (Total, Pending, Completed projects and Client Enquiries) that link to filtered views, a studio pipeline bar, active projects with inline status changes, recent enquiries
- **Projects:** status tabs (All / Pending / In Progress / Completed) linked to the URL, search, category filter, status changes on each card, highlights for upcoming deadlines
- **Client Requests:** New / Replied filters, mark as replied or new, convert an enquiry into a pending project
- **Settings:** profile, dashboard preferences (saved in the browser), reset demo data, log out
- Sidebar navigation with a new-enquiry badge; slide-in drawer on mobile
- Logout from the sidebar or Settings; an expired session returns you to the login page

## Demo credentials

| Email                      | Password      | Role                  |
| -------------------------- | ------------- | --------------------- |
| `studio@canvasdiaries.com` | `Canvas@2026` | Founder & Lead Artist |
| `artist@canvasdiaries.com` | `Palette#24`  | Mural Artist          |

Defined in `backend/src/config/users.js`.

## Project structure

```
├── backend/
│   ├── server.js                    # entry point
│   └── src/
│       ├── app.js                   # Express app, CORS, routes, error handling
│       ├── config/env.js            # PORT, JWT, CLIENT_ORIGIN parsing
│       ├── config/users.js          # mock users
│       ├── data/studio.js           # mock projects + enquiries (in memory)
│       ├── middleware/requireAuth.js
│       └── routes/
│           ├── auth.js              # /api/auth/login, /me, /logout
│           └── studio.js            # /api/studio/* (requires a token)
├── frontend/
│   ├── index.html
│   └── src/
│       ├── main.jsx · App.jsx       # router, providers, routes
│       ├── api/                     # Axios client + studio API calls
│       ├── context/                 # AuthContext, StudioContext (data, prefs, toasts)
│       ├── layout/StudioLayout.jsx  # sidebar, mobile drawer, loading/error states
│       ├── components/              # BrandMark, Icon, StatCard, ProjectCard, EnquiryCard, StatusSelect, ProtectedRoute
│       ├── pages/                   # Login, Overview, Projects, ClientRequests, Settings, NotFound
│       ├── data/constants.js        # statuses, categories, nav items
│       ├── utils/                   # validation, formatting
│       └── styles/                  # global.css, login.css, studio.css
├── netlify.toml                     # Netlify build settings + SPA redirect
├── render.yaml                      # Render Blueprint for the backend
└── README.md
```

## API

| Method | Path                                | Auth   | Purpose                                   |
| ------ | ----------------------------------- | ------ | ----------------------------------------- |
| GET    | `/api/health`                       | –      | Health check                              |
| POST   | `/api/auth/login`                   | –      | `{ email, password }` → `{ token, user }` |
| GET    | `/api/auth/me`                      | Bearer | Current user                              |
| POST   | `/api/auth/logout`                  | –      | Logout acknowledgement                    |
| GET    | `/api/studio/projects`              | Bearer | List projects                             |
| PATCH  | `/api/studio/projects/:id`          | Bearer | `{ status: pending \| in-progress \| completed }` |
| GET    | `/api/studio/enquiries`             | Bearer | List enquiries (newest first)             |
| PATCH  | `/api/studio/enquiries/:id`         | Bearer | `{ status: new \| replied }`              |
| POST   | `/api/studio/enquiries/:id/convert` | Bearer | Create a pending project from an enquiry  |
| POST   | `/api/studio/reset`                 | Bearer | Restore the sample data                   |

Studio data lives in memory on the server, so changes are shared by everyone using the demo and reset whenever the server restarts.

## Run locally

Requires Node.js 18+.

```bash
# terminal 1
cd backend && npm install && cp .env.example .env && npm run dev     # http://localhost:5000

# terminal 2
cd frontend && npm install && cp .env.example .env && npm run dev    # http://localhost:5173
```

## Deployment

**Backend (Render web service)**

| Setting       | Value                         |
| ------------- | ----------------------------- |
| Build command | `cd backend && npm install`   |
| Start command | `cd backend && npm start`     |
| Env vars      | `NODE_VERSION=20`, `NODE_ENV=production`, `JWT_SECRET=<random>`, `JWT_EXPIRES_IN=2h`, `CLIENT_ORIGIN=https://<site>.netlify.app,http://localhost:5173` |

(`render.yaml` describes the same service as a Blueprint, using `rootDir: backend`.)

**Frontend (Netlify)** — settings come from `netlify.toml`: base `frontend`, command `npm run build`, publish `dist`, SPA redirect.
Set `VITE_API_URL=https://<service>.onrender.com` (no trailing slash). It is read at build time, so redeploy after changing it.

## Notes

This is a portfolio demo: passwords are plain text in a mock file and the session token is kept in `localStorage`. A production app would hash passwords in a database, use HTTP-only cookies and add rate limiting.
