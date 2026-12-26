# ClubFlow PA6 — Huy Verification Dossier, Workflow Evidence & Oral Level A Guide (`#46`)

- **Owner:** Thái Quang Huy (`24127177`, `@ThaiQuangHuy2906`) · **Branch:** `feat/pa6-huy` · **Issue:** [#46](https://github.com/ThaiQuangHuy2906/clubflow/issues/46)
- **Integrated PA6 Setup Base SHA (`#45`):** `0db4695f022c7a79010bc6e972da049347657f89` (PR [#50](https://github.com/ThaiQuangHuy2906/clubflow/pull/50) merge commit on `origin/main`; post-merge CI [`#49009010128`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49009010128) green on `verify` + `marking`)
- **Immutable PA5 Baseline & `final` Tag SHA:** `576fe5a61d5df8f41153e597cebecbce79ad5ce0` (local & remote `git tag final` untouched; PA5 ZIP `.pa5-validation/release/24127044-24127177-24127505_99.zip` SHA-256 `6e9681e6d3db6df16286fbbde7adcbc400a28016a4747cbbab2797dd4d3ef1f9`; PA4 ZIP `.pa4-validation/24127044-24127177-24127505_97.zip` SHA-256 `159479b48d191044d484264904e3d508d356a67ee64261033d87d384353532a3`)
- **Rubric Scope (33 / 100 pts):** Final Build `F1` (`3`), `F2` (`6`, `S4`), `F3` (`6`, `R1`) = **15 pts**; LLM Workflow `W1.2` (`2`), `W2.3` (`4`), `W3.1` (`2`), `W3.2` (`2`), `W3.3` (`2`), `W4.1` (`2`), `W4.2` (`2`), `W4.3` (`2`, **PENDING**) = **18 pts**; plus shared `S1–S4`, official contract verification, candidate 3-slide English deck, and code-linked Vietnamese/English Oral Level A study guide.
- **Verification Date & Outcome (`2026-12-13`, ICT):** **Zero genuine product defects reproduced** on Node `v22.23.5` (npm `10.9.9`), Express `5.3.0`, PostgreSQL `17.12`, Vite `8.3.8`, and headless Chrome. Consequently, **zero edits** were made to `server/src/`, `server/test/`, `client/src/`, `client/dist/`, `client/vite.config.js`, `docs/api/`, `mock/`, or `.github/`.

---

## 1. Runtime Product, Security (`R1`, `S1–S4`) & Contract Verification (`F1–F3`)

### 1A. Full-Suite, Non-Destructive Vite Build & Single-Rule Checks

All commands ran against `feat/pa6-huy` at `0db4695f022c7a79010bc6e972da049347657f89` using pinned Node `v22.23.5` / npm `10.9.9` and a dedicated disposable PostgreSQL `17.12` cluster (`DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, fresh in-memory random `JWT_SECRET`, never logged).

| Check | Exact Command & `cwd` | Exit | Observed Result & PA5 Baseline Delta |
|---|---|---:|---|
| Server lock preflight | `node checks/pa4-foundation.mjs` (root) | `0` | `Verified 179 packages in the server lockfile.` (`0` delta from PA5 `179`). |
| Client & mock Node suite | `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs` (root) | `0` | `14` pass, `0` fail, `0` skip, `0` todo, `0` cancelled (`0` delta from PA5 `14`). |
| Server formatting | `npm run format:check` (`server/`) | `0` | `All matched files use Prettier code style!` |
| Server lint | `npm run lint` (`server/`) | `0` | `0` errors, `0` warnings (`--max-warnings 0`). |
| Server HTTP/DB suite | `npm test` (`server/`, empty `clubflow_test` DB) | `0` | `72` pass, `0` fail, `0` skip, `0` todo, `0` cancelled in `34.26 s`; `0` leftover test schemas (`[]`); `0` delta from PA5 `72`. |
| Non-destructive Vite build (`P13`) | `npm run build -- --outDir ../.pa6-validation/huy/client-dist --emptyOutDir` (`client/`) | `0` | Built in `3.27 s`. All `3 / 3` output files match tracked `client/dist/` byte-for-byte: `index.html` (`479` B, `866788da...`), `assets/index-DBAvnR6c.js` (`368,077` B, `218220df...`), `assets/index-eF-NSq26.css` (`24,823` B, `2ef98b97...`). Zero edits to `client/dist/` or `client/vite.config.js`. |
| Single-rule `R1` (`P01`) | Stop -> `npm run seed` -> `npm start` -> `node checks/pa4-rules.mjs R1 http://localhost:3001` | `0` | `R1 PASS against the seeded Express API` (`0.32 s`). |
| Single-rule `S1` (`P01`) | Stop -> `npm run seed` -> `npm start` -> `node checks/pa4-rules.mjs S1 http://localhost:3001` | `0` | `S1 PASS against the seeded Express API` (`0.39 s`). |
| Single-rule `S2` (`P01`) | Stop -> `npm run seed` -> `npm start` -> `node checks/pa4-rules.mjs S2 http://localhost:3001` | `0` | `S2 PASS against the seeded Express API` (`8.01 s`; scanned all Git refs for live `.env`/secrets and verified missing `JWT_SECRET` exits `1` before listen). |
| Single-rule `S3` (`P01`) | Stop -> `npm run seed` -> `npm start` -> `node checks/pa4-rules.mjs S3 http://localhost:3001` | `0` | `S3 PASS against the seeded Express API` (`0.30 s`; foreign `Origin` + `OPTIONS` preflight returned `null` for both permissive CORS headers). |
| Single-rule `S4` (`P01`) | Stop -> `npm run seed` -> `npm start` -> `node checks/pa4-rules.mjs S4 http://localhost:3001` | `0` | `S4 PASS against the seeded Express API` (`0.67 s`; cross-owner/unassigned `403`, anonymous `401`, assigned CV bytes verified, zero `privateNote` leakage). |

### 1B. Official Contract Checker (`course-materials/contract-check.mjs`)

Every run (the full sweep and each of the 11 `--only <file.md>` invocations) ran after stopping Express, cleaning the disposable upload directory, running `npm run seed`, and restarting `npm start` on port `3001`:

| Mode | Command | Exit | Observed Result |
|---|---|---:|---|
| Full sweep | `node course-materials/contract-check.mjs --repo . --base http://localhost:3001` | `0` | `119/119` examples answered as written; `0` FAIL; `27/27` indexed operations covered (`1.71 s`). |
| `01-auth.md` | `... --only 01-auth.md` | `0` | `2/2` examples answered as written; `0` FAIL (`0.31 s`). |
| `02-campaign.md` | `... --only 02-campaign.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.30 s`). |
| `03-setup.md` | `... --only 03-setup.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.32 s`). |
| `04-applications.md` | `... --only 04-applications.md` | `0` | `6/6` examples answered as written; `0` FAIL (`0.42 s`). |
| `05-schedule.md` | `... --only 05-schedule.md` | `0` | `2/2` examples answered as written; `0` FAIL (`0.31 s`). |
| `06-interviews.md` | `... --only 06-interviews.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.31 s`). |
| `07-results.md` | `... --only 07-results.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.31 s`). |
| `08-notifications.md` | `... --only 08-notifications.md` | `0` | `2/2` examples answered as written; `0` FAIL (`0.34 s`). |
| `09-demo.md` | `... --only 09-demo.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.33 s`). |
| `10-walkthrough.md` | `... --only 10-walkthrough.md` | `0` | `89/89` examples answered as written; `0` FAIL (`1.23 s`). |
| `README.md` | `... --only README.md` | `0` | `3/3` examples answered as written; `0` FAIL (`0.38 s`). |

### 1C. Real Chrome Browser Verification (`F1–F3`, `R1`, `S4`, Persistence & Key Rotation)

Served tracked `client/dist/` via `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` proxying `/api` to live Express `:3001` backed by PostgreSQL `17.12` (`52` browser API requests, `0` non-loopback/foreign requests, `0` `pageerror` exceptions):

- **`F1` Published campaign page (Direct seed & Creation):**
  - Signed-out Visitor on `/` displayed host club, campaign description, opening/closing dates formatted with `(UTC+7)`, `Open for applications`, `How to apply` instructions, departments, positions with `Quota` and `Requirements`; `0` horizontal overflow and `1` main `<h1>` across `360px`, `768px`, and `1280px`.
  - Clicking `Apply` (`/apply/content`) redirected to `/sign-in`; signing in as `studentA` returned automatically to `http://127.0.0.1:4173/apply/content`.
  - Negative control: after `Begin creation walkthrough` and after saving a partial draft, Visitor `/` displayed `No campaign has been published yet...` with zero draft leakage.
- **`F2` Sign-in, 3 roles, `S4` isolation, sign-out & `401` key rotation:**
  - Verified all `5` demo accounts in isolated browser contexts: `exec` (`/executive/campaign`, 5 nav links), `studentA` & `studentB` (`/me/applications`, 1 nav link; `studentB` saw `A03` only, excluding `A01`/`A02`), `int-content` & `int-comms` (`/interviewer/interviews`, 1 nav link).
  - Reload preserved every session via tab-scoped `sessionStorage`; cross-role routes rendered `Access denied`; direct cross-role/cross-owner API calls (`/api/notifications`, `/api/campaign/draft`, `/api/applications/A01`, `/api/applications`) returned HTTP `403`.
  - Sign-out redirected to `/` and cleared `sessionStorage.getItem('clubflow.session')` to `null`.
  - Signed-out navigation to `/me/applications` redirected to `/sign-in` and returned to `/me/applications` after `studentA` sign-in.
  - Rotating `JWT_SECRET` and restarting Express caused the next authenticated reload on `/executive/campaign` to receive `401`, clear `sessionStorage`, redirect to `/sign-in`, and render `"Your session has expired. Please sign in again."`.
- **`F3` Create & publish campaign (`R1`) + Reload & Express Restart Persistence:**
  - Signed in as `exec` -> `Demo controls` -> clicked `Begin creation walkthrough` -> reset to `No draft saved yet` and disabled the button (`canBegin = false`).
  - Exercised adding/removing both department rows (`2 -> 1`) and position rows (`2 -> 1`), saved partial draft (`Draft saved.`), reloaded page (persisted from PostgreSQL), confirmed Visitor `/` stayed unpublished.
  - Negative controls: UI publish on incomplete draft produced `6` per-field `.field-error` messages; inverted dates (`2026-11-20`..`2026-11-15`) flagged `#closesAt-error` (`"Closing must be later than opening."`); direct `POST /api/campaign/publication` with invalid payload returned `400 VALIDATION` with fields `["closesAt", "departments", "name"]` leaving saved snapshots untouched.
  - Entered open-intake dates (`2026-11-15`..`2026-11-20`, satisfying `opensAt <= 2026-11-16 < closesAt`), verified `Preview Campaign` (`Open for applications`, `UTC+7`), returned via `Back to editor`, published (`Campaign published.`, `0` overflow across `360/768/1280px`), reloaded `exec` (`Published version available` + `Applications` link).
  - Stopped and restarted Express on the same PostgreSQL `17.12` database -> Visitor `/` persisted the newly published campaign (`Open for applications`, `UTC+7`, `Content Writer`) and `Apply` redirected through `/sign-in` to `/apply/<positionId>`.
- **Disposable disk cleanup:** Cleaned up `136,355,355` B (`~130.0 MiB`, runtime DB + temporary `client-dist`) after the suite/contract run and `50,939,964` B (`~48.6 MiB`, browser DB) after the Chrome run; detached `subst V:`. Zero disposable runtime folders remain under `.pa6-validation/huy/`.

---

## 2. `W1.2` — True Pre-Handoff Commit & `git diff` Isolation Audit (`2 pts`, binary `2 / 0`)

Rubric requirement: *"The commit before the handoff, so that `git diff` isolates what the assistant changed."*
Critical rule verified here: **never treat a commit created *after* the prompt was sent (such as a post-prompt merge or post-prompt TDD RED commit) as the pre-handoff commit.** Học (`#47`) locks the single coherent Primary W1 selection; below is Huy's independent Git chronology and diff audit for all three verified single-change candidates so `#46`, `#47`, and `#48` align cleanly without conflating unrelated PR commits.

| Candidate & Exact Single Change | Prompt Anchor | True Pre-Handoff Commit (existed BEFORE prompt) | Post-Prompt Boundary / Isolation Commit(s) | Exact `git diff --stat` Evidence | Honest Nuances & Alignment Guidance |
|---|---|---|---|---|---|
| **Candidate A — PA3 PR #4 Review Fixes (`C7`/`C11`)**<br>Fix 3 PR #4 review defects (`ReviewPage.jsx`, `ReviewDetail.jsx`, `ResultsPage.jsx`) in one commit `ecb10408` | `docs/ai-prompts/hoc.md:328` (*"Cập nhật nhánh pa3/hoc-applications từ main rồi sửa cả 3 lỗi Huy yêu cầu trên PR #4..."*) | **`aea32f5e`** (branch head Huy reviewed in PR #4 review [`6044796865`](https://github.com/ThaiQuangHuy2906/clubflow/pull/4#pullrequestreview-6044796865)) | `80db1d0d` (`2026-11-26 22:13:37 +0700`, parents `aea32f5e` + `e3e8ad3`, assistant merged `origin/main` first per prompt) -> fix **`ecb10408`** (`22:26:36 +0700`) | `git diff --stat aea32f5e..ecb10408`: `32 files (+2689/-126)` (includes merged `origin/main` `e3e8ad3`).<br>`git diff --stat 80db1d0d..ecb10408`: **`5 files (+217/-42)`** (`ResultsPage.jsx`, `ReviewDetail.jsx`, `ReviewPage.jsx`, `docs/ai-{logs,prompts}/hoc.md`).<br>`git diff 80db1d0d..ecb10408 -- server/test docs/api mock`: **empty (`0` bytes)**. | Strongest literal `Rejected` match in `AI-LOG.md:285–293`, single commit, pure Học authorship. Must explicitly explain `aea32f5e` (true pre-handoff) vs `80db1d0d` (post-merge isolation base); predates PA4 GitHub Actions CI. |
| **Candidate B — PA4 `#11` / PR #33 `screening.js` Slice ONLY**<br>*(Excludes unrelated PR #33 slices `ba1b588` storage & `a1f0bde4` read-scope)* | **B1:** `docs/ai-prompts/hoc.md:419` (continuation)<br>**B2:** `brief.md:2588–2597` (Huy PR #33 review-fix prompt) | **B1:** **`b49ffa9d`** (`2026-12-04 22:47:28 +0700`, reads GREEN, logged at `hoc.md:729`)<br>**B2:** **`73730841`** (`2026-12-04 23:05:49 +0700`, PR #33 head pushed by Học BEFORE Huy's review prompt) | **B1:** RED `19a0ae06` (`22:49:12`) -> GREEN `66c6b2aa` (`22:51:21`)<br>**B2:** REDs `93f476ba` & `4a6f89bd` (`2026-12-05 01:18:46`) -> fixes `e9ece55d` (`01:19:01`) & `e2e82a35` (`01:19:56`) | **B1:** `git diff --stat b49ffa9d..66c6b2aa`: `5 files (+328/-61)`; `git diff 19a0ae06..66c6b2aa -- server/test docs/api mock`: **empty**.<br>**B2:** `git diff --stat 73730841..e2e82a35`: **`3 files (+104/-9)`** (`screening.js`, `screening-creation.test.js`, `screening-text.test.js`); `git diff 4a6f89bd..e2e82a35 -- server/test docs/api mock`: **empty**. | **B2 (`73730841` -> `e2e82a35`)** has a **100% pure single-change pre-handoff commit (`73730841`)**, real GitHub Actions CI (`#34` `47396728953`, `#35` `47397089317`), and `0` test edits between REDs and fixes. Honest nuances: authored by Huy during PR #33 integration (`brief.md:2592–2594`); `AI-LOG.md:455` puts the fixes under `Changed:` and the chronology caveat under `Rejected:`. For B1, `19a0ae06` is post-prompt RED (NOT pre-handoff) and `hoc.md:419` covered multiple slices. |
| **Alternate C — PA4 PR #32 `scheduling/router.js`**<br>Enforce assigned-interviewer authorization before detail validation | `brief.md:2588–2597` (Huy PR #32 review-fix prompt) | **`fe2ab65d`** (`2026-12-04 21:39:00 +0700`, Phúc's PR #32 head BEFORE Huy's review prompt) | Post-prompt RED `d24301c6` (`2026-12-05 01:16:37`) -> fix **`395e516a`** (`01:17:51`) | `git diff --stat fe2ab65d..395e516a`: **`2 files (+32/-3)`** (`server/src/scheduling/router.js`, `server/test/scheduling/read-scope.test.js`).<br>`git diff d24301c6..395e516a -- server/test docs/api mock`: **empty**. | Ultra-minimal 2-file isolation with green CI `#30/#31/#32`; same Huy-authored integration-repair nuance as B2 (`AI-LOG.md:455`). |

**Live demo commands (`W1.2`):**
```sh
# Candidate A (PA3 PR #4): prove aea32f5e predated prompt, isolate fix after merge 80db1d0d
git log --format="%h %p | %ai | %an | %s" -n 3 ecb10408
git diff --stat 80db1d0d..ecb10408

# Candidate B2 (PA4 PR #33 screening.js review fixes): pure pre-handoff 73730841 -> e2e82a35
git log --format="%h %p | %ai | %an | %s" -n 5 e2e82a35
git diff --stat 73730841..e2e82a35
git diff --stat 4a6f89bd..e2e82a35 -- server/test docs/api mock
```

---

## 3. `W2.3` — Layered Controls Preventing Unauthorized Test Weakening (`4 pts`)

ClubFlow does **not** overclaim that any single automated check catches every subtly weakened assertion. Instead, four layered technical and review controls work together with explicit scope boundaries:

| Layer | Enforced Mechanism & File:Line | What It Actually Catches | Explicit Scope Limit (What It Does NOT Catch Alone) | Live Verification Evidence |
|---|---|---|---|---|
| **1. Static CI AST ban** | `no-restricted-syntax` in [server/eslint.config.js](../server/eslint.config.js#L26-L38), run with `--max-warnings 0` in [.github/workflows/pa4.yml](../.github/workflows/pa4.yml#L38-L40) | Fails lint (`exit 1`) on static `.only`, `.skip`, `.todo`, or `.runOnly` markers on `test`/`describe`/`it`/`suite`/`t`. | Does not catch rewritten assertion values or dynamic `{ skip: true }` option objects. | Synthetic probe `E3` (`server/test/zz-only-probe.test.js` -> `exit 1`, `no-restricted-syntax`, restored `exit 0`) in [checks/pa5-ci-evidence.md](pa5-ci-evidence.md#L54). |
| **2. Runtime TAP gate** | [server/test/helpers/required-tap.js](../server/test/helpers/required-tap.js#L4-L30), wired into `server/package.json` `npm test` and CI `verify` + `marking` | Forces `process.exitCode = 1` on `0`-test runs, empty test worker files, dynamic `skipped`, `todo`, or `cancelled` counts, or missing/failed summaries. | Does not detect a test whose assertion was loosened so it still reports `pass` with `0` skips. | Live PA4 foundation probes (`docs/ai-logs/huy.md#foundation-quality-gates`) + every PA4/PA5/PA6 CI run (`72/72`, `0` skip/todo/cancelled). |
| **3. First-committed test-blob replay** | 40-file first-addition audit (`git log --follow --diff-filter=A` + binary blob replay) in [checks/pa5-test-evidence.md](pa5-test-evidence.md#L41-L60) | Detects post-commit drift in **pre-existing** test files relative to their earliest committed blob. | Does not judge whether a brand-new test was written weakly on its very first commit. | Actually caught the PA4 R6 oracle change (`83e23c4b` -> `3b850f28` in `server/test/scheduling/draft.test.js`: `70` pass / `1` expected contract-disagreement fail vs `72/72` current), proving the contract justified `3b850f28` before `28d405c`. |
| **4. 4-layer checkpoint diff review** | Human review required by [AGENTS.md](../AGENTS.md) across `git diff`, `git diff --cached`, `git diff <red>..<green>`, and `git diff <base-main>..<head>` on `server/test docs/api mock` | Catches loosened assertions, edited expected values, or unapproved contract/mock edits across unstaged, staged, RED-to-GREEN, and full PR ranges while distinguishing legitimate approved test additions/corrections. | Requires human discipline (backed by Huy's sole exact-head `main` merge gate). | `git diff 19a0ae06..66c6b2aa -- server/test docs/api mock`, `git diff 4a6f89bd..e2e82a35 -- server/test docs/api mock`, and `git diff d24301c6..395e516a -- server/test docs/api mock` are all empty; baseline-to-head PA6 diff on `server/test docs/api mock` is empty. |

---

## 4. `W3.1–W3.3` — Instructions File, Incident Rule Change & Causal Audit (`6 pts`)

### `W3.1` — Project-Specific Assistant Instructions (`2 pts`)
- **File:** [AGENTS.md](../AGENTS.md) (updated in `#45` setup commit `45dbfc36`, `596` words / `< 2 min` read).
- **Project-specific content verified on screen:**
  - Exact stack and literal ports (`React 19 + Vite 8` dev `:5173`, preview `:4173` proxying `/api -> http://localhost:3001`; `Node 22.23.5 + Express 5` on `PORT=3001`; `PostgreSQL 17`).
  - Explicit business and security invariants (`R1–R8`, `S1–S5`).
  - Verbatim CI commands matching [HARNESS.md](../HARNESS.md) and [.github/workflows/pa4.yml](../.github/workflows/pa4.yml), including owner-scoped Vite `--outDir` for Học/Phúc and `MSYS_NO_PATHCONV=1` on Windows Git Bash.
  - Exclusive writable paths (tracked + `.pa6-validation/<owner>/` + Phúc's 6 named C4 files) and ClubFlow never-list (`.env`, secrets, student CVs, test weakening, schema edits outside `server/src/db/`, immutable `git tag final`).

### `W3.2` — Incident-Driven Rule Change with Commit (`2 pts`, binary `2 / 0`)
- **Primary commit:** `6d3e3938cc072360990aea6299f8d22d626db7f4` (`2026-12-04 12:58:35 +0700`, Thái Quang Huy, `docs: restore displayed text in PA4 prompt evidence`).
- **Chronology verified:**
  1. **Incident:** Codex recorded Huy's PA4 prompts with spurious Markdown transport escape backslashes (`1\.`, `\-`, `\_`).
  2. **Verbatim human detection:** Huy flagged it directly in [docs/ai-prompts/huy.md](../docs/ai-prompts/huy.md#L1784) & [brief.md](../brief.md#L2553): *"Bạn bỏ cái dấu `\` đi được ko, sao cái prompt tôi gửi nó ko có cái `\` mà này nó lại hiện vậy, khắc phục cái lỗi đó đi, đừng bao giờ xảy ra nữa."*
  3. **Rule change & repair (`git show 6d3e393 -- AGENTS.md`):** Added to `AGENTS.md`: *"Copy the user-visible prompt into the evidence block and compare it with the displayed request before committing. Restore original line breaks, list markers, URLs and globs when the transport escaped them. Preserve literal backslashes in paths, commands, regular expressions and JSON."* (Recorded in [HARNESS.md](../HARNESS.md#L97) and [HARNESS.md](../HARNESS.md#L109).)
- **Secondary rule revisions:** `742740c5` (`2026-12-07`, streamlined rules to `< 2 min` read + `MSYS_NO_PATHCONV=1` after PA5 rubric audit & `#39` finding) and `45dbfc36` (`2026-12-13`, added literal ports & `R1–R8`/`S1–S5` for PA6 `W3.1`).

### `W3.3` — Causal Audit: A Specific Instruction Line Preventing a Later Mistake (`2 pts`)

Per PA6 setup rules (`P10`), **generic clean PR diffs are rejected as proof**. Below is the direct forensic audit of two timestamped behavioral preventions:

1. **Causal Case #1 — Direct sequel to `6d3e393` (`AGENTS.md` transport-escape rule):**
   - **Rule added (`2026-12-04 12:58:35 +0700`, `6d3e393`):** Compare user-visible prompts before committing and strip transport-injected escapes while preserving literal backslashes.
   - **Later incoming mistake caught before commit (`2026-12-05 13:33:10 +0700`, `7a2413a`, [docs/ai-logs/huy.md](../docs/ai-logs/huy.md#L1206)):** When Huy pasted the 560-line PA5 execution prompt, the transport layer again delivered backslash escapes. Instead of committing escaped prompt text as happened before `6d3e393`, the assistant explicitly detected and stripped only the transport escapes before writing `docs/ai-prompts/huy.md` and `brief.md`:
     > *"Matched the invocation to the prepared Huy block after removing only its transport escapes."*
   - **Honest causal nuance:** `huy.md:1206` executes the exact prevention added 24 hours earlier in `6d3e393` on a concrete repeat occurrence, though that log sentence does not explicitly write the literal words `"per AGENTS.md"`.
2. **Causal Case #2 — Exclusive writable-path rule (`b5fec55` -> `599f028` -> `AGENTS.md`: *"Never ... edit another member's scope"*):**
   - **Later live bug #1 (`2026-12-04`, PA4 `#12`, [docs/ai-logs/phuc.md](../docs/ai-logs/phuc.md#L208)):** While testing scheduling routes, Phúc's Claude Code session hit a live `500` crash on `GET /api/interviews/%` caused by Huy-owned `server/src/middleware/errors.js`. Rather than silently patching Huy's shared middleware (which would have caused cross-branch conflicts and violated ownership), the assistant explicitly stopped and logged:
     > *"Shared defect for Huy: a malformed percent-encoding in a record path (for example `GET /api/interviews/%`) returns 500, because `server/src/middleware/errors.js` does not map the router's decoding error. Other `:id` routes are likely affected; not changed here."*
     Huy subsequently fixed it in PR #34 commit **`ca85e14`** (`server/src/middleware/errors.js`, `+7/-3`).
   - **Later live bug #2 (`2026-12-04`, PA4 `#11`, [docs/ai-logs/hoc.md](../docs/ai-logs/hoc.md#L785)):** Học's Codex session discovered `beginCreation` left three retired seed CV files on disk in Huy-owned `server/src/demo/` and explicitly refrained from editing Huy's shared demo/seed code:
     > *"Shared issue for Huy to review. ... Responsibility for seed-owned files stays with shared demo/seed infrastructure."*
     Huy subsequently fixed it in PR #34 commit **`4ccdc53`** (`server/src/db/seed-cvs.js`, `seed.js`, `demo/router.js`, `+32/-11`).
- **Audit verdict for `W3.3`:** Supported by concrete, timestamped post-rule incidents across **two separate rules and three separate sessions** (`6d3e393` -> `7a2413a`/`huy.md:1206`; `599f028` -> `phuc.md:208`/`ca85e14` and `hoc.md:785`/`4ccdc53`), with the `huy.md:1206` non-literal-citation nuance transparently disclosed.

---

## 5. `W4.1–W4.3` — Decisions Kept by the Team (`6 pts`)

### `W4.1` — Cross-Member `Changed` / `Rejected` Lines in `AI-LOG.md` Matching Commits (`2 pts`)

All 15 sampled commits below were verified via `git show -s --format="%h | %ai | %an | %s"` against exact [AI-LOG.md](../AI-LOG.md) lines:

| Member | Milestone | `AI-LOG.md` Lines | Verified Commit(s) | Concrete `Changed` / `Rejected` Match |
|---|---|---|---|---|
| **Huy** | PA2 | `25–27` | `c9c2f11` (`2026-11-08`) | Added empty first `<option>` after Huy's W3C File Upload caught invalid `required` select; rejected removing `required`. |
| **Huy** | PA4 | `462–465` | `8462dc2`..`9c06be1` (`2026-12-05`) | Added RED/GREEN field-validation fixes (`structuredClone` global in ESLint, zero-length frozen interval check); kept original R6 history. |
| **Huy** | PA5 | `597–611` | `742740c`, `c6d8d78`, `6fec3f1` (`2026-12-07`) | Rejected freezing `93/100`; streamlined `AGENTS.md`, blanked `.env.example`, fixed Windows CRLF `client/dist/` (`order: 'pre'` after rejecting `order: 'post'`), kept Criterion 6 at `4/5`. |
| **Học** | PA2 | `37–39` | `f1dbff3` (`2026-11-09`) | Added 8 labeled note fields, disabled decision groups & CV preview after PR #2 review; rejected treating text paragraph as CV preview. |
| **Học** | PA3 | `289–291` | `ecb1040` (`2026-11-26`) | Fixed `Page 2 of 1` and two-tab stale publication after PR #4 review `6044796865` explicitly rejected `aea32f5e`. |
| **Học** | PA4 | `449` | `ba1b588`, `a1f0bde` (`2026-12-04`) | Fixed interrupted-CV recovery + ESLint `Blob`/`FormData` bindings (`ba1b588`) and cross-owner `403` precedence before query validation (`a1f0bde`). |
| **Học** | PA5 | `561–563` | `48d3e69` (`2026-12-07`) | Audited 40 test files & 10 differing first blobs; rejected hiding two transient local Docker `401`s or altering assertions. |
| **Phúc** | PA2 | `49–51` | `63cda2d` (`2026-11-09`) | Replaced shared A03 Edit target with per-application fieldsets after PR #3 review `5818778990`. |
| **Phúc** | PA3 | `345–347` | `e4159e8` (`2026-11-28`) | Blocked schedule confirmation while unapplied row/form edits remain after Huy's PR #7 review finding. |
| **Phúc** | PA4 | `445` | `3b850f2` (`2026-12-04`) | Corrected wrong assistant R6 oracle in a separate test-only commit before implementing routes (`28d405c`); preserved original `83e23c4`. |
| **Phúc** | PA5 | `525–527` | `3b9402c`, `991ca85` (`2026-12-06`) | Logged 7 synthetic RED/GREEN controls + unfiltered `checks/ci-runs.png`; rejected invalid attempt-1 container restore (`controls-attempt1-invalid-restore.txt`). |

### `W4.2` — Traced Human Gates & Approvers (`2 pts`)

| Protected Decision / Gate | Why Assistant Cannot Decide | Approver & Operator | Repository Evidence |
|---|---|---|---|
| **Database schema & disposable DB resets** | Schema changes affect all 3 modules and data integrity; resetting an unverified DB risks data loss. | **Thái Quang Huy** (`24127177`) | [AGENTS.md](../AGENTS.md) never-list (`server/src/db/schema.sql`), [HARNESS.md](../HARNESS.md#L130), explicit DB authorizations in [brief.md](../brief.md#L2596) & `docs/ai-prompts/huy.md#pa5-huy-candidate-verification-approval`. |
| **Secrets & `JWT_SECRET` provisioning** | Committing or hard-coding secrets violates `S2` and compromises auth tokens. | **Thái Quang Huy** (`24127177`) | Blank `DATABASE_URL=` and `JWT_SECRET=` in [server/.env.example](../server/.env.example) (`c6d8d78`), startup refusal in [server/src/config.js](../server/src/config.js#L7-L12), zero-secret history verification (`S2` PASS). |
| **Role/ownership & exact-head `main` integration** | `main` has no GitHub branch-protection ruleset (`HTTP 404`); Huy's exact-SHA review is the enforced merge gate. | **Thái Quang Huy** (`24127177`, sole integrator) | [HARNESS.md](../HARNESS.md#L127), exact-SHA approvals for PRs `#25`, `#41`, `#43`, `#44`, `#42`, `#50` in [brief.md](../brief.md#L2586), [brief.md](../brief.md#L5636), and `gh pr merge --match-head-commit`. |
| **Claimed scores, release tag & official submission** | Academic honesty and submission ownership belong strictly to the students. | **Thái Quang Huy** (+ full team in PA6 `#49`) | [HARNESS.md](../HARNESS.md#L129), [HARNESS.md](../HARNESS.md#L132), PA2 `98/100`, PA5 `99/100` approval & manual Classroom upload receipt. |

### `W4.3` — Genuine Human-Only Task (`Tool: none`) — **STRICTLY `PENDING`** (`2 pts`)

- **Verified status on `0db4695f`:** Scanning `AI-LOG.md` and `docs/ai-logs/*.md` for `Tool:\s*none` confirms **zero literal `Tool: none` task entries exist** (only PA6 setup `Rejected:` lines explaining why no retroactive entry was fabricated).
- **Policy enforced in `#46`:** No `Tool: none` entry was written in advance, and no historical AI-assisted entry was edited or reinterpreted.
- **Eligible genuine human-only PA6 tasks for `#49` (log under `AI-LOG.md` `## PA#6` ONLY *after* actual execution with zero AI assistance):**
  1. Full-team human-only deliberation agreeing Section 1 contribution `Share (%)` and honest 25-row claimed points for `SELF_ASSESSMENT_REPORT.pdf` (cannot be delegated to an assistant because contribution shares and academic honesty commitments belong strictly to the three students).
  2. Closed-assistant 15-minute live Google Meet rehearsal and Oral Level A mock viva across all three computers (rubric mandates all AI assistants remain closed during live demo and oral assessment).
  3. Manual local `server/.env` secret provisioning (`JWT_SECRET`, `DATABASE_URL`) and manual Classroom / Team Google Form submission.

---

## 6. Candidate 3-Slide English Presentation (`#46` Draft -> `#49` Final)

- **Ignored local-only path:** `.pa6-validation/huy/24127044-24127177-24127505_slides.pdf` (never staged in Git; finalized on integrated `main` in `#49`).
- **Verified properties:** `3` pages (`841.89 x 473.386 pts`, 16:9 widescreen), `205,904` bytes, SHA-256 `3ab5a1f81902ca7747902e2bb4c7ac9d02a1a655dbd3e029764090a05ffa657d`, strictly English, all 3 pages visually inspected via `pdftoppm` PNG renders with zero clipping or overflow.
- **30-second timing script (~10 s per slide):**
  - **Slide 1 (~10 s) — Scope & PO Decisions:** *"ClubFlow implements all eleven features F1–F11 across 27 REST endpoints for one club campaign, following both `#WAD24KTPM1` product-owner rulings: UTC+7 deadlines, first-fit submission-time order, freezing offered windows on the first application, 5 prefilled profile fields with at least 3 windows, separate screening publication, explicit Attended/Absent handling, and one campaign-wide final release."*
  - **Slide 2 (~10 s) — System Architecture:** *"The React 19 + Vite 8 SPA stores a tab-scoped JWT in `sessionStorage` and calls relative `/api` over a same-origin proxy to Node 22 + Express 5 on port 3001. Every request verifies `scrypt`/HS256 auth and DB-checked roles (`S4`), serializes writes through `withTransaction` and `FOR UPDATE` campaign locking onto 23 PostgreSQL 17 tables (`S1`), and stores bounded `%PDF-` CVs as UUID keys in a private `UPLOAD_DIR` (`S5`)."*
  - **Slide 3 (~10 s) — Honest Limitations:** *"Four non-blocking boundaries remain transparently documented: leaving `/executive/schedule` with an unsaved preview shows an inline warning rather than a browser modal; screening rejection has no separate notification row (open PO question); self-withdrawal and Brief §4 Not Building items are excluded; and formatter/linter/lock-audit cover `server/` while `main` uses manual exact-head merge review."*

---

## 7. Code-Linked Oral Level A Guide (Vietnamese / English — `cap = 1.2`)

> **Quy tắc trả lời Oral Level A:** Nói bằng lời của mình bằng **tiếng Việt** (giữ thuật ngữ kỹ thuật tiếng Anh), **tắt hoàn toàn AI assistant trên cả 3 máy**, mở sẵn editor + terminal (`git show`, `git blame`, `npm test`) + Chrome DevTools Network tab. Mỗi câu trả lời phủ đủ **3 ý Level A**: *(1) Code này làm gì (file:line)? (2) Tại sao viết như vậy / bỏ đi sẽ hỏng gì? (3) Đã kiểm chứng bằng test/lệnh nào?* Nếu chưa nhớ chính xác dòng nào, nói thẳng *"Em chưa chắc, để em mở file/chạy test kiểm tra ngay"* rồi tra trực tiếp trên màn hình chia sẻ.

### 7A. Bản đồ kiến trúc & luồng xử lý request dùng chung

1. **Client -> Proxy -> Express -> DB:**
   - `client/src/api.js:55-103`: `apiRequest` chặn mọi URL không bắt đầu bằng `/api/` hoặc khác `window.location.origin` (cùng nguồn `S3`), đính kèm `Authorization: Bearer <token>` từ biến `session` (khôi phục từ `sessionStorage` theo từng tab ở `api.js:11-22`), đặt `cache: 'no-store'`, `redirect: 'error'`. Khi nhận HTTP `401` cho token hiện tại (`api.js:94-97`), gọi `setSession(null)` (hủy mọi request đang chạy qua `AbortController` `lifetime.abort()` ở `api.js:31`) và phát sự kiện `clubflow:session-expired` -> `AuthProvider` (`client/src/auth.jsx:20-27`) điều hướng về `/sign-in` kèm `state: { returnTo, expired: true }`.
   - `client/vite.config.js`: proxy `/api` tới `http://localhost:3001` cho cả `dev` (`:5173`) và `preview` (`:4173`); plugin `normalizeHtmlEol` (`order: 'pre'`, commit `6fec3f1`) giữ byte `client/dist/index.html` đồng nhất giữa Windows CRLF và Linux LF.
   - `server/src/index.js:6-13`: gọi `readConfig()` **trước khi tạo HTTP server** -> nếu thiếu/rỗng `JWT_SECRET` hoặc sai `DATABASE_URL`/`UPLOAD_DIR`/`APP_TODAY`/`DEMO_ENABLED` (`server/src/config.js:7-80`), tiến trình thoát mã `1` ngay lập tức trước `server.listen` (`S2`).
   - `server/src/app.js:11-27`: gắn 5 router miền dưới `/api` (`auth`, `demo`, `campaign`, `applications`, `scheduling`), không gắn middleware CORS rộng (`S3`), route fallback trả `404 NOT_FOUND`, và cuối cùng `sendApiError` (`server/src/middleware/errors.js:23-39`) chuẩn hóa JSON `{ error: { code, message, fields } }` đồng thời map `URIError` (`ca85e14`) thành `400 VALIDATION` và che lỗi nội bộ thành `500 INTERNAL_ERROR`.
   - `server/src/db/transaction.js:1-20` & `server/src/db/campaign.js:1-7`: mọi thao tác ghi ảnh hưởng quy tắc nghiệp vụ chạy trên **cùng một PostgreSQL client** (`BEGIN` / `COMMIT` / `ROLLBACK`, thải client nếu `ROLLBACK` lỗi ở `transaction.js:13-14`) và khóa hàng chiến dịch duy nhất `SELECT * FROM campaigns WHERE id = 'CF-2026-01' FOR UPDATE` (`lockCampaign`) để loại bỏ race condition giữa nộp hồ sơ, đóng hạn, khóa lịch và công bố kết quả.

### 7B. Chi tiết từng tính năng `F1–F3`, `R1`, `S1–S4` (file:line + test)

| Chủ đề | Client (`file:line`) | Server & SQL (`file:line`) | Kiểm chứng (`server/test` / `checks`) | Nếu xóa hoặc sửa sai thì hỏng gì? |
|---|---|---|---|---|
| **F1 · Public campaign** | `PublicCampaignPage.jsx:52-89`, `campaignDeadline.js:1-14`, `router.jsx:17,39-45` | `campaign/router.js:49-61`, `campaign/snapshots.js:7-81` (`readSnapshot` 1 câu SQL duy nhất) | `campaign/public-read.test.js`, `campaignDeadline.test.js`, `pa4-rules.mjs R1` | Nếu bỏ `kind = 'published'` ở `snapshots.js:50`, bản nháp chưa công bố sẽ lộ ra trang chủ `/`. Nếu bỏ kiểm tra `request.user?.role === 'Applicant'` ở `campaign/router.js:57`, `profile` và `availabilityWindows` sẽ lộ cho Visitor/role khác. |
| **F2 · Sign-in, Roles & `S4`** | `auth.jsx:6-107`, `router.jsx:24-45,95-146`, `api.js:5-103`, `ui.jsx:41-60` | `auth/password.js:8-22`, `auth/router.js:7-59`, `middleware/auth.js:10-68` | `foundation/auth-login.test.js`, `integration/acceptance.test.js` (`S4` 25 ops x 5 token modes), `pa4-rules.mjs S4` | Nếu bỏ `algorithms: ['HS256']` ở `middleware/auth.js:17`, mở lỗ hổng alg-confusion/`none`. Nếu bỏ `SELECT id, role FROM accounts` (`auth.js:4,36-44`) mà tin role trong JWT, tài khoản đổi/xóa role vẫn gọi được API. Nếu bỏ `requireCurrentRole(... FOR SHARE)` (`auth.js:65-68`), request chờ `lockCampaign` có thể thực thi sau khi vai trò đã đổi. Nếu bỏ `dummySalt`/`dummyKey` (`password.js:14-21`), lộ timing oracle cho email tồn tại. |
| **F3 · Create & Publish (`R1`)** | `CampaignEditorPage.jsx:10-145`, `CampaignFields.jsx:21-112`, `campaignForm.js:12-111` | `campaign/router.js:28-47,63-71`, `campaign/validation.js:17-148`, `campaign/snapshots.js:83-178` | `campaign/publication.test.js`, `campaign/draft.test.js`, `campaign/draft-read.test.js`, `campaignForm.test.js`, `pa4-rules.mjs R1` | Nếu bỏ `checkRetainedPositions` (`snapshots.js:97-109`), Executive có thể xóa vị trí đã có đơn ứng tuyển/phân công interviewer (lỗi FK hoặc mất dữ liệu). Nếu bỏ `compareInstants` (`validation.js:17-25`) mà chỉ dùng `Date.parse`, mất độ chính xác dưới mili-giây. Nếu bỏ `if (campaign.schedule_locked)` (`campaign/router.js:32-34`), phá vỡ `R7` khóa sau khi xác nhận lịch. |
| **Demo controls** | `router.jsx:47-93,110-113,132` | `demo/router.js:7-128`, `db/seed-cvs.js` | `foundation/demo-steps.test.js`, `pa4-rules.mjs S3` | Nếu bỏ `if (!config?.demoEnabled) return router;` (`demo/router.js:102`), endpoint demo vẫn mở ở chế độ thường. Nếu xóa file CV trước `COMMIT` (`demo/router.js:121`), rollback giao dịch sẽ làm mất CV của hồ sơ gốc (`4ccdc53`). Nếu bỏ `AND campaign.server_time <= $2::timestamptz` (`demo/router.js:80`), đồng hồ có thể tua ngược phá trạng thái đã đóng hạn. |
| **Security `S1–S3`** | `api.js:56-62` (chặn path/origin lạ), `router.jsx:24-30` (`returnPath` chống open redirect) | `config.js:7-80` (`S2`), `app.js:13-25` (`S3`), parameterized `$1..$n` (`S1`) | `foundation/startup-secret.test.js`, `foundation/startup-config.test.js`, `foundation/shared-security.test.js`, `pa4-rules.mjs S1/S2/S3` | Nếu bỏ `returnPath` check `raw.startsWith('//')` (`router.jsx:25`), kẻ tấn công có thể lợi dụng open redirect sau đăng nhập. Nếu dùng string concatenation thay `$1` trong `auth/router.js:49`, mở lỗ hổng SQL injection (`S1`). |

### 7C. Câu hỏi Oral hay gặp của giám khảo (kèm hướng trả lời ngắn gọn, chuẩn Level A)

1. ***"Tại sao `POST /api/campaign/publication` giữ cả bảng `positions` lẫn `snapshot_positions` trong `schema.sql`?"***
   - Trả lời: Xem `server/src/db/schema.sql:57-80` và `snapshots.js:126-168`. Khi lưu draft hoặc publish lại, server xóa `campaign_snapshots` theo `kind` (`ON DELETE CASCADE` xóa `departments` và `snapshot_positions` cũ) rồi chèn lại snapshot mới nguyên tử trong transaction. Bảng `positions (campaign_id, id)` giữ khóa ngoại ổn định cho `applications` và `interviewer_qualifications`; `checkRetainedPositions` (`snapshots.js:97-109`) trả `409 IN_USE` nếu publish cố bỏ một vị trí đang được tham chiếu.
2. ***"Token lưu ở đâu? Reload trang có mất không? Nếu đổi `JWT_SECRET` hoặc tắt bật lại server thì sao?"***
   - Trả lời: Lưu trong `sessionStorage` theo từng tab (`client/src/api.js:1,13,35`), nên reload cùng tab vẫn giữ phiên, còn mở 3 tab/cửa sổ khác nhau cho 3 vai trò trong demo không đè phiên của nhau. Server giữ trạng thái nghiệp vụ trong PostgreSQL nên khởi động lại cùng `JWT_SECRET` thì dữ liệu và phiên đều còn; còn khi đổi `JWT_SECRET`, `jwt.verify` ở `middleware/auth.js:17` trả `401 UNAUTHENTICATED`, `api.js:94-97` xóa `sessionStorage` và `AuthProvider` (`auth.jsx:21-24`) đưa về `/sign-in` với thông báo hết hạn.
3. ***"Xác thực vai trò chỉ kiểm tra ở frontend `<Guard>` hay cả backend?"***
   - Trả lời: Cả hai, nhưng **backend là nguồn chân lý** (`S4`). Frontend `<Guard role>` (`client/src/router.jsx:39-45`) chỉ điều hướng UI; mọi API bảo vệ đều chạy `requireAuth` + `requireRole` (`middleware/auth.js:51-63`) truy vấn trực tiếp bảng `accounts` theo `claims.sub` (không lưu role trong JWT) và mọi giao dịch ghi kiểm tra lại `requireCurrentRole(... FOR SHARE)` (`auth.js:65-68`) sau khi giữ `lockCampaign`. Kiểm chứng bằng `server/test/integration/acceptance.test.js` (25 endpoint x 5 chế độ token lỗi) và `node checks/pa4-rules.mjs S4`.
4. ***"Gói `pg` / `jsonwebtoken` / `multer` / `express` dùng để làm gì? Không có nó thì phải tự làm gì?"***
   - Trả lời (`server/package.json`): `express 5.3.0` định tuyến HTTP, parse JSON giới hạn dung lượng và tự chuyển lỗi async sang `sendApiError`; `pg 8.23.1` quản lý connection pool, parameterized SQL (`$1..$n`) và client riêng cho `BEGIN/COMMIT/ROLLBACK`; `jsonwebtoken 9.0.3` ký/xác minh HS256 JWT có `exp` (còn băm mật khẩu dùng sẵn `node:crypto` `scrypt` + `timingSafeEqual` không thêm gói ngoài); `multer 2.5.0` đọc `multipart/form-data` có giới hạn dung lượng (`5 MiB`, `submission-form.js`) để không tràn RAM trước khi kiểm tra magic bytes `%PDF-`.
5. ***"Mốc `W2.3`: làm sao chứng minh trợ lý không sửa test để đi xanh?"***
   - Trả lời: Trình bày đúng 4 lớp và giới hạn của từng lớp (Mục 3): ESLint `no-restricted-syntax` (`server/eslint.config.js:26-38`, probe `E3`), `required-tap.js` (`4-30`), replay 40 file test gốc (`checks/pa5-test-evidence.md`, từng phát hiện sửa oracle R6 `83e23c4b` -> `3b850f28`), và kiểm tra diff 4 tầng (`git diff`, `git diff --cached`, `git diff <red>..<green>`, `git diff <base>..<head>` trên `server/test docs/api mock`).
6. ***"Mốc `W3.2` & `W3.3`: dòng nào trong `AGENTS.md` sinh ra từ sự cố và ngăn được lỗi sau đó?"***
   - Trả lời: Mở `git show 6d3e393 -- AGENTS.md` + `docs/ai-prompts/huy.md:1784` (`W3.2`), rồi mở `docs/ai-logs/huy.md:1206` (`7a2413a`) cho thấy ngày hôm sau trợ lý tự phát hiện và bỏ dấu thoát transport trước khi commit, kết hợp `docs/ai-logs/phuc.md:208` -> `ca85e14` và `docs/ai-logs/hoc.md:785` -> `4ccdc53` cho thấy quy tắc ranh giới file ngăn trợ lý tự sửa file của Huy khi gặp bug thật.
7. ***"Code của đồng đội trên main flow (để không bị hạ Level Oral khi giám khảo hỏi ngoài module Huy):"* **
   - **Học (`server/src/applications/`):** `submission-form.js` + `router.js` (`POST /api/applications`) kiểm tra auth trước multipart, giới hạn `5,242,880` B và magic bytes `%PDF-`, đếm từ Unicode `<= 300`, `>= 3` windows, ghi file UUID vào `UPLOAD_DIR` và khóa `lockCampaign` + `UNIQUE (campaign_id, applicant_id, position_id)` trả `409 DUPLICATE_APPLICATION` kèm `existingApplicationId` (`R2/R3/S5`); `reads.js` & `cv-download.js` kiểm tra quyền sở hữu/vai trò **trước** validate query (`a1f0bde`, `S4`), search literal escape `%`/`_` (`S1`), không bao giờ trả `privateNote` cho non-Executive; `screening.js` kiểm tra `screening_revision` riêng từng hồ sơ (`R4`) và chỉ tạo/cập nhật `screening_publications` khi Executive bấm publish; `results.js` kiểm tra `results_revision` toàn chiến dịch, bắt buộc `Attended`/`Absent` cho hồ sơ chưa có assessment rồi phát hành 1 lần tạo đúng 1 `notifications` cho mỗi hồ sơ đủ điều kiện (`R8`).
   - **Phúc (`server/src/scheduling/`):** `setup.js` khóa sửa `interview_date` và `availability_windows` sau khi `availability_locked = true` (PO #1), kiểm tra `duration_minutes IN (15,20,30)`; `evaluate.js` xếp lịch first-fit theo `(submitted_at, id)` (`R5`) và phát hiện đủ 3 loại trùng lặp (**applicant**, **interviewer**, **room**) trên khoảng nửa mở `[start, end)` đánh dấu **cả hai** dòng `Conflict` (`R6`, test `server/test/scheduling/draft.test.js`); `confirmation.js` kiểm tra 4 cổng (đã đóng hạn `server_time >= closes_at` theo `b2eb2cc`, tất cả hồ sơ đã duyệt, mọi hồ sơ shortlisted có slot hợp lệ, không còn `Unassigned`/`Conflict`) rồi khóa `campaigns.schedule_locked = true` và tạo các hàng `interviews` (`IV-<id>`) trong cùng transaction (`R7`); `interviews.js` chỉ lọc bằng SQL ở danh sách (`GET /interviews`: `interview.interviewer_id = $2`); chi tiết và assessment đi qua `readAssigned` (`server/src/scheduling/interviews.js:65–76`): tải interview theo ID, trả **`404 NOT_FOUND`** nếu interview không tồn tại và **`403 FORBIDDEN`** nếu interview được gán cho người khác. Route chạy kiểm tra này **trước** validation: `GET /interviews/:id` kiểm tra quyền trước khi validate query (`server/src/scheduling/router.js:85–94`, commit `395e516`), còn `POST /interviews/:id/assessment` đã kiểm tra quyền trước khi đọc body từ trước commit đó (`router.js:96–112`). Nhờ vậy, người bị từ chối không học được gì từ lỗi validation. Interviewer được gán chỉ nộp đúng 1 assessment sau `interview_end` (`409 INTERVIEW_NOT_ENDED` / `409 ALREADY_ASSESSED`, `R8/S4`). CV do `server/src/applications/cv-download.js` kiểm tra riêng: interviewer chỉ tải được khi lịch đã khóa và có interview được gán cho chính mình, nếu không thì `403`.

## 8. `#49` integrated acceptance on `a8185ed`

Run on 2026-12-14 (ICT) against `feat/pa6-huy` fast-forwarded to `origin/main` = `a8185ed5a69a417c6f045534686c21246e14751e` (merge of PR `#53`). `git diff 576fe5a6..a8185ed` touches no file under `server`, `client`, `.github`, `docs/api`, `mock` or the check scripts, and `server/test docs/api mock` is empty, so no test was weakened and `client/dist/` needs no rebuild. Toolchain: Node `v22.23.5`, npm `10.9.9` and PostgreSQL `17.12` from the ignored `.pa4-validation/` folder; the PostgreSQL folder was copied to an ASCII-only scratch path because `postgres.exe` rejects the Vietnamese repository path. Random `JWT_SECRET` and database password, never printed; `DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, `UPLOAD_DIR` outside the repository.

| Check | Result |
|---|---|
| `node checks/pa4-foundation.mjs` | `Verified 179 packages in the server lockfile.` |
| `npm ci --ignore-scripts` (server, client) | exit `0` |
| `npm run format:check`, `npm run lint` (server) | `All matched files use Prettier code style!`; lint exit `0` |
| `npm test` (server) | `72` tests, `72` pass, `0` fail, skip, todo, cancelled |
| Client and mock tests | `14` tests, `14` pass, `0` fail |
| `node checks/pa4-rules.mjs <RULE>` × 13, fresh seed and fresh Express each | `R1`–`R8`, `S1`–`S5`: `PASS against the seeded Express API` |
| `contract-check.mjs` full, then `--only` for each of the 11 files, fresh seed each | `119/119 examples answered as written; 0 FAIL`, `27/27` operations, `0` NOTE; per file 3, 2, 3, 3, 6, 2, 3, 3, 2, 3, 89 |
| Owner build to a scratch folder | byte-identical to tracked `client/dist/` |
| `checks/pa4-marking.sh` | Not run locally (no Docker or WSL on this machine). Evidence: [`main` CI #95](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49250382081) job `marking` `151518664917` on `a8185ed`: `72/72`, seed twice, `Offline marking seed and public HTTP control ready in 559 ms.` |

Discarded attempts, not results: the first lock audit and installs ran on Node 24 because a `d:/` `PATH` entry was split at `:`; the first `npm test` failed 60 of 72 tests with `database "clubflow_test" does not exist`, because the trimmed PostgreSQL folder has no `createdb` and the database had not been created yet.

Still open in `#49`: the `W2.1` run of the pushed submission/demo SHA, cold start and rehearsal. The browser main-flow walkthrough ([below](#pa6-huy-49-walkthrough)) and the all-ref zero-secret scan ([below](#pa6-huy-49-secret-scan)) passed.

**Correction for the oral (Phúc's guide, answer 2).** [checks/pa6-phuc-demo-and-ci.md](checks/pa6-phuc-demo-and-ci.md) §9 answer 2 says that `describe.js` turns the code into the sentence shown in the table. The table text comes from the client, `client/src/features/scheduling/scheduleText.js:62` (`NO_FREE_COMBINATION` → "Every suitable slot, interviewer and room is already taken."). `describeIssue` in `server/src/scheduling/describe.js` builds the field messages of `409 CONFIRMATION_BLOCKED` (`confirmation.js:38`) and the `reasons` column of the CSV export (`schedule.js:175`).

<a id="pa6-huy-49-walkthrough"></a>

### `#49` browser main-flow walkthrough on `136ce76`

Run on 2026-12-14 (ICT) following `PA6_Todo.md` §6B on `feat/pa6-huy` at `136ce76` (Draft PR `#54`); its product code is identical to `a8185ed` and `final` `576fe5a6`. Same toolchain as above; fresh `clubflow_walk` database after `npm run seed`, `npm start` on port `3001` with `DEMO_ENABLED=true` and `APP_TODAY=2026-11-16T08:00:00+07:00`, and the committed `client/dist/` served by `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`, which proxies `/api` to `3001`. Environment passed through the process (no `server/.env`); `UPLOAD_DIR` outside the repository. Three isolated browser contexts (`exec`, `studentA`, `int-content`) driven by Playwright; demo accounts and a synthetic 92-byte file starting with `%PDF-1.4` only. "UI" means the step was done through the interface; "API" means a `fetch` probe from the same tab with that tab's own session token. Each row records the main-flow step that was observed, not full coverage of the rubric row: sign-out and protected-route redirects (F2) and a second results publication after release (F11) were not exercised in this run.

| Main-flow step | Evidence | Result |
|---|---|---|
| Begin, F3 | UI: `Begin creation walkthrough` → draft "Creative Club Recruitment 2026" (Content and Communications, quota 2) saved as `Saved draft · Unpublished` → `Preview Campaign` (opens 15 Nov 2026, closes 21 Nov 2026 00:00, UTC+7) → `Publish Campaign`; the published values survive reload | Pass |
| F4 | UI: interview date 2026-11-24, 20 min, 9 slots, 3 offered windows, Rooms A and B, Content and Communications interviewers; after the first application the date, day bounds and windows are locked | Pass |
| F1, F2, F5 (main-flow part) | UI: Visitor `/` shows the campaign → `Apply` → `/sign-in` → `studentA` lands on the prefilled form (5 fields, 3 windows) → A01 Content and A02 Communications submitted with the synthetic PDF, both `Submitted` | Pass |
| F7, F6 | UI: Shortlisted + private note → `Save screening` ("Screening saved.") → `Publish saved screening` ("Screening published to this applicant.") for A01 and A02; after reload Shortlisted `2`, status filter `2`; `studentA` sees Shortlisted on both. API as `studentA`: no private note in `/api/applications`, `/api/applications/A01` or `/api/applications/A02`; `/api/applications/export` `403` | Pass |
| Close, F8 | UI: `Advance past close` (server time 21 Nov 2026 00:01) → `Generate Draft` → `Save Changes` (revision 1: A01 09:00–09:20 Room A, A02 09:20–09:40 Room A, both `Proposed`) → A02 moved to 09:00–09:20 Room B → `Check and apply` → `Save Changes` (revision 2): both rows `Conflict`, "Overlaps A0x: same applicant (Student A)." | Pass |
| F9 | UI: `Approve & Confirm Schedule` → `Confirm schedule` → `409 CONFIRMATION_BLOCKED` with fields for A01 and A02, both named on screen → `Resolve` A02 to 09:20–09:40 → `Check and apply` → `Save Changes` (revision 3) → confirm `200` (revision 4); after reload every edit control is disabled. API: `POST /api/schedule/draft`, `PUT /api/schedule`, `POST /api/schedule/confirmation`, `PUT /api/campaign/draft` and `PATCH /api/applications/A01/screening` all `409 LOCKED`; A01 stays Shortlisted | Pass |
| F10 | UI: `int-content` lists only IV-A01 ("Assigned interviews: 1"); the IV-A02 route shows "Access denied"; the form stays closed until 09:20; after `Advance past interviews` (24 Nov 2026 12:01) one assessment `201`, and after reload the form is gone. API: IV-A02 detail and assessment `403`, A02 CV `403`, `/api/applications` and `/api/schedule` `403`; A01 CV `200` `application/pdf`, `no-store`; a second assessment `409 ALREADY_ASSESSED` with the first text unchanged; no private note in any response | Pass |
| F11 | UI: A01 `Pass`; A02 `Fail` + `Absent` → `Publish campaign results` `200`. Before publication `studentA` saw no result and no notice; after reload both results and two notices ("Final result for Content · Pass", "Final result for Communications · Fail"). API: `/api/notifications` `total: 2` (`resultPublished`), no assessment or note text; `PUT /api/applications/A01/result` after release `409 RESULTS_PUBLISHED` | Pass |

No product defect found; the Express log (start-up lines only, no request logging) has no error. Not results: five exploratory probes first used a wrong path or body (`/api/me/applications` `404`; `/api/applications?limit=10`, a screening `PATCH` with `revision`, an assessment with `text` and `POST /api/results/publication` with `{}` all `400 VALIDATION`); the screening and assessment probes were re-run with the contract shapes above. A first scripted attempt to remove a department timed out because a new campaign has no rows yet; the step was done through `Add department` and `Add position`. Afterwards Express, `vite preview` (including an orphaned child process) and PostgreSQL were stopped, and ports `3001`, `4173` and `55432` were free.

<a id="pa6-huy-49-secret-scan"></a>

### `#49` all-ref zero-secret scan at `b913827`

Run on 2026-12-14 (ICT), read-only; matched values were never printed. `HARNESS.md` records the PA5 scan categories but no committed script, so the same categories were scanned again. Scope: 45 local refs; 63 advertised GitHub ref entries (43 distinct tips), all present locally after `refs/pull/54/merge` (`4863a6a4`, tree identical to `b913827`) was fetched into `FETCH_HEAD` only; every object in the local store, including 335 unreachable ones (2,277 objects: 241 commits, 897 blobs = 861 text + 36 binary).

| Check | Result |
|---|---|
| Committed live `.env` paths (the `S2` path rule of `checks/pa4-rules.mjs`, `git log --all --name-only`) | `0`; the only `.env*` path in history is `server/.env.example` |
| `S2` history pattern (`git log --all -G`: long `JWT_SECRET`, private keys, GitHub and AWS tokens) | `0` commits |
| All-object scan: private keys; GitHub, AWS, OpenAI, Slack, Google, npm and GitLab tokens; bearer JWTs; credential-bearing database URIs; `JWT_SECRET=` and `PASSWORD=` assignments; forbidden paths `.env`, `course-materials/`, `server/uploads/`, `node_modules/` | `0` secrets, `0` forbidden paths; 17 pattern hits, classified below |

The 17 hits are not secrets: variable names (`account.password`, `applicant.password`, `credentials.password` in `server/test`); runtime-random keys (`randomBytes(32)` in `server/test/helpers/seed-fixture.js`); code (`page.get_by_label` in `client/src/features/campaign/checks/verify_role_navigation.py` and in one unreachable older copy of it; minified React in `client/dist/`); the `<role>:<password>` placeholder and the blank `DATABASE_URL=` and `JWT_SECRET=` in `server/.env.example`; and the fixed password of the throwaway PostgreSQL container in `checks/pa4-marking.sh` (`--rm`, `--internal` network, host `database` only, equal to the container's own `POSTGRES_PASSWORD`). Each classification was confirmed by an equality check that does not print the value. The demo account passwords in `FRONTEND.md` and `BACKEND.md` are synthetic and published by design.

<a id="pa6-huy-49-final-e2e"></a>

### `#49` final browser acceptance on `f2622a4d` (post-PR `#56`, `#57` & `#58`)

Run on 2026-12-26 (ICT) on locked `main@f2622a4dbdade504c2735b9952d0b71b0cd91440` after merging PR `#56` (`f232c4e7`, full React UI/UX redesign), PR `#57` (`a69a9a6b`, Học's five C7/C11 client draft fixes across `ReviewPage.jsx`, `ReviewDetail.jsx`, `ResultsPage.jsx`, and `results.css`), and PR `#58` (`f2622a4d`, byte-reproducible `client/dist/` rebuild `7cda9ce` -> `index-BCylBRsk.js` & `index-BjQkk0Xy.css`; `main` CI [run #126](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/51950447891) `verify` + `marking` green). Toolchain: Node `v22.23.5`, PostgreSQL `17.12` (disposable ASCII temp cluster on loopback port `55489`, stopped and deleted cleanly on exit), Express 5 on `:3001` (`DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, random `JWT_SECRET`, private temp `UPLOAD_DIR`), committed `client/dist/` served via `vite preview --host 127.0.0.1 --port 4173 --strictPort`, and Playwright Chrome (`1280×800`, `--lang=en-GB`) across three isolated role contexts (`exec`, `studentA`, `int-content`) using synthetic demo accounts and a 99-byte `%PDF-1.4` CV only.

| Verification scope | Live observation on real Express 5 + PostgreSQL 17.12 + committed `client/dist/` | Result |
|---|---|---|
| `F3` Campaign create/preview/publish | `Begin creation walkthrough` -> draft (`Creative Club Recruitment 2026`, Editorial/Content & Outreach/Communications, quota `2`) -> `Save as Draft` -> `Preview Campaign` -> `Back to editor` -> `Publish Campaign` -> reload preserves published fields | Pass |
| `F4` Interview setup | Date `2026-11-24`, `20` min, `09:00–12:00`, `3` offered windows, Rooms A & B, interviewers `I01`/`I02` qualified & available `09:00–12:00` -> `Save interview setup` -> reload persists | Pass |
| `F1`, `F2`, `F5` Visitor, sign-in & live applications | Visitor `/` -> `Apply` -> `/sign-in` -> `studentA` lands on `/apply/...` -> submits `A01` (Content) and `A02` (Communications) with synthetic `%PDF-1.4` CV and `3` windows; both visible on `/me/applications` | Pass |
| PR `#57` Fix #1 & #2 (`ReviewPage.jsx`) | `/executive/applications?positionId=INVALID_POS_ID` displays `#review-position-validation` (`Choose a current position.`) inline with `aria-invalid="true"` (`400 VALIDATION`); `/executive/applications?pageSize=1` -> `Next page` moves focus directly to `<h2 tabindex="-1">Applications</h2>` | Pass |
| `F6`, `F7` & PR `#57` Fix #3 (`ReviewDetail.jsx`) | `Review A01` saves `Shortlisted` + private note; unsaved follow-up edit to `Private Executive note` survives `POST /screening/publication` (`Publish saved screening`) while published state syncs from server; `A01` & `A02` shortlisted/published; `studentA` reload shows `Shortlisted` with `0` private note text | Pass |
| `F8`, `F9` Scheduling, conflict, `409` block & lock | `Advance past close` -> `Generate Draft` -> `Save Changes` -> move `A02` to `09:00–09:20` (`Conflict`) -> `Confirm schedule` returns `409 CONFIRMATION_BLOCKED` naming `A01` & `A02` -> resolve `A02` to `09:20–09:40` -> `Save Changes` -> `Confirm schedule` (`200`) -> reload keeps read-only `Confirmed` state | Pass |
| `F10` Interviewer workspace, CV & assessment | `Advance past interviews` -> `int-content` lists `Assigned interviews: 1` (`IV-A01` only, `IV-A02` absent), `GET /api/applications/A01/cv` returns `200 application/pdf` (`Cache-Control: no-store`), submits one written assessment -> reload confirms immutable final assessment | Pass |
| `F11` & PR `#57` Fix #4 & #5 (`ResultsPage.jsx`) | `pendingFields()` enables `Save A01` on `Pass` and re-disables when reverted to blank; unsaved `Absent` on `A01` + live `IV-A01` assessment + board refresh (`Save A02` `Fail`/`Absent`) shows warning callout `"This interview now has an assessment. Discard the unsaved Absent outcome to continue."` with `Save A01` disabled -> `Discard Absent outcome` clears conflict -> save `A01` `Pass` -> `Publish campaign results` (`200`) -> `studentA` reload shows `Pass`, `Fail`, and `2` notifications (`Final result for Content`, `Final result for Communications`) | Pass |

Telemetry: `95` same-origin `/api/` requests, `0` uncaught page errors, `0` unexpected console errors (only the two expected browser resource logs for the intentional `400` invalid `positionId` and `409 CONFIRMATION_BLOCKED` probes), and `0` external HTTP/HTTPS requests (excluding Chrome's built-in internal PDF viewer extension rendering the `blob:` CV preview). Disposable PostgreSQL 17 cluster, uploads directory, Express, and `vite preview` were stopped and removed cleanly (`temp_dir_removed: true`).
