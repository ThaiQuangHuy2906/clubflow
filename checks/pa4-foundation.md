# PA4 foundation handoff

For Huy, Học and Phúc. This is the #9 foundation candidate. Feature work starts from the verified main SHA Huy announces after review and integration.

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

The [PA4 workflow](../.github/workflows/pa4.yml) runs on pushes and pull requests with Linux, Node 22 and PostgreSQL 17. It runs the server lock audit, formatting, lint and the same HTTP tests, then the client and mock regressions and the Vite build. The head and check links belong to the reviewed integration record.

## Router and service entry points

- `server/src/app.js` exports `createApp({ pool, config })`. The app mounts all five routers under /api. Each resource router declares its relative paths from the [contract index](../docs/api/README.md).
- Huy owns `server/src/campaign/router.js`. The single initial export in `server/src/applications/router.js` goes to Học. The single initial export in `server/src/scheduling/router.js` goes to Phúc. Each exports `createRouter(services)`. Register the literal /applications/export path before record IDs.
- Use `services.pool` and `services.config`. For mutations use `services.withTransaction(async (client) => …)` and call `services.lockCampaign(client)` first. Re-read time, state, revisions and permissions and lock further rows in stable ID order on that client. The owning route commits once.
- `server/src/middleware/auth.js` exports `requireAuth(services)`, `requireRole(...roles)` and `requireCurrentRole(client, authorization, secret, ...roles)`. Authentication sets `req.user` to the database-backed `{id,role}`. Apply the resource's owner or assignment conditions as well as the role gate. Use `ApiError` and `validationError(fields)` from the shared error middleware.

## Fixtures

Import `createAppFixture(t, { stage })` from `server/test/helpers/app-fixture.js`. Use `baseUrl` for native fetch, `pool` for state assertions, `uploadDir` for CV byte assertions and `login(alias)` for `{token,user}` from live HTTP sign-in. The config uses the same schema-scoped connection URL as the pool.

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

The production routes exercised here are POST /api/auth/login and POST /api/demo/steps. Huy owns campaign reads and editing in #10, Học owns applications and final results in #11, and Phúc owns interview setup, scheduling and assessments in #12. The three empty exports reserve these entry points. Each owner first writes a real contract behavior test on the integrated #9 foundation.

On a dedicated PostgreSQL 17.12 instance, the fixtures used distinct schemas, separate CV directories and independent clocks. Chrome signed in all five demo accounts through Vite and Express, reached the role homes and cleared the tab's session on sign-out. The resource data in those views depends on #10, #11 and #12. [Test commands, observed results and limits](../docs/ai-logs/huy.md#foundation-quality-gates)
