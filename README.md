# ClubFlow — Student Club Recruitment Management System

ClubFlow is a full-stack web application built for **CSC13008 — Web Application Development (HCMUS)** to manage the end-to-end university student club recruitment lifecycle: campaign authoring and publication, role-based access control, student applications with validated private PDF CVs, independent CV screening, first-fit interview scheduling with overlap detection and confirmation locking, interviewer assessments, and campaign-wide result release with owner notifications.

![ClubFlow Public Campaign](docs/presentation-assets/01-public-campaign-desktop.png)

## User Roles & Core Capabilities (`F1–F11`)

| Role | Capabilities | Primary Routes |
| --- | --- | --- |
| **Visitor** | Browse the published campaign, application window (UTC+7), departments, quotas, and position requirements; sign in with return-to-route support (`F1`, `F2`). | `/`, `/sign-in` |
| **Applicant** | Submit position applications with prefilled student profile, >= 3 offered interview windows, <= 300-word motivation, and <= 5 MiB `%PDF-` CV; prevent duplicate submissions per position; track screening, interview slot, final `Pass`/`Fail` result, and notifications (`F5`, `F6`, `F11`). | `/apply/:positionId`, `/me/applications`, `/me/applications/:id` |
| **Executive** | Manage the 5-stage recruitment pipeline: (1) Campaign editor & atomic publish (`F3`), (2) Interview setup & window freeze (`F4`), (3) Application review drawer, search/filter/sort/CSV export & isolated screening (`F7`), (4) First-fit draft schedule, conflict resolution & 4-gate confirmation lock (`F8`, `F9`), and (5) Final results & campaign-wide release (`F11`). | `/executive/campaign`, `/executive/interview-setup`, `/executive/applications`, `/executive/schedule`, `/executive/results` |
| **Interviewer** | View only confirmed interviews assigned to the signed-in interviewer, open/download assigned applicant CVs, and submit one final written assessment after the interview ends (`F10`). | `/interviewer/interviews`, `/interviewer/interviews/:id` |

## Architecture & Tech Stack

- **Frontend (`client/`):** React 19, React Router 7, Vite 8, modular plain CSS design system ([docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)) with self-hosted OFL 1.1 typography (`Be Vietnam Pro` + `JetBrains Mono`, zero external network dependencies).
- **Backend (`server/`):** Node.js 22 (`>=22.13.0 <23`), Express 5, `pg` (PostgreSQL 17), `multer` (private UUID PDF storage outside served directories), native `scrypt` password hashing, and HS256 JWT authentication (`jsonwebtoken`).
- **Database (`server/src/db/`):** 23-table PostgreSQL 17 schema ([schema.sql](server/src/db/schema.sql)) with transaction-scoped campaign locking and deterministic demo seeding.
- **API Contract (`docs/api/`):** 27 relative `/api/*` operations served same-origin through Vite's dev/preview proxy (`localhost:5173` / `4173` -> `http://localhost:3001`) without permissive CORS.

### Business & Security Invariants

- **Business rules (`R1–R8`):** Atomic campaign publication (`R1`); `<= 5 MiB` `%PDF-` CVs, `<= 300` words, `>= 3` slots, open intake (`R2`); one application per `(campaign, applicant, position)` with `409 DUPLICATE_APPLICATION` (`R3`); isolated revisioned screening & Executive-only notes (`R4`); shortlisted-only first-fit scheduling (`R5`); applicant/interviewer/room overlap detection (`R6`); 4-gate confirmation & `409 LOCKED` protection (`R7`); assigned-only single assessment & revisioned campaign `Pass`/`Fail` release (`R8`).
- **Security rules (`S1–S5`):** Parameterized SQL & allowlisted filters/sorts (`S1`); mandatory `JWT_SECRET` startup gate and zero committed secrets (`S2`); same-origin `/api` without permissive CORS (`S3`); DB-verified role/owner/assignee authorization and private-note isolation (`S4`); private UUID PDF storage streamed `no-store` as `application/pdf` (`S5`).

## Product Screens

| Application Review & Screening Drawer | Scheduling & Conflict Resolution |
| --- | --- |
| ![Application Review Drawer](docs/presentation-assets/07b-application-review-drawer-desktop.png) | ![Schedule Conflict Resolution](docs/presentation-assets/09-schedule-conflict-desktop.png) |

See the full 16-screen gallery and Before/After redesign comparison in [docs/presentation-assets/visual-overview-contact-sheet.png](docs/presentation-assets/visual-overview-contact-sheet.png) and [docs/presentation-assets/before-after-overview.png](docs/presentation-assets/before-after-overview.png).

## Repository Structure

```text
clubflow/
├── client/                       # React 19 + Vite 8 frontend
│   ├── src/
│   │   ├── assets/fonts/         # Self-hosted OFL 1.1 WOFF2 fonts & licenses
│   │   ├── components/           # Shared UI primitives (Icons, StatusBadge, Callout)
│   │   ├── styles/               # Modular design system (fonts, tokens, base, primitives, shell)
│   │   ├── features/             # Domain feature modules: campaign/, applications/, scheduling/
│   │   ├── api.js, auth.jsx, router.jsx, ui.jsx, main.jsx, styles.css
│   └── dist/                     # Rebuilt production bundle for static preview/marking
├── server/                       # Node 22 + Express 5 + PostgreSQL 17 backend
│   ├── src/                      # auth/, campaign/, applications/, scheduling/, demo/, db/, middleware/
│   └── test/                     # 36 real-HTTP + PostgreSQL 17 test suites (72 tests)
├── docs/
│   ├── api/                      # Authoritative 27-operation REST API contract (01–10 + README)
│   ├── DESIGN_SYSTEM.md          # Active React client design system specification
│   ├── presentation-assets/      # Curated desktop/mobile UI captures & contact sheets
│   ├── ai-logs/ & ai-prompts/    # Member-scoped PA#2–PA#6 AI workflow registers
│   └── SHARED_CSS_CONTRACT.md    # Preserved historical PA#2 static prototype CSS contract
├── checks/                       # CI/marking scripts (pa4-foundation.mjs, pa4-marking.sh, pa4-rules.mjs) & QA evidence
├── mock/                         # Historical PA#3 in-memory mock server & regression tests
├── .github/workflows/pa4.yml     # CI pipeline (verify + isolated Docker marking)
├── README.md                     # Repository entry point (this file)
├── FRONTEND.md / BACKEND.md      # Detailed frontend routes & backend rules/env documentation
├── HARNESS.md / AGENTS.md        # Quality-gate dossier & project assistant rules
├── AI-LOG.md / brief.md          # Consolidated AI workflow log & chronological prompt archive
├── SELF_ASSESSMENT_REPORT.md     # Active PA#6 & historical PA#3–PA#5 self-assessments
├── PA2..PA6_*.md                 # Historical milestone plans and active PA#6 execution checklist
└── index.html, review.html, schedule.html, css/, screenshots/
                                  # Preserved immutable PA#2 no-JS static prototype & evidence
```

## Quick Start (Local Development & Demo)

### Prerequisites

- **Node.js `22.x`** (`22.23.5` in CI) with npm
- **PostgreSQL `17`** with a dedicated disposable database and a role allowed to create/drop test schemas

### 1. Install Dependencies (Locked, No Install Scripts)

```sh
(cd server && npm ci --ignore-scripts)
(cd client && npm ci --ignore-scripts)
```

### 2. Configure & Seed the Backend

Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` and a random `JWT_SECRET` (e.g. `openssl rand -hex 32`). Keep `.env` untracked.

```sh
cd server
npm run seed
npm start
```

Express listens on `http://localhost:3001`. Set `DEMO_ENABLED=true` in `server/.env` to expose the Executive demo controls (creation walkthrough reset and business-clock advancement).

### 3. Run the Frontend (Dev or Production Preview)

```sh
cd client
# Development server (http://localhost:5173)
npm run dev

# Or production build & preview (http://127.0.0.1:4173)
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Both Vite dev and preview proxy `/api` same-origin to `http://localhost:3001`.

### Synthetic Demo Accounts

| Role | Email | Password | Home Route |
| --- | --- | --- | --- |
| Executive | `exec@clubflow.test` | `exec-demo` | `/executive/campaign` |
| Applicant (`studentA`) | `studenta@clubflow.test` | `studenta-demo` | `/me/applications` |
| Applicant (`studentB`) | `studentb@clubflow.test` | `studentb-demo` | `/me/applications` |
| Interviewer (`int-content`) | `content@clubflow.test` | `content-demo` | `/interviewer/interviews` |
| Interviewer (`int-comms`) | `comms@clubflow.test` | `comms-demo` | `/interviewer/interviews` |

## Verification & Quality Gates

Commands match [.github/workflows/pa4.yml](.github/workflows/pa4.yml) and [HARNESS.md](HARNESS.md):

```sh
# Root dependency-lock & client/mock unit tests
node checks/pa4-foundation.mjs
node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs

# Backend format, lint, and real-HTTP + PostgreSQL 17 tests (72 tests)
(cd server && npm run format:check && npm run lint && npm test)

# Frontend production build
(cd client && npm run build)

# Isolated Linux/Docker marking profile (on Windows Git Bash, prefix MSYS_NO_PATHCONV=1)
bash checks/pa4-marking.sh
```

To verify individual business and security rules against a fresh seeded server on `http://localhost:3001`, run `node checks/pa4-rules.mjs <R1..R8|S1..S5>` (re-seeding between rules; see [BACKEND.md](BACKEND.md#rules-and-checks)).

## Documentation Map

| Guide | Purpose |
| --- | --- |
| [BACKEND.md](BACKEND.md) | Environment variables, PostgreSQL schema overview, `R1–R8` / `S1–S5` checks, and Product Owner decisions |
| [FRONTEND.md](FRONTEND.md) | Route matrix, demo walkthroughs, and client/mock run instructions |
| [docs/api/README.md](docs/api/README.md) | Complete 27-operation REST API specification and walkthrough examples |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Active React design tokens, status semantics, typography, and accessibility conventions |
| [HARNESS.md](HARNESS.md) | Automated CI/marking gates, rules evolution timeline, incident audit, and human gates |
| [PA6_Todo.md](PA6_Todo.md) & [SELF_ASSESSMENT_REPORT.md](SELF_ASSESSMENT_REPORT.md) | PA#6 execution checklist, rubric verification matrix, and team self-assessment |

## Team & Ownership

| Member | Student ID | Core Ownership |
| --- | --- | --- |
| **Thái Quang Huy** | `24127177` | Shared architecture, API contract, PostgreSQL schema/seed, auth & `S1–S4`, Campaign (`F1–F3`), integration & release |
| **Lê Nguyễn Quốc Học** | `24127044` | Applications, private `%PDF-` CV storage, Executive screening & CSV export, final results & notifications (`F5–F7`, `F11`) |
| **Trần Hoàng Phúc** | `24127505` | Interview setup (`F4`), first-fit scheduling, conflict validation, confirmation lock & interviewer workspace (`F8–F10`) |

## Known Limitations

- Leaving `/executive/schedule` while an unsaved draft preview is open drops unsaved preview edits without a browser confirmation dialog (an explicit inline warning banner is displayed while a preview is active).
- Separate in-app notification rows for CV screening rejection remain an open product-owner question; applicants view their published screening status and optional reason directly on `/me/applications`, while `GET /api/notifications` delivers final `Pass`/`Fail` notices on campaign release.
- Applicant self-withdrawal is outside the `F1–F11` course scope; Prettier and ESLint cover `server/` while `client/` is verified via Vite production build, Node unit tests, and Playwright browser checks.
