# ClubFlow assistant rules

<a id="pa4-backend-work"></a>
Active rules for PA6 (final verification, demo and individual oral) continuing the PA5 harness dossier and build. Immutable PA2–PA5 snapshots stay in Git (`481144c`, `505bf94`, `6918986`, frozen tag `final` at `576fe5a6`), [PA3_PLAN.md](PA3_PLAN.md), [PA4_Todo.md](PA4_Todo.md) and [PA5_Todo.md](PA5_Todo.md).

## Stack, ports and ownership

- React 19 + Vite 8 client (`dev` port `5173`, `preview` port `4173`) proxying relative `/api` to `http://localhost:3001`; Node 22.23.5 + Express 5 server listening on `PORT=3001` (`0.0.0.0`); PostgreSQL 17 (`pg`), native `scrypt`, HS256 JWTs (`<= 24h`), `multer` private CV uploads, Prettier, ESLint and `node:test` (`server/test/helpers/required-tap.js`).
- Follow [PA6_Todo.md](PA6_Todo.md), [the 27-operation API contract](docs/api/README.md) and [owner decisions](BACKEND.md#product-owner-decisions). Respect exclusive writable paths—both tracked files and local `.pa6-validation/<owner>/` workspaces (`Huy` shared/campaign/root/`client/dist/`; `Học` applications/CV/screening/results; `Phúc` 6 C4 setup files, scheduling, confirmation and assessments). Huy alone approves exact PR heads and merges to `main`.

## Business rules and security invariants (R1–R8, S1–S5)

- **R1–R4:** Atomic campaign publish (`400` per invalid field/quota/UTC+7 date, draft preserved); `<= 5 MiB` `%PDF-` CVs, `<= 300` words, `>= 3` slots and open intake (`R2`); one application per `(campaign, applicant, position)` (`409` with existing ID, `R3`); isolated per-application revisioned screening and Executive-only notes (`R4`).
- **R5–R8:** Shortlisted-only first-fit draft (`submitted_at, id`, `15/20/30` min, `Unassigned` reasons, `R5`); applicant/interviewer/room overlap rechecks (`R6`); 4-gate confirmation (`409` before close/review/assignment/conflict resolution) then `409 LOCKED` (`R7`); post-interview assigned-only single assessment and revisioned campaign `Pass`/`Fail` release with owner notices (`R8`).
- **S1–S5:** Parameterized SQL and allowlisted sorts/filters (`S1`); required `JWT_SECRET` startup refusal and zero committed secrets (`S2`); same-origin `/api` without permissive CORS (`S3`); DB-checked role/owner/assignee scope and zero private-note leakage (`S4`); generated UUID private CV keys outside served trees served `no-store` as `application/pdf` (`S5`).

## Commands (identical to `HARNESS.md` and `.github/workflows/pa4.yml`)

- Install locks: `(cd server && npm ci --ignore-scripts)` and `(cd client && npm ci --ignore-scripts)`.
- Root: `node checks/pa4-foundation.mjs` and `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`.
- Backend (`server/`, dedicated PostgreSQL 17 DB + random `JWT_SECRET`): `npm run format:check`, `npm run lint`, `npm test`.
- Frontend (`client/`): `npm run build` (official `client/dist/` — Huy only; Học/Phúc use `--outDir ../.pa6-validation/<owner>/client-dist --emptyOutDir` for build/preview, keeping `client/dist/` and `vite.config.js` untouched).
- Isolated Linux/Docker marking (root): `bash checks/pa4-marking.sh` (Windows Git Bash: prefix `MSYS_NO_PATHCONV=1`).

## Conventions and approvals

- Read code, callers, original tests and diffs first. Product fixes require meaningful RED + positive control, separate approved test commit, minimal fix, unchanged GREEN, working/staged/RED-to-GREEN/baseline-to-head diff checks (`server/test`, `docs/api`, `mock`), and synced specs/docs.
- Keep separate commits for rules, gates, build and AI logs under each member’s Git identity. Record user-visible prompts verbatim chronologically (no transport escapes; keep literal backslashes) and append dated `Tool`, `Asked for`, `Kept`, `Changed`, `Rejected` entries (`Tool: none` only for genuine human-only work).
- Label controlled failure probes and verify every incident against its original detector and fix commit. Reference issues with `Refs #N` (never auto-close with `Closes #N` before acceptance). Require explicit human approval for new directories, commits, pushes, PR publication, merges, release tags, destructive actions, external publication and submission. Keep the assistant closed during live workflow presentation and individual oral assessment.

## Never list (ClubFlow)

- Never commit `.env`, secrets, private course materials, `node_modules/`, uploads, raw `.mp4` recordings or applicants’ personal data; never put a real student’s CV or personal data in prompts, fixtures or seeds.
- Never edit or skip a test, loosen assertions, silence lint, weaken a CI gate or alter a seed/contract to go green.
- Never change the database schema outside Huy’s committed SQL (`server/src/db/`) or bypass role, owner or interviewer authorization.
- Never rewrite published history, force-push, squash evidence, move `git tag final`, alter the PA4/PA5 archives or fabricate results, approvals or incidents.
