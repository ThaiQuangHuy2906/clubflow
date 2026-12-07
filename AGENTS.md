# ClubFlow assistant rules

<a id="pa4-backend-work"></a>
Active rules for PA5 (harness dossier and final build) and PA6 (demo of the same build). Submitted PA2–PA4 rules stay immutable in Git (`git show 481144c:AGENTS.md`, `505bf94:AGENTS.md`, `6918986:AGENTS.md`), [PA3_PLAN.md](PA3_PLAN.md) and [PA4_Todo.md](PA4_Todo.md).

## Stack and ownership

- React 19 + Vite 8 client using relative `/api`; Node 22.23.5 + Express 5 server; PostgreSQL 17 (`pg`), native `scrypt`, HS256 JWTs, `multer` private CV uploads, Prettier, ESLint and `node:test` (`server/test/helpers/required-tap.js`).
- Follow [PA5_Todo.md](PA5_Todo.md), [the API contract](docs/api/README.md) and [owner decisions](BACKEND.md#product-owner-decisions). Respect exclusive writable paths. Huy owns root evidence, final `client/dist/`, integrations and merges to `main`.

## Commands (identical to `HARNESS.md` and `.github/workflows/pa4.yml`)

- Install locks: `(cd server && npm ci --ignore-scripts)` and `(cd client && npm ci --ignore-scripts)`.
- Root: `node checks/pa4-foundation.mjs` and `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`.
- Backend (`server/`, dedicated PostgreSQL 17 DB + random `JWT_SECRET`): `npm run format:check`, `npm run lint`, `npm test`.
- Frontend (`client/`): `npm run build`.
- Isolated Linux/Docker marking (root): `bash checks/pa4-marking.sh` (Windows Git Bash: prefix `MSYS_NO_PATHCONV=1`).

## Conventions and approvals

- Read code, callers, original tests and diffs first. Product fixes require a meaningful RED with positive control, separate approved test commit, minimal repair and unchanged GREEN.
- Keep separate commits for rules, gates, build and AI logs under each member’s Git identity. Record user-visible prompts verbatim chronologically (no transport escapes; keep literal backslashes) and append dated `Tool`, `Asked for`, `Kept`, `Changed`, `Rejected` entries.
- Label controlled failure probes and verify every incident against its original detector and fix commit. Obtain explicit human approval for new directories, commits, pushes, PR publication, merges, destructive actions, `git tag final` and packaging. Huy submits manually.

## Never list (ClubFlow)

- Never commit `.env`, secrets, private course materials, `node_modules/`, uploads or applicants’ personal data; never put a real student’s CV or personal data in prompts, fixtures or seeds.
- Never edit or skip a test, loosen assertions, silence lint, weaken a CI gate or alter a seed/contract to go green.
- Never change the database schema outside Huy’s committed SQL (`server/src/db/`) or bypass role, owner or interviewer authorization.
- Never rewrite published history, force-push, squash evidence, alter the PA4 archive or fabricate results, approvals or incidents.
