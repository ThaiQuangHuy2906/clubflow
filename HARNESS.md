# ClubFlow PA5 harness dossier

Evidence checkpoint on 7 December 2026, Vietnam time. PA5 setup landed on `main` at `eb83095798fadf462a1a3643b435869563737142` through [PR #41](https://github.com/ThaiQuangHuy2906/clubflow/pull/41), and Phúc’s CI handoff (#39) landed on `main` at `30e857163bcb69c572963a5ae765f3aefadb25e1` through [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43). The submitted PA4 snapshot is `691898608978fc6e817303158e354474e7b4a10f`. Học’s #38 handoff and the tagged final release remain pending. [Checklist and archive verification](PA5_Todo.md#submitted-baseline-and-setup)

## Team

| Member | Student ID and GitHub | Verified contributions and PA5 responsibility |
|---|---|---|
| Thái Quang Huy | 24127177 · `ThaiQuangHuy2906` | Shared workflow and contract, campaign setup and publication, integration. `8a80c8c` introduces validated atomic campaign publication. Owns the dossier, integration and release in PA5. [PA4 #27](https://github.com/ThaiQuangHuy2906/clubflow/pull/27) · [PA5 #40](https://github.com/ThaiQuangHuy2906/clubflow/issues/40) |
| Lê Nguyễn Quốc Học | 24127044 · `KoKoNutKing` | Applications, private CVs, screening and results. `f30f9cf` implements atomic campaign results and owner notifications. Owns the test and incident handoff. [PA4 #33](https://github.com/ThaiQuangHuy2906/clubflow/pull/33) · [PA5 #38](https://github.com/ThaiQuangHuy2906/clubflow/issues/38) |
| Trần Hoàng Phúc | 24127505 · `thphuc06` | Interview configuration, schedule drafts, confirmation and assessment. `b4c19d1` rechecks and locks the saved schedule on confirmation. Owns the formatter, linter, workflow and Actions screenshot handoff. [PA4 #32](https://github.com/ThaiQuangHuy2906/clubflow/pull/32) · [PA5 #39](https://github.com/ThaiQuangHuy2906/clubflow/issues/39) |

## The gates

The checked-in workflow is still named **PA4**. It runs on every push and PR (`'on': [push, pull_request]`, no branch filter). A PA5 run is identified by its branch, commit SHA and pull request. On `main`, Linux CI passed formatting, lint, 72 backend tests, 14 client and mock tests, the Vite build and the independent Docker marking job on both the setup merge (`eb83095`, run #53) and the #39 CI handoff merge (`30e8571`, run #60). [Workflow](.github/workflows/pa4.yml) · [PA5 setup push on main](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47486028785) · [PR #43 merge push on main](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47728297597) · [CI evidence](checks/pa5-ci-evidence.md) · [Actions capture](checks/ci-runs.png)

| Gate and tool | Command and working directory | Where it runs and where it started | Evidence the gate can fail |
|---|---|---|---|
| Server lock preflight · Node assertions | `node checks/pa4-foundation.mjs` at root | Before server install in `verify`. `7a3a08e` added the script that asserts registry origin, SHA-512 integrity and absence of install-script flags across `server/package-lock.json` (179 packages). | Labelled synthetic controls on a fresh Node 22.23.5 clone of `eb83095`: `L1` (`hasInstallScript: true` on `node_modules/@cacheable/memory`) exited 1 with `AssertionError: ... advertises an install script`, and `L2` (`integrity` replaced with `sha1-AAAA`) exited 1 with `AssertionError: ... must be integrity-pinned`; restored cleanly to exit 0 (179 packages). [Synthetic controls](checks/pa5-ci-evidence.md#controlled-failure-demonstrations-synthetic) |
| Server formatting · Prettier | `npm run format:check` in `server/` | Local and `verify`. `7a3a08e` added [format configuration](server/.prettierrc.json) and the script. | `0ce8ec8` fixes 15 files with syntax trees checked for equivalence. The [PA4 log](docs/ai-logs/huy.md#foundation-quality-gates) records exit 1 on an intentionally misformatted input and exit 0 after restoration. Repeated on the PA5 base in synthetic control `F1` (`server/src/zz-format-probe.js` -> exit 1, `[warn] src/zz-format-probe.js`; restored exit 0). [Synthetic controls](checks/pa5-ci-evidence.md#controlled-failure-demonstrations-synthetic) |
| Server lint · ESLint | `npm run lint` in `server/` | Local and `verify`. `7a3a08e` added [the configuration](server/eslint.config.js). It checks source and tests (`--max-warnings 0`) and rejects focused, skipped or TODO tests. | The [PA4 log](docs/ai-logs/huy.md#foundation-quality-gates) records exit 1 on an undeclared variable and `test.only`. A later lint run rejected the undeclared Node global `structuredClone`; the test-only global in `9c06be1` restored lint while keeping the test and rules ([recorded finding](checks/pa4-acceptance.md#final-field-validation-review)). Repeated on the PA5 base in synthetic controls `E1` (Prettier-clean undefined name: format exit 0, lint exit 1 `no-undef`), `E2` (unused variable -> exit 1 `no-unused-vars`) and `E3` (`server/test/zz-only-probe.test.js` with `test.only` -> exit 1 `no-restricted-syntax`), each restored to exit 0. [Synthetic controls](checks/pa5-ci-evidence.md#controlled-failure-demonstrations-synthetic) |
| HTTP, role and business tests · Node test, required TAP, PostgreSQL | `npm test` in `server/` | Local and `verify`, repeated under `marking`. `d665d98` adds the test script and `7a3a08e` adds [required TAP reporting](server/test/helpers/required-tap.js). | Planned R5 RED `d7a9340` observed an absent preview route in [run 47350399765](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47350399765), exit 1. The preview implementation `d757783` is on the branch that passed in [run 47356196585](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47356196585). The [PA4 log](docs/ai-logs/huy.md#foundation-quality-gates) also records empty, skipped, TODO and failing test probes. |
| Client logic and mock regression · Node test | `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs` at root | Local and `verify`. Client tests start at `e8efdbe`, mock revision test at `ea2e2b7`, combined workflow step at `7a3a08e`. | Fresh baseline count is 14. #38 still needs command-specific failure evidence for this combined step. The browser pagination incident below was detected in review. |
| Production client build · Vite | `npm run build` in `client/` | Local and `verify`. `a8d9745` adds the build script, `7a3a08e` runs it on pushes. | Labelled synthetic control `B1` (`import './does-not-exist.js';` appended to `client/src/main.jsx`) exited 1 with a Vite/Rolldown build error and returned exit 0 (`built in 485ms`) after restore. [Synthetic controls](checks/pa5-ci-evidence.md#controlled-failure-demonstrations-synthetic) |
| Isolated Linux marking · Bash, Docker, PostgreSQL 17 and Node 22 | `bash checks/pa4-marking.sh` at root | Linux and CI `marking`. `39e9dd4` adds the profile. Images and dependencies are obtained first. Runtime uses an internal network and 1 CPU, 1 GiB and 256 processes. | Docker exit 125 in [run 47397749966](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397749966), repaired by `15cd992` and a successful [repeat](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398388842). Details below. |

Formatting and lint cover the `server/` directories configured in the scripts; there is no client formatter or linter. The lock audit (`checks/pa4-foundation.mjs`) checks only `server/package-lock.json` (179 packages). `client/package-lock.json` has 54 registry SHA-512 entries and one install-script flag on the macOS-optional dev dependency `node_modules/fsevents`; both CI and local instructions run `npm ci --ignore-scripts`, so Huy kept the lock audit scoped to `server/package-lock.json` for PA5 rather than adding a hard-coded exemption. This repository has no active project pre-commit hook (`.git/hooks` holds only samples); the separately installed dispatcher in Huy’s workstation only calls a project hook when present. Hosted workflow history begins in PA4 (`7a3a08e`, 2026-12-04 09:20 UTC), so PA2 and PA3 checks remain manual historical records. Before PR #43 the Actions API held 55 runs (35 `push`, 20 `pull_request`; 52 successful, 3 failed). The unedited public capture [checks/ci-runs.png](checks/ci-runs.png) (taken at 57 runs, showing the newest 25 rows `#57`–`#33`) displays Huy’s PA5 runs (`#51`–`#55` on `feat/pa5-huy` and `main`), Phúc’s first `feat/pa5-phuc` push and PR runs at `3b9402c` (`#56` [47638227391](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638227391), `#57` [47638246108](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638246108)), and the PA4 marking failure (`#36`/`#37`) followed by its green correction (`#38`/`#39`). The final PR #43 head `991ca85` passed runs `#58` ([47638787178](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638787178)) and `#59` ([47638792302](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47638792302)), and the merge commit `30e8571` on `main` passed run `#60` ([47728297597](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47728297597)). Phúc’s #39 handoff is integrated via [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43) and [checks/pa5-ci-evidence.md](checks/pa5-ci-evidence.md); Học’s #38 test/incident handoff remains pending before Huy runs the documented commands on the approved `final` tag.

## How to run them

Use the submitted folder or a fresh full checkout and check out `final`. Keep the real `.git` directory. For the Linux lane, use Docker, Bash and OpenSSL. For the direct commands, install Node 22.23.5 with its bundled npm and PostgreSQL 17. The verified PA5 setup run used PostgreSQL 17.12. Before the test command, create an empty local database for this project and use a role that owns it and can create schemas. The server test fixtures seed their own schemas and remove them after the tests. Use a separate disposable database for a manually seeded application.

From the repository root, install each lock in its own directory.

```sh
(cd server && npm ci --ignore-scripts)
(cd client && npm ci --ignore-scripts)
```

For local checks, copy `server/.env.example` to `server/.env` and set a database URI for the disposable database and a new random signing key. On Bash, `openssl rand -hex 32` generates a suitable value. Keep the environment file private. These are the settings used by the app.

| Setting | Fresh-copy value or purpose |
|---|---|
| `PORT` | `3001` for the real server. Vite dev and preview forward `/api` there. |
| `DATABASE_URL` | URI for the dedicated PostgreSQL 17 database and role. Replace the loopback placeholder with the actual local connection. |
| `JWT_SECRET` | Random signing secret for this run. The example is blank. |
| `UPLOAD_DIR` | Dedicated private upload directory outside `server/src`. The example’s `./uploads` resolves under `server/`. |
| `APP_TODAY` | Retain the example starting instant for the seeded product story. Tests supply their own values where needed. |
| `DEMO_ENABLED` | Use `true` for synthetic marking data and `false` for ordinary operation. |

Run the root gates.

```sh
node checks/pa4-foundation.mjs
node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs
```

From `server/`, run the configured format, lint and HTTP commands.

```sh
npm run format:check
npm run lint
npm test
```

From `client/`, build Vite using the checked-in lock.

```sh
npm run build
```

From repository root on Linux with Docker, run the same isolated command as the marking job.

```sh
bash checks/pa4-marking.sh
```

On Windows with Git Bash and Docker Desktop, prefix `MSYS_NO_PATHCONV=1` (`MSYS_NO_PATHCONV=1 bash checks/pa4-marking.sh`) so Git Bash does not rewrite the container mount paths; the script itself is unchanged ([local/CI parity](checks/pa5-ci-evidence.md#local-and-ci-parity)).

For a browser check, point `server/.env` to the dedicated demo database, run `npm run seed` and then `npm start` in `server/`. The seed resets that disposable demo state. In `client/` run `npm run preview` and open the shown local address. The client uses the relative `/api` with Express, and browser verification blocks external requests. Start each independent contract file and each owner check from a fresh seed. [Backend and per-rule checks](BACKEND.md#rules-and-checks) · [Frontend flows](FRONTEND.md#routes) · [Actions](https://github.com/ThaiQuangHuy2906/clubflow/actions)

The official PA4 contract checker is a supplemental Huy-side release check. The commands above use tracked project files and installed dependencies. The final-run transcript is generated on the exact tag and delivered at `clubflow/checks/gates-final.txt` in the ZIP. [Final evidence and extraction procedure](PA5_Todo.md#final-build-and-release--40)

Huy’s Windows replay on the setup tree passed the current 72 server tests, 119 contract examples across 27 indexed operations, all 11 independently seeded files, all 13 rule checks and both real browser journeys. The three rebuilt dist asset digests match the PA4 ZIP receipt. The original-source replay reproduced the single R6 exception. The tested browser measures include authorized PDF bytes, persisted state after restart and the forced sign-in transition. [Baseline results](docs/ai-logs/huy.md#pa5-huy-baseline-replay)

## Rules file timeline

Dates are ICT. The rows reflect file diffs in the accessible Git history. Integration merges are identified by comparing the rules blob to both parents.

| Date | Commit | Rule added, replaced or merged and its reason |
|---|---|---|
| 2026-11-08 | `c2cbe6f` | Created the PA2 rules for the static no-build prototype. Set primary screen ownership, responsive checks, evidence and the human approval sequence for commits, push and merge. The same commit records the initial course scope. |
| 2026-11-08 | `8b6babc` | Added repository provenance. Clarified the team would start a new Git history for the classwide project selected from another PA1 team, keep the same membership and invite collaborators. The accompanying brief and source-of-truth diff correct the earlier repo assumption. |
| 2026-11-23 | `b5fec55` | Replaced the prototype rules with React/Vite, contract → mock → verified scaffold → branches, member-owned files and integration by Huy. The lines requiring personal prompt/log files and Huy-only merge trace to the executed R0 request and result. [R0 record](docs/ai-logs/huy.md#r0) · [Original brief at the PA3 submission](https://github.com/ThaiQuangHuy2906/clubflow/blob/505bf94c372967fe60ed6b47e32f91694024dd18/brief.md#L694) |
| 2026-12-04 | `599f028` | Appended PA4 Node/Express/PostgreSQL, locked install without scripts, mandatory signing secret, test-first HTTP and artifact rules. The setup prompt calls for exact role, transaction, seed and verification boundaries. [PA4 setup log](docs/ai-logs/huy.md#pa4-setup) |
| 2026-12-04 | `23882cc` | PR #14 carried `599f028` into main. The file is byte-identical to the branch parent. |
| 2026-12-04 | `6d3e393` | Added a line requiring comparison of prompt evidence with the actual displayed request before committing. Huy spotted formatting escapes in recorded prompts. The rule and repair restore line breaks, list markers, URLs and globs while preserving literal backslashes. [Correction log](docs/ai-logs/huy.md#prompt-evidence-correction-and-configuration-integration) |
| 2026-12-04 | `0694f4c` | PR #21 brought the `6d3e393` wording into main through its branch parent. The merged file matches that parent. |
| 2026-12-05 | `28c2574` | Activated the PA5 command list, exclusive writable scopes, chronological evidence, controlled experiment labels and human approval gates. Kept PA3/PA4 rules in a historical disclosure. [PA5 setup log](docs/ai-logs/huy.md#pa5-setup) |
| 2026-12-05 | `eb83095` | PR #41 entered main with the rules blob from `28c2574` via its feature parent. The merge adds no wording. [PR #41](https://github.com/ThaiQuangHuy2906/clubflow/pull/41) |

## Self-review

| Milestone and assistant output | Original detector | Repair and observed outcome | Rule or follow-up decision |
|---|---|---|---|
| PA2 · Claude Code’s Schedule prototype sent Edit A01 and A04 to a form preselected for A03. Four Edit links shared that target. The original inspection branch appeared at `8b510dd`, whose schedule blob is also in `8c48d3d` in submission history. | Huy clicked the Edit links in the [PR #3 review](https://github.com/ThaiQuangHuy2906/clubflow/pull/3#pullrequestreview-5818778990). The initial validator and link-exists check missed the record mismatch. [Phúc’s log](docs/ai-logs/phuc.md) | `63cda2d` gave the links separate, record-specific fieldsets. Statically checked 5 of 5 link/legend matches on the merged Schedule page at `fee77ae`. The contemporaneous log also records the repair. [Fix commit](https://github.com/ThaiQuangHuy2906/clubflow/commit/63cda2d) | The team tightened the check to require matching record identity. The existing PA2 interaction checks covered the obligation, so this incident has no separate rules-file edit. |
| PA3 · Codex’s filtered application review in A3 at `578dcbd` could show `Page 2 of 1` after the last row on page 2 left the filtered set. | Huy used Chrome against the mock at PR head `aea32f5`, and recorded the symptom in the [PR #4 review](https://github.com/ThaiQuangHuy2906/clubflow/pull/4#pullrequestreview-6044796865). [Học’s log](docs/ai-logs/hoc.md#pr-4-review-fixes--c7-and-c11-2026-11-26) | `ecb1040` computes the last valid page from the new response, changes just the page parameter and reloads the rows. Học checked return to page 1, preserved filters and the eventual empty state. The reviewer approved the corrected head before merge `bf11be8`. [Fix](https://github.com/ThaiQuangHuy2906/clubflow/commit/ecb1040) · [Approval](https://github.com/ThaiQuangHuy2906/clubflow/pull/4#pullrequestreview-6091596055) | The existing rule already required API-sourced counts and meaningful empty states. The repair added the state transition and review check. |
| PA4 · Codex’s isolated marking profile at `39e9dd4` tried to create a `tmpfs` destination beneath a read-only bind. | The actual Actions `marking` job stopped at Docker initialization with exit 125. Its sibling `verify` job passed. [Failing job](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397749966/job/145267696692) · [PA4 log and verification](checks/pa4-acceptance.md#linux-marking-profile-and-runtime-rules) | `15cd992` creates the mount destination first and binds the full repository read-only so the seed can read repository assets. It preserves the internal network, private upload mount and resource limits. The same job passed 68 tests, two seeds and the HTTP startup probe on the repair. [Fix](https://github.com/ThaiQuangHuy2906/clubflow/commit/15cd992) · [Passing job](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398388842/job/145269915311) | The script fixed the mount order and the existing offline gate stayed mandatory in CI. The earlier PA4 rule already required this profile. |

These incidents have concrete original detection evidence. Controlled formatting/lint inputs and the planned R5 RED separately show gate sensitivity. The PA4 original-blob replay retains the single R6 disagreement with the saved-window example. The early R3, S1 and S3 RED evidence has the limitations recorded in the PA4 acceptance report. [Original test history and limits](checks/pa4-acceptance.md#test-history-and-grading-limits)

Three original root log entries were cross-checked during this review.

- PA2 at `481144c` describes the PR #2 review. The `f1dbff3` diff and merged `4c90e73` blob contain the missing labelled note fields, disabled decision controls and CV target. [Archived entry](https://github.com/ThaiQuangHuy2906/clubflow/blob/481144ca32eaf1808f4b9c310f1c81af3ef723e2/AI-LOG.md#L37) · [Review](https://github.com/ThaiQuangHuy2906/clubflow/pull/2#pullrequestreview-5818778907)
- PA3 at `505bf94` describes the reviewed-revision change. PR #5’s `9f733e0` tree equals the merge `a74369d` tree. The contract and regression diffs support per-application and campaign revision handling. The published self-review reports the contract checker run and the in-memory restart limit. [Archived entry](https://github.com/ThaiQuangHuy2906/clubflow/blob/505bf94c372967fe60ed6b47e32f91694024dd18/AI-LOG.md#L251) · [Self-review](https://github.com/ThaiQuangHuy2906/clubflow/pull/5#issuecomment-7168842674)
- PA4 at `6918986` records PR #25. The head `7a3a08e` and merge `7430f41` trees match. The resulting main run logged 22 backend tests and 14 client/mock tests passing, and a successful Vite build. The individual logical dump and restart probes were recorded in the personal log. [Archived entry](https://github.com/ThaiQuangHuy2906/clubflow/blob/691898608978fc6e817303158e354474e7b4a10f/AI-LOG.md#L437) · [Main workflow job](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47306520384/job/144950818778)

## Human gates

| Decision or operation | Who performed it and why that control is there | Evidence |
|---|---|---|
| Integrate to `main` | Huy reviewed the affected files and sent separate exact-head approvals for publication and merge on [PR #41](https://github.com/ThaiQuangHuy2906/clubflow/pull/41) (setup) and [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43) (#39 CI evidence, merged at `991ca854` -> `main@30e8571`). Assistants operated the GitHub CLI under his account only after matching each approved head and green CI checks. On PR #43 Huy also retained the scope decisions to keep `checks/pa4-foundation.mjs` server-only and keep `main` without GitHub branch protection for PA5. | [Setup approvals](brief.md#pa5-setup-publication-and-merge) · [PR #43 review and approval](brief.md#pa5-huy-pr43-review-and-merge) · [PR #41](https://github.com/ThaiQuangHuy2906/clubflow/pull/41) · [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43) · [Integration log](docs/ai-logs/huy.md#pa5-huy-pr43-integration-log) |
| Run and verify the PA2 validator upload | Huy personally ran the W3C Nu file upload after the assistant’s requests hit a 403 verification page. He supplied the results. The assistant repaired the required selection after the human found the validator complaint. | [Root log with Rejected entry](AI-LOG.md#2026-11-08--huy-01-create-recruitment-campaign) · [Huy’s validator record](docs/ai-logs/huy.md) · [Archived validator result](checks/validator-index.pdf) |
| Approve the claimed score | For PA2, Huy communicated the team’s decision to submit 98 / 100 after checking that original prompt records were incomplete. The team kept the score decision and used Codex to organize evidence and package the approved result. | [Reason and Rejected decision](AI-LOG.md#2026-11-09--recheck-the-proposed-score-against-evidence) · [Team decision in the submitted brief](https://github.com/ThaiQuangHuy2906/clubflow/blob/481144ca32eaf1808f4b9c310f1c81af3ef723e2/brief.md#L505) |
| Reset or change the database | Huy authorized separate disposable PostgreSQL schemas for the PA4 checks. Codex ran the seeded resets there. Reviewed schema code and the same-client transaction gates protect the app data. | [PA4 execution requests](brief.md#pa4-execution-brief) · [Schema and seed integration](docs/ai-logs/huy.md#schema-and-seed-integration) · [Backend model and checks](BACKEND.md#data-model) |
| Confirm a schedule, publish results or disclose a CV | ClubFlow checks Executive access for confirmation and publication, and owner or authorized staff access for a private CV. The recorded browser runs use a synthetic Executive, Applicant and Interviewer operated by Codex. A production human action would require the appropriate role and consent for real data. | [Rules and access](BACKEND.md#rules-and-checks) · [Demo journey and persistence](checks/pa4-acceptance.md#rebuilt-frontend-and-durability) |
| Approve the PA5 tag and officially submit | Huy retained both decisions in the executed #40 request. Tagging and packaging require separate approvals on the verified commit. Huy performs the submission from the course account. Huy reported successful PA4 submission. Its archive and receipt were verified locally. The PA5 team release and official submission are pending. | [Actual integrator request](brief.md#pa5-huy-execution) · [Archive and release procedure](PA5_Todo.md#final-build-and-release--40) |

`main` currently has no GitHub branch-protection rule (`HTTP 404`) and no repository rulesets (`[]`), so a failing CI run does not block merges by repository configuration. Huy’s exact-head review and explicit merge approval are the enforced human control. The protected RED review workflow also has a recorded exception. Phúc explicitly chose to ask Claude Code to proceed on his PA4 branch before Huy’s RED review. The contemporaneous record preserves that decision. [Phúc’s PA4 log](docs/ai-logs/phuc.md#pa4-2--decision-implement-before-huys-review)

At the PA5 setup checkpoint, a redacted scan checked all 39 local refs, 48 advertised GitHub ref entries covering 33 distinct object tips already present locally, and 755 text plus 35 binary blobs in the local object store. The scan checked committed real env paths, recognizable keys, bearer tokens and service credentials, including a separate check for database URI credentials outside local and placeholder hosts. It returned zero candidates. The scan is pattern-based. Secret review and ZIP exclusions are repeated at release. The environment example uses synthetic defaults and an empty signing key. [Environment example](server/.env.example) · [Huy’s audit record](docs/ai-logs/huy.md#pa5-huy-execution-log)

## What we would change

Set up the real HTTP test gate in CI before opening feature branches. An Executive success control through Express and PostgreSQL, paired with an unauthorized refusal, would make an absent route or leaked access visible at the first integration point. The PA4 R5 run showed why the success control matters, and the required reporter made an empty or focused run fail. Keeping that command identical locally and in CI would make the first failures easier for each owner to reproduce.
