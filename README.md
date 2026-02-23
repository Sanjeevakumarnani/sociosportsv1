# SocioSports

**India's Unified Sports Ecosystem Platform**

SocioSports is a full-stack web platform that connects athletes, coaches, academies, recruiters, and sports institutions under a single digital identity system. The platform provides verified National Sports IDs, profile management, event discovery, job boards, and institutional onboarding — designed to professionalize India's grassroots-to-elite sports infrastructure.

> **Current Stage:** Active development. The web platform (marketing site + admin dashboard) is functional. A React Native mobile app is under development separately.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 7, Tailwind CSS 3.4 |
| **UI Libraries** | Radix UI, Framer Motion, GSAP, Lucide Icons, Recharts |
| **Backend** | Node.js, Express 4, TypeScript |
| **ORM** | Prisma 5 |
| **Database** | PostgreSQL (primary), SQLite (legacy dev fallback) |
| **Auth** | JWT + bcrypt (password-based), Google OAuth 2.0, OTP via email |
| **Email** | Nodemailer (SMTP, Gmail App Password) |
| **File Uploads** | Multer (local `uploads/` directory) |
| **Build Tools** | Vite (frontend), tsc (backend), concurrently (dev orchestration) |
| **Analytics** | Google Analytics 4 (client-side) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client (Browser)                    │
│  React 19 SPA · Vite Dev Server (port 5173)             │
│  Pages · Components · Sections · Services (API client)  │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP (REST)
┌──────────────────────▼──────────────────────────────────┐
│                  Express API Server                     │
│  Port 5000 · 19 Route Modules · JWT Auth Middleware     │
│  Serves /api/* endpoints + static frontend (production) │
├─────────────────────────────────────────────────────────┤
│  Prisma ORM → PostgreSQL                               │
│  15+ Models: User, SportsProfile, Event, Booking,      │
│  Post, Job, Institution, Vendor, OTP, Notification...   │
├─────────────────────────────────────────────────────────┤
│  File Storage: /uploads (local, S3-ready in production) │
└─────────────────────────────────────────────────────────┘
```

In **development**, the frontend runs on Vite's dev server (port 5173) and proxies API calls to the backend (port 5000). In **production**, the backend serves the built frontend from `app/dist/` as static files and handles SPA routing via a catch-all.

---

## Repository Structure

```
SocioSports/
├── app/                          # Frontend (React + Vite)
│   ├── public/                   #   Static assets (images, fonts)
│   ├── src/
│   │   ├── components/           #   Reusable UI components & modals
│   │   │   ├── ui/               #     Radix-based primitive components
│   │   │   ├── admin/            #     Admin-specific components
│   │   │   └── profile-insights/ #     Athlete/Coach profile detail views
│   │   ├── pages/                #   Route-level page components
│   │   │   └── admin/            #     Admin dashboard pages
│   │   ├── sections/             #   Page section components (Hero, CTA, etc.)
│   │   │   └── ecosystem/        #     Ecosystem page sections
│   │   ├── services/             #   API client, error logger, upload/export
│   │   ├── contexts/             #   React contexts (Theme, Permissions, Community)
│   │   ├── hooks/                #   Custom hooks (focus trap, session timeout)
│   │   ├── layouts/              #   Layout wrappers
│   │   ├── types/                #   TypeScript type definitions
│   │   ├── utils/                #   Utility functions (ID card generator)
│   │   └── lib/                  #   Shared library helpers (cn utility)
│   ├── dist/                     #   Production build output (gitignored)
│   └── testsprite_tests/         #   Automated browser test scripts (Python)
│
├── server/                       # Backend (Express + Prisma)
│   ├── src/
│   │   ├── controllers/          #   Request handlers (19 controllers)
│   │   ├── routes/               #   Express route definitions (19 routes)
│   │   ├── middleware/           #   Auth middleware (JWT verification)
│   │   ├── services/             #   Business logic (email, OTP)
│   │   ├── utils/                #   Shared utilities
│   │   └── index.ts              #   Server entry point
│   ├── prisma/
│   │   ├── schema.prisma         #   Database schema (15+ models)
│   │   ├── migrations/           #   Prisma migration history
│   │   ├── seed.ts               #   Primary seed script
│   │   ├── seed-full.ts          #   Full seed with all entities
│   │   └── *.ts                  #   Additional seed scripts (events, jobs, posts)
│   ├── scripts/                  #   CLI utilities (DB export, import, populate)
│   ├── uploads/                  #   User-uploaded files (gitignored)
│   └── assets/                   #   Email templates and static assets
│
├── docs/                         # Project documentation (consolidated)
│   ├── DEPLOYMENT.md             #   Production deployment guide
│   ├── DEPLOYMENT_AWS.md         #   AWS-specific deployment notes
│   └── DEPLOYMENT_CHECKLIST.md   #   Pre-deployment verification list
│
├── README.md                     # This file
├── SETUP.md                      # Developer setup guide
├── WEBSITE_SUMMARY.md            # Technical product summary
├── sample_users.md               # Sample user data for testing
└── package.json                  # Root workspace orchestration
```

---

## Key Features (Implemented)

### Public Website
- **Home Page** — Hero, ecosystem overview, find-your-sport, success stories, impact calculator
- **Athletes & Coaches Discovery** — Searchable/filterable directory of verified profiles
- **Ecosystem Page** — "Choose Your Journey" flow for Athletes, Coaches, and Institutions
- **Community Page** — Sports community networking and engagement hub
- **Events & Tournaments** — Event listings with booking and stall registration
- **Sports on Wheels** — Mobile sports infrastructure fleet services
- **Explore Sports** — Sport discipline discovery with interactive cards
- **Jobs & Careers** — Sports-specific job board (Athlete, Coaching, Operations roles)
- **Vendors Marketplace** — Equipment and sports service vendor listings
- **Institutions** — Academy and school onboarding with facility profiles
- **Blog / Knowledge Hub** — Articles, podcasts, and athlete success stories

### Registration & Identity
- **Multi-method Registration** — Phone OTP, Email OTP, Google OAuth
- **National Sports ID** — Unique `AT######` (Athlete) / `CO######` (Coach) identifiers
- **Digital ID Card** — Canvas-rendered, downloadable PNG (960×1620px print-ready)
- **Profile Insights** — Detailed athlete/coach profile pages with achievements, stats, reviews

### Admin Dashboard
- **Analytics Dashboard** — User, event, and booking metrics with Recharts visualizations
- **Content CMS** — Blog posts, page content, team members management
- **User Management** — View and manage all registered users
- **Event Management** — Create, edit, and manage events and bookings
- **Job Management** — Post and manage sports career opportunities
- **Employer Verification** — Multi-step employer verification workflow
- **Institution Management** — Manage onboarded academies and schools
- **Vendor Management** — Manage marketplace vendors and products
- **Inquiry Management** — Track and respond to contact form submissions

### Infrastructure
- **JWT Authentication** — Role-based access control (ADMIN, ATHLETE, COACH, EMPLOYER)
- **OTP Service** — Email-based OTP generation and verification
- **File Upload** — Image/document upload with Multer
- **Email Service** — Transactional emails via Nodemailer (SMTP)
- **Health Check** — `/api/health` endpoint with database connectivity test
- **Error Handling** — Global error middleware with structured error responses
- **SEO** — React Helmet for meta tags, structured data components

---

## Features In Progress / Roadmap

> [!WARNING]
> The following features are planned or partially implemented and are not production-ready.

- **React Native Mobile App** — Separate repository, under active development
- **Live Radio / Audio Streaming** — Agora/HMS integration (backend tokens exist, frontend in progress)
- **Payment Integration** — Event booking payments (currently status-tracked, no payment gateway)
- **Cloud File Storage** — Migration from local `uploads/` to AWS S3
- **Advanced Search** — Full-text search across profiles, events, and content
- **Notification System** — Push notifications (model exists, delivery not implemented)
- **Profile Verification** — Admin-driven athlete/coach credential verification workflow

---

## Quick Start

### Prerequisites
- **Node.js** ≥ 18.x
- **PostgreSQL** ≥ 14.x (running locally)
- **npm** (included with Node.js)
- **Git**

### 1. Clone & Install
```bash
git clone <repository-url>
cd SocioSports
npm run install:all
```

### 2. Configure Environment
```bash
# Backend
cp server/.env.example server/.env
# Edit server/.env — set DATABASE_URL with your PostgreSQL credentials

# Frontend
cp app/.env.example app/.env.local
```

### 3. Set Up Database
```bash
cd server
npx prisma generate
npx prisma db push
npx prisma db seed      # Seeds all demo data
```

### 4. Run
```bash
# From root (starts both servers)
npm run dev

# Or separately:
cd server && npm run dev   # Backend → localhost:5000
cd app && npm run dev      # Frontend → localhost:5173
```

**Admin Login:** `admin@sociosports.co.in` / `Admin@2026`

> For detailed setup steps, troubleshooting, and PostgreSQL configuration, see **[SETUP.md](SETUP.md)**.

---

## Environment Variables

### Backend (`server/.env`)

| Variable | Required | Description | Example |
|---|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string | `postgresql://postgres:root@localhost:5432/sociosports?schema=public` |
| `JWT_SECRET` | ✅ | Token signing secret | `sociosports-ultra-secret-key-2026` |
| `ADMIN_REGISTRATION_SECRET` | ✅ | Admin creation guard | `sociosports-admin-2026` |
| `SMTP_HOST` | ⬡ | Email service host | `smtp.gmail.com` |
| `SMTP_PORT` | ⬡ | Email service port | `587` |
| `SMTP_USER` | ⬡ | Email sender address | `your_email@gmail.com` |
| `SMTP_PASS` | ⬡ | Email app-specific password | `xxxx xxxx xxxx xxxx` |
| `GOOGLE_CLIENT_ID` | ⬡ | Google OAuth client ID | `839298...apps.googleusercontent.com` |

### Frontend (`app/.env.local`)

| Variable | Required | Description | Example |
|---|---|---|---|
| `VITE_API_URL` | ✅ | Backend API base URL | `http://localhost:5000/api` |
| `VITE_GA_MEASUREMENT_ID` | ⬡ | Google Analytics 4 ID | `G-XXXXXXXXXX` |

---

## Scripts Reference

### Root
| Command | Description |
|---|---|
| `npm run dev` | Start both frontend and backend in parallel |
| `npm run install:all` | Install deps for root, server, and app |
| `npm run build:all` | Build both frontend and backend for production |
| `npm run dev:server` | Start backend only |
| `npm run dev:app` | Start frontend only |

### Server (`cd server`)
| Command | Description |
|---|---|
| `npm run dev` | Start dev server with nodemon (hot reload) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production server |
| `npx prisma studio` | Open Prisma database GUI |
| `npx prisma db push` | Push schema changes to database |
| `npx prisma db seed` | Run the full database seed |
| `npx prisma migrate dev` | Create a new migration |

### App (`cd app`)
| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + Vite production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

---

## Contribution Guidelines

### Branching Strategy
- `main` — Production-ready code
- `develop` — Integration branch for features
- `feature/<name>` — Feature branches (e.g., `feature/payment-integration`)
- `fix/<name>` — Bug fix branches (e.g., `fix/id-card-download`)

### Commit Convention
Use conventional commits:
```
feat(profiles): add achievement timeline to athlete profile
fix(auth): resolve OTP expiry edge case
docs(readme): update setup instructions for PostgreSQL
chore(deps): upgrade Prisma to 5.10
```

### Pull Request Process
1. Create a feature/fix branch from `develop`
2. Make changes with clear, atomic commits
3. Ensure `npm run build` passes in both `app/` and `server/`
4. Run `npm run lint` in `app/`
5. Open a PR against `develop` with a description of changes
6. Request review from at least one team member

---

## Known Limitations & Technical Debt

| Area | Issue | Priority |
|---|---|---|
| **File Storage** | Uploads stored locally in `server/uploads/`. Not suitable for multi-instance production. Migrate to S3. | High |
| **Database** | Some seed files reference SQLite (`dev.db` exists in prisma/). Project now uses PostgreSQL. Clean up legacy references. | Medium |
| **Auth** | No refresh token mechanism. JWT tokens have a fixed expiry with no silent renewal. | Medium |
| **Testing** | No unit or integration test suite. `testsprite_tests/` contains external E2E scripts (Python/Selenium) but no project-native tests. | High |
| **Dependencies** | `html2canvas` and `dom-to-image-more` are still in `package.json` but unused (replaced by Canvas API). Can be removed. | Low |
| **API Validation** | Request bodies are not validated with a schema validator (e.g., Zod, Joi). Controller-level validation only. | Medium |
| **Root `node_modules`** | Root `package.json` pulls `concurrently` — this creates a `node_modules/` at root alongside app and server. Consider npm workspaces. | Low |
| **Admin Credentials** | Default admin credentials are hardcoded in seed files. Should be set via environment variables. | Medium |

---

*SocioSports — Empowering the Indian Athlete to Explore, Excel, and Grow.*
