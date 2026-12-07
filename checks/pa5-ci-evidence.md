# PA5 formatter, linter and CI evidence

For Huy (integrator) and the CSC13008 marker. Owner: Trần Hoàng Phúc (24127505), issue [#39](https://github.com/ThaiQuangHuy2906/clubflow/issues/39), branch `feat/pa5-phuc`. Replay date: 6 December 2026 (Vietnam time). Base: `main` at `eb83095798fadf462a1a3643b435869563737142`, which descends from the submitted PA4 commit `691898608978fc6e817303158e354474e7b4a10f`.

Scope: the non-test gates (lock audit, Prettier, ESLint, production build, isolated marking profile) and the CI workflow that runs them. Học's issue [#38](https://github.com/ThaiQuangHuy2906/clubflow/issues/38) covers the Node test suites. The two test commands are listed here only so the CI step order and working directories can be compared with his map.

## How the replay was run

- Host: Windows 11 with Git Bash and Docker Desktop (Linux engine 29.5.3). The host Node is 24.15.0, so **no gate was run on the host Node**. Every command below ran in a disposable `node:22-slim` container (Node **22.23.5**, npm 10.9.9), the same version CI pins.
- Fresh copy: `git clone --no-local` of the committed `eb83095` into the ignored directory `.pa5-validation/phuc/clone`, with `npm ci --ignore-scripts` in `server/` and `client/`. The primary checkout was not used for gates.
- PostgreSQL: `postgres:17` container, server 17.12, on a private Docker network, with a random password and a random `JWT_SECRET` generated for the run. No secret is recorded here.
- Marking profile: `bash checks/pa4-marking.sh` run unmodified from Git Bash with `MSYS_NO_PATHCONV=1` (needed only so Git Bash does not rewrite the Docker mount paths).
- The unfiltered stdout/stderr of each run is kept in the ignored directory `.pa5-validation/phuc/out/` (`gates1.txt`, `test.txt`, `marking.txt`, `controls.txt`, `controls-attempt1-invalid-restore.txt`). It is private working output, not part of the submission.

## Gate matrix

All gates run on both `push` and `pull_request` with no branch filter (`'on': [push, pull_request]`). CI job `verify` runs on `ubuntu-latest` with a `postgres:17` service; job `marking` runs on `ubuntu-latest` with Docker.

| Gate | Command and cwd | Config and origin commit | Where it runs | Replay on `eb83095` (Node 22.23.5) | Evidence that it can fail |
|---|---|---|---|---|---|
| Lock audit | `node checks/pa4-foundation.mjs`, repo root | `checks/pa4-foundation.mjs`, `7a3a08e` (Huy, 2026-12-04 16:20 +0700). Requires every `server/package-lock.json` entry to resolve from `registry.npmjs.org`, to carry a `sha512-` integrity and to have no `hasInstallScript`. | CI `verify`, step "Check server dependency lock" | exit 0, "Verified 179 packages in the server lockfile." | Controls L1 and L2: exit 1 |
| Prettier | `npm run format:check`, `server/` | `server/.prettierrc.json`, `server/.prettierignore` and the package script, `7a3a08e`. Checks `src test eslint.config.js package.json .prettierrc.json`. | CI `verify`, step "Check formatting" | exit 0, "All matched files use Prettier code style!" | Control F1: exit 1 |
| ESLint | `npm run lint`, `server/` | `server/eslint.config.js`, `7a3a08e`; `structuredClone` global added to test files in `9c06be1`. `--max-warnings 0`, `js.configs.recommended`, `no-unused-vars` with `args: all`, and a `no-restricted-syntax` rule that rejects `only`, `skip`, `todo` and `runOnly` in tests. | CI `verify`, step "Lint server" | exit 0, no output | Controls E1, E2, E3: exit 1 |
| Production build | `npm run build` (`vite build`), `client/` after `npm ci --ignore-scripts` | Vite script in `client/package.json`, `a8d9745` (2026-11-23); CI step added in `7a3a08e`. | CI `verify`, step "Build Vite client" | exit 0, "built in 556ms" | Control B1: exit 1 |
| Isolated offline marking profile | `bash checks/pa4-marking.sh`, repo root | `39e9dd4` (2026-12-05 01:26 +0700), corrected in `15cd992` (01:30). One CPU, 1 GiB, 256 processes, internal Docker network, tests with a 300 s timeout, seed twice with a 30 s timeout, startup probe on `GET /api/campaign`. | CI job `marking` | exit 0: Node v22.23.5, PostgreSQL 17.12, 72 of 72 tests, seed ready twice, "Offline marking seed and public HTTP control ready in 4494 ms." | Genuine failed run `47397749966` then repaired run `47398388842` (below) |
| Server HTTP, security and business tests (Học's scope) | `npm test`, `server/` | Script `d665d98`, required TAP reporter `7a3a08e`. | CI `verify`, step "Test real HTTP with PostgreSQL" | exit 0, 72 tests, 72 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo | See #38 |
| Client logic and mock regressions (Học's scope) | `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`, repo root | `e8efdbe`, `ea2e2b7`; CI step `7a3a08e`. | CI `verify` | exit 0, 14 tests, 14 pass, 0 skipped | See #38 |

The CI step order is lock audit, server install, format, lint, server tests, client and mock tests, client install and build. The replay used the same order and the same working directories. The client and mock test step runs before the client install in both places and needs no client dependencies, which the replay confirmed.

## Local and CI parity

| Item | CI (`.github/workflows/pa4.yml`) | Replay | Difference |
|---|---|---|---|
| Node | `actions/setup-node`, `22.23.5` | `node:22-slim`, 22.23.5 | none |
| PostgreSQL | service `postgres:17` | `postgres:17`, 17.12 | none |
| Install | `npm ci --ignore-scripts` in `server/` and `client/` | same | none |
| `DATABASE_URL`, `JWT_SECRET` | per-run values, secret masked, generated with `openssl rand -hex 32` | per-run random values | none |
| Test command | `npm test` | `npm test` | none |
| Marking | `bash checks/pa4-marking.sh` on Linux | same script, Docker Desktop, Windows host | mount-path conversion disabled with `MSYS_NO_PATHCONV=1`; the script itself is unchanged |
| Elapsed time | marking readiness 394 ms in run `47398388842` | 4494 ms | ordinary host difference |

## Controlled failure demonstrations (synthetic)

These are labelled synthetic probes, not assistant mistakes and not project history. Each ran in the disposable clone, which was restored with `git checkout -- .` and `git clean` and checked with `git status` before the next control. The clone was clean after every control and the restored gate returned exit 0 each time. No file under `docs/api`, `mock`, `server/test` or any gate configuration was changed in the primary checkout.

| Control | Change | Command | Result | After restore |
|---|---|---|---|---|
| L1 | `hasInstallScript: true` set on the first locked package (`node_modules/@cacheable/memory`) | `node checks/pa4-foundation.mjs` | exit 1, `AssertionError: node_modules/@cacheable/memory advertises an install script` | exit 0, 179 packages |
| L2 | that package's `integrity` replaced with `sha1-AAAA` | same | exit 1, `AssertionError: node_modules/@cacheable/memory must be integrity-pinned` | clean |
| F1 | new `server/src/zz-format-probe.js` with `const   probe  =  {a:1,b:2}` | `npm run format:check` | exit 1, `[warn] src/zz-format-probe.js` | exit 0 |
| E1 | new Prettier-clean file using an undefined name | `npm run format:check`, then `npm run lint` | format exit 0; lint exit 1, `'notDefinedAnywhere' is not defined  no-undef` | clean |
| E2 | new file with an unused variable | `npm run lint` | exit 1, `'unused' is assigned a value but never used  no-unused-vars` | clean |
| E3 | new `server/test/zz-only-probe.test.js` containing `test.only(...)` | `npm run lint` | exit 1, `Foundation tests must run without focus, skip or TODO directives  no-restricted-syntax` | exit 0 |
| B1 | `import './does-not-exist.js';` appended to `client/src/main.jsx` | `npm run build` | exit 1, Vite/Rolldown build error | exit 0, "built in 485ms" |

E1 shows that the linter, not the formatter, catches an undefined name. Huy recorded the same format and undefined-variable probes during the foundation work ([log](../docs/ai-logs/huy.md#foundation-quality-gates)); these controls repeat them from a fresh clone on the PA5 base.

**Mistake in my own replay harness.** The first control script (kept as `controls-attempt1-invalid-restore.txt`) ran `git` inside `node:22-slim`, which has no `git`. Every restore silently failed, so probe files from one control stayed in place for the next: the "restored" runs of L1, F1, E3 and B1 still failed, and E3 reported the E2 file as well. The first RED result of each control was valid, but the restored-GREEN results of that attempt were not, so I discarded the attempt, restored the clone from the host and reran every control with the mutation and restore done by host `git` and only the gate inside the container. The tables above come from the second run (`controls.txt`). The harness error was found by reading the output, not by a gate.

## Historical CI evidence

- Every workflow run on record is in `pa4.yml`. The workflow was first added in `7a3a08e` (2026-12-04 09:20 UTC). Before this PA5 work the Actions API held 55 runs (35 push, 20 pull_request): 52 successful and 3 failed, from 2026-12-04T09:20:54Z to 2026-12-05T06:34:01Z. `git log --all -- .github` shows only `7a3a08e` and `39e9dd4`. **PA2 and PA3 had no CI workflow and no runs; no earlier-milestone history was created or reconstructed.** The workflow is still named `PA4` and is reused for PA5.
- The two IDs in the assignment, `47397749966` and `47398388842`, are **run IDs**, not job IDs; the Jobs API returns 404 for them. The job IDs are below.
- `main` has no branch-protection rule and the repository has no rulesets, so a failing run does not block a merge by configuration. Huy's review is the control.

| Run | Event, branch, head | Conclusion | Notes |
|---|---|---|---|
| [47397749966](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397749966) | push, `feat/pa4-completion`, `39e9dd4`, 2026-12-04T18:26:32Z | failure | Job `verify` (145267696117) succeeded. Job `marking` (145267696692), step 3 "Verify the isolated Linux marking profile", exit code 125: `error mounting "tmpfs" to rootfs at "/clubflow/server/uploads": ... mkdirat ... /clubflow/server/uploads: read-only file system`. |
| [47397761722](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397761722) | pull_request, same head | failure | Same marking failure (job 145267742578). |
| [47398388842](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398388842) | push, `feat/pa4-completion`, `15cd992`, 2026-12-04T18:30:09Z | success | Jobs `marking` (145269915311) and `verify` (145269916021) succeeded: v22.23.5, 68 of 68 tests, seed twice, readiness 394 ms. |
| [47398399156](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398399156) | pull_request, same head | success | |
| [47350399765](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47350399765) | push, `feat/pa4-phuc`, `d7a9340`, 2026-12-04T14:06:14Z | failure | Planned tests-first RED, not an assistant mistake: my commit `d7a9340` added the R5 first-fit test before the implementation, and step "Test real HTTP with PostgreSQL" reported `not ok 30 - R5 generates a first-fit preview ...` (29 of 30 passing). The first successful run on that branch is [47356196585](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47356196585) at `fe2ab65`, after the implementation commits. |

**Cause and correction of the marking failure.** Commit `39e9dd4` (Huy) mounted only `server/` read-only and also asked Docker to mount a tmpfs at `server/uploads` inside it, so Docker could not create the mount point. Commit `15cd992` (Huy, 2026-12-05 01:30 +0700) added `mkdir -p "$repository/server/uploads"` and mounted the whole checkout read-only at `/clubflow`; nothing else changed (`2 insertions(+), 1 deletion(-)`). The run `47398388842` against that head passed. This was a real gate that failed on a real push and was repaired; the commit message and the two runs agree with the diff.

## PA5 CI run

The first PA5 push is `3b9402c` on `feat/pa5-phuc` (my second evidence commit, the head of [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43)). Both runs completed with success on 6 December 2026:

| Run | Event, head | Created (UTC) | Jobs |
|---|---|---|---|
| [47638227391](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638227391) (PA4 workflow, run #56) | push, `feat/pa5-phuc`, `3b9402cfbcd3c38d33ccc3d5a59e0e3d1249f292` | 2026-12-06T10:23:56Z | `verify` (146046295243) success: Node v22.23.5, lock audit 179 packages, 72 of 72 server tests and 14 of 14 client and mock tests with zero skips; `marking` (146046294990) success: 72 of 72 tests, "Offline marking seed and public HTTP control ready in 536 ms." |
| [47638246108](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638246108) | pull_request, same head | 2026-12-06T10:24:09Z | `verify` (146046355044) and `marking` (146046355248) success |

The CI results match the replay on `eb83095` (72 of 72, 14 of 14, marking ready). The only PA5 content on this head is documentation, so this run shows the gates pass on the PA5 base plus these files; it does not show any gate failing.

## Screenshot `checks/ci-runs.png`

- Source: the real public page `https://github.com/ThaiQuangHuy2906/clubflow/actions` with no filter, captured once on 6 December 2026 at about 10:26:25Z (17:26 Vietnam time) with headless Microsoft Edge at a 1400 x 2100 window (`--screenshot`, no sign-in). The file is that single capture, unedited: no composite, no pixel edits and no DOM changes. An earlier trial capture with an `event:push` filter was discarded because the unfiltered page already contains everything needed.
- Page header: "57 workflow runs", all in the one workflow named `PA4`. The page shows the newest 25.
- Visible rows (run numbers as the page prints them, with the run IDs from the links and the Actions API):
  - PA5, green: `#57` pull request #43 (`47638246108`) and `#56` push `3b9402c` (`47638227391`), both on `feat/pa5-phuc`.
  - PA4 red: `#37` pull request #35 (`47397761722`) and `#36` push `39e9dd4` (`47397749966`), both on `feat/pa4-completion`.
  - PA4 correction, green: `#39` pull request #35 (`47398399156`) and `#38` push `15cd992` (`47398388842`).
- Not visible: the planned tests-first red `47350399765` (`d7a9340`, run #22) is older than the first 25 rows, so it is cited only above.
- Limits: a PA5 row is identifiable only by its branch `feat/pa5-phuc`, its commit and its pull request, because the workflow keeps the name `PA4`. There is no PA2 or PA3 row because those milestones had no workflow. The capture was taken before any later commit on this branch, so it shows no such run.

## Findings and limits

- **No configuration defect was demonstrated.** Every gate passed from a fresh clone on the pinned toolchain and every control failed for its intended reason, so no workflow, manifest, lockfile, Prettier, ESLint or script change is proposed. Gate configuration, `docs/api`, `mock` and `server/test` have no diff in this branch.
- **Scope of the formatter, linter and lock audit.** Prettier and ESLint cover `server/` only; there is no client formatter or linter. The lock audit reads only `server/package-lock.json`. The client lock has 54 entries and one install-script flag, for the optional platform package `node_modules/fsevents`; `npm ci --ignore-scripts` skips it and the audit does not cover it. Extending the audit would need an explicit exemption and a decision from Huy, so it is reported, not changed.
- **Marking has no controlled failure here.** Its RED evidence is the genuine failed run above. I did not break the profile on purpose.
- **Test gates.** Their sensitivity (R1–R8 and S1–S5, original-test replay) is Học's scope in #38. I only compared the commands and the 72/72 count.
- **No project pre-commit hook.** `.git/hooks` holds only samples, so the push and pull request workflow is the only project gate the marker receives.
- **Only one PA5 push can show a PA5 run.** The workflow is named `PA4`; a run belongs to PA5 only through its branch `feat/pa5-phuc`, its commit and its issue link.
- **Host Node 24.** No gate was run on the host Node; the Node 22 container is the only evidence.
- The containers `clubflow-pa4-ui`, `clubflow-pa4-node` and `clubflow-pa4-pg` already existed on this machine from PA4 work (exited 42 hours before the replay). They are not part of this evidence and were left untouched.
