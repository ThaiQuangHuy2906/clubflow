<a id="pa6-self-assessment"></a>
<!-- PA6 WORKING DRAFT AT SETUP (#45, remediated after independent review). After full-team integrated acceptance and share agreement in #49, replace TBD shares/points with team-approved values and export ONLY this active PA#6 section (above the "---" separator) to SELF_ASSESSMENT_REPORT.pdf in English. Preserve all historical PA5, PA4 and PA3 sections below unchanged. -->

# Self-assessment — PA#6 — 24127044-24127177-24127505

Team total we claim: **TBD / 100** (build + workflow; *to be finalized only after PA6 integrated live verification on the exact demo build and full-team approval under [#49](https://github.com/ThaiQuangHuy2906/clubflow/issues/49)*)

## 1. Who did what

| Student ID | Full name | Share (%) | What this member did (commits, files, log entries) |
|---|---|---|---|
| 24127044 | Lê Nguyễn Quốc Học | TBD | Application intake, private `%PDF-` CV storage/downloads, Executive screening & CSV export, campaign-wide results & owner notifications (`client/src/features/applications/**`, `server/src/applications/**`, `server/test/applications/**`; PA3 PR #4 `ecb1040`, PA4 PR #33 `5a1d0a2..a1f0bde`, PA5 PR #44 `48d3e69` `checks/pa5-test-evidence.md`); PA6 [#47](https://github.com/ThaiQuangHuy2906/clubflow/issues/47) (`F5–F7, F11`, single-change `W1` dossier lead, cross-review of `#48`, candidate video dry-run) & `#49` final integrated `<= 4-min` main-flow recording and final W1 sign-off; logs in [docs/ai-logs/hoc.md](docs/ai-logs/hoc.md). |
| 24127177 | Thái Quang Huy | TBD | Shared architecture, 27-endpoint API contract & mock, PostgreSQL 17 23-table schema/seed, `scrypt` + HS256 JWT auth & `S1–S4`, public/Executive campaign management (`docs/api/**`, `server/src/{db,middleware,auth,demo,campaign}/**`, shared `client/src/*` & `features/campaign/**` excl. C4, `HARNESS.md`, `AGENTS.md`, `AI-LOG.md`; PA3 PRs #5/#6, PA4 PRs #14–#31/#34–#37, PA5 PRs #41/#42 `576fe5a6`); PA6 [#45](https://github.com/ThaiQuangHuy2906/clubflow/issues/45), [#46](https://github.com/ThaiQuangHuy2906/clubflow/issues/46) (`F1–F3`, `W1.2/W2.3/W3/W4`, candidate 3-slide deck) & `#49` final integration, 3-slide PDF, consolidated `SELF_ASSESSMENT_REPORT.pdf` & Form payload; logs in [docs/ai-logs/huy.md](docs/ai-logs/huy.md). |
| 24127505 | Trần Hoàng Phúc | TBD | Interview setup (6 C4 files in `client/src/features/campaign/`), first-fit draft scheduling, applicant/interviewer/room overlap rechecks, 4-gate schedule confirmation lock, assigned interviewer workspace & assessments (`client/src/features/scheduling/**`, `server/src/scheduling/**`, `server/test/scheduling/**`; PA3 PR #7 `e4159e8`, PA4 PR #32 `d7a9340..b46b79c`, PA5 PR #43 `991ca85` `checks/pa5-ci-evidence.md` & `checks/ci-runs.png`); PA6 [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48) (`F4, F8–F10`, `W1.5/W2.1/W2.2`, candidate demo runbook, cross-reviews of `#46/#47`) & `#49` final exact-demo-SHA `W2.1` CI verification, Meet rehearsal choreography & cold-start fallback machine certification; logs in [docs/ai-logs/phuc.md](docs/ai-logs/phuc.md). |

Total: 100 *(pending explicit agreement by all three members in [#49](https://github.com/ThaiQuangHuy2906/clubflow/issues/49); never inferred from rubric weights or commit counts)*.

## 2. The final build — 60

| # | Feature | Max | Points | Baseline & Pending PA6 Verification Evidence (Files, Endpoints, Tests & Live Checks) |
|---|---|---:|---|---|
| F1 | Published campaign page | 3 | TBD | `PublicCampaignPage.jsx`, `GET /api/campaign` (`server/src/campaign/snapshots.js`), `server/test/campaign/public-read.test.js`. Verified live in `#46` (`0db4695f`) on Express `:3001` + PostgreSQL 17.12 + Chrome `:4173` (UTC+7 dates, quotas, requirements, empty pre-publish control, Visitor `Apply -> /sign-in -> /apply/content`, `0` overflow `360/768/1280px`; [checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md); integrated `#49` check pending). |
| F2 | Sign-in and roles | 6 | TBD | `auth.jsx`, `router.jsx`, `api.js` (`sessionStorage`, `401` expiry redirect), `POST /api/auth/login` (`scrypt` + HS256 JWT), `middleware/auth.js` (`S4`). Verified live in `#46` (`0db4695f`): `72/72` server tests, single-rule `pa4-rules.mjs` `S1/S2/S3/S4` PASS, Chrome across all 5 accounts / 3 roles (homes, reload persistence, cross-role UI denial & API `403`, sign-out clearing `sessionStorage`, protected `returnTo`, rotated-key `401` expiry redirect; [checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md); integrated `#49` check pending). |
| F3 | Create and publish a campaign | 6 | TBD | `CampaignEditorPage.jsx`, `CampaignFields.jsx`, `GET/PUT /api/campaign/draft`, `POST /api/campaign/publication` (`R1`, `8a80c8c`). Verified live in `#46` (`0db4695f`): single-rule `pa4-rules.mjs R1` PASS, `119/119` full + `11/11` per-file `contract-check.mjs`, Chrome `Begin creation walkthrough` -> add/remove rows -> draft reload -> per-field UI & API `400` refusal -> Preview -> Publish -> Express restart persistence ([checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md); integrated `#49` check pending). |
| F4 | Interview setup | 4 | TBD | `InterviewSetupPage.jsx` & 5 companion C4 files, `GET/PUT /api/campaign/setup` (`server/src/scheduling/setup.js`), `setup.test.js` (interviewer position qualifications & availability, room selection, `15/20/30`-min campaign duration, PO #1 window freeze on 1st application; PA6 live browser & reload check pending in `#48/#49`). |
| F5 | Apply | 7 | TBD | `ApplyPage.jsx`, `POST /api/applications` (`submission-form.js`, `applications/router.js`), `submission.test.js` (`R2` `<= 300` words, `>= 3` PO #2 slots, open intake), `storage.test.js` (`R3` `409 DUPLICATE_APPLICATION` -> opens existing ID; `S5` `<= 5 MiB` `%PDF-` magic bytes & private UUID key), form-value retention on `400`/`409` (PA6 live browser & single-rule `pa4-rules.mjs R2/R3/S5` check pending in `#47/#49`). |
| F6 | My applications | 4 | TBD | `MyApplications.jsx` (`/me/applications`, `/me/applications/:id`), `GET /api/applications`, `GET /api/applications/:id` (`reads.js`), `reads.test.js` & `read-scope.test.js` (`S4` owner-only rows, published screening status, confirmed interview time/room, published result; PA6 live browser & reload check pending in `#47/#49`). |
| F7 | Application review | 7 | TBD | `ReviewPage.jsx`, `ReviewDetail.jsx`, `review.css` (`>= 80rem` side-by-side drawer), `GET /api/applications/export`, `GET /api/applications/:id/cv`, `PATCH .../screening`, `POST .../screening/publication` (`screening.js`), `screening.test.js` (`R4` sibling isolation, `S1` literal search/sort allowlist, `S4` Executive-only private note, filter retention on close; PA6 live check & single-rule `pa4-rules.mjs R4/S1/S4` pending in `#47/#49`). |
| F8 | Draft schedule | 8 | TBD | `SchedulePage.jsx`, `GenerateForm.jsx`, `ScheduleTable.jsx`, `AssignmentEditor.jsx`, `ExportButton.jsx`, `POST /api/schedule/draft`, `PUT /api/schedule`, `GET /api/schedule/export` (`evaluate.js`, `schedule.js`), `first-fit.test.js` (`R5`), `draft.test.js` (`R6` applicant/interviewer/room `Conflict` naming both IDs, `Unassigned` reasons, `schedule.csv` export; PA6 live check & single-rule `pa4-rules.mjs R5/R6` pending in `#48/#49`). |
| F9 | Confirm the schedule | 6 | TBD | `ConfirmPanel.jsx`, `POST /api/schedule/confirmation` (`confirmation.js`, `b4c19d1`, `b2eb2cc`), `confirmation.test.js` & `schedule-deadline.test.js` (`R7` summary, 4-gate `409 CONFIRMATION_BLOCKED` naming offending IDs, post-confirmation UI read-only & API `409 LOCKED`; PA6 live check & single-rule `pa4-rules.mjs R7` pending in `#48/#49`). |
| F10 | Interviews and assessments | 5 | TBD | `MyInterviewsPage.jsx`, `InterviewPage.jsx`, `InterviewCv.jsx`, `AssessmentSection.jsx`, `GET /api/interviews`, `GET /api/interviews/:id`, `POST /api/interviews/:id/assessment` (`interviews.js`), `cv-download.js`, `interviews.test.js` (`R8`, `S4` assigned-only interviews & CVs, one post-interview assessment; PA6 live check & single-rule `pa4-rules.mjs R8/S4` pending in `#48/#49`). |
| F11 | Results | 4 | TBD | `ResultsPage.jsx`, `MyApplications.jsx`, `GET /api/results`, `PUT /api/applications/:id/result`, `POST /api/results/publication`, `GET /api/notifications` (`results.js`, `f30f9cf`), `results.test.js` (`R8` PO #2 `Pass`/`Fail` + unassessed `Absent`/`Attended` handling, single campaign release, owner `resultPublished` notices; PA6 live check & single-rule `pa4-rules.mjs R8` pending in `#47/#49`). |
| | **Build total** | **60** | **TBD** | *Valid levels per row: Full / Partial (`1.5`, `3`, `2`, `3.5`, `4`, `2.5`) / None (`0`). Scored only after full real-backend browser acceptance (including mandatory campaign-creation-to-result main flow) and reload durability verification on the integrated build in [#49](https://github.com/ThaiQuangHuy2906/clubflow/issues/49).* |

## 3. Our LLM workflow — 40

### W1. One real change, through the whole workflow — 16
The single coherent change to present (final single selection locked by Học in [#47](https://github.com/ThaiQuangHuy2906/clubflow/issues/47) with Huy `W1.2` and Phúc `W1.5`, without conflating unrelated PR commits):
- **Candidate A (Candidate — PA3 PR #4 Review Fix):** `docs/ai-prompts/hoc.md:328` + `AGENTS.md@521f3a9` -> verify true pre-prompt branch head `aea32f5e` vs post-prompt merge `80db1d0d` -> `ecb10408` (`ReviewPage.jsx`, `ReviewDetail.jsx`, `ResultsPage.jsx`; `0` bytes in tests/`docs/api/`/`mock/`) -> local `npm run build`, `14` Node tests & 2-tab Chrome check (`docs/ai-logs/hoc.md:601–616`) + PR #4 approval `6091596055` -> `AI-LOG.md:243–250, 285–293` (literal `Rejected`). *Honest nuance:* verify true pre-handoff commit before claiming `W1.2`; predates PA4 GitHub Actions CI.
- **Candidate B (Candidate — PA4 Issue #11 / PR #33 `screening.js` Slice ONLY):** `brief.md:1401–1417, 2588–2597` + `docs/ai-prompts/hoc.md:333–372, 416–424` -> verify true pre-prompt commit `b49ffa9d` (post-prompt RED `19a0ae06` -> `66c6b2aa` is RED-to-GREEN, not pre-handoff) and true pre-review head `73730841` -> PR #33 review REDs `93f476ba`/`4a6f89bd` -> `screening.js` fixes `e9ece55d`/`e2e82a35` -> Actions CI `#34/#35` (`47396728953`, `47397089317`) -> `AI-LOG.md:451–458`. *Explicitly excludes unrelated PR #33 commits `ba1b588` (storage) and `a1f0bde4` (read-scope); honest nuances:* verify true pre-handoff chronology, multi-slice continuation prompt (`hoc.md:419`), Huy-authored review fixes under `brief.md:2592–2594`, and `Changed:`-vs-`Rejected:` wording in `AI-LOG.md:455`.
- *(Alternate C candidate verified separately: PA4 PR #32 `scheduling/router.js` true pre-review `fe2ab65d` -> post-prompt RED `d24301c6` -> `395e516a`, `AI-LOG.md:443–446`.)*

| # | What we show | Max | Points | Repository Evidence Ready to Open (Candidate A / Candidate B — single selection locked in `#47`) |
|---|---|---:|---|---|
| W1.1 | The brief we gave the assistant: goal, constraints (files it may touch, tests it must not edit), how we knew it was done | 4 | TBD | **Cand. A:** `docs/ai-prompts/hoc.md:328` + A3/A4 constraints (`brief.md:832–850, 1153–1183`, `AGENTS.md@521f3a9` protecting `docs/api/` & `mock/`). **Cand. B:** `brief.md:1401–1417` (explicit `"Do not alter ... test expectations to get a pass"`), `docs/ai-prompts/hoc.md:333–372, 416–424`, `brief.md:2588–2597` (`#47`). |
| W1.2 | The commit before the handoff, so `git diff` isolates what the assistant changed | 2 | TBD | **Binary `2 / 0` (chronology audited in `#46`, awaiting single-selection lock with `#47`).** [checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md#2-w12--true-pre-handoff-commit--git-diff-isolation-audit-2-pts-binary-2--0) verifies true pre-prompt vs post-prompt SHAs: **Cand. A** (`aea32f5e` pre-prompt vs `80db1d0d` -> `ecb10408`, `5` files `+217/-42`), **Cand. B1/B2** (`b49ffa9d` pre-prompt -> `19a0ae06` -> `66c6b2aa`; pure pre-review `73730841` -> `e9ece55d`/`e2e82a35`, `3` files `+104/-9`, `0` test edits RED->GREEN), and **Alt. C** (pre-review `fe2ab65d` -> `d24301c6` -> `395e516a`, `2` files `+32/-3`). |
| W1.3 | The check that ran after the assistant's change (tests, CI, script) and its result | 4 | TBD | **Cand. A:** `npm run build` + `14` Node tests + 2-tab Chrome check (`docs/ai-logs/hoc.md:601–616`) & PR #4 approval `6091596055`. **Cand. B:** `required-tap.js` RED/GREEN (`docs/ai-logs/hoc.md:727–767`), Huy review REDs `93f476ba`/`4a6f89bd`, post-fix Actions CI [`#34` (`47396728953`)](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47396728953) & [`#35` (`47397089317`)](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397089317) (`#47`). |
| W1.4 | What we changed or rejected in the assistant's code, and why | 4 | TBD | **Cand. A:** Rejected stale pagination & multi-tab revision behavior flagged by Huy's PR #4 Chrome review `6044796865` -> fixed in `ecb10408`. **Cand. B:** Rejected `screening.js` leaving `can_begin = true` after screening writes (`e9ece55d`) and checking `<= 2000` length before Unicode trim (`e2e82a35`) — strictly excluding unrelated `ba1b588`/`a1f0bde4` (`#47`). |
| W1.5 | The `AI-LOG.md` entry for this change (*Changed / Rejected*), matching the commits | 2 | TBD | **Cand. A:** [AI-LOG.md](AI-LOG.md) lines `243–250, 285–293` (literal `Rejected` matching `ecb10408`). **Cand. B:** [AI-LOG.md](AI-LOG.md) lines `451–458` (matching `e9ece55d`, `e2e82a35`, `e424e99c`, documenting `Changed:`-vs-`Rejected:` wording transparently); cross-verified by Phúc (`#48`). |

### W2. Checks that catch the assistant — 12

| # | What we show | Max | Points | Repository Evidence Ready to Open |
|---|---|---:|---|---|
| W2.1 | The test run of the commit you demo (CI run or saved log), green — or which tests are red and why | 4 | TBD | **PENDING pushed submission/demo-candidate SHA CI (`P16`).** Immutable PA5 baseline `576fe5a6` green Actions runs: [`#70` (`47765589264`)](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47765589264) & [`#71` (`47767019349`)](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47767019349) (baseline `72` server / `14` client-mock tests). **Before claiming `W2.1` in `SELF_ASSESSMENT_REPORT.pdf` (`#49` Gate 1),** Phúc verifies an already-green immutable external GitHub Actions `verify` + `marking` URL on the actual pushed submission/demo-candidate SHA (no claim on unrun CI; no self-referential SHA commit loop); if a legitimate post-submission commit later updates the demo SHA before the live slot, Phúc re-verifies the new exact-demo-SHA CI URL and prepares the changed-row disclosure. |
| W2.2 | One time a check went red because of the assistant, and the commit that fixed it | 4 | TBD | Genuine assistant-caused failures (distinct from TDD RED `#22` and PA5 synthetic probes `L1..B1`): (1) `39e9dd45` failed Actions `marking` job [`145267696692`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397749966/job/145267696692) (`exit 125` read-only `tmpfs` mount, visible in [checks/ci-runs.png](checks/ci-runs.png)) -> fixed in `15cd992b` ([green run `47398388842`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398388842)); (2) `4eee5995` failed `npm run lint` (`no-undef` on `FormData`/`Blob`) -> fixed in `ba1b5889` ([checks/pa5-test-evidence.md](checks/pa5-test-evidence.md)) (`#48`). |
| W2.3 | How we stop the assistant editing the tests to make them pass (a rule, a diff check, a CI step, or a time we caught it) | 4 | TBD | Layered controls with explicit scope boundaries (no automated gate catches every weakened assertion alone): (1) ESLint `no-restricted-syntax` in [server/eslint.config.js](server/eslint.config.js) (`lines 26–38`, probe `E3`) catches static `.only/.skip/.todo/runOnly`; (2) [server/test/helpers/required-tap.js](server/test/helpers/required-tap.js) (`lines 4–30`) catches runtime `0`-test/empty/dynamic-skip/`todo`/`cancelled` runs; (3) 40-file first-committed test-blob replay ([checks/pa5-test-evidence.md](checks/pa5-test-evidence.md)) detects post-commit drift in pre-existing test files vs their first blob (catching R6 `83e23c4b` -> `3b850f28`), not weak brand-new tests; and (4) human review across working-tree (`git diff`), staged (`git diff --cached`), approved RED-to-GREEN (`git diff <red>..<green>`), and PR baseline-to-head (`git diff <base>..<head>`) diffs on `server/test docs/api mock`, distinguishing legitimate approved test changes from unauthorized weakening (`#46`). |

### W3. Our instructions to the assistant — 6

| # | What we show | Max | Points | Repository Evidence Ready to Open |
|---|---|---:|---|---|
| W3.1 | Our instructions file (`CLAUDE.md`, rules file, brief template), specific to this project | 2 | TBD | [AGENTS.md](AGENTS.md): ClubFlow stack (React 19, Vite 8, Node 22.23.5, Express 5, PostgreSQL 17), ports (`3001`, `5173`, `4173`), business/security rules (`R1–R8`, `S1–S5`), verbatim CI commands, exclusive tracked & `.pa6-validation/<owner>/` paths, `Refs #N` rule, and product never-list (`#45/#46`). |
| W3.2 | A change to that file after an incident, with the commit | 2 | TBD | **Binary `2 / 0`.** Commit `6d3e3938` (`git show 6d3e393 -- AGENTS.md`) adding the user-visible prompt comparison / transport-escape rule after Codex injected spurious `\` escapes ([docs/ai-prompts/huy.md](docs/ai-prompts/huy.md) line `1784`, [HARNESS.md](HARNESS.md) lines `97, 109`), plus `742740c5` (`#46`). |
| W3.3 | One line in that file that prevented a later mistake | 2 | TBD | **Causal audit verified in `#46` ([checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md#w33--causal-audit-a-specific-instruction-line-preventing-a-later-mistake-2-pts)):** (1) `AGENTS.md` transport-escape rule (`6d3e393`, `2026-12-04`) -> next day (`2026-12-05`, `7a2413a`, [docs/ai-logs/huy.md](docs/ai-logs/huy.md#L1206)) assistant detected & stripped incoming transport escapes before commit (*honest nuance:* log line does not cite `AGENTS.md` literally); (2) exclusive-writable-path rule (`599f028`) stopped assistants from editing Huy-owned files when hitting live defects in `#12` ([docs/ai-logs/phuc.md](docs/ai-logs/phuc.md#L208) -> `ca85e14`) and `#11` ([docs/ai-logs/hoc.md](docs/ai-logs/hoc.md#L785) -> `4ccdc53`). |

### W4. Decisions we kept for ourselves — 6

| # | What we show | Max | Points | Repository Evidence Ready to Open |
|---|---|---:|---|---|
| W4.1 | Real *Changed / Rejected* lines in `AI-LOG.md`, matching commits | 2 | TBD | Cross-member verified entries in [AI-LOG.md](AI-LOG.md): Huy (`25–27` -> `c9c2f11`; `462–465` -> `8462dc2..9c06be1`; `597–611` -> `742740c..6fec3f1`), Học (`37–39` -> `f1dbff3`; `289–291` -> `ecb1040`; `449` -> `ba1b588, a1f0bde`), Phúc (`49–51` -> `63cda2d`; `345–347` -> `e4159e8`; `445` -> `3b850f2`; `525–527` -> `991ca85`) (`#46`). |
| W4.2 | One human gate: a part the assistant was not allowed to decide (roles, database migration, payment, secrets), and who approved it | 2 | TBD | [HARNESS.md](HARNESS.md) (`## Human gates`, lines `123–136`) & [AGENTS.md](AGENTS.md): SQL schema locked to Huy's `server/src/db/schema.sql` & disposable DB authorizations (`brief.md:2519, 3427`), blank secrets in `server/.env.example` (`c6d8d78`) + `config.js` startup gate, and Thái Quang Huy's exact-SHA approvals before merging PRs `#25, #41–#44` to `main` (`#46`). |
| W4.3 | One task we chose not to give the assistant (`Tool: none`), and why | 2 | TBD | **PENDING (not yet satisfied at setup).** Zero historical `Tool: none` entries exist at `576fe5a6` (PA2–PA5 retained human tasks were recorded under `Rejected:` and remain untouched). Remains pending until a genuine human-only PA6 task is actually performed without any AI assistant and logged honestly with literal `Tool: none` and rationale under `AI-LOG.md` `## PA#6` (`#46/#49`). |

| Part | Max | Points |
|---|---:|---|
| Build total | 60 | TBD |
| Workflow total (W1–W4) | 40 | TBD |
| **Team total** | **100** | **TBD** |

## 4. What does not work yet

- **PA6 integrated verification still pending `#47`, `#48`, and `#49`:** Huy's `#46` runtime verification on `0db4695f` (`F1–F3`, `R1`, `S1–S4`, `72/72` server tests, `14/14` client/mock tests, `119/119` full + `11/11` per-file `contract-check.mjs`, Chrome direct + creation + Express restart + rotated-key `401`) passed with `0` defects ([checks/pa6-huy-campaign-and-workflow.md](checks/pa6-huy-campaign-and-workflow.md)). Học's (`#47`: `F5–F7, F11`, `R2–R4, R8, S5`), Phúc's (`#48`: `F4, F8–F10`, `R5–R8`, Docker `pa4-marking.sh`), and full integrated `#49` live end-to-end verification remain to be completed before finalizing any claimed points.
- **No navigation-away modal on unsaved schedule preview edits:** Leaving `/executive/schedule` while an unsaved draft preview is displayed discards the preview without a browser confirmation dialog (an inline notice warns the Executive on screen; [FRONTEND.md](FRONTEND.md#not-done)).
- **No separate in-app notification row for CV screening rejection:** An open product-owner question ([BACKEND.md](BACKEND.md#not-done)); rejected applicants see `Rejected at CV screening` and any optional applicant-facing reason directly on `/me/applications` once screening is published, while `GET /api/notifications` emits final `Pass`/`Fail` notifications upon campaign results publication.
- **No applicant withdrawal endpoint and server-only formatter/linter scope:** Self-withdrawal is outside `F1–F11`; Prettier, ESLint, and `checks/pa4-foundation.mjs` check `server/` (`client/` uses `npm ci --ignore-scripts`, Vite production build, and Node unit tests); `main` relies on Huy's exact-head manual merge gate rather than a GitHub branch-protection ruleset ([HARNESS.md](HARNESS.md#the-gates)).
- **Pending PA6 execution, workflow-evidence, and submission items (`#46–#49`):** Single-change `W1` selection & true pre-handoff chronology audit (`#47/#46/#48`), `W3.3` causal-evidence audit (`#46`), genuine human-only `Tool: none` task execution (`W4.3`), green immutable CI verification on the actual pushed submission/demo-candidate SHA before claiming `W2.1` (plus post-submission demo-SHA re-verification if later updated, `#49`), agreed Section 1 contribution shares and 25-row claimed scores, final integrated `24127044-24127177-24127505_slides.pdf` (3-slide default unless instructor clarifies optional 4th), final integrated `<= 4-min` main-flow recording (`24127044-24127177-24127505_main-flow.mp4` + YouTube link), `SELF_ASSESSMENT_REPORT.pdf` export (examiner-accessible link without unnecessary personal-data exposure), and full-team cold-start Meet rehearsal.

---

# ClubFlow PA5 self-assessment

Submitted by: 24127044 — Lê Nguyễn Quốc Học

Submitted by: 24127177 — Thái Quang Huy

Submitted by: 24127505 — Trần Hoàng Phúc

Total I claim: **99 / 100**. This is the team-approved projected PA5 self-assessment (planned archive `24127044-24127177-24127505_99.zip`) contingent on completing exact `final`-tag replay (`checks/gates-final.txt`) and independent ZIP extraction verification. The lecturer determines the awarded grade.

| Criterion | Max | I claim | Evidence |
|---|---:|---:|---|
| The rules file and how it changed | 15 | 15 | Streamlined 359-word (~1.8 min) [active rules](AGENTS.md) (`742740c`) matching `HARNESS.md` and CI commands verbatim, and [timeline](HARNESS.md#rules-file-timeline) across PA2–PA5 (`c2cbe6f`..`742740c`) with concrete lines traced to `AI-LOG.md` R0 (`b5fec55`), Huy’s prompt-escape incident (`6d3e393`) and Huy’s PA5 rubric audit (`742740c`). |
| Gates that run and can fail | 25 | 25 | [Gate matrix](HARNESS.md#the-gates), [CI evidence with 7 labelled synthetic RED/GREEN controls](checks/pa5-ci-evidence.md), [test gate evidence with R1–R8/S1–S5 map, original-blob replay and root sensitivity probe](checks/pa5-test-evidence.md), genuine unfiltered [Actions capture](checks/ci-runs.png) (PA4+PA5 with red `#36`/`#37` -> green `#38`/`#39`), integrated candidate verification on `7728ffc` (72/72, 14/14, 119/119, 13/13, both Chrome journeys), reproducible frozen `client/dist/` (`6fec3f1`, 3/3 PA4 SHA-256 digests on fresh Windows checkout) and [Linux CI #65–#67](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47758821589); `checks/gates-final.txt` is generated on the exact `final` tag paired with the exact-SHA Linux CI `marking` log. |
| Self-review | 25 | 25 | [Five verified incidents across PA2, PA3 and PA4](HARNESS.md#self-review) plus [full PA3/PA4 audit](checks/pa5-test-evidence.md#historical-assistant-incidents), including two automated-gate catches (CI `marking` exit 125 `39e9dd4` -> `15cd992`; ESLint `Blob`/`FormData` `4eee599` -> `ba1b588`) and one rule-adding incident (`6d3e393`). |
| Project AI log | 20 | 20 | [Root AI log](AI-LOG.md#pa5) with verified exact PA2 (`481144c`), PA3 (`505bf94`) and PA4 (`6918986`) prefixes, continuous incremental commits across PA2–PA5, all three members’ personal registers ([huy](docs/ai-logs/huy.md), [hoc](docs/ai-logs/hoc.md), [phuc](docs/ai-logs/phuc.md)), chronological prompts in [brief.md](brief.md#pa5-execution-record), and [five cross-member sampled entries](HARNESS.md#self-review). |
| Human gates | 10 | 10 | [Irreversible actions, operators and retained work](HARNESS.md#human-gates), `AGENTS.md` never-list, exact-head approvals (PRs #41/#43/#44 and Huy’s explicit `99 / 100` approval for PR #42), `Rejected` entries for retained human work (PA2 W3C upload, PA2 98/100 and PA5 93->99 score decisions), blank `DATABASE_URL=`/`JWT_SECRET=` (`c6d8d78`) in [server/.env.example](server/.env.example), and 822-blob zero-secret scan. |
| Commit history of the harness | 5 | 4 | Real multi-milestone `.git` history across PA2–PA5 with individual member identities and cleanly separated PA5 commits (`742740c`, `c6d8d78`, `6fec3f1`, dossier, prompts/personal logs, root `AI-LOG.md`); irreversible earlier PA2–PA4 mixed commits (`c2cbe6f`, `b5fec55`, `599f028`, `6d3e393`, `7a3a08e`, `9c06be1`, PA4 feature-bundled `AI-LOG.md` edits and `48d3e69`) place this criterion in the mixed-commits band (`2–4`) rather than `5/5`. |
| **Total** | **100** | **99** | **Projected PA5 self-assessment approved by Huy (subject to exact `final`-tag replay, `checks/gates-final.txt` and ZIP extraction verification); the lecturer determines the awarded grade.** |

### What I did not manage

Earlier milestones contain irreversible mixed commits (`c2cbe6f`, `b5fec55`, `599f028`, `6d3e393`, `7a3a08e`, `9c06be1`, PA4 `AI-LOG.md` updates bundled inside feature commits, and `48d3e69`), preventing a full `5 / 5` claim on Criterion 6 without rewriting history. Hosted CI began in PA4 (`7a3a08e`), formatting and lint cover `server/` only, `main` has no GitHub branch protection, the original PA4 R6 assertion still disagrees with the saved-window contract (`70/71` literal replay vs `72/72` current), and the local Windows release workstation lacks Docker (compensated by Ubuntu Linux GitHub Actions `marking` on the exact `final` SHA). Merging PR #42, tagging `final`, generating `checks/gates-final.txt` on `final`, and independent ZIP extraction verification remain the final release steps. [PA4 history limits](checks/pa4-acceptance.md#test-history-and-grading-limits)

### What I would do differently

Install the real HTTP gate in CI before the first feature branches and keep an authorized success control in each new suite. [Evidence behind the choice](HARNESS.md#what-we-would-change)

---

# ClubFlow PA4 self-assessment

For the ClubFlow team and CSC13008 marker. **Proposed total: 97 / 100.** This assessment covers the candidate based on `main@b952532` with the documented R7 deadline repair. The lecturer determines the awarded grade.

Submitted by: Lê Nguyễn Quốc Học (24127044), Thái Quang Huy (24127177), Trần Hoàng Phúc (24127505).

| PA4 criterion | Max | Self-assessment | Evidence |
|---|---:|---|---|
| Contract served | 15 | 15 | [Checker recheck](checks/pa4-acceptance.md#r7-deadline-repair-and-recheck). Full 119 / 119 across 27 / 27 operations, with 11 / 11 independently seeded files. |
| Rules R1–R8 | 15 | 15 | [13 fresh-seed rule checks](BACKEND.md#rules-and-checks), the [cross-module HTTP test](server/test/integration/acceptance.test.js) and the [R7 deadline regression](server/test/integration/schedule-deadline.test.js). |
| Whole flow on real API | 10 | 10 | [Browser and durability recheck](checks/pa4-acceptance.md#r7-deadline-repair-and-recheck). Both C1–C11 journeys passed on the built client with visible scheduling refusals, private PDF access and restart persistence. Signing-key rotation led to sign-in. |
| Structure, database and seed | 5 | 5 | [Linux marking profile](checks/pa4-acceptance.md#linux-marking-profile-and-runtime-rules). Committed schema, locked install, two seed runs and independent startup control. |
| Sign-in, JWT and roles | 10 | 10 | [Authentication and storage decisions](BACKEND.md#sign-in), 25-operation role matrix, five browser sign-ins and observed 401 sign-in transition. |
| Security flaws S1–S5 | 15 | 15 | [Rule and security checks](BACKEND.md#rules-and-checks), file bytes and isolation tests, and [history scan and matrix](checks/pa4-acceptance.md#linux-marking-profile-and-runtime-rules). |
| Tests | 10 | 8 | [72 current backend tests](checks/pa4-acceptance.md#r7-deadline-repair-and-recheck) and [original replays](checks/pa4-acceptance.md#test-history-and-grading-limits). The earliest R6 source still fails one incompatible assertion. R3 has an earlier mock checker mismatch. S1 and S3 have later passing Express regressions. The R3, S1 and S3 searches found no prior rule-specific failing Express test. |
| Brief and rules | 5 | 5 | [PA4 actual execution messages](brief.md#pa4-actual-requests), [team evidence registers](brief.md#5-december-2026--huy-pa4-final-corrections-integration-and-marking) and [project rules](AGENTS.md#pa4-backend-work). |
| AI-LOG.md | 10 | 10 | [Consolidated PA#4 entries](AI-LOG.md#pa4) and the retained member logs, actual decisions, RED/GREEN results and corrections. |
| Commit history | 5 | 4 | [Commit chronology](checks/pa4-acceptance.md#test-history-and-grading-limits). The original R3 duplicate handling and the S1/S3 behavior precede their named rule checkpoints. The R7 deadline repair has its own preceding HTTP regression at `a521de2`. |
| **Total** | **100** | **97** | **Proposed PA4 self-assessment, subject to marking.** |

### What we did not manage

The R6 replay still fails the original assertion about a saved window after setup removal. A contract-consistent correction predates the implementation. The R3 checker caught the 409 discrepancy before the Express implementation, and the S1 and S3 HTTP tests provide later runtime evidence. The proposed deductions reflect the lecturer's pending interpretation of this history under criteria 7 and 10. [Exact questions and replay results](checks/pa4-acceptance.md#test-history-and-grading-limits)

### What we would do differently

Agree on the behavioral oracle for each case before committing its RED test. Perform review before feature implementation, preserve the test source unchanged and use an API-only setup for the shared walkthrough as soon as both modules can run together.

---

**Historical PA3 assessment.** The complete prior report follows as recorded at `505bf94c372967fe60ed6b47e32f91694024dd18`.

# ClubFlow PA3 self-assessment

## Team and basis

| Student ID | Name |
| --- | --- |
| 24127044 | Lê Nguyễn Quốc Học |
| 24127177 | Thái Quang Huy |
| 24127505 | Trần Hoàng Phúc |

**Team-approved self-assessment: 99/100.** The team approved the scores below on 28 November 2026. The PA2 assessment is available in Git at `481144c`.

This assessment uses the published creation-to-release run at `edb3d26` and the subsequent [workspace audit](checks/PA3_WORKSPACE_AUDIT.md), based on `a9b9893`. The [frontend guide](FRONTEND.md) contains the run instructions, role routes and test entry points.

## Nine rubric criteria

| Criterion | Maximum | Team claim | Evidence |
| --- | ---: | --- | --- |
| 1. Whole main flow in React | 25 | 25 | [C1–C11 QA](checks/PA3_RELEASE_QA.md) covers campaign creation, setup, application, screening, scheduling, assessment and one final publication through Vite preview. Separate owner results and notifications were verified. |
| 2. Routing, sign-in and shared state | 10 | 10 | [Routes and demo accounts](FRONTEND.md#routes) describe the three roles, direct URLs, return after sign-in and shared session. The audit opens the routes directly across all five demo accounts with browser requests restricted to localhost. The QA report records cross-role and owner checks. |
| 3. Data from the API with loading, error and empty states | 10 | 10 | [Mock run instructions](FRONTEND.md#how-to-run-it), [API documentation](docs/api/README.md) and the workspace audit show the source of displayed data and exercise loading, empty results and independent retries. |
| 4. Forms | 10 | 10 | The browser QA covers campaign and setup inputs, distinct application availability windows, screening, scheduling and results. The audit exercises validation focus and prevents a generation action from dropping an unapplied schedule choice. |
| 5. Contract and mock | 15 | 15 | [Endpoint docs and examples](docs/api/README.md) are checked in. Four mock modes are documented. The audit records the Node tests and the course contract checker results. |
| 6. Responsive, semantic and valid UI | 5 | 5 | The workspace audit records Chrome measurements at 360, 768 and 1280 px and W3C Nu results for browser-rendered states. |
| 7. Brief and assistant rules | 10 | 10 | [Brief and sent prompts](brief.md) and [assistant rules](AGENTS.md) document the API, design and review boundaries, and preserve recorded team messages, including the [six verbatim prompts for PR #5](brief.md#publication-api-evidence-from-pr-5). |
| 8. AI log | 10 | 10 | [Consolidated log](AI-LOG.md#pa3) and linked member logs record prompts, changes, decisions and verification. |
| 9. Commit history | 5 | 4 | The contract (`7e4570e`), mock (`90db813`) and React scaffold (`a8d9745`) have separate commits. The [T2](docs/ai-logs/huy.md#t2-follow-up--staged-mock-review) and [T3](docs/ai-logs/huy.md#t3-follow-up--staged-scaffold-review) reviews and repairs took place in the staged changes before the respective implementation commits, so those follow-ups have no separate checkpoints. |
| **Total** | **100** | **99** | The approved total is used in the archive filename. |

## What we did not manage

The schedule page still lacks a leave-page prompt for edits that have not been saved. A separate screening rejection notification remains an open product decision. Chrome and the disposable mock provide the browser evidence. Physical-device checks and verification of the final extracted submission archive remain pending.

## What we would do differently

Test destructive actions while a form contains unapplied edits, add failure-mode checks alongside the happy path, and update the self-assessment when the rubric changes.

## Packaging

After the team approves the final revision, build the client and package a standalone repository folder with the real hidden `.git/` directory and built `client/dist/`. Exclude every `node_modules/` folder and name the archive `24127044-24127177-24127505_99.zip`. Extract it to a fresh location and verify the tree, build, Git history and score against the filename.
