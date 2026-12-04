# ClubFlow PA4 backend

For the ClubFlow team and CSC13008 marker.

## Team

| Member | Student ID | PA4 ownership |
|---|---|---|
| Thái Quang Huy | 24127177 | Shared backend, API contract, campaign and integration |
| Lê Nguyễn Quốc Học | 24127044 | Applications, CVs, screening, results and notifications |
| Trần Hoàng Phúc | 24127505 | Interview setup, scheduling, confirmation and assessment |

## How to run it

Use Node.js 22.13 or newer in the 22 series and PostgreSQL 17. Create an empty, dedicated marking database. The PostgreSQL user must own it and be able to create and drop test schemas. Start Express on port 3001 so the Vite proxy can reach it. From `server/` run:

```sh
npm ci --ignore-scripts
cp .env.example .env
# Edit .env with the marking database URL and an independently generated signing key.
npm run seed
npm start
```

On Windows use `Copy-Item .env.example .env`. In a second terminal, run `npm test` from `server/` with a dedicated database connection. Tests use isolated PostgreSQL schemas, anonymous loopback ports and private CV directories. `npm run format:check` and `npm run lint` check the backend. The Linux [marking harness](checks/pa4-marking.sh) installs dependencies before running the server and tests on an internal Docker network, with a one-CPU, 1 GiB and 256-process limit.

| Variable | Meaning |
|---|---|
| `PORT` | HTTP port. Defaults to 3001. Express listens on every interface. |
| `DATABASE_URL` | PostgreSQL connection URI and sole database locator. Use the database created for PA4. |
| `JWT_SECRET` | Required nonblank HS256 signing key. Generate a new key for the deployment. Changing it invalidates existing tokens. |
| `UPLOAD_DIR` | Dedicated private directory. Relative paths are resolved from `server/`. The default is `./uploads`. Keep it outside served trees. |
| `APP_TODAY` | Initial business clock for an explicit seed. The example is `2026-11-16T08:00:00+07:00`. Restart reads the clock already stored in PostgreSQL. |
| `DEMO_ENABLED` | Enables Executive demo steps if `true`. Use `true` for marking and the walkthrough. The application default is `false`. |

The submission contains a rebuilt `client/dist/`. From `client/`, use `npm ci --ignore-scripts`, `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. Open `http://127.0.0.1:4173`. `/api` is served by Express via the same-origin Vite proxy. Serve the compiled files with an SPA fallback and the same proxy if using another static server. The historical mock remains available for PA3.

## Demo accounts

These are synthetic marking fixtures. Use the aliases with the provided contract checker.

| Alias | Role | E-mail | Demo password |
|---|---|---|---|
| `exec` | Executive | `exec@clubflow.test` | `exec-demo` |
| `studentA` | Applicant | `studenta@clubflow.test` | `studenta-demo` |
| `studentB` | Applicant | `studentb@clubflow.test` | `studentb-demo` |
| `int-content` | Interviewer | `content@clubflow.test` | `content-demo` |
| `int-comms` | Interviewer | `comms@clubflow.test` | `comms-demo` |

## Data model

| Tables | Fields and relationships |
|---|---|
| `accounts`, `applicant_profiles` | Account ID, role and salted scrypt hash. The applicant profile holds the five contact and student fields. |
| `campaigns`, `campaign_snapshots`, `departments`, `positions`, `snapshot_positions` | A singleton campaign row holds the business clock, creation eligibility, counters, locks and results revision. Draft and published configurations have separate snapshots and share durable position IDs. |
| `interview_setups`, `availability_windows`, `rooms`, `campaign_rooms`, `campaign_interviewers`, `interviewer_qualifications`, `interviewer_availability` | The setup defines one interview day and a common duration, offered applicant intervals, selected resources, each interviewer's qualified positions and availability. |
| `applications`, `application_windows`, `screening_publications` | Uniqueness on campaign, applicant and position. Application-owned contact data, private CV key/size, internal screening and revision. The owner-visible screening has its own published snapshot. |
| `schedules`, `schedule_assignments`, `interviews` | Revisioned draft assignments and confirmed interviews. Confirmed interview rows store the assigned interviewer, room and interval, with at most one interview per application. |
| `assessments`, `decisions`, `notifications` | At most one assessment per interview, a handling/outcome record per eligible application, and one owner notice per application on final campaign release. |

See [schema.sql](server/src/db/schema.sql) for types, constraints and referential actions. Writes use a transaction on one PostgreSQL client and the same campaign lock where their rules interact. The seeded A01 private note is exactly `PA4 internal: verify the Content writing sample.`

## Rules and checks

Start each check from a separate fresh seed and server session. Supply only API calls for scenario setup. Use the names from [Demo accounts](#demo-accounts) and the login request in [01-auth.md](docs/api/01-auth.md). Paths below are relative to the server. The linked contract sections contain complete request bodies and responses. Recorded tests exercise the same production routes through local HTTP and isolated PostgreSQL fixtures.

| Rule | Enforcement | ID-first HTTP test | Requests and expected result |
|---|---|---|---|
| R1 | [Campaign router](server/src/campaign/router.js), [validation](server/src/campaign/validation.js) | `R1 rejects invalid publication without changing either snapshot and publishes a valid form` | As `exec`, save an incomplete draft with `PUT /api/campaign/draft`. `POST /api/campaign/publication` with a missing quota, missing required field or inverted dates gives `400 VALIDATION`. Both snapshots retain their previous values. Publish the complete form with `200`. [Campaign replay](docs/api/10-walkthrough.md#campaign-creation-and-publication) |
| R2 | [Submission form](server/src/applications/submission-form.js), [applications router](server/src/applications/router.js) | `R2 accepts 300 motivation words and rejects 301 without writing an application or CV` | As `studentA`, submit the three offered times, valid contacts and sample PDF for Events. At 301 words, `POST /api/applications` gives field `motivation` and `400`. The 300-word form gives `201` for A04. After `POST /api/demo/steps` with `pastClose` as `exec`, a valid new submission gets `409 APPLICATIONS_CLOSED`. [Multipart format](docs/api/04-applications.md#post-apiapplications) |
| R3 | [Applications router](server/src/applications/router.js), [schema uniqueness](server/src/db/schema.sql) | `R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application` | Send the valid `studentA` Content submission on the direct seed. `POST /api/applications` gives `409 DUPLICATE_APPLICATION` and `fields.applicationId` A01. Submit for Events to create A04. Two simultaneous valid Events submissions yield one `201` and one `409` pointing to the same ID. [R3 direct-seed checks](docs/api/04-applications.md#fresh-seed-examples) |
| R4 | [Screening](server/src/applications/screening.js), [read projections](server/src/applications/reads.js) | `R4/R7/S4 isolates screening revisions, rejects stale release, and exports only public review columns` | As `exec`, `PATCH /api/applications/A01/screening` with `Shortlisted` returns a new revision and keeps A02 unchanged. `GET /api/applications/A01` as its owner still shows Submitted. `POST /api/applications/A01/screening/publication` with the current revision releases Shortlisted. A stale revision gives `409 STALE_REVISION`. The owner never sees the private note. [Screening replay](docs/api/10-walkthrough.md#intake-and-screening) |
| R5 | [Scheduling evaluator](server/src/scheduling/evaluate.js), [setup](server/src/scheduling/setup.js) | `R5 generates a first-fit preview in submission order with an ID tie-break and saves nothing` | Shortlist A01–A03 with the screening API. `POST /api/schedule/draft` with `generate`, revision 0 and the configured Nov 24 09:00–12:00 window gives A03 at 09:00 I01 R-A, A01 at 09:00 I02 R-B, then A02 at 09:20 I01 R-A. No draft is saved. [Generation details](docs/api/05-schedule.md#independent-checks-on-the-direct-seed) |
| R6 | [Schedule validation](server/src/scheduling/schedule.js), [overlap detection](server/src/scheduling/evaluate.js) | `R6 preview marks both rows for each shared interviewer, room or applicant and saves nothing` | Shortlist A01 and A02 and reject A03. Preview placing both of the same applicant's records at 09:00–09:20. `POST /api/schedule/draft` returns both records with `APPLICANT_OVERLAP` and both IDs. Moving A02 to 09:20 makes both Proposed. Save via `PUT /api/schedule` and confirm the persisted revision on GET. [Schedule editing replay](docs/api/10-walkthrough.md#schedule-editing-and-confirmation) |
| R7 | [Confirmation](server/src/scheduling/confirmation.js), [campaign lock](server/src/db/campaign.js) | `R7 confirms the saved revision once, creates each interview and locks the campaign` | Save a draft for shortlisted A01/A02, with A03 rejected. Confirm before close and inspect `fields.deadline`. Use the same endpoint to inspect unreviewed, unassigned and conflicting IDs on separate drafts. After `pastClose` with all gates cleared, confirmation succeeds once. Campaign, setup, intake, internal screening and schedule writes return `409 LOCKED`. [Confirmation replay](docs/api/10-walkthrough.md#schedule-editing-and-confirmation) |
| R8 | [Interview assessment](server/src/scheduling/interviews.js), [final results](server/src/applications/results.js) | `R7/R8 screening, confirmation, assigned CV access, assessment and final release work through the real API` | Confirm the schedule and advance past interviews. The assigned interviewer posts feedback to `/api/interviews/IV-A01/assessment` with `201`. A repeat gives `409`. Save Pass/Fail and the missing handling on the other case via `PUT /api/applications/:id/result`. `POST /api/results/publication` with the reviewed revision releases both notices once. [Assessment and release replay](docs/api/10-walkthrough.md#decisions-and-campaign-release) |
| S1 | [Login](server/src/auth/router.js), [application queries](server/src/applications/reads.js) | `S1 login accepts a bound email containing an apostrophe and denies a different address` | A valid login gives `200`. An otherwise valid unknown address containing an apostrophe gives `401`. As `exec`, call `GET /api/applications?q=Content` and `GET /api/applications/export?q=Content`, then repeat with a literal apostrophe or percent in `q`. Expect a normal filtered reply with unchanged records. Unsupported sort or filter keys give `400`. |
| S2 | [Startup configuration](server/src/config.js) | `S2 a valid JWT_SECRET starts the real HTTP server` | `git log --all --format='%h %s' -- '.env' 'server/.env' 'client/.env'` gives no commits. Run `npm start` with complete settings as a control, then start `node src/index.js` from `server/` with `JWT_SECRET` removed from the child environment. The second process exits before listening, including when a separate `.env` exists. |
| S3 | [Express mounts](server/src/app.js) | `S3 the protected demo route responds to the origin control without permitting a foreign origin` | With an Executive token, call a supported demo request with a normal local client, then send an outside `Origin` on a protected demo request and on `OPTIONS` preflight. Responses do not grant external origins permission. Same-origin calls continue to work. |
| S4 | [Auth middleware](server/src/middleware/auth.js), [CV permissions](server/src/applications/cv-download.js), [interviewer scope](server/src/scheduling/interviews.js) | `S4 every protected operation rejects invalid sessions and enforces its role or resource scope` | Before and after C9, `studentB` gets `403` for `GET /api/applications/A01` and its CV. After C9 `int-comms` still gets `403` for A01's interview, assessment and CV. An anonymous CV request gets `401`. Inspect each allowed Applicant/Interviewer GET before and after assessment and confirm the exact A01 marker appears only in Executive detail. |
| S5 | [Multipart limits](server/src/applications/submission-form.js), [private storage](server/src/applications/router.js), [CV stream](server/src/applications/cv-download.js) | `R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application` | Use the Events form as `studentA` with HTML advertised as PDF, then with 5,242,881 bytes. Each is `400` and adds no record/file. Submit 5,242,880 bytes beginning `%PDF-` with a misleading filename and media type. Expect A04, a generated key, and the exact bytes as `application/pdf` for its owner and the Executive. [Upload recipe](docs/api/04-applications.md#fresh-seed-examples) |

Use the provided checker from outside the submitted folder. From the repository root, run `node <path-to-provided-checker> --repo . --base http://localhost:3001` on a fresh seed. Stop the server, seed the dedicated database and restart for each `--only <file.md>` invocation, including `README.md` and `10-walkthrough.md`.

## Uploads

The authenticated intake accepts one multipart `cv` with `%PDF-` magic bytes and a maximum size of 5,242,880 bytes. The client filename and media type are untrusted. The private, dedicated `UPLOAD_DIR` stores generated PDF keys. The application owner, an Executive or the confirmed assigned interviewer may download a committed file through `GET /api/applications/:id/cv`. Downloads are no-store PDF attachments. Failed uploads preserve application state and the server reconciles interrupted application-generated writes during the next valid submission. The demo reset retires its own synthetic seed files only after the database commit.

## Sign-in

The server hashes the fixture passwords with salted scrypt and verifies an expiring HS256 JWT. It checks the current account and role and enforces ownership or assignment on resource access. The browser keeps the session in tab-scoped `sessionStorage` so a same-tab refresh can restore it. Sign-out removes the session. A `401` clears it and redirects to sign-in with a message. Production hosting needs HTTPS and protection against script injection because code running in the tab can read browser storage.

## Product owner decisions

- The first decision fixes UTC+7 deadlines, first-fit order, and freezing the interview date and offered windows after the first accepted application. [First owner reply](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28728568636841935&reply_comment_id=28731471893218276)
- The second decision defines the prefilled profile, three distinct offered windows, applicant-visible screening, missing assessments and one campaign-wide final release with owner notices. [Second owner reply](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28742432092122256&reply_comment_id=28745446111820854)
- A separate screening-rejection notification remains a product decision. The Applicant sees the published screening status and its optional reason. [Decision record](FRONTEND.md#product-owner-decisions)

## Not done

The exposed API has no withdrawal action and the milestone has no separate screening-rejection notice. The first committed R6 test's expectation for a saved window was corrected in a later test-only commit to match the pre-existing contract. The original expectation and its grading implication remain documented in the PA4 acceptance evidence.
