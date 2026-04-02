# VibeKit Studio

> **Generate a theme, build a mini-site, publish it.**

A full-stack web app where users pick a design "vibe", build a themed mini-site using a live page builder, and publish it to a public URL.

**Live URL:** `https://vibekit-studio.netlify.app` *(replace after deploy)*
**GitHub:** `https://github.com/Abhxay/vibekit-studio` *(replace after push)*

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS + CSS Variables (design tokens) |
| Backend | Netlify Functions (Node.js serverless) |
| Database | Supabase (PostgreSQL) |
| Auth | JWT (Bearer token, localStorage) + bcryptjs |
| Deployment | Netlify |

---

## Local Setup

### Prerequisites
- Node.js 18+
- [Netlify CLI](https://docs.netlify.com/cli/get-started/): `npm install -g netlify-cli`
- A [Supabase](https://supabase.com) project (free tier is fine)

### 1. Clone the repo

```bash
git clone https://github.com/Abhxay/vibekit-studio
cd vibekit-studio
```

### 2. Install dependencies

```bash
# Frontend
npm install

# Netlify Functions
cd netlify/functions && npm install && cd ../..
```

### 3. Set up the database

1. Go to your Supabase project → **SQL Editor**
2. Paste and run the entire contents of `schema.sql`

### 4. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
JWT_SECRET=your-random-64-char-secret
```

To generate a JWT secret:
```bash
openssl rand -base64 64
```

### 5. Run locally

```bash
netlify dev
```

App runs at `http://localhost:8888`

---

## Environment Variables (Netlify Dashboard)

Set these under **Site Settings → Environment Variables**:

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Service role key (server-only, never exposed to client) |
| `JWT_SECRET` | Random 64-char secret for signing JWTs |

---

## Deployment

```bash
# Build and deploy
netlify deploy --prod
```

Or connect your GitHub repo to Netlify for automatic deploys on push.

---

## Test Credentials

You can sign up directly on the app — no invite needed.

Or use:
- **Email:** `demo@vibekit.app`
- **Password:** `vibekit123`

*(Create this account on first run via the signup page)*

---

## Features

### Authentication
- Email + password signup/login
- Passwords hashed with bcrypt (cost factor 12)
- JWT auth via Bearer token (stored in localStorage)
- Protected dashboard routes

### Dashboard
- List all your pages (draft / published status)
- Create new page (auto-slug from title, collision handling)
- Duplicate any page
- Delete pages

### Page Builder
- **Live preview** — changes reflect instantly
- **Viewport toggle** — Desktop / Tablet (768px) / Mobile (390px) — actually changes layout width
- **Section editors** — Hero, Features, Gallery, Contact
- **Reorder sections** — up/down buttons
- **Auto-save** — 1.2s debounce after any change
- **Publish / Unpublish** toggle
- **Unique slug** — auto-suggested from title, collision-checked

### Theme System — 6 Vibe Presets
| Theme | Vibe |
|---|---|
| Minimal / Editorial | Clean serif, white space |
| Neo-Brutal | Yellow chaos, hard borders |
| Dark / Neon | Deep space, glowing purple |
| Pastel / Soft | Lilac, rounded, gentle |
| Luxury / Serif | Gold on obsidian |
| Retro / Pixel | 8-bit arcade nostalgia |

Each theme defines: color palette, typography (font pairing), spacing/radius, button style — all via CSS variables (design tokens). Published page renders **identically** to preview.

### Design Extras (3 chosen)
1. **Micro-interactions** — hover/focus/active states on all buttons, cards, inputs
2. **Skeleton loaders** — dashboard page list shows animated skeletons while loading
3. **Accessibility pass** — focus rings on all interactive elements, 44px+ touch targets, contrast-checked

### Published Page
- Public URL at `/p/:slug`
- Matches theme exactly (same CSS tokens as preview)
- Tracks view count in database
- Contact form stores submissions in DB
- Responsive at 320px, 768px, 1280px+

---

## API Endpoints

All backend via Netlify Functions:

```
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me

GET    /api/pages
POST   /api/pages
GET    /api/pages/:id
PUT    /api/pages/:id
DELETE /api/pages/:id
POST   /api/pages/:id/publish
POST   /api/pages/:id/unpublish
POST   /api/pages/:id/duplicate

GET    /api/public/pages/:slug
POST   /api/public/pages/:slug/view
POST   /api/public/pages/:slug/contact
```

---

## Security

- Passwords hashed with bcrypt (cost 12)
- JWT signed with `JWT_SECRET` env var — never hardcoded
- Users can only read/write their own pages (server-side ownership check on every mutation)
- Publish/unpublish enforced server-side
- Input validation on all endpoints
- No DB credentials in client-side code (`SUPABASE_SERVICE_KEY` only used in functions)
- No secrets committed to repo (`.env` is gitignored)

---

## Tradeoffs + What I'd Improve Next

1. **JWT in localStorage vs httpOnly cookie** — Currently using localStorage for simplicity with Netlify Functions (cookies require careful SameSite config across domains). In production I'd switch to httpOnly cookies with proper CSRF protection.

2. **Image handling** — Gallery currently uses image URLs only. I'd add direct file uploads using Supabase Storage with automatic resizing/optimization via a CDN transform URL.

3. **Slug collision UX** — Currently shows a generic error. I'd add real-time slug availability checking (debounced API call while typing) with instant visual feedback.

4. **Contact form emails** — Currently only stores to DB. I'd wire up Resend or SendGrid to actually email the page owner on submission.

5. **Custom domain for published pages** — The "one more thing" upgrade: let users CNAME their own domain to their published page slug for a fully white-labelled experience.

---

## Project Structure

```
vibekit-studio/
├── netlify/
│   └── functions/
│       ├── _helpers.js         # Shared JWT + Supabase utilities
│       ├── auth-signup.js
│       ├── auth-login.js
│       ├── auth-logout.js
│       ├── auth-me.js
│       ├── pages.js            # GET list + POST create
│       ├── page.js             # GET/PUT/DELETE + publish/duplicate
│       └── public-page.js      # Public slug + view + contact
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PageRenderer.jsx    # Renders themed page (preview + published)
│   │   └── ThemePicker.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Auth.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Editor.jsx
│   │   └── PublishedPage.jsx
│   ├── themes/
│   │   ├── presets.js          # 6 theme definitions
│   │   └── defaultContent.js   # Default page content structure
│   ├── utils/
│   │   ├── api.js              # All API calls
│   │   └── auth.jsx            # Auth context
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Design system + theme tokens
├── schema.sql                  # PostgreSQL schema (run in Supabase)
├── netlify.toml
├── .env.example
└── README.md
```
