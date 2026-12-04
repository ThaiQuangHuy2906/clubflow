# PA4 foundation handoff

For Học and Phúc. Base the feature branches on [main at `7430f411be2e788c7877997e03ef69764ead5dd0`](https://github.com/ThaiQuangHuy2906/clubflow/commit/7430f411be2e788c7877997e03ef69764ead5dd0). Huy reviewed PR #25 at `7a3a08e` and verified its merge and the integrated runtime on 4 December 2026. [Handoff in issue #9](https://github.com/ThaiQuangHuy2906/clubflow/issues/9)

## Run locally

Use Node 22.13 or later in the 22 line and a dedicated PostgreSQL 17 database. Copy server/.env.example to server/.env and supply the dedicated DATABASE_URL and a random JWT_SECRET. The test role must be able to create and remove its own schemas. From server/ run:

```sh
npm ci --ignore-scripts
npm run format:check
npm run lint
npm test
npm run seed
npm start
```

The test fixture uses the production schema and seed in its own search path. The explicit seed command resets the dedicated marking database. The start command uses the selected port and preserves state. An unknown API path returns JSON with HTTP 404 and NOT_FOUND.

Use PORT 3001 with the existing Vite /api proxy during browser development. Run `npm ci --ignore-scripts` and `npm run dev` in client/.

The [PA4 workflow](../.github/workflows/pa4.yml) runs on pushes and pull requests with Linux, Node 22 and PostgreSQL 17. It runs the server lock audit, formatting, lint and the same HTTP tests, then the client and mock regressions and the Vite build. [Verified main run](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47306520384)

## Router and service entry points

- `server/src/app.js` exports `createApp({ pool, config })`. The app mounts all five routers under /api. Each resource router declares its relative paths from the [contract index](../docs/api/README.md).
- Huy owns `server/src/campaign/router.js` for #10. Học owns `server/src/applications/router.js` for #11. Phúc owns `server/src/scheduling/router.js` for #12. Each already exports `createRouter(services)`. Register the literal /applications/export path before record IDs.
- Use `services.pool` and `services.config`. For mutations use `services.withTransaction(async (client) => …)` and call `services.lockCampaign(client)` first. Re-read time, state, revisions and permissions and lock further rows in stable ID order on that client. The owning route commits once.
- `server/src/middleware/auth.js` exports `requireAuth(services)`, `requireRole(...roles)` and `requireCurrentRole(client, authorization, secret, ...roles)`. Authentication sets `req.user` to the database-backed `{id,role}`. Apply the resource's owner or assignment conditions as well as the role gate. Use `ApiError` and `validationError(fields)` from the shared error middleware.

## Fixtures

Import `createAppFixture(t, { stage })` from `server/test/helpers/app-fixture.js`. Use `baseUrl` for native fetch, `pool` for state assertions, `uploadDir` for CV byte assertions and `login(alias)` for `{token,user}` from live HTTP sign-in. The returned `config` uses the same schema-scoped connection URL as the pool.

| Stage | Preconditions |
|---|---|
| direct (default) | Five demo accounts, Student A owns A01/A02, Student B owns A03, private sample PDFs and A04 next. |
| reviewed | A01/A02 Shortlisted, A03 Rejected, and screening revision 1. |
| confirmed | C9 lock, schedule revision 2, A01/I01 in R-A at 09:00 and A02/I02 in R-B at 09:20 on 24 November 2026. Each lasts 20 minutes. Clock is just after close and result revision is 1. |
| past-interviews | The confirmed stage advanced through live POST /api/demo/steps. Clock is 12:01 on 24 November and result revision is 2. Assessments and decisions are empty. |

Aliases are exec, studentA, studentB, int-content and int-comms. Keep feature actions under test in real HTTP requests. The #13 contract replay establishes its own preconditions through the API.

## Shared schema columns

The [schema](../server/src/db/schema.sql) is the source for types, constraints and all columns.

- Campaign lock row **CF-2026-01**. `campaigns(id, server_time, can_begin, next_application_number, availability_locked, schedule_locked, results_revision, results_published_at)`. Draft and public state use `campaign_snapshots(campaign_id, kind, name, host_club, description, instructions, opens_at, closes_at)`, `departments(campaign_id, kind, id, name, sort_order)`, `positions(campaign_id, id)` and `snapshot_positions(campaign_id, kind, position_id, department_id, name, quota, description, requirements, sort_order)`.
- Identity and intake. `accounts(id, email, name, role, password_hash)` and `applicant_profiles(account_id, student_name, student_number, faculty, email, phone)`. `applications` reserves `(campaign_id, applicant_id, position_id)` uniquely and holds contact, motivation, `submitted_at, status, screening_revision, applicant_reason, private_note, cv_file_name, cv_storage_key, cv_size_bytes`. Availability choices use `application_windows(campaign_id, application_id, window_id, sort_order)`. Release uses `screening_publications(campaign_id, application_id, revision, status, applicant_reason)`.
- Setup and scheduling. `interview_setups(campaign_id, interview_date, start_time, end_time, duration_minutes)`, `availability_windows(campaign_id, id, start_time, end_time)`, `rooms(id, name)`, `campaign_rooms` and `campaign_interviewers`. `interviewer_qualifications` links `interviewer_id` to `position_id`. `interviewer_availability` uses `interviewer_id, start_time, end_time`. `schedules(campaign_id, revision, interview_date, start_time, end_time)` and `schedule_assignments(campaign_id, application_id, slot_id, interviewer_id, room_id)` retain draft choices. Confirmed assignments come from `interviews(campaign_id, id, application_id, interviewer_id, room_id, interview_date, start_time, end_time)`.
- Decisions. `assessments(campaign_id, interview_id, feedback, submitted_at)`, `decisions(campaign_id, application_id, decision, case_status)` and `notifications(campaign_id, id, application_id, owner_id, kind, result, created_at)`. Final publication uses `campaigns.results_published_at` and the matching revision. The campaign lock serializes confirmation, assessments, absence and release.

## Verified scope

The production routes here are POST /api/auth/login and POST /api/demo/steps. On the integrated SHA, the locked install added 179 packages. Formatting, lint and all 22 server tests passed on Node 22.23.5 and PostgreSQL 17.12 with zero skips. The same main SHA passed 14 client and mock tests and built Vite on Linux.

The two explicit seed runs matched 23 logical tables, including five scrypt accounts, A01–A03, the private A01 note and A04 next. The three private CVs matched the sample PDF bytes. Linked fixture tests verified separate search paths, CV directories and clocks. The real startup bound every interface and an absent JWT_SECRET refused startup. Login returned 200 for each role. Demo refusals returned 401 or 403 and preserved the seeded state. An Executive advanced the clock to November 21 at 00:00 UTC+7, and restart preserved the clock and consumed creation eligibility. Chrome verified all five demo sign-ins on the identical reviewed tree. [Integration evidence and limits](../docs/ai-logs/huy.md#integrated-foundation-handoff)

## Feature ownership

- [#10](https://github.com/ThaiQuangHuy2906/clubflow/issues/10) covers Huy's four indexed campaign methods and the public and Executive views.
- [#11](https://github.com/ThaiQuangHuy2906/clubflow/issues/11) covers Học's eleven indexed application, screening, CV, results and notification methods. Use the confirmed interview assignment for access to CVs.
- [#12](https://github.com/ThaiQuangHuy2906/clubflow/issues/12) covers Phúc's ten indexed setup, schedule and interview methods and the six C4 files specified in the [checklist](../PA4_Todo.md). Confirmation creates the durable interview assignments.

Use the [endpoint index](../docs/api/README.md#endpoint-index) and add each first real contract test on the integrated foundation. Resource permissions, upload handling, R7 freeze checks across modules and the full browser walkthrough are feature or integration acceptance checks.

## RED and GREEN history

| Foundation checkpoint | RED test commit | GREEN implementation head |
|---|---|---|
| JSON API 404 | `61947c7` | `aec5783` |
| S2 missing secret | `c8fa337` | `2b326da` |
| Startup config | `f958d72` | `7b54570` |
| Fixed demo schema and seed | `a47ab69` | `2d0d82b` |
| C2 sign-in | `999836c` | `f593dbe` |
| Shared S4 and demo clock/reset | `d1b74ba` | `d2d8d30` |

The S1 and S3 foundation regressions in `e5f2ccd` passed on first execution. The controlled quality-gate probes for `7a3a08e` are recorded separately from the business tests. [Quality-gate evidence](../docs/ai-logs/huy.md#foundation-quality-gates)
