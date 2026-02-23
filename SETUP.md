# SocioSports — Developer Setup Guide

This guide provides step-by-step instructions for setting up the SocioSports platform on a local development machine. Follow each section in order.

---

## Prerequisites

Install the following before proceeding:

| Tool | Version | Check Command | Install |
|---|---|---|---|
| **Node.js** | ≥ 18.x | `node -v` | [nodejs.org](https://nodejs.org/) |
| **npm** | ≥ 9.x | `npm -v` | Included with Node.js |
| **PostgreSQL** | ≥ 14.x | `psql --version` | [postgresql.org/download](https://www.postgresql.org/download/) |
| **Git** | Any | `git --version` | [git-scm.com](https://git-scm.com/) |

> [!IMPORTANT]
> PostgreSQL must be installed and running. During installation, you will set a **superuser password** (default user: `postgres`). Remember this password — you will use it in the `DATABASE_URL` connection string.

---

## Step 1 — Clone the Repository

```bash
git clone <repository-url>
cd SocioSports
```

---

## Step 2 — Install Dependencies

Run from the project root to install all dependencies (root, server, and app):

```bash
npm run install:all
```

This runs `npm install` in three directories: root, `server/`, and `app/`.

> [!TIP]
> If you encounter peer dependency warnings in the app, try: `cd app && npm install --legacy-peer-deps`

---

## Step 3 — Configure Environment Variables

### Backend (`server/.env`)

```bash
cd server
cp .env.example .env
```

Open `server/.env` and update the following values:

```env
# Database — REQUIRED
# Replace 'root' with your actual PostgreSQL superuser password
DATABASE_URL="postgresql://postgres:YOUR_POSTGRES_PASSWORD@localhost:5432/sociosports?schema=public"

# Security — REQUIRED (change for production)
JWT_SECRET="sociosports-ultra-secret-key-2026"
ADMIN_REGISTRATION_SECRET="sociosports-admin-2026"

# Email — OPTIONAL (needed for OTP and transactional emails)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your_email@gmail.com"
SMTP_PASS="your_gmail_app_specific_password"

# Google OAuth — OPTIONAL (needed for Google sign-in)
GOOGLE_CLIENT_ID="your_google_oauth_client_id"
```

> [!CAUTION]
> **PostgreSQL Password:** The `DATABASE_URL` must contain your actual PostgreSQL password. If you set `root` as the password during PostgreSQL installation, use `postgresql://postgres:root@localhost:5432/sociosports?schema=public`. If you used a different password, replace `root` accordingly.

> [!NOTE]
> **Gmail App Password:** To use Gmail for SMTP, you must enable 2-Step Verification on your Google account and generate an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). Use that app password for `SMTP_PASS` (not your regular Gmail password).

### Frontend (`app/.env.local`)

```bash
cd ../app
cp .env.example .env.local
```

Default values work for local development:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

---

## Step 4 — Create the PostgreSQL Database

Before Prisma can connect, the database must exist. Open a terminal and run:

### Windows (PowerShell)
```powershell
# If psql is in your PATH:
psql -U postgres -c "CREATE DATABASE sociosports;"

# If psql is NOT in your PATH, use the full path:
& "C:\Program Files\PostgreSQL\17\bin\psql.exe" -U postgres -c "CREATE DATABASE sociosports;"
# Adjust the version number (17) to match your installed PostgreSQL version
```

### macOS / Linux
```bash
psql -U postgres -c "CREATE DATABASE sociosports;"
```

You will be prompted for the PostgreSQL password you set during installation.

> [!IMPORTANT]
> **Common issue:** If `psql` is not found, PostgreSQL's `bin` directory is not in your system PATH. On Windows, add `C:\Program Files\PostgreSQL\<version>\bin` to your PATH environment variable, or use the full path as shown above.

---

## Step 5 — Initialize the Database

From the `server/` directory:

```bash
cd server

# Generate the Prisma client
npx prisma generate

# Push the schema to the database (creates all tables)
npx prisma db push

# Seed the database with demo data (users, events, jobs, vendors, etc.)
npx prisma db seed
```

The seed command runs `prisma/seed-full.ts`, which creates:
- Admin users (`admin@sociosports.co.in`)
- Sample athletes, coaches, and vendors
- Demo events, jobs, and blog posts
- Sample institutions and page content

---

## Step 6 — Run the Application

### Option A: Both Servers from Root (Recommended)

```bash
# From the project root
npm run dev
```

This starts both the backend (port 5000) and frontend (port 5173) using `concurrently`.

### Option B: Separate Terminals

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Server starts at `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd app
npm run dev
```
Frontend starts at `http://localhost:5173`

---

## Step 7 — Verify Setup

1. **Backend health check:** Open `http://localhost:5000/api/health` — should return:
   ```json
   { "status": "healthy", "database": "connected", "timestamp": "..." }
   ```

2. **Frontend:** Open `http://localhost:5173` — the SocioSports website should load.

3. **Admin Dashboard:** Navigate to `http://localhost:5173/admin`
   - **Email:** `admin@sociosports.co.in`
   - **Password:** `Admin@2026`

4. **Database GUI:** Run `npx prisma studio` in the `server/` directory to browse the database in your browser.

---

## Building for Production

### Frontend
```bash
cd app
npm run build
```
Output is in `app/dist/`. The backend automatically serves this directory in production.

### Backend
```bash
cd server
npm run build
npm start          # Runs the compiled server from dist/
```

### Full Production Build
```bash
# From root
npm run build:all
```

---

## Database Management

### View Data
```bash
cd server
npx prisma studio    # Opens browser-based DB explorer
```

### Schema Changes
After modifying `prisma/schema.prisma`:
```bash
npx prisma db push            # Quick push (dev only, no migration file)
# OR
npx prisma migrate dev --name "description"   # Creates a versioned migration
```

### Reset Database
```bash
npx prisma migrate reset      # ⚠️ Drops all data, re-applies migrations, re-seeds
```

### Seed Specific Data
```bash
npx ts-node prisma/seed-full.ts        # Full seed (default)
npx ts-node prisma/seedEvents.ts       # Events only
npx ts-node prisma/seed_jobs.ts        # Jobs only
npx ts-node prisma/seed_posts.ts       # Blog posts only
npx ts-node scripts/populate-athletes.ts # Sample athlete profiles
npx ts-node scripts/populate-coach.ts   # Sample coach profiles
```

### Export / Import Database
```bash
npx ts-node scripts/export-db.ts       # Export to prisma/db-backup.json
npx ts-node scripts/import-db.ts       # Import from prisma/db-backup.json
```

---

## Linting

### Frontend
```bash
cd app
npm run lint
```

> [!NOTE]
> The backend does not currently have a configured linter. Adding ESLint for the server is recommended.

---

## Troubleshooting

### PostgreSQL Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Fix:** Ensure PostgreSQL is running:
- **Windows:** Open Services (`services.msc`) → find "postgresql" → Start
- **macOS:** `brew services start postgresql`
- **Linux:** `sudo systemctl start postgresql`

### Database Does Not Exist
```
error: database "sociosports" does not exist
```
**Fix:** Create it manually (see Step 4 above).

### Wrong PostgreSQL Password
```
error: password authentication failed for user "postgres"
```
**Fix:** Update the password in `server/.env` → `DATABASE_URL` to match the password you set during PostgreSQL installation.

### Port 5000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Fix:** Kill the process using port 5000, or change the port:
```powershell
# Windows — find and kill the process
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Port 5173 Already in Use
Vite will automatically try the next available port (5174, 5175, etc.). Check the terminal output for the actual URL.

### Prisma Schema Drift
```
The database schema is not empty
```
**Fix:** If you're setting up fresh, run:
```bash
npx prisma db push --force-reset   # ⚠️ Drops all data
npx prisma db seed
```

### Frontend Build Errors
```
Cannot find module '...'
```
**Fix:** Ensure all dependencies are installed:
```bash
cd app
npm install --legacy-peer-deps
```

### Missing Upload Directory
If file uploads fail, ensure the directory exists:
```bash
mkdir server/uploads
```

---

## Environment Checklist

Before running the project, verify:

- [ ] PostgreSQL is installed and running
- [ ] `sociosports` database exists in PostgreSQL
- [ ] `server/.env` has the correct `DATABASE_URL` with your PostgreSQL password
- [ ] `server/.env` has `JWT_SECRET` and `ADMIN_REGISTRATION_SECRET` set
- [ ] `app/.env.local` has `VITE_API_URL=http://localhost:5000/api`
- [ ] `npx prisma generate` ran successfully in `server/`
- [ ] `npx prisma db push` ran successfully in `server/`
- [ ] `npx prisma db seed` ran successfully in `server/`
