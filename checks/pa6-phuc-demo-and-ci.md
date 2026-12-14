# PA6 · Phúc · Scheduling, CI evidence and demo readiness (#48)

Owner: Trần Hoàng Phúc (24127505, `thphuc06`). Issue: [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48). Branch: `feat/pa6-phuc` from the integrated PA6 setup `0db4695f022c7a79010bc6e972da049347657f89` (PR #50; `main` push run [`49009010128`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49009010128) succeeded; it descends from `final` = `576fe5a61d5df8f41153e597cebecbce79ad5ce0`, which was not touched). Date of the checks: 2026-12-13 (UTC+7).

This file is Checkpoint A of #48. It records what was actually run and seen. Rows that need the integrated `#49` build are marked as deferred, not claimed.

**Product and test sources were not changed.** No defect in `F4`, `F8`, `F9` or `F10` was reproduced, so the RED/GREEN path was not needed. `client/dist/`, `client/vite.config.js`, `server/test/`, `docs/api/` and `mock/` are unchanged on this branch.

## 1. Environment

The host has Node 22.15.1 and no PostgreSQL, so every check ran in disposable Docker containers. The ignored local workspace is `.pa6-validation/phuc/`; it is not committed.

| Item | Value |
|---|---|
| Node for gates, server and rules | `node:22.23.5-slim` → `v22.23.5` (pinned like `pa4.yml` `verify`) |
| Node in `checks/pa4-marking.sh` | `node:22-slim` → `v22.24.0` (the script itself pulls the moving `22-slim` tag, as in CI) |
| PostgreSQL | `postgres:17` → `17.12 (Debian 17.12-1.pgdg13+1)` |
| Source | Fresh `git clone` of the local checkout at `0db4695` (gates); LF `git archive` of the same commit in a Docker volume (marking, rules, browser) |
| Server env | Random `JWT_SECRET`, dedicated database, `UPLOAD_DIR=/data/uploads` (outside the source), `PORT=3001`, `APP_TODAY=2026-11-16T08:00:00+07:00`, `DEMO_ENABLED=true` |
| Browser | Claude desktop app built-in browser → Vite preview `127.0.0.1:4173` → proxy `/api` → Express `:3001` (ports bound to `127.0.0.1` only) |

## 2. Automated gates (all exit 0)

| Gate | Command | Result |
|---|---|---|
| Lock audit | `node checks/pa4-foundation.mjs` | `Verified 179 packages in the server lockfile.` |
| Install | `(cd server && npm ci --ignore-scripts)`, `(cd client && npm ci --ignore-scripts)` | 179 and 22 packages |
| Prettier | `npm run format:check` (server) | `All matched files use Prettier code style!` |
| ESLint | `npm run lint` (server) | exit 0, no output |
| Server tests | `npm test` (server, PostgreSQL 17) | **72 / 72 pass**, 0 fail, 0 cancelled, 0 skipped, 0 todo (same count as the PA5 baseline; no delta) |
| Client and mock tests | `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs` | **14 / 14 pass**, 0 fail/skip/todo |
| Owner-scoped build | `npm run build -- --outDir <ignored>/client-dist --emptyOutDir` | Built; the three output files are **byte-identical** to tracked `client/dist/` (`index.html` `866788da…85cb`, `index-DBAvnR6c.js` `218220df…aa5a`, `index-eF-NSq26.css` `2ef98b97…7c48`) |
| Linux marking | `bash checks/pa4-marking.sh` | 72 / 72 offline tests, seed twice, `Offline marking seed and public HTTP control ready in 648 ms.` |

### Single-rule checks (`checks/pa4-rules.mjs`, one rule per fresh cycle)

For each rule: stop Express → `npm run seed` → `npm start` → wait for `GET /api/campaign` 200 → `node checks/pa4-rules.mjs <RULE> http://localhost:3001`.

| Rule | Output | Exit |
|---|---|---|
| R5 | `R5 PASS against the seeded Express API` | 0 |
| R6 | `R6 PASS against the seeded Express API` | 0 |
| R7 | `R7 PASS against the seeded Express API` | 0 |
| R8 | `R8 PASS against the seeded Express API` | 0 |
| S4 | `S4 PASS against the seeded Express API` | 0 |

### Environment problems met on the way (not product defects)

1. The first `npm test` bind-mounted the Windows checkout into the container. 10 startup tests (`startup-config.test.js`, `S2 …JWT_SECRET…`) failed with `No startup decision within 10 seconds`: each spawned server took longer than the test timeout to read files through the Windows mount. Copying the clone into the container filesystem gave 72 / 72 on the same commit. No test was changed.
2. `checks/pa4-marking.sh` from the Windows clone failed at `set: pipefail: invalid option name` because Git for Windows checked it out with CRLF. A second attempt over the bind mount timed out at 590 s. The passing run used an LF `git archive` of `0db4695` in a Docker volume and ran the unchanged script from a `docker:cli` container. Two attempts also hit transient Docker Hub `auth.docker.io … EOF` pull errors and were retried.
3. My own cold-start timing script hung once because `curl` had no timeout while Vite was starting; it was stopped and rerun with `--max-time 2`.

**Note for the team:** on Windows, run `checks/pa4-marking.sh` from WSL or a Linux checkout (or as above), not from a CRLF Git Bash checkout.

## 3. Live browser and API check of F4, F8, F9, F10

Path: fresh `npm run seed` → `exec` signs in → **Demo controls → Begin creation walkthrough** (UI, before any write). Steps owned by Huy (`F3` publish) and Học (`F5` applications, `F7` screening, `F11` results) were done through the same API from the browser page with synthetic data, because the built-in browser cannot attach a file to the CV input. They are not claimed as UI checks here; Học's main-flow video and the `#49` rehearsal cover them in the UI. Every `F4`/`F8`/`F9`/`F10` step below was done in the UI unless it says API.

| Feature | What was done | What was observed |
|---|---|---|
| F4 setup (UI) | Date 2026-11-24, 09:00–12:00, 20 min, windows 09:00–09:20 / 09:20–09:40 / 09:40–10:00, Room A + B, Content Interviewer → Content, Communications Interviewer → Communications, both available 09:00–12:00, **Save interview setup**, reload | Header `9 saved interview slots · 3 offered windows`; `GET /api/campaign/setup` returned the same values after reload, `availabilityLocked: false` |
| F4 freeze (API) | `studentA` submitted A01 (Content) and A02 (Communications); `studentB` later A03 (Content). Then the Executive changed the offered windows, and separately added Room C | Windows: **`409 AVAILABILITY_LOCKED`** (`Keep the windows offered at first submission.`). Rooms: `200` (still editable), then restored |
| F9 gate 1 (UI) | After screening A01/A02 Shortlisted and published (API), **Generate Draft → Save Changes → Approve & Confirm Schedule → Confirm schedule** while intake was open | Summary shown first; then `The schedule cannot be confirmed. Application window: Applications are still open.` |
| F8 first fit (UI) | **Generate Draft** with 09:00–12:00 | A01 09:00–09:20 Content Interviewer Room A `Proposed`; A02 09:20–09:40 Communications Interviewer Room A `Proposed` (same applicant, so A02 moved to the next free slot) — `submitted_at, id` order |
| Advance (UI) | **Demo controls → Advance past close** | Server time 21 Nov 2026 00:00 |
| F8 conflict (UI) | A02 **Edit** → 09:00–09:20, Room B → **Check and apply** → **Save Changes** | Both rows `Conflict`: `Overlaps A02: same applicant (Student A).` / `Overlaps A01: …`; before saving: `Checked A02: Conflict. Not saved yet.` |
| F9 gates 2 and 4 (UI) | **Approve & Confirm Schedule → Confirm schedule** | `A03 screening: A03 still needs screening.` `A01 assignment: Overlaps A02…` `A02 assignment: Overlaps A01…` |
| F9 gate 3 (API) | A03 Rejected and published; saved A02 with no assignment; confirm | **`409 CONFIRMATION_BLOCKED`** `{"assignments.A02":"A02 has no assignment."}`. A row left Unassigned by the generator, and repaired with + Assign Slot in the UI, is in §3a |
| F8 resolve (UI) | A02 **Resolve** → 09:20–09:40 → **Check and apply** → **Save Changes** | `Draft saved. Every row is proposed.` |
| F9 confirm (UI) | **Approve & Confirm Schedule → Confirm schedule**, reload | `The schedule is confirmed. Editing and generation are closed.` 2 `Confirmed`; Generate, Edit, Save, Confirm, window and duration controls disabled (date read-only); Export CSV still enabled |
| F9 lock (API) | `PUT /api/campaign/setup`, `PUT /api/schedule`, `POST /api/schedule/draft`, `PATCH /api/applications/A01/screening`, `POST /api/schedule/confirmation` | all **`409 LOCKED`** |
| F8 CSV (API, same call as the button) | `GET /api/schedule/export` | `200 text/csv`, `attachment; filename="schedule.csv"`, rows `A01 … I01,R-A,Confirmed` and `A02 … I02,R-B,Confirmed` |
| F10 list (UI, `int-content` in a separate tab) | **My interviews** | `Assigned interviews: 1` — `IV-A01`, Student A · Content, 09:00–09:20, Room A, `Assessment not open` |
| F10 scope (API as `int-content`) | `GET /api/interviews/IV-A02`, CV of A02 and A03 | **`403 FORBIDDEN`** for all three. A03 is a Content application, so the interviewer is qualified but not assigned. `IV-A01` and the A01 CV: `200`, CV `application/pdf`, `Cache-Control: no-store`. No response contained `privateNote` or the private note text |
| F10 timing (API) | Assessment before the interview ended | **`409 INTERVIEW_NOT_ENDED`**; UI said the form opens after 2026-11-24 09:20 |
| F10 assess (UI) | `exec`: **Advance past interviews**; `int-content`: type feedback → **Submit assessment**, reload | `Your assessment … Submitted 24 Nov 2026, 12:01 (UTC+7)`, form gone; a second submission returned **`409 ALREADY_ASSESSED`** |
| Close of main flow (API) | A01 Pass/Attended, A02 Fail/Absent, publish results; read `studentA` notices | Publication `200`; `studentA` has 2 notices `N-A01 Pass`, `N-A02 Fail` |

### 3a. Supplemental F8 run: generated Unassigned row and + Assign Slot (added after Học's review)

Run on 2026-12-14 on the same `0db4695` stack after a fresh `npm run seed`, Executive in the browser at 1280 × 900. Setup is deliberately tight so the generator itself leaves a row Unassigned: one room (Room A), one Content interviewer `I01` free 09:00–12:00, windows 09:00, 09:20, 09:40 and 10:00 (20 min). Data steps went through the API (Begin creation, publish, setup `200`): `studentA` A01 Content with 09:00/09:20/09:40, `studentB` A02 Content with 09:00/09:40/10:00, both Shortlisted and published, then Advance past close.

| Step | Action | Result shown in the UI |
|---|---|---|
| Generate (UI) | Window end set to **09:40** → **Generate Draft** | Preview, saved revision 0: Proposed 1, Unassigned 1. A01 09:00–09:20, Content Interviewer, Room A, `Proposed`. A02 `—`, `Unassigned`, **`Every suitable slot, interviewer and room is already taken.`** (client text for `NO_FREE_COMBINATION`, `scheduleText.js:62`; returned by `firstChoice`, `evaluate.js:61`). A02's only slot in the window, 09:00, is held by A01, and its 09:40/10:00 slots are outside the window |
| Unapplied guard (UI) | A01 **Edit** → slot 09:20–09:40, not yet applied | Save Changes and Approve & Confirm **disabled**; note: `You changed the choices for A01 but have not applied them. Check and apply them, or Cancel the editor, before generating, saving or opening another row.` |
| Move A01 (UI) | **Check and apply** | A01 09:20–09:40 `Proposed`, `Checked A01: Proposed. Not saved yet.` A02 still `Unassigned`, reason now `No interview slot is assigned yet.` (`NO_ASSIGNMENT` after the recheck) |
| + Assign Slot (UI) | A02 **+ Assign Slot** → 09:00–09:20, Content Interviewer, Room A | The slot list marks `09:20–09:40 (applicant not available)`; the other choices mark Communications Interviewer `not qualified for Content` and Rooms B/C `not selected in setup`. Save Changes stays disabled until applied |
| Apply (UI) | **Check and apply** | Proposed 2, Unassigned 0; `Checked A02: Proposed. Not saved yet.`; Save Changes enabled |
| Save (UI) | **Save Changes** | `Draft saved. Every row is proposed.`, saved revision 1 |
| Reload (UI) | Reload `/executive/schedule` | Saved revision 1: A01 09:20–09:40 and A02 09:00–09:20, both Content Interviewer, Room A, `Proposed`; no preview banner |

Not covered here: the 360 px / 768 px layouts, a real CV file chosen in the UI, and screen-reader checks.

## 4. W1.5 — `AI-LOG.md` entries against the commits

Each line range was read on `0db4695`; each SHA was opened with `git show` and its ancestry checked with `git merge-base --is-ancestor`. I did not edit anyone's personal log.

| Case | `AI-LOG.md` | Claim in the log | Commit evidence | Match |
|---|---|---|---|---|
| A · PR #4 review fixes (Học) | 243–250 (Huy's review of `aea32f5`), 285–293 (fixes) | List keeps a valid page; C7 sends the displayed application revision; C11 refreshes the board after a save and sends the board revision; reload after a conflict | `ecb1040` (2026-11-26 22:26) changes `ReviewPage.jsx` (+/-10), `ReviewDetail.jsx`, `ResultsPage.jsx` (`body: changes ?? { revision }`, `refreshBoard()` after a row save, `STALE_REVISION` → refresh and show changes). `aea32f5` is an ancestor. `80db1d0` (merge of `origin/main`, 22:13) changes **no** file under `client/src/features/applications/`, so `80db1d0..ecb1040` isolates the fix | Yes. Nuance: the bullet labelled **"Rejected and corrected"** (291) describes checks after the requested repair; it does not name a rejected assistant suggestion |
| B · PR #33 `screening.js` slice (Huy repairs on Học's work) | 451–458 (`Changed` at 455) | "creation eligibility after screening and trimmed screening text bounds" | Pre-review head `7373084` (2026-12-04 23:05) is an ancestor of REDs `93f476b` and `4a6f89b` (2026-12-05 01:18:46), then `e9ece55` (+3: clears `can_begin` on a screening write) and `e2e82a3` (trims `privateNote`/`applicantReason` before the ≤ 2000 check), merged in `e424e99` | Yes. `a1f0bde` also touches `screening.js`, but only the wording of one `STALE_REVISION` message: correctly excluded. `ba1b588` touches no screening code. `19a0ae0..66c6b2a` is Học's original RED → GREEN, not the review handoff |
| C · PR #32 scheduling router (Huy repair on my code) | **455** (`interview scope before query validation`) | Interview authorization before detail validation | `fe2ab65` (my last #12 commit, 2026-12-04 21:39) is an ancestor of RED `d24301c` (01:16:37) and fix `395e516` (01:17:51, `server/src/scheduling/router.js` +10/-3). `router.js` is identical in `fe2ab65` and `d24301c` | Yes, at line 455. **Discrepancy:** the `brief.md` prompt for #48 maps Alternate C to `AI-LOG.md:443–446`; those lines are my PA4 implementation entry and do not mention this fix. `PA6_Todo.md` §5 cites 455, which is correct |

This mapping is posted to Học on PR #52 (#47) for the W1 dossier.

## 5. W2.1 — non-circular CI procedure

The `W2.1` claim must rest on a run that already exists for the exact SHA being claimed.

1. **Baseline (historical, not a PA6 claim):** `576fe5a6` — `main` run [`#70` `47765589264`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47765589264) and tag run [`#71` `47767019349`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47767019349), both `verify` + `marking` green.
2. **PA6 setup:** `0db4695` — `main` push run [`49009010128`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49009010128) green.
3. **This branch (#48):** after the push of `feat/pa6-phuc`, record the run ID for the pushed head and confirm both jobs succeeded: `gh run list --branch feat/pa6-phuc --limit 3`, then `gh run view <id> --json headSha,conclusion,jobs`. The run is listed in the Draft PR, not in this file, because a file cannot name the run of its own commit.
4. **`#49` Gate 1 (before the self-assessment is exported):** Huy pushes the submission candidate to `origin/main`. I run `git rev-parse origin/main`, find the push run whose `headSha` equals it, and check `conclusion: success` for both `verify` and `marking`. Only that URL goes into the `W2.1` row. If it is red or missing, `W2.1` is not claimed yet.
5. **`#49` Gate 3 (slot start):** at the Meet, `git log -1` and `git status` (clean). If the SHA differs from Gate 1, repeat step 4 for the new SHA and prepare the changed-row disclosure for the examiner.

## 6. W2.2 — assistant-caused failures caught by automated gates

| # | Change made with the assistant | Gate that failed | Evidence | Repair |
|---|---|---|---|---|
| 1 | `39e9dd4` (Huy, Codex, 2026-12-05 01:26) adds `checks/pa4-marking.sh` | Actions `marking` job [`145267696692`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397749966/job/145267696692) in run `#36` `47397749966` (`verify` passed in the same run) | Log: `error mounting "tmpfs" to rootfs …` then `Process completed with exit code 125`; captured in `checks/ci-runs.png` | `15cd992` (01:30) creates `server/uploads` and mounts the whole checkout read-only; run [`#38` `47398388842`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398388842): `verify` and `marking` green |
| 2 | `4eee599` (Học, Codex, 2026-12-04 22:55) adds `server/test/applications/storage.test.js` | ESLint `--max-warnings 0` | Replayed today on that commit with Node 22.23.5: `27:22 'FormData' is not defined no-undef`, `33:24 'Blob' is not defined no-undef`, exit 1. Học's log (`docs/ai-logs/hoc.md:753`) records the same catch at the time | `ba1b588` (23:01) imports `Blob` from `node:buffer` and binds `FormData` from `globalThis` without changing a case or assertion; the replay on `ba1b588` exits 0 |

Kept apart from W2.2: the intentional tests-first RED run `#22` `47350399765` and the labelled PA5 synthetic probes `L1…B1` in `checks/pa5-ci-evidence.md`. They were planned failures, not assistant mistakes.

## 7. Candidate 15-minute Meet runbook

Run it on the integrated `main` commit at `#49`. All AI assistants are closed on all three computers during the slot.

**Before the slot (≥ 15 min early):** `git status` clean; `git log -1` equals the `#49` demo SHA; `server/.env` has `DEMO_ENABLED=true` and `APP_TODAY=2026-11-16T08:00:00+07:00`; `cd server && npm run seed`; `npm start`; `cd client && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`; open separate windows for `exec`, `studentA`, `int-content`; Executive window at least 1280 px wide; a synthetic `%PDF-` CV ready on the desktop. Do **not** click anything that writes yet.

| Time | Who drives | Steps |
|---|---|---|
| 0:00–0:30 | Huy | Commit check: `git log -1`, `git status`, CI run URL for that SHA |
| 0:30–1:00 | Huy | Three slides: scope and PO rulings, architecture, what does not work yet |
| 1:00–6:00 | Huy → Học → Phúc | **Main flow (primary path, never the direct seed):** `exec` → Demo controls → **Begin creation walkthrough** → publish campaign (F3) → **Interview setup** (F4: date after close, 3 windows, rooms, qualifications, availability, 20 min, Save) → visitor `/` → Apply → `studentA` submits A01 Content and A02 Communications (F1, F2, F5) → `exec` reviews, Shortlisted, **Save screening** + **Publish saved screening** for both (F7 → F6) → **Advance past close** → **Generate Draft** (F8) → A02 Edit → 09:00–09:20 → Check and apply → Save Changes → show `Conflict` naming both → **Approve & Confirm** → show refusal → A02 Resolve → 09:20–09:40 → **Check and apply** → Save Changes → Confirm (F9) → reload: read-only → `studentA` and `int-content` see only their own interview and CV → **Advance past interviews** → `int-content` submits one assessment (F10) → `exec` Pass A01, Fail + Absent A02, **Publish campaign results** (F11) → `studentA`: both results and 2 notices, reload |
| 6:00–10:00 | Học (W1), Huy (W2.3–W4), Phúc (W1.5, W2.1, W2.2) | Repository tabs: `AI-LOG.md`, the W1 commits, `checks/pa6-phuc-demo-and-ci.md` §4–§6, the Actions run of the demo SHA, `checks/ci-runs.png` |
| 10:00–14:30 | each member alone | 3 × 1.5 min Vietnamese oral questions |
| 14:30–15:00 | Huy | Buffer; disclose any row changed after the self-assessment hand-in |

**Operator note for every schedule edit:** after Edit, Resolve or + Assign Slot, click **Check and apply** before **Save Changes**. While an edit is open and not applied, Save Changes and Approve & Confirm stay disabled (`client/src/features/scheduling/SchedulePage.jsx:247`) and the page says the change has not been applied.

Direct seed (`npm run seed` without Begin creation) is only for an examiner's spot check of one feature (`checks/pa4-rules.mjs`, duplicate `A01`, `studentB` `A03` isolation) or the documented fallback.

**Recovery:** Tier 1 — the primary computer fails → switch to the second computer and cold start within 3 min (§8). Tier 2 — both fail → code walkthrough of the step, retry at the end of the session. Tier 3 — recording fallback; features shown only in the recording earn half credit.

## 8. Cold start on Phúc's machine

Measured with the Docker images already pulled (`postgres:17`, `node:22.23.5-slim`) and `node_modules` deleted first: create the network and database, `npm ci` for server and client, `npm run seed`, `npm start`, Vite preview, and `GET /` plus `GET /api/campaign` through the proxy both `200`.

`cold start total 12 s (stack+npm ci 9 s, seed+Express 1 s, Vite preview+proxy 2 s)`

After that cold start, the creation walkthrough in §3 ran on the same stack. This proves my computer can be the `< 3 min` second machine **when Docker Desktop is running and the images are cached**. Pulling images on a slow network took several minutes and failed twice with registry errors today, so pull them before the slot. The final certification on the exact integrated demo commit belongs to `#49`.

## 9. Oral Level A guide · C4 setup, scheduling, confirmation, assessments, CI

Each answer points at the code on `0db4695`. Answer in Vietnamese at the oral; the English is for the team.

1. **First fit ở đâu, theo thứ tự nào? / Where is first fit and in what order?** `readShortlist` in [server/src/scheduling/store.js:42](../server/src/scheduling/store.js) reads only `status = 'Shortlisted'` and orders by `submitted_at, id` (line 61). `generateAssignments` in [evaluate.js:65](../server/src/scheduling/evaluate.js) walks that list; `firstChoice` (line 26) tries slots in time order, then qualified interviewers, then rooms, and takes the first combination that no earlier row occupies. Earlier applications reserve first.
2. **Vì sao một đơn bị Unassigned? / Why is a row Unassigned?** `firstChoice` returns a reason: `NO_QUALIFIED_INTERVIEWER`, `NO_SHARED_TIME`, `NO_ROOM` or `NO_FREE_COMBINATION`; `describe.js` turns the code into the sentence shown in the table.
3. **Xung đột được phát hiện thế nào? / How are conflicts detected?** `markOverlaps` in [evaluate.js:96](../server/src/scheduling/evaluate.js) compares every pair of filled rows. Two slots overlap with half-open intervals, `left.start < right.end && right.start < left.end` ([time.js:31](../server/src/scheduling/time.js)), so 09:00–09:20 and 09:20–09:40 do not clash. If they overlap and share the applicant, interviewer or room, both rows get `Conflict` naming the other ID and the resource.
4. **Preview khác Save thế nào? / Preview versus save?** `POST /api/schedule/draft` (`change(false)`) only evaluates; `PUT /api/schedule` (`change(true)`) saves with the revision check ([router.js:55–56](../server/src/scheduling/router.js), `changeSchedule` in `schedule.js:107`). A stale revision returns `409 STALE_REVISION`.
5. **Bốn cổng xác nhận? / The four confirmation gates?** `readBlockers` in [confirmation.js:10](../server/src/scheduling/confirmation.js): intake still open (server time before `closesAt`), any `Submitted` application, and every row with an issue (unassigned, ineligible, overlap). All blockers are returned together as `409 CONFIRMATION_BLOCKED` with field keys naming the IDs.
6. **Xác nhận khóa những gì? / What does confirmation lock?** `confirmSchedule` (line 59) writes one `IV-<applicationId>` per row (line 53), bumps the revision and sets `schedule_locked = true` in the same transaction. Afterwards `requireUnlocked` ([schedule.js:21](../server/src/scheduling/schedule.js)) and `saveSetup` ([setup.js:256](../server/src/scheduling/setup.js)) reply `409 LOCKED`.
7. **Khóa khung giờ ứng viên khi nào? / When are applicant windows frozen?** The first accepted application sets `availability_locked = true` ([applications/router.js:104](../server/src/applications/router.js)). After that `checkFrozenAvailability` ([setup.js:65](../server/src/scheduling/setup.js)) refuses a different date, bounds or window list with `409 AVAILABILITY_LOCKED`, while rooms, interviewers and duration can still change until confirmation.
8. **Interviewer chỉ xem được phỏng vấn của mình? / Interviewer scope?** `readAssigned` ([interviews.js:66](../server/src/scheduling/interviews.js)) loads the interview and returns `403` if `interviewerId` differs; the route authorizes before it validates the query ([router.js:85](../server/src/scheduling/router.js), the PR #32 repair `395e516`). Qualification alone is not enough.
9. **Đánh giá một lần, sau giờ phỏng vấn? / One assessment after the interview?** `submitAssessment` (line 97): `INTERVIEW_NOT_ENDED` before the end, `ALREADY_ASSESSED` if one exists, `RESULTS_PUBLISHED`, `CASE_ABSENT`; the insert and the `Attended` case update share one transaction under the campaign lock. `assessment-race.test.js` ("R8 assessment waits for a concurrent absence or release and then refuses") shows an assessment racing an `Absent` record or the results release waits for the lock and then returns `409`.
10. **Vì sao cạnh tranh không làm hỏng dữ liệu? / Why are concurrent writes safe?** Every read and write runs in `withTransaction` after `lockCampaign` ([router.js:16–22](../server/src/scheduling/router.js)); writes recheck the caller's current role on that connection (`requireCurrentRole`).
11. **CI chạy gì? / What does CI run?** `.github/workflows/pa4.yml`: `verify` (lock audit, `npm ci`, Prettier, ESLint, `npm test` on PostgreSQL 17 with a masked random `JWT_SECRET`, client/mock tests, Vite build) and `marking` (`checks/pa4-marking.sh`: offline internal network, read-only checkout, tmpfs uploads, 72 tests, seed twice, HTTP probe within 30 s).
12. **C4 UI nằm ở đâu? / Where is the C4 UI?** The six files I own: `client/src/features/campaign/InterviewSetupPage.jsx`, `InterviewSetupFields.jsx`, `interviewSetupForm.js` (+ `.test.js`), `interview-setup.css`, `checks/verify_interview_setup.py`. The schedule UI is `client/src/features/scheduling/` (`SchedulePage.jsx`, `ScheduleTable.jsx`, `AssignmentEditor.jsx`, `ConfirmPanel.jsx`), the interviewer UI `MyInterviewsPage.jsx`, `InterviewPage.jsx`, `AssessmentSection.jsx`.

## 10. Cross-review and what remains

- Cross-review of Huy's Draft PR #51 (#46) and Học's Draft PR #52 (#47): posted, see §11.
- Deferred to `#49`: `W2.1` URL for the submission/demo SHA; cold start and rehearsal on the integrated commit; final runbook changes if the UI changes.
- Not done here: Huy's merge and closure of #48 (Huy only).

## 11. Cross-review record

Both reviews were posted as `COMMENT` reviews (no approval, no merge) on 2026-12-13.

| PR | Head reviewed | Review | Findings |
|---|---|---|---|
| Huy's #51 (#46) | `4a0891c` | [6320942926](https://github.com/ThaiQuangHuy2906/clubflow/pull/51#pullrequestreview-6320942926) | Scope and CI clean; W1.2 diff sizes and W4.1 rows about Phúc recomputed and confirmed. Asked to fix the `AI-LOG.md:443–446` reference for Alternate C in `brief.md` (should be 455) and to describe the interviewer `403` path precisely in the oral guide; to link this file when the `F4`/`F8`–`F10`/`W1.5`/`W2.1`/`W2.2` root rows are updated |
| Học's #52 (#47) | `dc2b0fd` | [6320943022](https://github.com/ThaiQuangHuy2906/clubflow/pull/52#pullrequestreview-6320943022) | Scope and CI clean; posted the W1.5 mapping (§4) and agreed with selecting case A. Asked to correct the owner of `InterviewSetupPage.jsx` (Phúc's C4 file, not Huy's), to link the server confirmation checks, and suggested a real-time screen recording for the final #49 video |

Neither review found a blocking defect.

Học's review of this PR: [6321008742](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#pullrequestreview-6321008742) on head `b18cfa7`, COMMENT. Standards: no findings. Spec: two P2 findings, both fixed in this file:

| Finding | Fix |
|---|---|
| P2-1: the five-minute script went Resolve → Save Changes, but Save Changes is disabled until the edit is applied (`SchedulePage.jsx:247`) | §7 now reads Resolve → **Check and apply** → Save Changes → Confirm, with an operator note that every Edit, Resolve or + Assign Slot needs Check and apply first |
| P2-2: no browser check of a generated Unassigned row with its reason and the + Assign Slot → Check and apply → Save Changes path | Supplemental browser run in §3a: generator reason `NO_FREE_COMBINATION` shown as text, the unapplied-edit guard, + Assign Slot, save and reload |
