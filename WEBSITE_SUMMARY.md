# SocioSports — Website & Platform Technical Summary

## What the Platform Does

SocioSports is a digital infrastructure platform for India's sports ecosystem. It addresses the systemic problem of fragmentation in Indian sports — where athletes, coaches, academies, event organizers, and recruiters operate in silos without a shared identity system, discovery mechanism, or professional networking layer.

The platform provides:
- A **National Sports ID** system that gives every registered athlete and coach a unique, verifiable digital identity
- A **public directory** for talent discovery — allowing recruiters, academies, and sponsors to find and evaluate sports professionals
- A **centralized event management** layer for tournaments, bookings, and facility access
- An **institutional onboarding** system for sports academies, schools, and training facilities
- A **content platform** (knowledge hub, blog) to drive community engagement

---

## Target Users

| User Type | How They Use the Platform |
|---|---|
| **Athletes** | Register, get a National Sports ID, build a verified profile, discover events, find coaching, get recruited |
| **Coaches / Trainers** | Register as trainers, showcase certifications, connect with athletes, get hired by academies |
| **Recruiters / Employers** | Browse the athlete/coach directory, verify credentials, post job opportunities |
| **Sports Academies / Institutions** | Onboard their facility, manage student rosters, gain visibility |
| **Event Organizers** | List tournaments, manage registrations and stall bookings |
| **Vendors** | List sports equipment and services in the marketplace |
| **Sponsors** | Discover talent and events for sponsorship opportunities |
| **Admins** | Manage all entities, review verifications, moderate content |

---

## Core Modules / Pages

### Public Website

| Page | File | Purpose |
|---|---|---|
| **Home** | `HomePage.tsx` | Landing page with Hero, ecosystem overview, impact calculator, success stories |
| **Athletes** | `AthletesPage.tsx` | Searchable directory of registered athletes with filtering |
| **Coaches** | `CoachesPage.tsx` | Coach/trainer listing and discovery |
| **Ecosystem** | `EcosystemPage.tsx` | "Choose Your Journey" — onboarding flow for Athletes, Coaches, Institutions |
| **Community** | `CommunityPage.tsx` | Community hub for sports engagement and networking |
| **Events** | `EventsPage.tsx` | Event listings with booking and stall registration |
| **Sports on Wheels** | `SportsOnWheelsPage.tsx` | Mobile sports infrastructure fleet services |
| **Explore Sports** | `ExploreSportsPage.tsx` | Interactive sport discipline discovery |
| **Jobs** | `JobsPage.tsx` | Sports career job board (player, coaching, operations) |
| **Vendors** | `VendorsPage.tsx` | Sports equipment and services marketplace |
| **Institutions** | `InstitutionsPage.tsx` | Academy and school onboarding portal |
| **Blog** | `BlogPostPage.tsx` | Knowledge hub — articles, podcasts, success stories |
| **Mobile App** | `MobileAppPage.tsx` | App promotion and download page |
| **About Us** | `AboutUsPage.tsx` | Team, mission, and company information |
| **Contact** | `ContactPage.tsx` | Contact form and inquiry submission |
| **Legal** | `PrivacyPolicy.tsx`, `TermsConditions.tsx`, `ChildSafety.tsx` | Legal and compliance pages |

### Admin Dashboard (`/admin`)

| Page | File | Purpose |
|---|---|---|
| **Dashboard** | `Dashboard.tsx` | Analytics overview — user counts, event metrics, recent activity |
| **Users** | `users/` | User management with role filtering |
| **Athletes** | `AthletesAdmin.tsx` | Manage athlete profiles and verification status |
| **Trainers** | `TrainersAdmin.tsx` | Manage coach/trainer profiles |
| **Events** | `events/` | CRUD for events and tournaments |
| **Bookings** | `bookings/` | View and manage event registrations |
| **Jobs** | `JobsAdmin.tsx` | Post and manage job listings |
| **Vendors** | `VendorsAdmin.tsx` | Manage marketplace vendors and products |
| **Institutions** | `InstitutionsAdmin.tsx` | Manage onboarded academies |
| **Inquiries** | `InquiriesAdmin.tsx` | Track contact form submissions |
| **Content** | `content/` | Blog post editor, page content CMS, team member management |
| **Settings** | `Settings.tsx` | Admin account settings |
| **Employer Verification** | `EmployerVerificationsAdmin.tsx` | Review employer identity documents |

---

## Current UX Flows

### 1. Athlete / Coach Registration

```
User visits site → Clicks "Join SocioSports"
    ↓
Step 1: Choose registration method
    → Phone OTP
    → Email OTP  
    → Google OAuth
    ↓
Step 2: OTP Verification (phone/email) or Google auth callback
    ↓
Step 3: Choose Identity
    → Athlete
    → Coach / Trainer
    → General
    ↓
Step 4: Fill Profile Details
    → Name, location, sport/profession
    → Upload profile photo
    ↓
Step 5: Backend creates SportsProfile + assigns National Sports ID
    → Athlete: AT + 6 digits (e.g., AT892346)
    → Coach:   CO + 6 digits (e.g., CO786473)
    ↓
Step 6: ID Card Screen (WELCOME step)
    → Shows on-screen preview of digital ID card
    → "Download ID Card" → Canvas-rendered 960×1620px PNG
    ↓
Step 7: Redirect to "Welcome Champion" screen
```

### 2. Profile Discovery

```
Recruiter/User visits Athletes or Coaches page
    ↓
Browse searchable, filterable directory cards
    ↓
Click a profile → ProfileDetailOverlay opens
    → Bio, achievements, photos, contact info
    → Verified badge status
```

### 3. Event Booking

```
User visits Events page → Browse event cards
    ↓
Click "Book Now" → UniversalBookingModal opens
    → Fill participant details
    → Submit booking (status: PENDING)
    ↓
Admin reviews and confirms/cancels from dashboard
```

### 4. Admin Content Management

```
Admin logs in at /admin → Dashboard
    ↓
Navigate to Content → Blog posts / Page content / Team
    ↓
Create/Edit/Delete entries → Saved to database via API
    ↓
Changes reflected immediately on the public website
```

---

## National Sports ID System

### How It Works

1. **ID Generation:** When a user completes the registration flow and selects their identity type, the frontend generates a unique ID with the appropriate prefix:
   - `AT` + 6 random digits → Athlete
   - `CO` + 6 random digits → Coach/Trainer
   - `SS` + 6 random digits → General

2. **Storage:** The ID is stored in the `SportsProfile` model's `sportsId` field alongside the user's profile data (name, email, phone, sport, location, etc.).

3. **ID Card:** The digital ID card is rendered entirely on a Canvas 2D context (not from DOM capture) and downloaded as a high-resolution PNG. The card includes:
   - Platform branding (Smart ID Core / National Sports Identity)
   - Profile avatar or generated initials
   - Full name and role badge
   - National Sports ID number
   - Region/Hub location
   - Verification badge and barcode

4. **Profile Enrichment:** The `SportsProfile` model supports additional data: achievements (`SportsAchievement`), qualifications (`SportsQualification`), training history (`TrainingHistory`), recruitment status (`RecruitmentStatus`), and peer reviews (`SportsReview`).

---

## Data Architecture

### Frontend → Backend Data Flow

```
React Components
    ↓ (API calls via services/api.ts)
    ↓ HTTP requests to /api/* endpoints
Express Routes (server/src/routes/)
    ↓ (JWT auth middleware for protected routes)
Controllers (server/src/controllers/)
    ↓ (business logic + Prisma queries)
Prisma ORM
    ↓ (auto-generated SQL)
PostgreSQL Database
```

### Key Data Models

| Model | Purpose | Key Fields |
|---|---|---|
| `User` | Authentication + authorization | email, password (bcrypt), role, isVerified |
| `SportsProfile` | Public-facing sports identity | sportsId, name, sport, location, image, role |
| `SportsAchievement` | Competition results | title, competitionLevel, year, proofMedia |
| `SportsQualification` | Education/certifications | title, institution, status, licenseLevel |
| `TrainingHistory` | Past coaching/training | entityName, organization, period |
| `RecruitmentStatus` | Open to opportunities | isOpenToTrials, isOpenToHiring, preferredRegions |
| `SportsReview` | Peer endorsements | reviewerName, rating, feedback, status |
| `Event` | Sports events/tournaments | title, date, location, price, maxParticipants |
| `Booking` | Event registrations | userId, eventId, status, paymentStatus |
| `Job` | Career opportunities | title, category, type, requirements |
| `Institution` | Academies/schools | name, type, facilities, sports, subscriptionTier |
| `Vendor` | Equipment/services | businessName, category, products |
| `Post` | Blog/knowledge content | title, content, category, media |
| `OtpVerification` | Login/registration OTPs | email/phone, otp, expiresAt, verified |
| `Notification` | System notifications | userId, title, message, type, isRead |

### API Endpoints (19 route modules)

| Endpoint | Controller | Description |
|---|---|---|
| `/api/auth` | `authController` | Login, register, JWT-based auth |
| `/api/users` | `userController` | User CRUD |
| `/api/profiles` | `sportsProfileController` | Sports profile CRUD |
| `/api/athletes` | `athleteController` | Athlete-specific queries |
| `/api/trainers` | `trainerController` | Coach/trainer-specific queries |
| `/api/events` | `eventController` | Event CRUD |
| `/api/bookings` | `bookingController` | Booking management |
| `/api/jobs` | `jobController` | Job listings CRUD |
| `/api/vendors` | `vendorController` | Vendor and product management |
| `/api/institutions` | `institutionRoutes` | Institution onboarding and management |
| `/api/posts` | `postController` | Blog post CRUD |
| `/api/content` | `pageContentController` | Dynamic page content |
| `/api/team` | `teamController` | Team member management |
| `/api/otp` | `otpRoutes` | OTP send/verify |
| `/api/upload` | `uploadController` | File upload handling |
| `/api/analytics` | `analyticsController` | Dashboard metrics |
| `/api/inquiries` | `inquiryController` | Contact form submissions |
| `/api/employer-verification` | `employerVerificationController` | Employer identity verification |
| `/api/health` | *(inline)* | Database connectivity check |

---

## Implemented vs. Planned

### ✅ Fully Implemented
- Multi-method user registration (Phone OTP, Email OTP, Google OAuth)
- National Sports ID generation and digital ID card download
- Athlete and Coach profile directory with search and filtering
- Event listing, detail view, and booking flow
- Job board with category filtering
- Admin dashboard with analytics, CRUD for all entities
- Blog/Knowledge Hub for content publishing
- Institution and vendor management
- Contact/inquiry form with admin tracking
- JWT-based role authentication (ADMIN, ATHLETE, COACH, EMPLOYER)
- Email transactional service (OTP, verification)
- File upload (profile images, documents)
- SEO (meta tags, structured data, semantic HTML)
- Google Analytics 4 integration
- Responsive design across all pages

### 🚧 Partially Implemented / In Progress
- **Employer Verification Workflow** — Backend and admin UI exist, but end-to-end flow is not fully tested
- **Notification System** — Database model exists, but no delivery mechanism (push/email)
- **Profile Reviews** — Model exists, but creation/moderation UI is incomplete
- **Recruitment Status** — Model exists, but no matching/recommendation engine

### 📋 Planned (Not Yet Started)
- **Payment Integration** — Event booking payments (Razorpay/Stripe)
- **React Native Mobile App** — Separate project, under development
- **Cloud Storage** — Migrate from local `uploads/` to AWS S3
- **Live Radio / Audio Streaming** — Agora/HMS integration
- **Advanced Search / Recommendations** — Full-text search, ML-based matching
- **Social Features** — Messaging, following, activity feeds
- **Certificate Verification** — Automated credential verification pipeline
