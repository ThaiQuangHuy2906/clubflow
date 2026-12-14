# Phúc - AI log

## 2026-11-08 — Interview Scheduling page (schedule.html, css/schedule.css)
Tool: Claude Code (Claude Sonnet 5.5). Prompts: [docs/ai-prompts/phuc.md](../ai-prompts/phuc.md).
Asked for: Read the repo, create my branch `pa2/phuc-schedule`, and build Screen 3 from the fixture in `PA2_CLUBFLOW_SOURCE_OF_TRUTH.md` (A01–A05, I01–I03, draft 2 Proposed + 2 Conflict + 1 Unassigned, blocked confirm gate, separate resolved state). I did not send PROMPT 04 from `brief.md`.
Kept: The page structure and fixture (five-row draft, conflict notice naming A01/A03/A05 with the real I01 overlap at 09:00–09:20, disabled Approve & Confirm button, settings and edit forms, availability tables, "After resolution (illustrative state)" section); only real links (`index.html`, `review.html`, in-page anchors); CSS built on the shared tokens only.
Changed: At 1280px the full-page screenshot showed words broken mid-word in the draft table ("Confli/ct", "Phòn/g A", "Interview/er") because `body` has `overflow-wrap: anywhere`; the numeric checks still passed, so only the screenshot caught it. I had cells set to `overflow-wrap: normal` and badges to `nowrap`. A second screenshot then showed the Resolve button broken as "Resolv/e", so buttons and time/room cells got `nowrap`. At 360px the confirm checklist put each badge on its own line; changed it to a badge + text grid. All three fixes are in the first commits, not separate ones.
Rejected: Its idea of turning table rows into cards at 360px with CSS `attr()` labels (essential text would live in CSS) — the table scrolls inside its own wrapper instead. Making Generate Draft / Save Changes / Export Timetable look working — they stay plain buttons with a visible "not wired" note, and no CSV was invented.

## 2026-11-08 — Checks and screenshots for schedule.html
Tool: Claude Code running Playwright (Chromium 1248, outside the project) and the W3C Nu checker.
Asked for: Take the screenshots and check the page for me.
Kept: At 360/768/1280px, offline: `clientWidth` 360/768/1280, no horizontal overflow, right-edge overflow `[]` outside table wrappers, no link/button under 44px, smallest text 16px, no computed contrast below 4.5:1, one h1, no skipped heading, every input labelled. W3C Nu on `schedule.html`: 0 errors, 0 warnings (file POSTed to `validator.w3.org/nu`, not the File Upload form). Three `schedule-*.png` screenshots, JS off, full page.
Changed: Playwright's default browser was missing, so it used the already-installed Chromium by path. Measurements ran in a JS-enabled context and screenshots in a JS-off one; the page has no script, so the layout is the same.
Rejected: Nothing. Not done: DevTools Accessibility pane, Color Picker, keyboard Tab test, opening `index.html`/`review.html` from this page (not on my branch yet), and the six `index`/`review` screenshots (after Huy merges).

## 2026-11-09 — Fixes after Huy's review of PR #3 (schedule.html, css/schedule.css)
Tool: Claude Code (Claude Sonnet 5.5), Playwright + W3C Nu checker as before.
Asked for: Read Huy's "Request changes" review on PR #3 and fix what it names; update this log; remove the Claude co-author line from my commits and overwrite the branch.
Kept: Everything else from the first version (draft fixture 2 Proposed + 2 Conflict + 1 Unassigned, disabled Approve & Confirm, separate "After resolution" state, only shared CSS tokens).
Changed: (1) My first version had one edit form with A03 preselected, but all five Edit/Assign links pointed to it, so "Edit A01" opened A03 — my own checks only tested that the anchor target existed, Huy's review caught it. Now each application has its own fieldset (`#edit-A01` … `#edit-A05`) with its current slot/interviewer/room, and a script checks that each link's target legend starts with the same application ID. (2) Interviewer positions and availability were only a read-only table. Replaced by a labelled form: position checkboxes and two optional availability windows per interviewer (I01 09:00–10:00, window 2 empty), with a note that it is not saved and does not recompute the draft; the I01 11:00–12:00 extension appears only in "After resolution". (3) In the new edit form the interviewer dropdown text was cut off at 1280px ("Nội dung, S…"), seen in the screenshot; option labels shortened. (4) At my request the `Co-Authored-By` trailer was removed from my earlier commits and the branch was force-pushed (own feature branch only).
Rejected: Keeping one A03 example form and just renaming the links — the review allowed it, but per-application forms are closer to the brief. A JavaScript or `:target` trick to show one form at a time — essential content must be visible without JS.
Checks rerun on the final file: 360/768/1280px, no horizontal overflow, right-overflow `[]`, no target under 44px, smallest text 16px, no computed contrast under 4.5:1, every input labelled, no skipped heading; W3C Nu (file POSTed to `validator.w3.org/nu`): 0 errors, 0 warnings. Page is now taller (about 12,900px at 360px). Still not done: DevTools Accessibility pane, Color Picker, Tab-key test, opening `index.html`/`review.html` links, final screenshots after merge.

## PA#3

## P1 — Review of Huy's Gate 1 question
Tool: Claude Code (Claude Opus 5.5). Prompt: [P1](../ai-prompts/phuc.md#p1--review-of-huys-gate-1-question).
Asked for: Check Huy's proposed flow (edit preview, Save Changes, four confirmation conditions, two demo runs) against the PA3 rubric for my part, C8–C10.
Kept: The drafted reply: the flow is right but the message left out C10 entirely (assigned interviews, assigned CVs only, one assessment after the interview ends), the `pastInterviews` clock step in the demo, generation/Unassigned reasons/export in C8 and the read-only state after C9; room and interviewer overlaps need two applicants, so they belong to the seeded run with A03. The committed contract (05, 06, 09) already covers all of these.
Changed: Nothing in the repository. Checks: a script outside the repo drove fresh `normal` mocks through the A01/A02 applicant overlap, A01/A03 interviewer and room overlaps, the open-window, unscreened-A03, overlap and stale-revision refusals, confirmation, `LOCKED` writes, `NO_SHARED_TIME`, the 30-minute duration, interviewer-only interview/CV access (403 for IV-A02 and A02's CV) and early, valid and duplicate assessments; every answer matched the contract. Not checked: the "only one shortlisted ID unassigned" gate on its own, and `contract-check.mjs` (not in my copy of the repo).
Rejected: Nothing.

## P2 — S1 C8 draft schedule generation
Tool: Claude Code (Claude Opus 5.5); Chrome driven by `playwright-core` from outside the project; W3C Nu checker. Prompt: [P2](../ai-prompts/phuc.md#p2--s1-c8-draft-schedule-generation).
Asked for: Execute S1 on a new `pa3/phuc-scheduling` from the baseline: the generation form (date, window, 15/20/30-minute duration), Proposed / Unassigned with reason / Conflict naming the overlap, totals and CSV export, using only `/api/schedule`, `/api/schedule/draft`, `/api/schedule/export` and `/api/campaign/setup`.
Kept: `client/src/features/scheduling/SchedulePage.jsx`, `scheduleText.js`, `scheduling.css`; `index.jsx` re-exports `SchedulePage` (C10 pages unchanged). Generate posts `action: generate` and shows the result as an unsaved preview; a changed duration is first saved with `PUT /api/campaign/setup` because the contract keeps duration in C4. Window checks run before sending (inside setup, end after start, at least one whole slot on the setup grid), with messages next to each field linked by `aria-describedby` and focus on the first invalid field; API 400 fields are mapped back; the button ignores double clicks. Counts come from the API's `counts`. Export downloads the saved view through the authenticated client.
Changed: (1) In `error` mode the page needed **two** Retry clicks: it nested one loading wrapper per request, so the first Retry only reloaded the schedule and then the setup error appeared. The browser script's error-mode step caught it (it waited for the page after one Retry and timed out). Both requests now share one loading/error state and Retry reloads whichever failed. (2) At 1280px the Details column with the Conflict/Unassigned reason was pushed outside the table wrapper and only visible after scrolling sideways; the full-page screenshot showed it, the overflow measurement did not (the wrapper scrolls by design). The reason now sits under the status badge and applicant/position share one column; rechecked in the screenshot. (3) Before the first run I removed a `key` on the form that would have remounted it — and aborted the pending generate request — when the setup reload finished.
Checks (fresh `normal` mock, `npm run build`, `vite preview`): signed-out direct link → sign-in → back to `/executive/schedule`; seed with no shortlist shows the message, zero counts and a disabled Generate; after shortlisting A01–A03 (through the API, A3 owns that UI) three Unassigned rows; end 09:10 → field error, focus on it, 0 requests; a double-click sends one POST; generated order A03, A01, A02 matches the contract's first-fit order and `GET /api/schedule` stays `None`/revision 0; duration 30 → `PUT /api/campaign/setup 200` then `POST /api/schedule/draft 200`, 30-minute slots; a conflicting draft saved through the API shows "Overlaps A02: same applicant (Student A)" on A01 and the reverse on A02; CSV has the contract header and three rows. 360/768/1280px: no page scroll, one h1, no control under 44px outside the table, every input labelled. `slow` shows Loading with one request per resource; `error` shows Retry and one Retry works after restarting in `normal`; `empty` shows zero counts and the empty message. W3C Nu on the rendered HTML: 0 errors, 0 warnings. `git diff -- docs/api mock`: empty.
Not done: Edit, Resolve, + Assign Slot and Save Changes (S2); confirmation (S3); C10 pages (S4). Unassigned reason text checked through the API only, not in the browser. No Tab-key walk-through yet.

## P4 — S2 C8 editing, conflicts and Save Changes
Tool: Claude Code (Claude Sonnet 5.5); Chrome driven by `playwright-core` from outside the project; W3C Nu checker. Prompt: [P4](../ai-prompts/phuc.md#p4--pull-main-and-finish-the-remaining-scheduling-tasks).
Asked for: Pull `main`, then finish my remaining scheduling work. This entry is S2: Edit / Resolve / + Assign Slot, a preview after each edit, Save Changes, kept separate from unsaved edits.
Kept: Every edit goes through `POST /api/schedule/draft` with `action: preview` and the whole shortlisted set; only `PUT /api/schedule` writes, and the screen then shows its answer without another read. The editor checks the three choices before sending, shows one message per field tied by `aria-describedby`, maps API field errors back to the select, and keeps the choices after a failure. Unsaved rows disable Export. After `STALE_REVISION` the edits stay on screen until I choose to load the current schedule. The page is split into small files (`GenerateForm`, `AssignmentEditor`, `ScheduleTable`, `ExportButton`, `Field`, one shared single-request lock).
Changed: (1) Reading the mock's pairwise overlap loop showed that one row can get two issues with the same code and resource (three applications in one room). My S1 list used code + resource as the React key, so those keys would collide; the affected application IDs are now part of the key. Found by reading `mock/server.mjs`, not by a failing test. (2) With the new row buttons the table was 809px wide inside a 796px wrapper at 1280px, so the end of the reason text needed a sideways scroll. A screenshot showed text touching the edge; a `scrollWidth` check in the editor state failed (809 > 796), cell padding was reduced, and the same check passed (796).
Rejected: Nothing.
Checks (fresh `normal` mock, `npm run build`, `vite preview`, A01–A03 shortlisted through the API): focus moves to the editor heading and back to the row button; empty slot and room give two field messages, focus the first and send no request; a double-click sends one preview; A01/A02 at 09:00 with different interviewers and rooms show the applicant overlap on both rows and `GET /api/schedule` stays `None`/revision 0; interviewer-only and room-only overlaps with A01/A03; a three-way overlap lists both partners; Clear assignment gives Unassigned with a reason; a stubbed 400 appears under the room field with the choices kept; an aborted PUT keeps the edits; a double-click saves with one PUT and no extra GET; reload shows the same rows; a save made stale by a second session keeps my edit and then loads revision 2; Discard; after a setup change the saved rows show the new reason and generation shows the `NO_SHARED_TIME` text in the browser; one Retry recovers from `error`; `empty` shows zero counts. 360/768/1280px with the editor open: no page scroll, no control under 44px, one h1, no skipped heading, all inputs labelled. W3C Nu on the conflict and editor states: 0 errors, 0 messages. No console errors apart from the expected failed HTTP requests. `git diff -- docs/api mock`: empty.
Not done: In-app navigation does not warn before dropping unsaved edits (the page says they are lost). Confirmation is S3.

## P4 — S3 C9 schedule confirmation
Tool: Claude Code (Claude Sonnet 5.5); Chrome driven by `playwright-core`; W3C Nu checker. Prompt: [P4](../ai-prompts/phuc.md#p4--pull-main-and-finish-the-remaining-scheduling-tasks).
Asked for: S3: Approve & Confirm Schedule with a summary, refusal that names the blockers, and a read-only Confirmed state.
Kept: `ConfirmPanel.jsx`. The button works only for a saved draft with no unsaved changes. It opens a summary (revision, window, counts, IDs needing attention, the four conditions); the server alone decides through `POST /api/schedule/confirmation`. A refusal lists every field the server returned, worded from the row's issues, links to application review when something is unscreened, and reads the schedule and setup once more. A stale revision offers to load the current schedule. Success shows the API's Confirmed view; generation, row actions, Save and Approve are disabled and Export stays available.
Changed: Nothing in the app after the first browser run. My first test script failed because its selector for "Confirm schedule" also matched "Approve & Confirm Schedule"; I made the selector exact and reran it.
Rejected: Nothing.
Checks (`npm run build`, `vite preview`, fresh `normal` mocks): each refusal isolated with the other three conditions met — open window only (deadline message); closed with A03 rejected and A02 unassigned (only A02); A01/A02 applicant overlap only (both IDs); a separate fresh mock with A03 unscreened and a valid saved draft (only A03). The refusals kept the saved revision. A confirmation made stale by a second save was refused. A double-click confirmed once. Read-only state held after refresh; a PUT through the API returned `LOCKED`; `/api/results` had no publication time and Student A had 0 notices; the C4 setup page showed no enabled submit button; Student A saw the 09:00 appointment. `empty` mode disables Approve. Focus: summary heading, back to Approve on Cancel, to the refusal, to the Confirmation heading. Summary, refused and confirmed states at 360/768/1280px passed the same layout check as S2, and W3C Nu gave 0 messages. The S2 script passed again. `git diff -- docs/api mock`: empty.
Not done: C10 pages (S4).

## P4 — S4 C10 interviewer workspace
Tool: Claude Code (Claude Sonnet 5.5); Chrome driven by `playwright-core`; W3C Nu checker. Prompt: [P4](../ai-prompts/phuc.md#p4--pull-main-and-finish-the-remaining-scheduling-tasks).
Asked for: S4: the interviewer home and interview detail, only the signed-in interviewer's confirmed assignments and CVs, and one assessment per completed interview.
Kept: `MyInterviewsPage`, `InterviewPage`, `InterviewCv`, `AssessmentSection`; `index.jsx` now only re-exports the three pages. The list shows the API's total and server time, with different empty messages before and after confirmation. A 404 before confirmation shows "Interview not available" (after sign-in the shared redirect to the role home still applies). The CV is fetched with the session as a blob, with its own loading and Retry, plus open and download links. The form appears only when `canAssess` is true, checks blank and the 2,000 code-point limit before sending, keeps the text after any failure, offers a reload after a state conflict, and shows the recorded assessment from the 201 answer.
Changed: At 360px the embedded CV was cut off on the right: the PDF viewer kept its own zoom. The layout measurements passed because the content is inside the iframe; the 360px screenshot showed it. The preview now opens with `#view=FitH&toolbar=0&navpanes=0` and the whole page width is visible in a new screenshot (small at 360px, so the open and download buttons stay). One first-run failure was in my test script, which read the list while it still showed Loading.
Rejected: Nothing.
Checks (`npm run build`, `vite preview`, mock): before confirmation 0 assignments and the unavailable message; after it `int-content` sees only IV-A01; one request for the list, one interview and one CV request for the detail; the download starts with `%PDF-`; browser Back; IV-A02 shows Access denied without applicant data and the API refuses A02's CV; no form before the interview ends; blank and 2,001 characters send nothing (message linked and focused), 2,000 pass; a stubbed 400 and an aborted POST keep the text; a double-click sends one POST and no extra read; the assessment survives a refresh and `GET /api/results` shows it on A01; a second `int-comms` tab gets "already exists", keeps its text and reloads to the first assessment; the Executive is denied on interviewer routes; `slow` shows Loading; `error` then one Retry works; the CV Retry works; `empty` shows 0 and the message. List, early, form and recorded states passed the 360/768/1280px layout check; W3C Nu: 0 messages on the unavailable, list, form and recorded states. `git diff -- docs/api mock`: empty.

## P4 — Integrated C7–C11 check after S2–S4
Tool: Claude Code (Claude Sonnet 5.5); Chrome driven by `playwright-core`. Prompt: [P4](../ai-prompts/phuc.md#p4--pull-main-and-finish-the-remaining-scheduling-tasks).
Asked for: Same request: finish my part carefully and avoid conflicts.
Kept: No application code changed in this step.
Changed: Nothing. Two first runs of the walk failed because of my test script (it closed the already open Demo controls, and it navigated before sign-in had finished); both were fixed in the script.
Rejected: Nothing.
Checks on the final build of this branch (which contains `origin/main` at `a824fa9`): one walk that used only on-screen links, buttons and form controls — screen A01–A03 in application review, follow its link to the schedule, generate, create an A01/A02 conflict, save, advance past close with the demo control, see confirmation refused with both IDs, resolve it (editor, Save and Tab order by keyboard; the select value set by the script), confirm, sign in as both interviewers (one from a protected link), assess one case, see that assessment on that application only in Results, and see two different times as Student A. 11/11 passed. The S2, S3 and S4 scripts were rerun on the same build: 36, 36 and 45 checks, no failures. The team's Node tests passed 14/14. A trial merge with `origin/main` is clean; compared with `main`, this branch changes only `client/src/features/scheduling/` and my two evidence files.
Not done: `contract-check.mjs` was not run because `tools/` and the course files are not in my copy. C1–C5 and result publication were not walked through the UI in this check. No screen-reader test. Root `AI-LOG.md`, `brief.md` and `FRONTEND.md` still need Huy's consolidation of S1–S4.

## P5 — C9 fix: unapplied edits block confirmation
Tool: Claude Code (Claude Sonnet 5.5); Chrome driven by `playwright-core`; W3C Nu checker. Prompt: [P5](../ai-prompts/phuc.md#p5--review-finding-on-c9-confirmation-with-an-unapplied-edit).
Asked for: Fix the review finding on `4c5a9e6`: with A02's editor open and its time changed but not applied, Approve & Confirm Schedule worked and locked the old time.
What the assistant got wrong: In S3 it counted only a server preview as "unsaved". The editor kept its selected values to itself, so the confirm panel could not know about them. The S3 entry above says the button works only with no unsaved changes; that was not true. Its S3 checks only tried the generated-preview case and never pressed Approve with a changed editor open, so 36/36 passed. A teammate's review caught it.
Reproduced first, on the `4c5a9e6` build with a script: (1) the reviewed case: Approve enabled, server `Confirmed` with A02 still at 09:20; (2) same cause: Save Changes with a preview and a changed editor saved the old A02 slot, closed the editor and dropped the new choice without a message; (3) same cause: a window typed into the generation form but not generated still left Approve enabled. I asked only for confirmation to be blocked; the assistant also fixed (2) and (3).
Changed: `SchedulePage` now holds the editor's values and the generation form's typed values, so one `pendingChanges` reason covers an unapplied choice, an unsaved preview and ungenerated settings. Any of them disables Approve, closes an open summary and offers Discard changes. A changed editor also disables Save, Export and the other row actions, with a visible explanation. Opening the editor or changing a value back does not count. A failed Check or Generate keeps the choice. While a request is out, the editor and generation form are disabled, so nothing can change under a confirmation.
Rejected: Nothing.
Checks (`npm run build`, `vite preview`, fresh mocks): the reproduction script now reports Approve, Save and Approve disabled in cases 1–3. A new script (29 checks) builds the reviewed state with on-screen controls and covers: no confirmation request while blocked; unchanged and reverted editors; an open summary; Cancel and Discard; failed Check and failed Generate; typed window and duration; Apply, then Save, then Confirm locking 09:40 on the server; inputs locked during a delayed confirmation; the blocked state at 360/768/1280px; W3C Nu with 0 messages on the blocked and confirmed states. Reruns: S2 36/36, S3 36/36, S4 45/45, C7–C11 walk 11/11, team Node tests 14/14. My old S1 script still expects the headings and columns that S2 replaced, so it was not counted; its CSV-content and `slow`-mode checks were rewritten for this build and passed (5/5). `git diff -- docs/api mock`: empty.
Not done: Leaving the schedule page still drops unsaved edits without a prompt. `contract-check.mjs` was not run (not in my copy).
Documents: at my choice the assistant also updated root `FRONTEND.md`, which Huy owns. Only the statements about C8–C10 changed (the introduction, three route rows, one sentence in the results row, a scheduling verification note and Not done). Huy should check them in the pull request. Root `AI-LOG.md` and `brief.md` were not edited.

## PA#4

## PA4-1 — First RED test: R5 first-fit
Tool: Claude Code (Claude Sonnet 5.5); Docker Desktop with `node:22-slim` and `postgres:17`. Date: 2026-12-04. Prompt: [PA4-1](../ai-prompts/phuc.md#pa4-1--start-issue-12-up-to-the-first-red-test). Issue: [#12](https://github.com/ThaiQuangHuy2906/clubflow/issues/12).
Asked for: Pull, start my PA4 part on `feat/pa4-phuc`, and send Huy the first HTTP RED test for review before implementation.
Kept: `server/test/scheduling/first-fit.test.js`, one test: `R5 generates a first-fit preview in submission order with an ID tie-break and saves nothing`. It shortlists A01–A03 in the database as a precondition, checks a successful Executive read as the positive control, calls `POST /api/schedule/draft` and expects the exact preview from [05-schedule](../api/05-schedule.md#independent-checks-on-the-direct-seed) with the saved state unchanged. No production file changed.
Changed: Base moved from `7430f41` in the first message to `60b3f73`, following Huy's newer message.
Rejected: Nothing.
Checks (Node 22.23.5, PostgreSQL 17.12, base `60b3f73`): baseline before the new file: `npm ci --ignore-scripts`, `format:check` and `lint` passed, `npm test` 29/29 with no skips. With the new file: format and lint passed; the new test fails at "The Executive must receive a generated preview", actual `404 NOT_FOUND`, expected `200`; full suite 29 passed, 1 failed (the new test). The expected rows were also compared with a replay of the same scenario on `mock/server.mjs`, which returned the same preview; the first replay failed because the assistant's scratch script sent a `revision` field that the mock rejects.
Not done: No implementation. The test passes its response assertions only once the route exists, so its later assertions have not run against Express. Huy has not reviewed it. CI is expected to fail on this commit.

## PA4-2 — Decision: implement before Huy's review
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Implement all of issue #12 without waiting; Huy reviews and tests the whole result afterwards.
Kept: Separate test commit before each implementation commit; no push, merge or change outside my write scope without a further decision.
Changed: Huy asked to review the first RED test (`d7a9340`) before implementation. I chose to continue without that review. The step-by-step approvals before each commit are replaced by this one instruction, so I have not inspected each diff before it was committed.
Rejected: Dropping the test-first commit split.
Checks: CI on `d7a9340` failed only on the new R5 test (29 passed, 1 failed).

## PA4-3 — R5 first-fit GREEN
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Implement against the RED test `d7a9340`.
Kept: `POST /api/schedule/draft` generation in `server/src/scheduling/` (grid, interval helpers, parameterized reads, first-fit in submission order).
Changed: Nothing.
Rejected: Nothing.
Checks: format, lint and `npm test` 30/30 on Node 22.23.5 and PostgreSQL 17.12; `git diff -- server/test` empty.

## PA4-4 — Interview setup (C4)
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: `GET` and `PUT /api/campaign/setup` with the intake freeze and the C9 lock.
RED: `server/test/scheduling/setup.test.js` (three R5 tests, one R7 test), all four failing with `404 NOT_FOUND` where `200` is expected.
GREEN: `setup.js`, `input.js` and the two routes. The tests passed unchanged; `npm test` 34/34, format and lint passed, `git diff -- server/test docs/api mock` empty.
Kept: Window rows with unchanged IDs are not deleted, because applications reference them. A refused request is compared with the frozen values before field validation, so removing a window answers `AVAILABILITY_LOCKED`.
Changed: Nothing. Rejected: Nothing.

## PA4-5 — R5 unassigned reasons and the slot grids
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Deterministic reasons for unassigned rows; 15 and 30 minute grids, qualifications and both availabilities.
RED: `server/test/scheduling/generation.test.js`. The reasons test fails because `issues` is empty. The grid test passed on its first run, because the first-fit slice already covers it, so it is a regression test and not RED evidence.
GREEN: reasons in `evaluate.js`, in the contract order. `npm test` 36/36, format and lint passed, tests unchanged.
Kept: A row without a choice is checked against the choices of the other rows. Changed: Nothing. Rejected: Nothing.

## PA4-6 — R6 preview, save, read and CSV export
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Recheck every edit, mark both rows of each conflict, persist drafts with revisions, refuse invalid and out-of-state requests, export CSV.
RED: `server/test/scheduling/draft.test.js`, five R6 tests, all failing: preview ignores the submitted rows, and `GET`/`PUT /api/schedule` and the export are missing.
Correction to the RED test, made before the implementation existed: its last read expected `window: null` after the setup was deleted. The assistant wrote that wrong: a saved draft still exists there, and [05-schedule](../api/05-schedule.md) returns the saved window first. The expectation is now the saved window, in its own commit after `83e23c4`.
GREEN: `schedule.js`, `describe.js`, eligibility and overlap checks in `evaluate.js`, and the `GET`/`PUT /api/schedule`, preview and export routes. `npm test` 41/41, format and lint passed; the tests are unchanged since `3b850f2`.
Kept: A saved draft may keep conflicts and unassigned rows; rows are rechecked on every read. CSV values that a spreadsheet would run as formulas are prefixed with an apostrophe. Changed: Nothing. Rejected: Nothing.

## PA4-7 — R7 confirmation and lock
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: The four refusals with reasons and affected IDs, one atomic confirmation of the saved revision, and the lock.
RED: `server/test/scheduling/confirmation.test.js`, six R7 tests, all failing with `404 NOT_FOUND` at the confirmation route.
GREEN: `confirmation.js` and the route. `npm test` 47/47, format and lint passed, tests unchanged since `794e388`.
Kept: All four gates are collected into one refusal; the interviews, the revision and the lock are written in one transaction under the campaign lock. Changed: Nothing. Rejected: Nothing.

## PA4-8 — S4 assigned interviews and R8 assessment (C10)
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Interview list and detail for the assigned interviewer only, and one assessment after the interview ends.
RED: `server/test/scheduling/interviews.test.js`, one S4 and three R8 tests, all failing because the three routes are missing.
GREEN: the four tests pass unchanged; the full server suite passed 51 of 51 with format and lint clean.
Kept: One locked transaction for each read and write; 404 for an unknown interview and 403 for another interviewer's, both before the body is parsed.
Changed: The first lint run reported three unused names in the row projection; they are now passed to the `canAssess` check.
Rejected: Accepting an interviewer ID or a decision from the request body.

## PA4-9 — R5 and R6 object values in comparisons
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Part of the same implementation request; the assistant probed the finished routes with unusual JSON values.
Found: A `durationMinutes` or window `start` sent as `{"toString":1}` reached a `<` or `>` comparison and returned 500 instead of a field error. Both defects were in code the assistant had written.
RED: `server/test/scheduling/input.test.js`, one R5 and one R6 test, both receiving 500 `INTERNAL_ERROR` after a passing positive control.
GREEN: both tests pass unchanged; the full server suite passed 53 of 53 with format and lint clean.
Checked: A scratch replay of the walkthrough's setup, schedule and interview examples matched the live server in 39 of 39 requests; intake and screening were arranged in the database because that module is not on this branch. The probe's other 500 responses come from malformed percent-encoding in a record path, handled by the shared error middleware, and are reported to Huy instead of changed here.
Kept: Field validation before any write. Changed: The two comparisons now run only on values of the expected type. Rejected: Catching the error inside the scheduling router, which would also change the other modules' errors.

## PA4-10 — R8 concurrent absence and release
Tool: Claude Code (Claude Sonnet 5.5). Date: 2026-12-04. Prompt: [PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review).
Asked for: Issue #12 also requires the release and absence races, which the earlier tests had only checked one after the other.
Regression, not RED evidence: `server/test/scheduling/assessment-race.test.js` passed on its first run. It holds the campaign lock, records an absence or a release, observes the submission waiting for that lock, then commits and expects 409. The full server suite passed 54 of 54 with format and lint clean.
Kept: The existing campaign lock. Changed: Nothing. Rejected: Claiming this as test-first evidence.

## PA4 handoff for #12
For Huy's single review. Branch `feat/pa4-phuc`, base `60b3f73`, last test commit `264c1fb`, last production commit `b46b79c`. Prepared by the assistant at Phúc's request ([PA4-4](../ai-prompts/phuc.md#pa4-4--implement-without-waiting-for-the-review)); no approval or review by Huy has taken place.

### Run
From `server/`, with a dedicated PostgreSQL 17 `DATABASE_URL` and a random `JWT_SECRET`: `npm ci --ignore-scripts`, `npm run format:check`, `npm run lint`, `npm test`. Last local result on Node 22.23.5: 54 of 54 passed, zero skipped, format and lint clean. The unchanged client passed 12 of 12 `node --test "client/src/features/**/*.test.js"` tests and built with Vite. `git diff 60b3f73 -- docs/api mock` is empty and no dependency changed.

### Rules and tests
| Rule | Enforced in `server/src/scheduling/` | Tests in `server/test/scheduling/` (names start with the ID) |
|---|---|---|
| R5 | `evaluate.js`, `setup.js` | `first-fit.test.js`, `generation.test.js`, `setup.test.js`, `input.test.js` |
| R6 | `evaluate.js`, `schedule.js` | `draft.test.js`, `input.test.js` |
| R7 | `confirmation.js`, `schedule.js`, `setup.js` | `confirmation.test.js`, `setup.test.js` |
| R8 (assessment) | `interviews.js` | `interviews.test.js`, `assessment-race.test.js` |
| S4 (assignment) | `interviews.js` | `interviews.test.js` |

### API-only setup for BACKEND.md
Each rule starts from a fresh `npm run seed`. Sign in with `POST /api/auth/login`; screening uses the `PATCH /api/applications/:id/screening` route from #11, which this branch does not have. `window` is `{"date":"2026-11-24","start":"09:00","end":"12:00"}`; "A01 09:00 I01 R-A" means one `assignments` row with slot `2026-11-24_0900_0920`.

- R5: shortlist A01, A02, A03. `POST /api/schedule/draft {"action":"generate","revision":0,window}` returns 200 with A03 09:00 I01 R-A (submitted first), A01 09:00 I02 R-B, A02 09:20 I01 R-A.
- R6, R7, R8 and S4 share one setup: shortlist A01 and A02, reject A03. Then, in order:
  1. `POST /api/schedule/draft` preview with A01 09:00 I01 R-A and A02 09:00 I02 R-B: 200, both Conflict `APPLICANT_OVERLAP`.
  2. `PUT /api/schedule` revision 0 with A02 moved to 09:20: 200, revision 1.
  3. `POST /api/schedule/confirmation {"revision":1}`: 409 `CONFIRMATION_BLOCKED`, `fields.deadline`.
  4. `int-content` `GET /api/interviews/IV-A01`: 404.
  5. `POST /api/demo/steps {"action":"pastClose"}`, then confirmation revision 1 again: 200 Confirmed, revision 2.
  6. `PUT /api/schedule` revision 2: 409 `LOCKED`.
  7. `int-content`: `GET /api/interviews/IV-A01` 200; `IV-A02` 403.
  8. `int-content` `POST /api/interviews/IV-A01/assessment {"feedback":"Clear writing."}`: 409 `INTERVIEW_NOT_ENDED`.
  9. `POST /api/demo/steps {"action":"pastInterviews"}`. `int-comms` posting to IV-A01: 403. `int-content`: 201, then 409 `ALREADY_ASSESSED`.

These requests and statuses were run against the real server on 2026-12-04, with the screening outcomes written directly to the disposable database.

### C4 and C8–C10 check
Built client against the real server and PostgreSQL, in the desktop app's browser, no client change needed:
- C4: read, change the duration to 30 minutes, save, reload (6 slots), restore 20.
- C8/C9: generate, save, confirmation refused with "Applications are still open", advance past close, confirm, read-only.
- C10: list and detail for `int-content`, assessment after the interviews ended, recorded and not editable.

### Open items
- Shared defect for Huy: a malformed percent-encoding in a record path (for example `GET /api/interviews/%`) returns 500, because `server/src/middleware/errors.js` does not map the router's decoding error. Other `:id` routes are likely affected; not changed here.
- Not verified until #11 is integrated: screening and withdrawal through the API, the interviewer's CV download (C10 shows "Route not found" with Retry today), results after an assessment, and intake racing a setup or confirmation write.
- Not run: the official contract checker, the CI workflow on this head, a new 360/768/1280 px pass (client unchanged since PA3), and `checks/verify_interview_setup.py`.
- The walkthrough replay was a scratch script, not committed: 39 of 39 setup, schedule and interview requests matched, with intake and screening arranged in the database.

## PA#5

## PA5-1 — Replay the non-test gates and CI history for #39
Tool: Claude Code (Claude Sonnet 5.5); Docker Desktop with `node:22-slim` (Node 22.23.5) and `postgres:17` (17.12); GitHub CLI. Date: 2026-12-06. Prompt: [PA5-1](../ai-prompts/phuc.md#pa5-1--pull-the-repository-and-execute-huys-assigned-pa5-block). Issue: [#39](https://github.com/ThaiQuangHuy2906/clubflow/issues/39). Base: `main` at `eb83095`, branch `feat/pa5-phuc`.
Asked for: Pull the repository, read Huy's PA5 block for me and do the assigned work: map and replay the formatter, linter, lock, build and marking gates, show that each can fail, inspect the PA4 red and green runs, and prepare the CI evidence and the pull request.
Kept: The existing workflow, manifests, lockfiles and configuration unchanged. Every gate passed from a fresh clone: lock audit 179 packages, Prettier, ESLint, client build, 14 of 14 client and mock tests, 72 of 72 server tests and the marking profile with seed twice. Seven labelled synthetic controls failed with exit 1 for their intended reasons and passed again after restore. Results and run links are in [checks/pa5-ci-evidence.md](../../checks/pa5-ci-evidence.md).
Changed: Only my own files. The host has Node 24.15.0 and the host `server/node_modules` lacks `prettier` and `eslint`, so I ran every gate in a Node 22.23.5 container on a clone in `.pa5-validation/phuc/` after Phúc approved the directory and the containers.
Rejected: Treating the two IDs in the assignment as job IDs (they are run IDs; the Jobs API returned 404). Running any gate on the host Node 24. Changing configuration: no defect was demonstrated.
Mistake and correction: In the first control script I ran `git` inside `node:22-slim`, which has no `git`. The restores silently failed and probe files leaked from one control into the next, so the "restored" runs stayed red. I noticed it from the output (the E3 run listed the E2 file), set that attempt aside as `controls-attempt1-invalid-restore.txt`, restored the clone from the host and reran all controls with host-side `git`. No gate or rule caught this; no rule change was needed because the script is disposable and the evidence file states the error.
Actions evidence: After the approved commits I pushed `feat/pa5-phuc` and opened PR #43. Run `47638227391` (push) and `47638246108` (pull request) at `3b9402c` both succeeded, matching the replay (72 of 72, 14 of 14, marking ready). I captured the real unfiltered Actions page once with headless Edge into `checks/ci-runs.png`: it shows the PA5 push and PR, the PA4 red push and PR, and the green correction.
Mistake and correction 2: My first capture used an `event:push` filter because I believed the red run would otherwise fall off the first page. Counting the run list showed it is within the newest 25 either way, so I recaptured without a filter, which also shows the pull-request runs. I discarded the filtered trial before committing; no gate or rule was involved.
Limits: Not committed yet: the screenshot and the PA5 run section need a second approved commit and push. The planned tests-first red `47350399765` is older than the visible page and is cited by link only. The repository has no earlier-milestone runs to capture.

## PA#6

## PA6-1 — Checkpoint A of #48: scheduling checks, CI evidence, runbook and cross-reviews
Tool: Claude Code desktop app (Claude Opus 5.5); Docker Desktop with `node:22.23.5-slim` (Node 22.23.5), `node:22-slim` (22.24.0, inside the marking script) and `postgres:17` (17.12); the app's built-in browser; GitHub CLI. Date: 2026-12-13. Prompt: [PA6-1](../ai-prompts/phuc.md#pa6-1--find-huys-pa6-assignment-then-execute-48-checkpoint-a). Issue: [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48). Base: `main` at `0db4695`, branch `feat/pa6-phuc`.
Asked for: Find what Huy assigned me for PA6 and do it, keeping the AI log the way I did before; ask when unsure. The assistant asked four questions first (Docker workspace, commit/push/Draft PR, no co-author trailer, posting reviews) and I answered them.
Kept: Every product, test, contract, mock, CI and `client/dist` file. No defect in `F4`, `F8`–`F10` was reproduced, so no RED/GREEN change. Gates on `0db4695`: lock audit 179, Prettier, ESLint, 72 of 72 server tests, 14 of 14 client and mock tests, a build byte-identical to `client/dist`, the marking script (72 of 72, seed twice, probe 648 ms) and R5, R6, R7, R8, S4 one at a time after a fresh seed, all PASS. The creation walkthrough in the browser showed the setup freeze, first fit, a named applicant conflict, all four confirmation refusals, the lock (`409 LOCKED` on five writes), CSV, interviewer scope (`403` for A02 and the qualified but unassigned A03), the timing gate and a single assessment. Results are in [checks/pa6-phuc-demo-and-ci.md](../../checks/pa6-phuc-demo-and-ci.md).
Changed: Only my files: the new evidence file and my two registers. It records the W1.5 mapping for cases A, B and C, the non-circular W2.1 procedure, the W2.2 cases (CI `marking` exit 125 → `15cd992`; ESLint `no-undef` on `4eee599` → `ba1b588`, replayed today), the 15-minute Meet runbook, a 12 s cold start on my machine and a Vietnamese/English oral guide with code links. Posted COMMENT reviews on PR #51 and PR #52 as `thphuc06`.
Rejected: Changing any test or the marking script to make the Windows runs pass; claiming the `F3`/`F5`/`F7`/`F11` steps as UI checks (they went through the API because the built-in browser cannot attach the CV file); claiming the final W2.1 URL or the `#49` cold start now; editing Huy's or Học's files to fix what I found (I reported it in the reviews instead).
Mistake and correction 1: The first `npm test` bind-mounted the Windows checkout and 10 startup tests timed out at 10 s. I treated it as the environment, not the code, and reran with the clone copied inside the container: 72 of 72. No test was changed.
Mistake and correction 2: The marking script failed on CRLF line endings from the Windows clone, then timed out over the bind mount. The passing run used an LF `git archive` of the same commit in a Docker volume with the unchanged script.
Mistake and correction 3: My cold-start timer hung because `curl` had no timeout; I stopped it and reran with `--max-time 2`. In the oral guide I first wrote that `assessment-race.test.js` covers two concurrent submissions; reading the test showed it covers an assessment racing an absence or the release, and I corrected the sentence before committing.
Found for others: `brief.md` maps Alternate C to `AI-LOG.md:443–446`, but the repair is described at 455; Học's handoff calls `InterviewSetupPage.jsx` Huy's file, but it is one of my C4 files. Both were reported in the reviews, not edited.
Limits: The Draft PR run ID is listed in the PR, not in the file, because a file cannot name the run of its own commit. Not covered: 360/768 px layouts and a CV chosen through the UI. Cold start was measured with images already pulled.

## PA6-2 — Branch CI evidence for W2.1 on PR #53
Tool: Claude Code desktop app (Claude Opus 5.5); GitHub CLI. Date: 2026-12-13. Prompt: [PA6-2](../ai-prompts/phuc.md#pa6-2--post-the-branch-ci-evidence-then-record-and-push). Issue: [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48). Head: `20166a9`.
Asked for: Post the CI run of the PR head once it is green, then record these messages and push.
Kept: The evidence file unchanged. It says the branch run is listed in the PR, because a file cannot name the run of its own commit.
Changed: Checked that `origin/feat/pa6-phuc` equals `20166a977303905eb80f9276475b7dad0e5d5195`, then read both runs with `gh run view --json headSha,conclusion,jobs`: push run #79 `49135415527` (`verify` `151147934276`, `marking` `151147934570`) and pull-request run #80 `49135466158` (`verify` `151148095035`, `marking` `151148095222`), all success. Posted them on PR #53 ([comment 7676213522](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#issuecomment-7676213522)) with the note that the `W2.1` claim still needs the green run of the submission/demo SHA on `main` in #49.
Rejected: Treating this branch run as the `W2.1` claim for the self-assessment. Polling CI: it was read once, after it had already finished.
Limits: This log commit moves the PR head past `20166a9`, so the comment names an earlier SHA of the same branch. The new head gets its own CI run.

## PA6-3 — Fix Học's review of PR #53: Check and apply, and a generated Unassigned row in the browser
Tool: Claude Code desktop app (Claude Opus 5.5); Docker Desktop with `node:22.23.5-slim` and `postgres:17` (17.12); the app's built-in browser; GitHub CLI. Date: 2026-12-14. Prompt: [PA6-3](../ai-prompts/phuc.md#pa6-3--message-for-học-then-fix-họcs-review-of-pr-53). Issue: [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48). Head before the fix: `b18cfa7`.
Asked for: A message asking Học to review PR #53; then fixes for Học's review [6321008742](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#pullrequestreview-6321008742) (two P2 findings, no Standards finding).
Kept: All product, test, contract, mock, CI and `client/dist` files. The existing live F4/F8–F10 rows, which Học did not dispute.
Changed: In `checks/pa6-phuc-demo-and-ci.md` only. P2-1: the §7 five-minute script now reads Resolve → Check and apply → Save Changes → Confirm; I checked first that Save Changes and Approve & Confirm are disabled while an edit is unapplied (`SchedulePage.jsx:247`, `ConfirmPanel.jsx:42`) and added an operator note. P2-2: new §3a, a browser run on a fresh seed with one room and one Content interviewer so the generator leaves A02 Unassigned (`Every suitable slot, interviewer and room is already taken.`, the client text for `NO_FREE_COMBINATION`), then A01 Edit → Check and apply, A02 + Assign Slot → Check and apply → Save Changes (revision 1) and reload, all with the results the page showed. The cross-review record lists Học's review and both fixes.
Rejected: Labelling the gap as unverified instead of running it, since the stack could be rebuilt in a few minutes; using the API for the schedule steps of this run (only the data set-up went through the API, as before, because the browser cannot attach a CV).
Observation: After A01 moved, A02's reason changed from `NO_FREE_COMBINATION` to `NO_ASSIGNMENT` (`No interview slot is assigned yet.`), because the manual recheck reports the empty row, not the generator reason. Recorded as seen; not a defect.
Mistake and correction: My first restart failed because Docker Desktop was not running after the date changed; I asked Phúc to start it instead of guessing another environment.
Limits: Same as PA6-1: 360/768 px layouts and a CV chosen in the UI are not covered.
