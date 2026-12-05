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

Before each row, stop the server, run `npm run seed` from `server/` on the dedicated marking database and restart with `npm start`. Set `DEMO_ENABLED=true` and use the documented `APP_TODAY`. From the repository root, run the row's command. The [rule runner](checks/pa4-rules.mjs) prepares each scenario through HTTP, asserts the expected responses and exits nonzero on failure. Pass the local URL as the last argument if the server uses a different port. The login request and demo accounts are documented in [01-auth.md](docs/api/01-auth.md) and [Demo accounts](#demo-accounts). The ID-first tests also check state and storage in isolated PostgreSQL fixtures.

| Rule | Enforcement | ID-first HTTP test | Requests and expected result |
|---|---|---|---|
| R1 | [Campaign router](server/src/campaign/router.js), [validation](server/src/campaign/validation.js) | `R1 rejects invalid publication without changing either snapshot and publishes a valid form` | `node checks/pa4-rules.mjs R1`. Publication returns `400 VALIDATION` for a missing name, quota or inverted dates. Both saved views survive. The complete form publishes with `200`. [Campaign replay](docs/api/10-walkthrough.md#campaign-creation-and-publication) |
| R2 | [Submission form](server/src/applications/submission-form.js), [applications router](server/src/applications/router.js) | `R2 accepts 300 motivation words and rejects 301 without writing an application or CV` | `node checks/pa4-rules.mjs R2`. The 301-word Events submission receives `400` on `motivation`. The 300-word form creates A04 with `201`. After `pastClose`, a valid new submission gets `409 APPLICATIONS_CLOSED`. [Multipart format](docs/api/04-applications.md#post-apiapplications) |
| R3 | [Applications router](server/src/applications/router.js), [schema uniqueness](server/src/db/schema.sql) | `R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application` | `node checks/pa4-rules.mjs R3`. Student A's Content submission gives `409 DUPLICATE_APPLICATION` with A01. Send the **first two Events submissions together**. One creates A04 with `201` and the other gives `409` with A04. [R3 direct-seed checks](docs/api/04-applications.md#fresh-seed-examples) |
| R4 | [Screening](server/src/applications/screening.js), [read projections](server/src/applications/reads.js) | `R4/R7/S4 isolates screening revisions, rejects stale release, and exports only public review columns` | `node checks/pa4-rules.mjs R4`. Shortlisting A01 keeps A02 unchanged. The owner still sees Submitted after a stale release returns `409 STALE_REVISION`. Publishing the current revision makes Shortlisted visible. The private marker remains Executive-only. [Screening replay](docs/api/10-walkthrough.md#intake-and-screening) |
| R5 | [Scheduling evaluator](server/src/scheduling/evaluate.js), [setup](server/src/scheduling/setup.js) | `R5 generates a first-fit preview in submission order with an ID tie-break and saves nothing` | `node checks/pa4-rules.mjs R5`. At revision 0 the generator places A03 at 09:00 I01 R-A, A01 at 09:00 I02 R-B, then A02 at 09:20 I01 R-A. The saved view stays unchanged. [Generation details](docs/api/05-schedule.md#independent-checks-on-the-direct-seed) |
| R6 | [Schedule validation](server/src/scheduling/schedule.js), [overlap detection](server/src/scheduling/evaluate.js) | `R6 preview marks both rows for each shared interviewer, room or applicant and saves nothing` | `node checks/pa4-rules.mjs R6`. Preview each applicant, room and interviewer overlap separately and require exactly the two affected IDs in each issue. Adjacent half-open slots are Proposed. Save the repaired draft and compare the readback and revision. [Schedule editing replay](docs/api/10-walkthrough.md#schedule-editing-and-confirmation) |
| R7 | [Confirmation](server/src/scheduling/confirmation.js), [campaign lock](server/src/db/campaign.js) | `R7 confirms the saved revision once, creates each interview and locks the campaign` | `node checks/pa4-rules.mjs R7`. Confirm a conflicting draft before close with A03 unreviewed. After close and review, confirm a draft with A02 unassigned. Verify each gate's fields, then confirm the repaired draft and read the assigned interview. Later campaign, setup, intake, internal screening and schedule writes return `409 LOCKED`. [Confirmation replay](docs/api/10-walkthrough.md#schedule-editing-and-confirmation) |
| R8 | [Interview assessment](server/src/scheduling/interviews.js), [final results](server/src/applications/results.js) | `R7/R8 screening, confirmation, assigned CV access, assessment and final release work through the real API` | `node checks/pa4-rules.mjs R8`. Create the confirmed schedule through the API and advance past interviews. An assigned assessment gives `201` and a repeat gives `409`. Save Pass for A01 and Fail for A02, then publish the reviewed revision twice in parallel. The owner's inbox contains one notice per application. [Assessment and release replay](docs/api/10-walkthrough.md#decisions-and-campaign-release) |
| S1 | [Login](server/src/auth/router.js), [application queries](server/src/applications/reads.js) | `S1 login accepts a bound email containing an apostrophe and denies a different address` | `node checks/pa4-rules.mjs S1`. Verify a working login and `401` for an unknown address containing an apostrophe. Compare the list and CSV for Content and literal apostrophe or percent searches. Reject an unsupported sort with `400`. |
| S2 | [Startup configuration](server/src/config.js) | `S2 a valid JWT_SECRET starts the real HTTP server` | `node checks/pa4-rules.mjs S2`. Verify the running server, search Git refs for live `.env` paths and recognizable credentials, then run `node src/index.js` from `server/` in a child environment with `JWT_SECRET` removed. The child must exit 1 before it listens. |
| S3 | [Express mounts](server/src/app.js) | `S3 the protected demo route responds to the origin control without permitting a foreign origin` | `node checks/pa4-rules.mjs S3`. The same-origin Executive `pastClose` request succeeds. The foreign `Origin` request and `OPTIONS` preflight omit both permissive CORS headers. |
| S4 | [Auth middleware](server/src/middleware/auth.js), [CV permissions](server/src/applications/cv-download.js), [interviewer scope](server/src/scheduling/interviews.js) | `S4 every protected operation rejects invalid sessions and enforces its role or resource scope` | `node checks/pa4-rules.mjs S4`. Verify `401` for an anonymous CV request and `403` across wrong owners or assignments. After confirmation, the assigned interviewer gets the exact A01 PDF. Check private-note isolation before confirmation, after confirmation and after assessment. |
| S5 | [Multipart limits](server/src/applications/submission-form.js), [private storage](server/src/applications/router.js), [CV stream](server/src/applications/cv-download.js) | `R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application` | `node checks/pa4-rules.mjs S5`. HTML and 5,242,881 bytes receive `400` without changing the application list. Exactly 5,242,880 valid PDF bytes with a misleading filename and type create A04. The owner and Executive downloads equal the submitted bytes and use `application/pdf`. The test also verifies private file keys and cleanup. [Upload recipe](docs/api/04-applications.md#fresh-seed-examples) |

Use the provided checker from outside the submitted folder. From the repository root, run `node <path-to-provided-checker> --repo . --base http://localhost:3001` on a fresh seed. Stop the server, seed the dedicated database and restart for each `--only <file.md>` invocation, including `README.md` and `10-walkthrough.md`.

The [R7 exact-deadline test](server/test/integration/schedule-deadline.test.js) verifies confirmation at the published closing instant and a 409 deadline refusal with unchanged state just before it. Run `node --test test/integration/schedule-deadline.test.js` from `server/` with the dedicated test database. [Deadline replay and checker results](checks/pa4-acceptance.md#r7-deadline-repair-and-recheck)

## Uploads

The authenticated intake accepts one multipart `cv` with `%PDF-` magic bytes and a maximum size of 5,242,880 bytes. The client filename and media type are untrusted. The private, dedicated `UPLOAD_DIR` stores generated PDF keys. The application owner, an Executive or the confirmed assigned interviewer may download a committed file through `GET /api/applications/:id/cv`. Downloads are no-store PDF attachments. Failed uploads preserve application state and the server reconciles interrupted application-generated writes during the next valid submission. The demo reset retires its own synthetic seed files only after the database commit.

## Sign-in

The server hashes the fixture passwords with salted scrypt and verifies an expiring HS256 JWT. It checks the current account and role and enforces ownership or assignment on resource access. The browser keeps the session in tab-scoped `sessionStorage` so a same-tab refresh can restore it. Sign-out removes the session. A `401` clears it and redirects to sign-in with a message. Production hosting needs HTTPS and protection against script injection because code running in the tab can read browser storage.

## Product owner decisions

- The first decision fixes UTC+7 deadlines, first-fit order, and freezing the interview date and offered windows after the first accepted application. [First owner reply](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28728568636841935&reply_comment_id=28731471893218276)
- The second decision defines the prefilled profile, three distinct offered windows, applicant-visible screening, missing assessments and one campaign-wide final release with owner notices. [Second owner reply](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28742432092122256&reply_comment_id=28745446111820854)
- A separate screening-rejection notification remains a product decision. The Applicant sees the published screening status and its optional reason. [Decision record](FRONTEND.md#product-owner-decisions)

## Not done

The exposed API has no withdrawal action and the milestone has no separate screening-rejection notice. The R6 assertion correction and the tests-first evidence for R3, S1 and S3 remain subject to the lecturer's interpretation. [Historical replays and rubric questions](checks/pa4-acceptance.md#test-history-and-grading-limits)
