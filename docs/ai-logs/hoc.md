# Học — actual assistant task log

## 2026-11-08 — HOC-01 on `pa2/hoc-review`

Tool: Codex in the local workspace; exact model/version not independently recorded.

Asked for: Create the requested Application Review screen on Học's feature branch,
using the eight specified applications and changing only `review.html`,
`css/review.css`, and Học's own prompt/AI logs. The exact prompt is recorded in
[`ai-prompts/hoc.md`](../ai-prompts/hoc.md). Huy's later PR feedback asked for
an Executive note field, Shortlist/Reject controls, and a CV preview readable in
HTML.

Kept: Plain semantic HTML/CSS, the shared stylesheet API and tokens, native
`details`/`summary`, explicit static-prototype labels, per-application decisions,
the required campaign dates and canonical counts. A01 and A02 remain separate
application records for one student and distinct positions. No JavaScript or
external asset was added. Huy's requested controls remain visibly disabled in
this static prototype; the HTML CV is explicitly illustrative and not an actual
attachment.

Changed: Created the review screen and its page stylesheet, plus this task log
and the actual-prompt record. Search/filter/sort/export/pagination controls are
disabled and described as illustrative; the list and sample details remain
available as HTML. CVs are described as unavailable local files with a
non-downloadable preview state. Executive-only notes are marked as sample data;
the page states that it does not enforce role access. The scheduling handoff
passes only A01–A05. In the follow-up QA pass, removed an `aria-label` from a
generic preview `div`; its visible heading already names the preview and avoids
an unnecessary ARIA name on a generic container. Set the document title to the
exact string `Application Review`. For Huy's review feedback, replaced the
placeholder CV box with a readable semantic HTML sample for ST01, added eight
labeled sample note textareas with unsaved behavior explained, and added a
disabled Shortlist/Reject control pair for each application with its recorded
state shown. Updated the footer route note because `index.html` arrived when
`main` was merged into this branch; `schedule.html` is still absent.

Rejected: No user rejection was recorded. No CV file, live backend behavior,
verification claim, or passing validator/accessibility result was invented.

### Sources and repository observations

- Read `AGENTS.md`, `PA2_CLUBFLOW_SOURCE_OF_TRUTH.md`,
  `docs/SHARED_CSS_CONTRACT.md`, `css/styles.css`, and the available
  `brief.md` prompt pack.
- The official PA#2 rubric PDF and ClubFlow final-brief PDF were not found in the
  project folder tree, and were not reviewed in this task. `PROMPT 00` and
  `PROMPT 03` in `brief.md` were read.
- No CV files were present in the repository file inventory. The motivation
  statements and Executive-only notes are clearly illustrative sample content.
- The sibling routes `index.html` and `schedule.html` are not present on this
  branch's starting baseline. Required relative links are included for Huy's
  and Phúc's later screen integration; those destinations still need checking
  after merge.

### Actual errors and checks

- The Git metadata helper was run before and after branch creation, and again
  after the user's requested Codex restart. Each attempt failed with
  `App Server exited before responding`; synchronization of this chat's stored
  Git metadata is therefore not claimed.
- Initial `git switch -c pa2/hoc-review` was blocked because `.git` was
  read-only in the sandbox. The user had explicitly requested the branch; the
  operation then succeeded with the reviewed elevated command. The branch was
  created at `39ad2e5` in the verified checkout
  `D:\Projects\School Project\clubflow`.
- Browser opening of the requested `file://` page was blocked by the browser
  URL policy, which disallowed the protocol and prohibited trying another
  browser surface or a workaround. The assistant therefore performed no
  viewport browser measurements, visual inspection, JavaScript-off browser
  check, or DevTools Accessibility review.
- Navigating to the official W3C Nu validator reached its Cloudflare
  “Performing security verification” page rather than the validator form. No
  challenge was attempted or bypassed; the assistant did not upload HTML, and
  has no validator result from its own attempt.
- A first local `lxml` parse mistakenly used its XML parser and failed on the
  valid HTML5 `header` element. Retrying with its HTML parser produced 91
  `HTML_UNKNOWN_TAG` diagnostics for HTML5 semantic elements such as `header`,
  `nav`, `main`, `section`, `details` and `time`; this older parser is not an
  HTML5 validator, so those diagnostics were discarded as validation evidence.
  Its separate structural counts found 4/4 labeled form controls, one `h1`, no
  duplicate IDs, no broken in-page fragment targets, and no skipped heading
  levels.
- Static source checks confirmed eight list cards (5 Shortlisted, 3 Rejected),
  the explicit Pending=0 counter, shared CSS loaded first, no `overflow-x:hidden`
  or `!important`, and no trailing whitespace. These checks do not establish
  rendered layout, tap-target sizes, color contrast, or W3C conformance.
- A first CSS-variable scan only recognized hexadecimal properties and
  incorrectly flagged spacing/radius tokens. Re-running it against all custom
  property declarations found 15 referenced variables and no unresolved names.
  A source-token contrast calculation for shared text/status/button pairs ranged
  from 6.61:1 to 17.85:1; this is not a rendered-page or DevTools contrast audit.
- The final static tree check found 4/4 labeled form controls, one `h1`, no
  duplicate IDs, no broken in-page fragments, and no skipped heading levels.
  The required page anchors to `index.html` and `schedule.html` remain unresolved
  in this branch because those sibling files are not present yet.
- The user supplied nine screenshots. They show a Nu HTML Checker result for
  `review.html` with vnu 26.11.5 reporting “No errors or warnings to show,” and
  Console measurements of `clientWidth`/`scrollWidth` 360/360, 768/768 and
  1200/1200, all with overflow `false`. These are user-provided results, not
  measurements run by the assistant. The 1200px screenshot did not substitute
  for the required 1280px viewport.
- A subsequent user screenshot shows the page open from `file://` at 1280px and
  Console values `clientWidth: 1280`, `scrollWidth: 1280`, `overflow: false`.
  The DevTools sidebar shows no console errors or warnings. This is user-supplied
  evidence, not a browser run by the assistant. The three required widths now
  have screenshot evidence of no horizontal overflow, but the image does not
  show JavaScript disabled, keyboard traversal/disclosure operation, or the
  DevTools Accessibility panel.
- The user then reported JavaScript-off and keyboard/disclosure checks passed.
  Their latest Elements-panel screenshot shows the `application-search` label's
  `for` value matching the selected input's `id`; it does not show the computed
  accessible name in the Accessibility pane.
- A subsequent user screenshot shows the Accessibility pane for that search
  input: computed Name `Search applications`, Role `searchbox`, and Disabled
  `true`. This verifies the computed accessible name for this control; the
  disabled state is intentional for the illustrative static controls.
- A further user screenshot shows the h1 with computed Name `Application
  Review`, Role `heading`, Level `1` in the Accessibility pane.
- The user subsequently confirmed that the remaining requested checks passed,
  including landmarks, contrast and target sizes. These are user-reported results;
  the assistant did not independently run the browser checks.
- Before staging, the required current-chat metadata helper was run again with
  the verified cwd/root. It failed with `App Server exited before responding`.
  Per the handoff instructions, no staging, commit or push was attempted; no
  metadata synchronization success is claimed.
- After the user again authorized commit and push, the helper was retried with
  the same verified cwd/root and failed with the same App Server error. The
  assistant therefore left the Git index, commit history and remote unchanged.
- The nine earlier user-supplied screenshots are logged as evidence above and
  in `ai-prompts/hoc.md`. The final updated screen screenshots are documented
  below.
- Remaining integration check: confirm sibling routes `index.html` and
  `schedule.html` after Huy and Phúc integrate their pages. `index.html` is now
  present on this branch following the merge from `main`; `schedule.html` is not.
- After Huy's new PR feedback was applied, static source checks found eight
  labeled note textareas, eight disabled decision groups with two buttons each,
  one semantic HTML CV sample for ST01, 8 application cards with the expected
  5/3 statuses, one h1, no duplicate IDs, no broken fragment links, no heading
  skips, no scripts/external assets, and no forbidden CSS patterns. An initial
  ad-hoc checker command had a malformed regex; it was rerun with string checks.
  Browser rendering and W3C Nu were not rerun after these feedback changes, so
  the older user screenshots do not verify this updated version.

## Final screenshot and handoff (2026-11-09)

Tool: PowerShell for safe file renames; Git CLI for repository checks; GitHub
connector for PR lookup. The user captured the screenshots in the local browser
after the feedback changes, then asked that they be renamed and the branch
reviewed for handoff.

Asked for: Rename the three screenshots to the repository's required review
viewport names, perform a final criteria review, and commit, push, and update
the existing PR if the result is ready.

Kept: The user-provided full-page captures match the final review page visually.
Their PNG dimensions are 720x16384 (360px viewport at 2x), 1536x12118 (768px
viewport at 2x), and 2560x7360 (1280px viewport at 2x). User-reported Nu,
JavaScript-off, keyboard/disclosure, accessibility, contrast, target-size, and
overflow checks are not represented as assistant-run checks; Nu and interactive
checks were not rerun by the assistant after Huy's feedback changes.

Changed: Renamed the user-captured files to `screenshots/review-360.png`,
`screenshots/review-768.png`, and `screenshots/review-1280.png`; visually
inspected all three. `git diff --check` reported no whitespace errors.
The first sandbox staging attempt could not create `.git/index.lock`; staging
the same explicitly scoped file list succeeded on the approved elevated retry.

Rejected: No W3C result or accessibility check was invented. The official
rubric and final-project brief PDFs were not present in this checkout; this
review used `AGENTS.md`, `PA2_CLUBFLOW_SOURCE_OF_TRUTH.md`, `brief.md`, and the
user-supplied team contract. The required chat metadata helper failed with
`App Server exited before responding`; the verified terminal checkout is the
expected repository and `pa2/hoc-review` branch, but metadata sync is not
claimed. The existing PR targets `main`; `schedule.html` remains a sibling-task
integration dependency and is absent from this checkout.

Handoff result: commit `f1dbff3` was pushed to `origin/pa2/hoc-review`. Existing
PR #2 was updated with the summary and QA limits, attached to this Codex task,
and a review was requested from repository owner `ThaiQuangHuy2906`. The PR
remains open and was reported mergeable; it was not merged.

## PA#3

### A1 · C5 Applicant Submission (2026-11-24)

Tool: Codex with Git, PowerShell, Node.js, npm, Vite and Playwright Core driving
headless Chrome 157. The A1 request and branch-preparation follow-up are in the
[verbatim prompt record](../ai-prompts/hoc.md#pa3).

Asked for: Implement and verify the Applicant submission at
`/apply/:positionId` from the approved ClubFlow baseline. Leave the working
diff for Lê Nguyễn Quốc Học (24127044) to review after A1.

Kept: The existing Applicant route guard, shared session and API client,
resource states, named applications exports and all PA2 evidence. Used the
published position, profile, intake flag and windows from the Applicant
campaign projection.

Changed: Added the position form, feature CSS, field and file validation,
multipart upload, in-flight submit guard and ID-based redirect for new and
duplicate responses. Inline API errors preserve the form, including the
selected CV. Appended the literal messages and source revision to the prompt
record. Added local branch `pa3/hoc-applications` from
`521f3a9cc83e302ac796680bb5feb7b464bed024` under the user's follow-up authorization.

Rejected: None from the user. The first browser run timed out with separately
started local servers. The first same-process retry encountered the mock port
already in use. Stopped the test processes from the first attempt and ran both
servers as children of the browser harness. An early Retry check clicked
before the replacement mock was listening and got a 502. The final check
waited for the mock API before clicking Retry, then verified recovery.

#### Actual checks

- Verified the Git root, Git directory, common directory, clean index and
  worktree, and full baseline SHA. The original request stopped on `main`.
  On follow-up, the local branch list and a live `git ls-remote --heads origin`
  lookup confirmed the feature branch was absent. Used a per-command
  `safe.directory` because Git reported different directory ownership.
  The Git metadata helper confirmed the original metadata, then reported
  `metadata_updated: true` and `metadata_matches: true` after the switch.
- Read `AGENTS.md`, the relevant sections of `PA3_PLAN.md` and `brief.md`,
  the campaign and application contracts, the setup/demo contracts needed
  for the walkthrough, the scaffold interfaces and the `FRONTEND.md` accounts.
- From `client/`, `npm.cmd ci --no-audit --no-fund` and
  `npm.cmd run build` exited 0. The final Vite build transformed 31 modules
  and emitted two module-level `"use client"` warnings from React Router.
- Ran `node check-a1.cjs` and `node check-a1-states.cjs` from the repository
  root using temporary Playwright scripts, with `node mock/server.mjs` on
  port 3001 and Vite `preview --host 127.0.0.1 --port 4174 --strictPort`
  serving the final production build. Both harnesses exited 0.
- In a fresh normal mock, Executive used the shell to begin creation. The
  harness published the campaign and configured windows through the Executive
  API because the baseline editor and setup screens are scaffolds. Student A
  submitted Content (201, A01) and Communications (201, A02) in Chrome.
  The A02 phone override left A01 and the campaign profile unchanged.
  Repeating Content returned 200 with `created:false`, opened A01 and
  preserved both the original A01 details and the total of two records.
- Verified the browser multipart boundary and the six allowed part names,
  with a separate part for each of the three selected window IDs.
  Two windows, an unoffered ID, malformed contacts, blank motivation,
  301 Unicode-whitespace-separated words and invalid CVs were refused
  before POST. CV cases included an extra byte, empty file, wrong extension,
  wrong MIME, wrong signature and a text file. Three windows, a 300-word
  motivation and a 5,242,880-byte PDF were accepted together. Two rapid
  button clicks produced one browser POST.
- An Executive window change after the Applicant opened the form produced a
  real 400 on `availabilityWindowIds`. The message appeared at the group and
  preserved contacts, motivation, file and selections. The failed POST
  consumed no ID and left availability unlocked. The first valid POST froze
  the windows. For the unused Events position, advancing the clock in
  a separate Executive session caused a real 409 `APPLICATIONS_CLOSED`.
  The focused alert and all entered values, including the CV and selected
  windows, remained on the form. Reload showed the closed campaign state.
- Verified visitor sign-in return, the Executive and Interviewer UI denials
  and POST 403 responses, prepublication, future opening, missing windows,
  invalid position and empty projection. A real mock 500 showed Retry, and
  switching the mock to slow mode let the same tab show Loading and recover
  with one additional GET. No outside-network requests or uncaught page
  errors were observed in the core walkthrough.
- Direct-loaded `/apply/content` at 360, 768 and 1280 px. Viewport and
  document scroll widths matched (360/360, 768/768, 1280/1280). Checked one
  h1, control labels, form/tap target geometry of at least 44 px and keyboard
  selection with Tab/Space. Checked focus and description associations on
  validation errors. Inspected screenshots and kept each time range together
  on narrower columns, then rebuilt and reran the browser checks.

#### Handoff and verification limits

- The course PDFs `course-materials/PA3-rubric-react-front-end.pdf` and
  `course-materials/ClubFlow-final-project-brief.pdf` were absent from this
  workspace. The linked checker guide and `tools/contract-check.mjs` were
  also absent. The full course checker, W3C Nu, other browsers and the
  integrated Executive editor/setup UI were outside the checks performed.
- The Applicant `GET /api/campaign` contract in `docs/api/02-campaign.md`
  returns the schedule and a single intake flag. Publish with an opening
  after the mock clock, then advance past closing and repeat the Applicant
  GET to see `acceptingApplications:false` in both cases. The page displays
  the opening and closing times alongside one unavailable state. Distinct
  early/closed labels would need an authoritative phase or clock in the
  Applicant projection from Huy.
- Inspected `git status`, `git diff`, the two new-file diffs,
  `git diff --cached`, `git diff -- docs/api mock` and whitespace checks.
  The index and contract/mock diffs were empty. The A1 handoff is the
  working diff on the feature branch for Học's review.

#### Review and commit follow-up (2026-11-24)

The user authorized a local A1 commit after verification. Codex reviewed the
full working diff against `521f3a9`, including both new files. The diff stayed
within the applications feature and Học's two evidence files. The configured
Git identity matched the author of Học's earlier review commit `f1dbff3`.

`npm.cmd run build` and both temporary Chrome checks, `node check-a1.cjs` and
`node check-a1-states.cjs`, exited 0 again. The build retained the two
React Router directive warnings. The browser checks repeated the pristine
submission and duplicate flow, input limits, failed-request retention,
role checks, all four mock modes and the three viewport widths. The source
and verification limits above still apply.

Self-review verdict: READY for the authorized local commit. The follow-up
added this record and the verbatim request. A2 remains a separate invocation.

### A2 · C6 My Applications (2026-11-24)

Tool: Codex with PowerShell, Git, npm, Vite and Playwright Core driving headless
Chrome 157. [Verbatim A2 request and brief revision](../ai-prompts/hoc.md#a2--c6-my-applications)

Asked for: Complete the signed-in Applicant's application list and detail
screens, verify each publication boundary on the mock and leave the working
diff for Lê Nguyễn Quốc Học (24127044) to review.

Kept: The A1 submission code and all five named exports. The existing Applicant
route guard, session, relative API client and shared resource UI still handle
access, loading, Retry, forbidden and missing records.

Changed: Added the API total, a separate linked record for each owned
application, published screening status and applicant reason, confirmed interview
time and room, and the released decision on the corresponding record. The
detail route also shows its saved submission information and a link back
to the list. Added responsive CSS scoped to the two Applicant screens.

Rejected: None from the user. The first layout test matched the list heading in
its loading state and measured before the records were rendered. The harness
now waits for the loaded list panel before checking layout and visibility.
The recorded prompt was compared with the actual request and a copy error in
the owner's name was corrected.

#### Actual checks

- Verified repository root, Git directory, common directory and a clean
  `pa3/hoc-applications` at the reviewed A1 commit
  `30bad3d4ca7df1d9839e83981af1bf8211876ec8`. Read `AGENTS.md`, the A2 block,
  C6/C9/C11, the Applicant application contracts and the current router,
  auth, API client and UI helpers. Read the schedule, assessment and results
  operations used for the mock lifecycle.
- Ran `npm.cmd run build` from `client/`. Exit 0, with the same two
  React Router module-level directive warnings seen at A1. Ran temporary
  `node check-a2.cjs`, `node check-a1.cjs` and
  `node check-a1-states.cjs` from the root. They used the final Vite preview
  build on loopback port 4174 and the real `node mock/server.mjs` on port
  3001. All three exited 0 on the final run.
- Student A opened A01 and A02 directly, refreshed both, returned via the page
  link and browser Back, and saw two separate records and the API total of
  two. Signed-in A03 showed Access denied (HTTP 403). A99 showed Record not
  found (HTTP 404). Student B's list contained A03 only and its read of A01
  returned 403. The Executive browser received the existing role denial on
  both routes before any application GET.
- Verified Submitted and hidden reasons before screening publication.
  Published Shortlisted for A01 and Rejected with a public reason for A02.
  Both list and detail showed the corresponding values. A saved change to
  Shortlisted on A02 stayed private until the next screening release.
- Created and saved a draft schedule via the Executive API. No draft time or
  room appeared for either record. After advancing the mock clock and
  confirming the schedule, both screens showed the distinct confirmed
  assignments (A01 09:00–09:20 in Room A, A02 09:20–09:40 in Room B, UTC+7).
- Saved a real interviewer assessment for A01 and its Pass decision, then
  observed a blocked campaign release while A02 was unresolved. A01's saved
  decision stayed hidden. After recording A02 Fail and handling the case,
  both results still stayed hidden until campaign publication. After release,
  the list and each direct detail showed A01 Pass and A02 Fail separately.
  Private note and assessment markers stayed out of the Applicant views and
  those fields were absent from the Applicant API details.
- Both routes handled real HTTP 500 responses with Retry. After restarting
  the mock in slow mode, each tab displayed Loading and recovered after
  one additional GET. Empty mode rendered 0 applications with an empty list,
  while A01's detail still resolved.
- At 360, 768 and 1280 px, both pages matched document and viewport widths.
  Checked one h1, named main links at least 44 px tall, Tab/Enter in both
  directions and visible focus. Inspected the six screenshots. Observed no
  uncaught page errors or browser requests outside the local preview in the
  normal A2 walkthrough.

#### Verification limits and handoff

- Used the documented Executive and Interviewer APIs to prepare lifecycle
  states because the dependent screens are scaffolds at this checkpoint.
  The test checks the Applicant UI against those real API transitions.
- The course PDFs and full checker remain absent in the workspace. This run
  used Chrome and the targeted mock tests. W3C Nu and other browsers were
  outside the checks performed.
- Inspected `git status`, the tracked and new-file diffs, `git diff --cached`,
  `git diff -- docs/api mock` and whitespace checks. A1's two form files,
  the staged diff and the API/mock diff were unchanged. Left A2 as a working
  diff for Học's review.

#### Commit follow-up (2026-11-24)

The user authorized a local A2 commit. Verified the full A2 working diff and
confirmed the configured author matched the A1 commit. `npm.cmd run build`
and `node check-a2.cjs` both exited 0 again. The build emitted the same two
React Router warnings. The Chrome run repeated ownership and navigation,
screening publication, schedule confirmation, campaign results publication,
four mock modes and keyboard/layout checks at all three widths. Recorded
the verbatim follow-up with A2.

### A3 · C7 Executive Application Review (2026-11-24)

Tool: Codex with PowerShell, Git, npm, Vite and Playwright Core driving headless
Chrome 157. [Verbatim A3 request and brief revision](../ai-prompts/hoc.md#a3--c7-executive-application-review)

Asked for: Complete the Executive review route, verify the filtering,
downloads, screening and publication behavior against the mock, and leave
the working diff for Lê Nguyễn Quốc Học (24127044) to review.

Kept: The Executive role guard, shared session and API client, router exports
and the A1/A2 source. Used the Executive projections and documented paths.

Changed: Added campaign statistics and a separately counted, searchable
and paginated list, with filters in the URL and independent request
lifetimes for the list, positions and selected application. Added an
in-flow detail panel with motivation, authenticated inline CV and PDF
download, and the full filtered, sorted CSV download. Added separate save
and publication actions, private notes and public reasons, field errors,
in-flight guards, a confirmed-schedule lock, and the C8 link driven by the
campaign-wide shortlisted count.

Rejected: None from the user. A first browser check got an empty byte
buffer from Playwright's response-body accessor for the CV. The final
check compared the actual downloaded PDF with the mock fixture and inspected
Chrome's rendered preview. Full-page screenshot capture with the PDF viewer
open timed out. The final layout check measured the live DOM with the viewer
present and captured the PDF preview separately.

#### Actual checks

- Verified the root, Git directory, common directory, clean branch and
  reviewed A2 checkpoint `f5324a9c2306b5f460a46f47644d762513e8df25`.
  Read `AGENTS.md`, the A3 block, C7/C8, the Executive list/export/detail/CV
  and screening contracts, and the actual shared router, session, API client
  and UI interfaces.
- Ran `npm.cmd run build` from `client/`. The final build exited 0 and
  emitted the two existing React Router directive warnings. From the repo
  root ran temporary `node check-a3.cjs`, `node check-a2.cjs`,
  `node check-a1.cjs` and `node check-a1-states.cjs` in that order against
  the final build. The scripts served Vite preview on loopback port 4174
  and the real `node mock/server.mjs` on port 3001. All exited 0.
- On the direct seed, campaign totals stayed at three applications and
  two distinct applicants across pages and filters. Tested position and
  screening filters, sort field and direction, URL state and pagination.
  Opening and closing A01 preserved the filtered page and exact URL with
  no new list GET. Slow mode verified debounce on rapid typing,
  cancellation of an in-flight query and fresh results for the final term.
- Downloaded the actual CSV using Bearer auth. With only one row visible
  on the filtered page, the CSV contained both matching Content records
  in descending order (A03, A01). The request omitted page and pageSize.
  Verified the exact header and exclusion of private note/reason fields.
  The authenticated CV request returned a PDF, Chrome rendered the readable
  mock CV in the panel, and the saved file matched the original PDF bytes.
- Saved Shortlisted on A01 and Rejected with a separate public reason on A02.
  Verified A01/A02 independence in the Executive and Applicant responses.
  An overlong private note gave a focused field error before a request.
  Rapid repeated clicks produced one PATCH and one POST for their respective
  actions. A successful PATCH applied the returned detail and caused one
  list refresh. The C8 link appeared even when the current filter excluded
  A01. The Applicant saw the saved outcomes only after each publication
  and did not receive or display any private note.
- Confirmed the schedule using the documented mock API. One open tab
  learned the lock via a list refresh and kept Save disabled during a
  subsequent still-loading query, preserving its draft. A second open
  tab received HTTP 409 on a stale PATCH and kept the typed note.
  Publication remained enabled and released only A02's saved status and
  public reason. Reopening the panel after confirmation showed it locked.
- Verified real 500/Retry recovery for the list, detail and position
  catalogue. Empty mode showed all five stats and filtered total at zero,
  no application rows, and a downloadable header-only CSV.
- At 360, 768 and 1280 px, checked one main h1, no horizontal scroll or
  protruding controls, controls at least 44 px tall, Tab/Enter to open and
  close, and focus restoration. The mobile panel stayed in flow and
  the desktop panel sat beside the list. No uncaught page errors occurred
  in the normal Executive walkthrough.

#### Verification limits and handoff

- Used the documented C8/C9 APIs to prepare the confirmed schedule.
  The scheduling screen is still a scaffold at this checkpoint.
  Browser evidence covers Chrome. W3C Nu, other browser engines and the
  unavailable course checker were outside this run.
- Inspected `git status`, the tracked and new-file diffs, `git diff --cached`,
  `git diff -- docs/api mock` and whitespace checks. The staged and
  contract/mock diffs were empty. Left A3 as a working diff for Học.

#### Independent review before commit

The user authorized committing A3 if it passed review and continuing with A4.
On the A2 checkpoint, Codex reviewed the entire A3 working diff, matched the
recorded A3 prompt against the message received and ran a fresh Vite production
build plus Chrome against a normal mock. One temporary check initially
compared the URL pathname to a path with query parameters. After correcting
the check, the run passed campaign and filtered counts, pagination, query
and focus restoration, authenticated PDF response, full filtered CSV contents,
360/768/1280 px layout, separate screening save and publication, A01/A02
isolation, private-note exclusion and the scheduling link. The course checker
was unavailable.

Verdict: READY for the authorized local commit. The follow-up records the
independent review. A4 starts from the resulting clean checkpoint.

### A4 · C11 Final Decisions and Notifications (2026-11-24)

Tool: Codex with PowerShell, Git, Node.js, Vite and Chrome routed through
the Chrome DevTools Protocol. [Actual request and brief revision](../ai-prompts/hoc.md#a4--c11-final-decisions-and-notifications)

Asked for: Review and commit A3 if it passes, then continue with the next
Applications task, A4. Started A4 from clean A3 commit `578dcbd`.

Kept: The Executive and Applicant route guards, shared authenticated API
transport and A2's per-application result projection. Used campaign-wide
publication from the approved C11 plan and contract. The older A4 test text
describes one release per application and was superseded by those sources.

Changed: The Executive results route loads interview cases, shows authorized
assessment feedback and saves Pass/Fail and case handling independently per
application. It protects local drafts and pending requests, maps validation
messages, and shows the recorded release time after a single campaign action.
The Applicant list now loads owner-scoped notifications with links to the
corresponding records and independent loading, empty and Retry states.

Rejected: None from the user. An initial test that tried to install an
isolated notification failure on a new document timed out. The final harness
injected the single HTTP 500 in the existing page before navigating away and
back. This reproduced the failure and let a Retry request reach the real mock.

#### Actual checks

- Reviewed `AGENTS.md`, A4 and C6/C10/C11, the results, interview and
  notification contracts and the current router, API, shared UI and A2 screens.
  `npm.cmd run build` succeeded, with the existing React Router directive
  warnings. The final Chrome checks also built and served the final sources
  using Vite preview and a fresh loopback mock.
- Verified empty results before confirmation, scheduled cases with no edit
  controls, and real 409 responses for early writes. Prepared C8/C9 through
  the Executive API and submitted A01's assessment through the assigned
  Interviewer API. Verified A02's missing assessment and both Attended
  without feedback and Absent handling. Confirmed rejected A03 was excluded.
- Saved A01 Pass and A02 Fail in Chrome. A saved decision without recorded
  case handling left publication disabled, and the mock identified A02 in its
  publication blocker. Both saved decisions and notices stayed private before
  release. Rapid repeated clicks sent one save or publication request.
- Published the campaign in Chrome, checked focus moved to the publication
  status, and verified forms were closed to edits. Repeated publication via the
  mock API, which returned the same timestamp and yielded exactly two owner
  notices. Student A opened the linked records with the correct results and
  no assessment feedback. Student B saw no notices and the Applicant role
  was denied the Executive results route.
- At 360, 768 and 1280 px, checked one h1, matching viewport and document
  widths, and controls at least 44 px high on Executive results and Applicant
  notifications. A simulated per-request notifications HTTP 500 left the
  application list visible, and Retry recovered against the live mock.
- Reran the targeted A1, A2 and A3 Chrome checks against the final A4 build.
  All three exited zero. Reviewed staged and working diffs, new source files
  and the diff for `docs/api` and `mock`.

#### Verification limits and handoff

- The scheduling and assessment setup steps were exercised through their
  contracted APIs, pending integrated C8–C10 UI checks. The course PDFs and
  checker remain absent. W3C Nu and other browser engines were not run.
- A4 is a working diff on `pa3/hoc-applications` for Học's review.

#### Review before commit and handoff

The user authorized committing and opening the handoff PR once Học's assigned
work was complete. Compared the branch with the live `origin/main` baseline
(`521f3a9`), confirmed A1–A3 were committed and reviewed the remaining A4 diff
against C11. Reran the production build and Chrome A4 walkthrough on a fresh
mock. It passed case handling, privacy before release, stable retry and two
owner-only notices, authorization, the three viewport checks and isolated
notification error recovery. The final source and mock contract were unchanged
by this review.

Verdict: READY for the Applications handoff. A1–A4 cover Học's assigned
C5–C7 and C11. Review and integrated C8–C10 browser checks remain with the team.

### PR #4 review fixes · C7 and C11 (2026-11-26)

Tool: Codex, Git, Vite, Node.js and Chrome DevTools Protocol.
[Actual follow-up request](../ai-prompts/hoc.md#pr-4-review-fixes--c7-and-c11)

Asked for: Update Học's branch from `main`, fix the three findings on PR #4
starting with pagination, repeat both publication scenarios with two
Executive tabs, and return the existing PR to Huy for review.

Kept: Huy's new API contracts and mock from `origin/main` (`e3e8ad3`), the
current screening and final-result workflows, and the PR's ownership boundary.

Changed: The review list replaces an out-of-range URL page with the last
valid page. Screening publishes the revision of the visible saved detail.
Results refreshes the entire board after a decision write and publishes the
revision of the displayed board. On `STALE_REVISION` both flows fetch fresh
data, show the differences and wait for a separate publication action.

Rejected: Huy's review rejected publishing from a stale browser tab and
leaving the filtered list on an invalid page. The temporary Chrome harness
also hit launch and background-tab timeouts before the single-case reruns.
Those harness attempts did not count as passing checks.

#### Actual checks

- Merged `origin/main` into the feature branch at `80db1d0`. Reproduced
  `Page 2 of 1` against the mock before the fix. After the fix, saving the
  last row on page 2 returned the list to page 1, preserved the query
  parameters across reload and showed an empty state after the final row.
- C7 in two Executive tabs: changing A01's status or only its applicant
  reason caused the stale publication attempt to return 409. The owner
  kept the previous snapshot until the explicit second click. Updating A02
  did not invalidate A01, and the owner's response excluded the private note.
- C11 in two Executive tabs: changing A01 from Pass to Fail caused a whole
  board read after the save. Publishing from the stale Pass tab returned
  409, kept `publishedAt` null and left the owner with zero notices. The
  refreshed UI showed Pass to Fail. A separate click released Fail and a
  repeat kept the original timestamp and exactly two notices.
- Ran `npm.cmd run build` and the 14 Node tests for publication revisions
  and campaign helpers. All passed. Verified the feature patch against
  `origin/main`, with an empty contract/mock diff and clean whitespace checks.
  The course checker and W3C Nu were not rerun in this follow-up.

## PA#4

### Issue #11 · R2 HTTP RED · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Tool: Codex
- Branch and tested HEAD: `feat/pa4-hoc` at `60b3f735b86f86eb9b3153f18655f951b6c421b0`.
- Asked for: Start issue #11 from the announced main SHA, write and run the first HTTP test, then report its name, actual error and SHA for review. [Actual invocation](../ai-prompts/hoc.md#issue-11--first-http-test--2026-12-04)
- Kept: Used the reviewed multipart contract, live Express and the foundation fixture with an isolated PostgreSQL schema and private upload directory. The case checks the seed and Applicant projection before sending either submission.
- Changed: Added `server/test/applications/submission.test.js` and captured the invocation. The R2 case submits 301 words with a Unicode whitespace separator, compares refusal-side DB rows and files with their starting state, and uses a 300-word submission for the same position as the positive control.
- Rejected: No edit or outcome was rejected by the reviewer during this step.

#### Actual checks

- `node --test test/applications/submission.test.js` from `server/`, Node v22.23.1 and dedicated PostgreSQL 17. Exit 1, one test failed. The test was `R2 accepts 300 motivation words and rejects 301 without writing an application or CV`. Live sign-in and the open-campaign preconditions passed. The 301-word POST received HTTP 404 `NOT_FOUND` where HTTP 400 was expected. The 300-word control also received HTTP 404 where HTTP 201 was expected. Both requests reached the application API fallback before the refusal-state and acceptance assertions could run. After formatting the test, rerunning the same command at the same SHA reproduced both 404s and exit 1. The assertion failed at line 55.
- The separate `node --test test/foundation/app-fixture.test.js` run passed both tests. The targeted Prettier and ESLint checks for `test/applications/submission.test.js` passed after a formatting-only adjustment.
- The test and evidence are uncommitted for human review. This run confirms the missing route at the checkpoint. Motivation validation, successful persistence and refusal cleanup await implementation and an unchanged rerun.

### Issue #11 · R2 HTTP RED rerun · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Tool: Codex
- Asked for: Rerun and prepare the first R2 HTTP test for review on the existing checkout. [Actual invocation](../ai-prompts/hoc.md#issue-11--r2-http-red-rerun--2026-12-04)
- Branch and tested HEAD: `feat/pa4-hoc` at `60b3f735b86f86eb9b3153f18655f951b6c421b0`. The linked checkout was `.pa4-worktrees/hoc` with git directory `.git/worktrees/hoc` and common directory `.git` in the parent checkout. Author and committer identities resolved to Học's `KoKoNut` Git profile. The test and two evidence changes were already present on entry.
- Reviewed: AGENTS.md, [PA4 Hoc](../../brief.md#pa4-hoc) (revision `2a2ced57d25afc25af50808250cbcbeab50ec17d`, blob `c2eb7a48d642e93cb9c2b1d03baf11ebd50a7edf`), [Applications and results](../../PA4_Todo.md#applications-and-results), [issue #11](https://github.com/ThaiQuangHuy2906/clubflow/issues/11), and the related API contracts.
- Kept: Reused `server/test/applications/submission.test.js`, the live Express fixture, the real PDF fixture and the existing expectations. The case is `R2 accepts 300 motivation words and rejects 301 without writing an application or CV`.
- Changed: Added diagnostics for both HTTP responses and moved the refusal-side DB and directory comparisons before the first status assertion so they ran on this RED checkpoint. Both POSTs run before those assertions. Tested file blob `8430496a8ab96bcf5f2452e5b4531661ca027a91`.
- Rejected: Review is pending.

#### Actual checks

- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/submission.test.js` from `server/` with Node v22.23.1 and PostgreSQL 17.12. The dedicated `postgres:17-alpine` container used a temporary loopback port and process-only configuration. The login and Applicant campaign controls returned 200. The campaign was open and advertised the chosen position and all three windows.
- The 301-word POST expected HTTP 400 `VALIDATION` on `motivation`. It returned HTTP 404 `NOT_FOUND`. The observed application IDs and CV storage keys, and the private upload directory entries, matched their pre-request snapshots. The 300-word POST expected HTTP 201 and returned HTTP 404 `NOT_FOUND`. The run exited 1 with one test, one failure and zero skips. Line 62 failed on 404 versus 400. The route is absent at this checkpoint. Motivation validation, cleanup after a validation refusal and successful persistence still require a run against the implementation.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/foundation/app-fixture.test.js` on the same runtime. Both tests passed, exit 0. PostgreSQL reported zero remaining fixture schemas and the upload directory had no remaining entries. The disposable container was stopped and removed.
- The targeted `node --check`, `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js --max-warnings 0` checks for `test/applications/submission.test.js` all exited 0.
- Reviewed the untracked test with `git diff --no-index -- /dev/null server/test/applications/submission.test.js` and the evidence with `git diff -- docs/ai-prompts/hoc.md docs/ai-logs/hoc.md`. Inspected `git diff -- server/test`, `git diff -- docs/api mock`, `git diff --cached` and the checkpoint-to-HEAD diff. The tracked test diff, contract/mock diff, staged diff and checkpoint-to-HEAD diff were empty. Whitespace checks passed. The checkpoint is pending review with the test and evidence unstaged.

### Issue #11 · R2 RED commit approval · 2026-12-04

- Học approved a separate RED commit for the test and two evidence files. [Actual approval](../ai-prompts/hoc.md#issue-11--r2-red-commit-approval--2026-12-04)
- Verified the existing `feat/pa4-hoc` worktree, Git author and committer identity, and tested file blob `8430496a8ab96bcf5f2452e5b4531661ca027a91` against the recorded RED run at `60b3f735b86f86eb9b3153f18655f951b6c421b0`.

### Issue #11 · R2 HTTP GREEN · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Tool: Codex
- Asked for: Implement the minimal R2 POST slice from the reviewed RED and stop at a GREEN checkpoint. [Actual approval](../ai-prompts/hoc.md#issue-11--r2-green-implementation-approval--2026-12-04)
- Branch and start: clean `feat/pa4-hoc` at `5a1d0a26901cf6f221801c6bad686cec793c73e9`, based on `60b3f735b86f86eb9b3153f18655f951b6c421b0`. Reviewed the [PA4 Hoc brief](../../brief.md#pa4-hoc) at revision `2a2ced57d25afc25af50808250cbcbeab50ec17d`, the Applications and results checklist and the [submission contract](../api/04-applications.md#post-apiapplications).
- Kept: The original RED test and fixtures. The submission test blob before and after implementation matched `8430496a8ab96bcf5f2452e5b4531661ca027a91`.
- Changed: Registered the Applicant POST route. It authenticates before bounded multipart parsing, validates motivation with Unicode whitespace, checks the published campaign, offered windows and current role under the shared campaign lock, and writes the application, its windows and the counter/availability state in one transaction. A generated private PDF is written before commit. The parser caps each text part at 16 KiB and the PDF at 5,242,880 bytes.
- Rejected: Review is pending. Exact upload-size and disguised-file regressions, CV download permissions and crash-time orphan reconciliation are outside this GREEN checkpoint. A CV is retained if the DB commit acknowledgement is lost, because the row may already reference it.

#### Actual checks

- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/submission.test.js` from `server/` with Node v22.23.1 and an isolated PostgreSQL 17.12 container. Exit 0, one pass, zero skips. Login and the open-campaign control returned 200. The 301-word request returned 400 `VALIDATION` on `motivation`, with unchanged application IDs, CV keys and private upload directory entries. The 300-word request returned 201 with `{id:"A04",created:true}`. PostgreSQL held the original motivation and `Submitted` status.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/**/*.test.js"` on the same runtime. Exit 0, 30 passes, zero failures and skips. PostgreSQL reported zero remaining fixture schemas and the fixture upload root had no remaining entries.
- A one-off live HTTP probe from `server/` with `node --input-type=module -` and the same kind of isolated fixture passed. Missing auth and Executive auth returned 401 and 403 respectively on malformed input with unchanged DB/files. Two simultaneous valid requests returned 201 and 409 `DUPLICATE_APPLICATION` for A04, adding one row and one generated file with exact PDF bytes. After the Executive advanced the clock, another request returned 409 `APPLICATIONS_CLOSED` with unchanged DB/files. Both containers were stopped and removed.
- Ran `node node_modules/eslint/bin/eslint.js --max-warnings 0 src test eslint.config.js` and `node node_modules/prettier/bin/prettier.cjs --check src test eslint.config.js package.json .prettierrc.json`. Both exited 0.
- Inspected the checkpoint diff, untracked submission parser, evidence diff, `git diff -- server/test`, `git diff -- docs/api mock` and `git diff --cached`. Test, contract/mock and staged diffs were empty. Tracked and staged whitespace checks passed. Stopped at the GREEN review checkpoint.

### Issue #11 · Handoff readiness check · 2026-12-04

- Học requested continuation toward handoff to Huy. [Actual request](../ai-prompts/hoc.md#issue-11--handoff-continuation-request--2026-12-04)
- Verified `feat/pa4-hoc` at RED commit `5a1d0a26901cf6f221801c6bad686cec793c73e9` with the R2 GREEN production changes in the working tree. The original test, contract, mock and index were unchanged in this check.
- Ran a one-off live HTTP probe with `node --input-type=module -` from `server/` on Node v22.23.1 and isolated PostgreSQL 17.12. Exit 0, one pass and zero skips. A PDF padded to 5,242,880 bytes, sent as `../../index.js` with `application/octet-stream`, returned 201 and persisted identical bytes under a generated PDF key. Adding one byte or sending HTML as a PDF returned 400 `VALIDATION` on `cv`. Two windows, repeated windows and an unknown window each returned 400 `VALIDATION` on `availabilityWindowIds`. Each refusal preserved the application rows, CV directory, next ID and campaign flags. Zero fixture schemas remained after the probe, and the disposable PostgreSQL container was stopped and removed.
- R2 is ready for GREEN review. Full issue handoff still requires the application reads and authorized CV downloads, Executive screening and export, whole-campaign publication and notifications, and HTTP and browser evidence for those paths. Crash-time CV reconciliation and the integrated scheduling scenario are pending.
- Học approved staging and committing the R2 GREEN checkpoint on its own. [Actual approval](../ai-prompts/hoc.md#r2-green-commit-approval)

### Issue #11 · Private CV HTTP RED · 2026-12-04

- Started from clean R2 GREEN commit `9b3b23a79d12d1b12250405cb0890f5a7e420846` on `feat/pa4-hoc`. [Continuation request](../ai-prompts/hoc.md#issue-11--handoff-continuation-request--2026-12-04)
- Read the [CV download contract](../api/04-applications.md#get-apiapplicationsidcv), the role and fixture definitions, and the current review and interviewer download callers.
- Added `R4/S4/S5 serves exact private CV bytes only to the owner, Executive or assigned Interviewer` in `server/test/applications/cv.test.js` (blob `da665662f8deaa8449c630625eee0cb2ef935273`). It uses direct and confirmed fixtures and covers the same student's two separate application grants. The success assertions check exact PDF bytes, MIME and attachment filename. The refusal assertions check the error envelope and the absence of an attachment.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/cv.test.js test/applications/submission.test.js` from `server/` on Node 22.23.1 and isolated PostgreSQL 17.12. Exit 1, one pass, one fail, zero skips. All nine CV requests returned HTTP 404. The expected statuses in order were 200, 200, 403, 403, 200, 403, 403, 404, 401. Live login controls completed and the unchanged R2 submission test passed. Zero fixture schemas remained and the PostgreSQL container was removed.
- Targeted Prettier, ESLint and Node syntax checks exited 0. Reviewed the untracked test diff and the evidence diff. Contract/mock, tracked tests and staged diffs were empty. The CV RED is pending review and commit approval.
- Học approved the separate CV RED commit and the minimum CV implementation after that commit. [Actual approval](../ai-prompts/hoc.md#issue-11--cv-red-commit-and-green-implementation-approval--2026-12-04)

### Issue #11 · Private CV HTTP GREEN · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Started from clean CV RED commit `9158a6d0f5b2df7d09ab09f4b9151812183a587f` on `feat/pa4-hoc`. The parent is R2 GREEN `9b3b23a79d12d1b12250405cb0890f5a7e420846`. [Actual approval](../ai-prompts/hoc.md#issue-11--cv-red-commit-and-green-implementation-approval--2026-12-04)
- Added the authenticated `GET /api/applications/:id/cv` route. A single parameterized query checks the current role, Applicant ownership or the confirmed Interviewer assignment for the requested application. The file is opened after authorization, under the configured private directory, using the generated storage key. Successful replies stream the stored file with the contracted PDF headers and `Cache-Control: no-store`.
- Preserved both test files byte for byte. The CV and submission test Git blobs matched `da665662f8deaa8449c630625eee0cb2ef935273` and `8430496a8ab96bcf5f2452e5b4531661ca027a91`.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/cv.test.js test/applications/submission.test.js` from `server/` with Node v22.23.1 and PostgreSQL 17.12. Exit 0, two passes, zero skips. The owner, Executive and assigned Interviewer each received HTTP 200, exact fixture PDF bytes, `application/pdf` and attachment filename `cv.pdf`. The unrelated Applicant and the Interviewer cases without a confirmed assignment for that application received 403. The missing application and signed-out request returned 404 and 401 respectively. R2 returned 400 `VALIDATION` at 301 words with unchanged DB/CV state and 201 at 300 words.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/**/*.test.js"` in the same environment. Exit 0, 31 passes, zero failures and skips. No fixture schemas or upload entries remained, and the disposable container was removed.
- Full server Prettier and ESLint checks passed. Reviewed the implementation and evidence diff, including the new untracked download module. Test, contract/mock and staged diffs were empty. The browser and scheduling integration checks are pending.
- Học approved the separate CV GREEN commit and the subsequent reads RED checkpoint. [Actual approval](../ai-prompts/hoc.md#issue-11--cv-green-commit-and-application-reads-red-approval--2026-12-04)

### Issue #11 · Application lists and details HTTP RED · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Started from clean CV GREEN commit `cb380f81d04497ca5d5378a828774517ddc2d596` on `feat/pa4-hoc`. [Actual approval](../ai-prompts/hoc.md#issue-11--cv-green-commit-and-application-reads-red-approval--2026-12-04)
- Reviewed the [list](../api/04-applications.md#get-apiapplications) and [detail](../api/04-applications.md#get-apiapplicationsid) contracts, walkthrough examples, reviewed-stage foundation fixture, and current Applicant and Executive callers.
- Added `R4/S4 scopes application lists and details by role and keeps unpublished screening private` in `server/test/applications/reads.test.js` (blob `ae811a10341d4bec68021e2fd2be92438210093d`). It covers both Applicants' separate lists, Executive filtering, sorting, pagination and campaign-wide counts, owner and Executive detail projections, the seeded private note, and query and access refusals.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/reads.test.js test/applications/cv.test.js test/applications/submission.test.js` from `server/` on Node v22.23.1 and isolated PostgreSQL 17.12. Exit 1, two passes, one failure, zero skips. Live login controls succeeded. All 12 list and detail requests returned 404. Their expected status matrix was 200, 200, 200, 400, 400, 403, 200, 200, 403, 403, 404, 401. The missing-ID status matched the fallback, and the other 11 responses differed from their contract expectations. Line 71 failed on the status matrix before the payload assertions. Both unchanged CV and R2 regressions passed. No fixture schemas or upload entries remained, and the disposable database container was removed.
- Targeted Prettier, ESLint and Node syntax checks passed. Reviewed the untracked test and evidence diff. The production, contract/mock and staged diffs were empty. The reads RED is pending review.
- Học approved the separate reads RED commit and the minimum list and detail implementation afterward. [Actual approval](../ai-prompts/hoc.md#issue-11--application-reads-red-commit-and-green-implementation-approval--2026-12-04)

### Issue #11 · Application lists and details HTTP GREEN · 2026-12-04

- Owner: Lê Nguyễn Quốc Học (24127044)
- Started from clean reads RED commit `54f9bfdc992d63ff8715efb68f6d50b3d8c4e803` on `feat/pa4-hoc`. Its parent is CV GREEN `cb380f81d04497ca5d5378a828774517ddc2d596`. [Actual approval](../ai-prompts/hoc.md#issue-11--application-reads-red-commit-and-green-implementation-approval--2026-12-04)
- Added authenticated `GET /api/applications` and `GET /api/applications/:id`. Applicant lists are scoped to the account and details enforce ownership. Executive filtering, ordering, pagination and campaign-wide counts are evaluated in PostgreSQL. The search treats the supplied term as a literal substring. Sort expressions come from a fixed server allowlist. Responses use explicit role-specific fields and keep unpublished screening information private.
- Verified unchanged test blobs: reads `ae811a10341d4bec68021e2fd2be92438210093d`, CV `da665662f8deaa8449c630625eee0cb2ef935273`, and R2 `8430496a8ab96bcf5f2452e5b4531661ca027a91`.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/reads.test.js test/applications/cv.test.js test/applications/submission.test.js` from `server/` on Node v22.23.1 and isolated PostgreSQL 17.12. Exit 0, three passes and zero skips. All 12 read requests matched the expected status. The Applicant lists contained only their respective records. The Executive filtered page returned A01 with a filtered total of two and campaign-wide totals of three applications and two applicants. Only the Executive detail exposed the seeded private note and current Shortlisted status. The owner continued to see Submitted. The CV and 300/301-word submission regressions passed.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/**/*.test.js"` in the same environment. Exit 0, 32 passes, zero failures and skips. Zero fixture schemas and no upload entries remained before the container was removed.
- Full server Prettier and ESLint checks passed. Reviewed the implementation, evidence, and new untracked reads module. The test, contract/mock and staged diffs were empty. Browser checks and the full post-confirmation and publication scenarios remain pending. Stopped at GREEN for review.

### Issue #11 · Screening and CSV HTTP RED · 2026-12-04

- Started from reads GREEN `b49ffa9d20817382a7d7d8c47552f897c9831c7a`. [Local checkpoint authorization](../ai-prompts/hoc.md#issue-11--completion-and-local-checkpoint-authorization--2026-12-04)
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/screening.test.js` from `server/` on Node 22.23.1 and PostgreSQL 17.12. Exit 1, one failure. Executive detail control passed. Screening writes returned 404 for Executive and Applicant, and export returned 400 through the detail route. Expected 200, 403 and 200 respectively. Zero fixture schemas remained.

### Issue #11 · Screening and CSV HTTP GREEN · 2026-12-04

- From RED `19a0ae0697f564b6117f7278b560506c929416f3`, added Executive screening and publication with the campaign lock, per-application revision and owner-visible snapshot. Export uses list filtering and sorting, rejects pagination and returns escaped UTF-8 CSV. A screening change away from Shortlisted removes the obsolete draft assignment for that application only.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/applications/*.test.js"` from `server/` on Node 22.23.1 and isolated PostgreSQL 17.12. Exit 0, four passes and zero skips. Save/forbidden/export returned 200/403/200. The test verified stale release, repeat release, untouched sibling, post-confirmation lock and no private note in CSV. Original R2, reads and CV passed. Zero fixture schemas remained.

### Issue #11 · Results and owner notifications HTTP RED · 2026-12-04

- Started from screening/CSV GREEN `66c6b2aaf0fa919d330ddce0cbec34f5a9706af7`. Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/results.test.js` from `server/` on Node 22.23.1 and PostgreSQL 17.12. The post-interview owner detail control passed. Executive board, owner inbox and Applicant board returned 404/404/404 instead of 200/200/403. Exit 1, one failure, zero skips and no remaining fixture schemas.

### Issue #11 · Results and owner notifications HTTP GREEN · 2026-12-04

- From RED `5f42c0fc16b42d85f20d0573e3f0f80447975b7e`, added the Executive board, result save, atomic campaign release and Applicant inbox. The write transaction holds the shared campaign lock, checks the current role/revision and stores notifications with the same publication instant.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/applications/*.test.js"` in `server/` on Node 22.23.1 and PostgreSQL 17.12. Exit 0, five passes and zero skips. Board/inbox/Applicant role returned 200/200/403. Verified assessment/absence conflict, rejected applicant exclusion, missing-decision blocker, stale revision, private pre-release state and concurrent/idempotent release of exactly two notices. Used the real Express API with foundation interview fixtures and a test-owned assessment row. Zero fixture schemas remained.

### Issue #11 · Intake recovery HTTP RED · 2026-12-04

- Started from results GREEN `f30f9cf7b321f098cc592f0a8f8a32b56336a199`. Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/storage.test.js` from `server/` on Node 22.23.1 and PostgreSQL 17.12. The duplicate, invalid upload and window refusal controls passed. Concurrent valid uploads returned 201 and 409 as expected. The interrupted file remained on disk, failing line 72. Exit 1 with one failure and no remaining fixture schemas.

### Issue #11 · Intake recovery and browser GREEN · 2026-12-04

- From RED `4eee59955d3b553bd4785de7ecaa5a3b174bf9e9`, reconcile unreferenced generated CVs under the same campaign lock before the next valid new submission. Use a private directory dedicated to this database. Existing file references and seed-owned filenames are preserved. The Applicant form accepts PDF bytes regardless of extension/MIME and opens the owned record on `DUPLICATE_APPLICATION`.
- The unchanged storage assertions first passed on Node 22.23.1 and PostgreSQL 17.12. ESLint then identified missing explicit bindings for the runtime Blob and FormData globals. Added those bindings without changing any fixture, case, or assertion, then reran the suite. `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/**/*.test.js"` from `server/` passed 35/35, zero skips. The recovery test exercised exact PDF bytes and metadata, 401/403 role coverage in the adjacent CV tests, duplicate A01, the concurrent A04 race, invalid windows/content and orphan removal with committed files preserved.
- Server Prettier and ESLint passed. Client `npm ci --ignore-scripts --no-fund` and Vite build to a temporary output directory passed. Vite reported the existing React Router module-directive warnings and the temporary output warning.
- An independent S1 HTTP probe passed on PostgreSQL 17.12. The list and export treated percent, underscore and apostrophe as literal search text, validated every filter and pagination input, preserved database state and returned an empty out-of-range page with the real total.
- Chromium via Playwright confirmed C5 create A04 and duplicate navigation to A01, C6 scoped owner views, C7 screening release and privacy, and C11 publish with owner-only notices. Checked one main h1 and no document horizontal overflow at 360/768/1280 px. The first browser launch selected an unavailable Chromium revision. The rerun used the installed headless Chromium and passed. Rendering inside the PDF viewer was not assessed in headless Chromium. HTTP tests checked the exact bytes.

### Issue #11 · Read authorization order HTTP RED · 2026-12-04

- Self-review against the common request rules found that known cross-owner detail and CV reads with unsupported query parameters returned validation before resource authorization. From `ba1b5889ef015a7dfda8368e91482f4016fbe61f`, `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js test/applications/read-scope.test.js` on Node 22.23.1 and PostgreSQL 17.12 reproduced 400/400 rather than 403/403 after successful authenticated owner controls. Exit 1 and no remaining fixture schemas.

### Issue #11 · Handoff to Huy · 2026-12-04

- Final implementation started from read-authorization RED `cc9519abc5e88e2da1ca275c39b4864d82bd21bf`. Cross-owner detail and CV requests now return 403 before validating query parameters. The owner still receives 400 for unsupported parameters. Duplicate and stale-screening messages match the walkthrough. The review page uses separate download and preview URLs and only embeds PDF preview when the browser supports it. The first browser download probe observed a preview-triggered UUID filename. The rerun watched the actual download link and verified `cv.pdf` and byte equality.
- Ran `node --env-file-if-exists=.env --test --test-reporter=./test/helpers/required-tap.js "test/**/*.test.js"` from `server/` on Node 22.23.1 and isolated PostgreSQL 17.12. Exit 0, 36 passes, zero failures and skips. All seven application test files passed. No test changes followed this final run. Fixture schemas were removed and the disposable container stopped.
- From `server/`, Prettier `--check src test eslint.config.js package.json .prettierrc.json` and ESLint `--max-warnings 0 src test eslint.config.js` passed. The client production build passed after the final browser change. Test runner uses the existing lockfiles. No production build output or QA dependencies were added to the branch.
- The final Chromium/Playwright probe passed against real Express and PostgreSQL. C5 posted a renamed PDF as A04 and opened A01 after a 409 duplicate. C6 showed only the signed-in Applicant's records. C7 downloaded the original PDF bytes and CSV without the note, saved and published screening and displayed Shortlisted to the owner without leaking the private marker. C11 saved Pass/Fail, published two notices to the owner and exposed none to the unrelated Applicant. The probe captured 12 screenshots of C5, C6, C7 and C11 at 360/768/1280 px. Each captured state had one main h1 and no document horizontal overflow. The browser script and screenshots are local QA artifacts.
- Kiro reviewed the initial branch in read-only mode, standard tier, high effort, Claude Sonnet 5.5. The worker exited 0 but reported shell permission failures, so the findings came from source inspection. Codex verified the missing routes, frontend duplicate behavior, CV byte checks and recovery with real fixtures. The existing PA4 evidence was independently verified in the worktree.

#### Role and stage matrix

| Surface | Applicant owner | Other Applicant | Executive | Interviewer |
|---|---|---|---|---|
| List and detail | Own applications and released screening/result | Own list only, foreign detail 403 | All records, private note on detail only | 403 |
| CV | Exact PDF bytes | 403 | Exact PDF bytes | 403 before C9. After C9, exact PDF only for the assigned application |
| Screening and CSV | Owner sees released status and reason | 403 on writes and export | Revision-checked writes, filtered CSV, edits lock after C9 | 403 on writes and export |
| Final results and notices | Result and notice after campaign release | No foreign data | Board, decisions and publication | No board or inbox |

#### API-only replay for BACKEND.md

1. Start with the [foundation setup](../../checks/pa4-foundation.md) and a disposable PostgreSQL 17 database, private upload directory, Node 22 and demo profile. Run `npm ci --ignore-scripts` and `npm test` from `server/`. The feature fixtures seed their own schemas and private directories.
2. On a separate fresh seed, run the authenticated [intake and screening requests](../api/10-walkthrough.md#intake-and-screening). Verify a new position creates its own ID, an existing position returns that owner's ID, and both owner and Executive downloads match the submitted PDF. Use the four-account matrix above for refusals and compare counts, notes and revision before and after publication.
3. In the integrated build, use [setup and confirmation](../api/10-walkthrough.md#interview-setup-and-applicant-choices), [schedule confirmation](../api/10-walkthrough.md#schedule-editing-and-confirmation) and the [assigned interview and assessment calls](../api/10-walkthrough.md#assigned-interviews-and-assessment). Advance past interviews. Run the [decisions and release requests](../api/10-walkthrough.md#decisions-and-campaign-release). Re-read the board revision after each edit, verify a blocked release first, then publish and retry the same revision. Check [owner inboxes](../api/10-walkthrough.md#owner-notifications) and application results after release and restart.
4. The scheduling module on this checkout is a stub. The local C11 and assignment checks used the foundation confirmed/past-interviews fixtures and the results test supplied an assessment row. Re-run confirmation, role checks, real assessment versus absence/publication races and full checker modes when Phúc's issue #12 joins the integration build. Huy owns that integration, PR review and issue closure.
5. Shared issue for Huy to review. A separate direct-fixture HTTP probe confirmed `beginCreation` returned 200 and removed the three application rows while leaving their three seed-owned CV files. Học's recovery removes unreferenced application-generated files at the next valid intake write. Responsibility for seed-owned files stays with shared demo/seed infrastructure.

#### Application test references

Verified code commit `a1f0bde4e79b0896bded67365ab3e4596ad4bdad`.

- [submission.test.js](../../server/test/applications/submission.test.js) — `R2 accepts 300 motivation words and rejects 301 without writing an application or CV`
- [storage.test.js](../../server/test/applications/storage.test.js) — `R3/S5 preserves committed CVs and reconciles an interrupted upload before creating a new application`
- [reads.test.js](../../server/test/applications/reads.test.js) — `R4/S4 scopes application lists and details by role and keeps unpublished screening private`
- [cv.test.js](../../server/test/applications/cv.test.js) — `R4/S4/S5 serves exact private CV bytes only to the owner, Executive or assigned Interviewer`
- [read-scope.test.js](../../server/test/applications/read-scope.test.js) — `S4 refuses cross-owner detail and CV requests before query validation`
- [screening.test.js](../../server/test/applications/screening.test.js) — `R4/R7/S4 isolates screening revisions, rejects stale release, and exports only public review columns`
- [results.test.js](../../server/test/applications/results.test.js) — `R8 releases one reviewed results snapshot and one owner notice per eligible application`

## PA5 · Issue #38 · Test and incident evidence · 2026-12-07

**Tool.** Codex, a read-only Codex inventory worker, and Kiro Worker in read-only mode (standard requested/effective, high effort, Claude Sonnet 5.5, exit 0). Also Git, GitHub CLI, Docker, Node v22.23.5, npm 10.9.9, PostgreSQL 17.12 and ESLint. Kiro used local Git and source records. Some non-interactive tool requests were denied. Codex independently checked the ancestry, diffs, GitHub reviews and Actions logs. Kiro's transcript is at `%TEMP%/kiro-worker-0mserbyx.qsa/output.txt` with its matching stderr.

**Asked for.** Học asked to execute issue #38 against the PA5 checklist and `brief.md` at `0a256c3`, verify current and first-committed tests, establish real assistant incidents across milestones and prepare evidence for Huy. Học approved two worktrees and cleanup while preserving unfinished PA3 work. [Actual request and follow-up](../ai-prompts/hoc.md#issue-38--pa5-execution-request--2026-12-07)

**Kept.** The local and advertised main matched `30e857163bcb69c572963a5ae765f3aefadb25e1`. Linked a clean `feat/pa5-hoc` worktree and used a separate detached copy. Kept PA3 files, production sources, API contracts, mock and existing assertions intact. Reviewed the PA3 Chrome findings and approved retest, the original PA4 marking failure and GREEN, and the contemporaneous R6 and storage-lint logs. Kept intended RED and controlled local runs separate from genuine incidents.

**Changed.** Added the test evidence and appended actual evidence records in Học's files. Server install succeeded. After correcting two local Docker mount setup failures, the first complete server run was 70 pass / 2 fail / 0 skip (401s in R6 and R8). The unchanged repeat was 72 / 0 / 0, and the current root suite was 14 / 0 / 0. The 40 test-file inventory found ten differing original blobs. The literal server run was 70 / 1 / 0 (R6 saved-window oracle), and the literal root run was 14 / 0 / 0. Running R3/S1/S3 separately gave 3 / 0 / 0. The controlled root replay changed from exit 1 (12/14) to exit 0 (14/14) after restoring the original tracked source. The storage lint replay changed from exit 1 on the original blob to exit 0 on the current blob. Format, full lint, lock audit and client build passed. Candidate Actions independently passed 72 server and 14 root tests. [Commands, observations and limits](../../checks/pa5-test-evidence.md)

**Rejected.** Excluded PA4's planned R5 RED and this session's probes from incident totals. Kept both unexplained 401s visible and left their cause unassigned. During source selection `git log --follow` inferred a copy for startup config, so verified that `f958d72` actually adds the distinct file and used that blob, preserving the startup-secret original separately. The worktree attachment could not change the stored app cwd and the helper rejected the PA5 path. Resynchronized only the verified actual chat cwd, which retained PA3. No source fix, shared config change or external publication was applied during verification.

**Human checkpoint.** Học approved the local evidence commit. This approval covers the three #38 evidence paths and the recorded approval. The branch publication and PR still have separate gates.

## Issue #47 · PA6 Checkpoint A · 2026-12-13

Lê Nguyễn Quốc Học (24127044, @KoKoNutKing) · `feat/pa6-hoc` · [Actual request, invoked source and approvals](../ai-prompts/hoc.md#issue-47--pa6-checkpoint-a--2026-12-13) · [Verification and rehearsal](../../checks/pa6-hoc-applications-and-w1.md)

**Tool.** Codex, Git, Codex desktop attachment and metadata helper, GitHub connector and CLI, PowerShell, Node 22.23.5, npm 10.9.9, PostgreSQL 17.12, Playwright with Chromium 156 and FFmpeg. Used the execution block at `0db4695f022c7a79010bc6e972da049347657f89:brief.md`, lines 4073–4132.

**Asked for.** Verify F5–F7 and F11, audit one coherent W1 change and two alternatives, prepare the bilingual oral guide and review a complete local trial capture. Học authorized the dedicated environment and a three-document commit, push and Draft PR once A had evidence.

**Kept.** Preserved PA3 edits, final, shared files, dependencies, tracked distribution, Vite config, assertions and product code. Checked #45 and Actions run 74. Used the approved worktree after fetch and fast-forward verification. The initial elevated helper request was denied before launch. Học approved normal execution in this unrestricted session. The PA3 helper matched. Two official attach calls reported success, but the chat cwd stayed on PA3. Worktree sync returned exit 1 with “Chat cwd differs from requested cwd”. Học explicitly approved this cwd exception. Rechecked the linked Git directory, shared common directory, branch and SHA with Git and --git-only. Sync still returned 1 after branch creation. No internal database edits.

**Changed.** Added the verification report and appended these two registers. The first login selector assumed an explicit submit type and one Executive session needed a fresh sign-in. Corrected the local driver and waited for navigation. A missing statement separator prevented one local script from running. Reran it after correction. Foundation, format, lint, 72 server tests, 14 client/mock tests and the scoped build passed. Both suites had zero failures, skips, cancellations or todos. Each of R2, R3, R4, R8, S1, S4 and S5 passed independently. Confirmed the actual conflict, refusal, repair, lock, assessment, result release and notices. Repeated the capture to keep demo controls in view. The report records timing and the local review method.

**Rejected.** Excluded Direct Seed as a substitute for campaign creation. Excluded the claim that the screening coding start proves pre-message timing, since the continuation already appears in `b49ffa9d`. Chose the reviewed PA3 repair and retained integration repairs separately with their authors and limits. No product defect triggered RED/GREEN. No claim of team alignment, cross-review, final video, release or merge.

## Issue #47 · Checkpoint B · PR #53 cross-review

**Tool.** Codex, code-review skill with separate read-only Standards and Spec workers, Git, GitHub connector and CLI. CLI authenticated as KoKoNutKing. Applied #47 Checkpoint B at the pinned brief revision.

**Asked for.** Review Phúc's Draft PR, post cross-review and reconcile W1 while keeping #52 Draft. Học supplied Phúc's handoff and review link. Actual messages are appended in Học's prompt register.

**Kept.** #52 at dc2b0fd and #53 at b18cfa719d969d1ed213145760805b8614fc1f2a remained Draft. No product, test, contract, mock or tracked build changes. Reidentified the worktree and common Git directory. The helper again returned exit 1 because the stored chat cwd remains PA3. Used the approved session exception and fetched Phúc's branch without switching.

**Changed.** Posted [COMMENT review 6321008742](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#pullrequestreview-6321008742) at b18cfa7 after rechecking head before posting. Standards had zero findings. Spec had two P2 findings: add Check and apply after Resolve in the runbook, and record the missing Unassigned/+ Assign Slot browser path. Verified Save is disabled while editorDirty. Both head CI runs (49136312651, 49136316301) passed verify and marking. Read logs showing 72 server and 14 client/mock passes. Recomputed W1 diffs and root log mapping. Checked the historical marking failure and unchanged storage assertions. Accepted Phúc's W1.5 mapping, corrected C4 ownership and linked server confirmation checks in the local oral guide. Recorded a real human-operated screen recording as the #49 plan.

**Rejected.** Did not claim a replay of Phúc's local browser or cold-start timer. Discarded a preliminary concern about independent confirmation controls after reading confirmation.test.js, which tests the gates separately. Green CI does not prove the missing UI path. Huy's W1.2 response on #52 remains pending. The first review pass left these changes local pending approval.

### 14 December 2026 · #47 Checkpoint B follow-up

**Tool.** Codex, Git and GitHub CLI. [Request](../ai-prompts/hoc.md#issue-47--checkpoint-b-publication-follow-up--14-december-2026).

**Asked for.** Recheck the reviews, commit and push the documentation, and contact teammates if needed.

**Kept.** Verified that #52 was still Draft at dc2b0fd and #53 remained at the reviewed b18cfa7. The worktree helper again rejected the stored PA3 cwd with exit 1. Used the session exception and verified the Git paths directly.

**Changed.** Updated the W1 selection paragraph to reflect Phúc's confirmed W1.5 mapping and linked Huy's pinned #51 dossier. Học authorized publishing the three evidence files on the existing branch.

**Rejected.** No duplicate PR or claim that Huy had confirmed W1.2 on #52. The two review findings on #53 still awaited a response when checked.

### Issue #47 · Checkpoint C · 14 December 2026

**Tool.** Codex, Git and GitHub CLI. [Requests and approval](../ai-prompts/hoc.md#issue-47--checkpoint-c--14-december-2026).

**Asked for.** Draft messages, recheck Phúc’s corrections, finish W1 and hand the updated #52 head to Huy after green CI.

**Kept.** Compared the scheduling guards and reason text with Phúc’s browser record. Verified both CI runs on be29194. Rechecked the five-file repair (+217/−42), empty Applications merge diff and ten-line B1 prompt addition. The metadata helper returned exit 1 for the stored cwd mismatch. Used the approved exception and verified the linked checkout with --git-only.

**Changed.** Posted review 6325042585 on #53 resolving both P2 findings. Recorded Huy’s confirmation 7684910085 and Phúc’s review 6320943022 on #52. Selected A for all five W1 rows and retained B and C as alternatives.

**Rejected.** No claim of independently replaying Phúc’s session, no change to #53 status, and no claim of integration or final video completion. Ready and handoff depend on CI for the new head.

### Unmerged review fixes · 24 December 2026

**Tool.** Claude Code, Git, Vite, Node.js and Chrome through playwright-core. [Requests](../ai-prompts/hoc.md#unmerged-review-fixes--24-december-2026).

**Asked for.** Find what remained of Học's work, then move the uncommitted 26 November fixes for C7 and C11 onto current `main`.

**Kept.** The fixes had stayed uncommitted in the `pa3/hoc-applications` working tree when PR #4 merged at `ecb1040`. That tree is unchanged. No server, test, contract, mock, dependency or `client/dist/` changes. The redesigned layout from PR #56 stays in place.

**Changed.** The `ReviewDetail.jsx` patch applied directly. `ReviewPage.jsx`, `ResultsPage.jsx` and `results.css` were adapted by hand to the redesign.

- After a screening publication, only the fields edited in this tab stay in the draft. A private note saved by another Executive is no longer overwritten.
- An assessment that arrives while Absent is selected but unsaved now shows **Discard Absent outcome**. Before, the outcome field disappeared and the leftover choice blocked publication.
- A final decision changed and then changed back no longer returns as a pending edit after a stale release.
- Pagination moves focus to the Applications heading. An invalid position filter marks its field and shows the server message there.

**Rejected.** The November CSS and conflict markup were not copied, because the redesign has its own Callout component and button sizes. The first browser run failed in the Absent scenario on both builds. The script had signed in the wrong Interviewer for A02 and got 403. The script was corrected and every scenario rerun.

**Checks.** Five Chrome scenarios ran on builds of `f232c4e` and of this change, each against a fresh mock. All five defects appeared on `f232c4e` and none on this change. The Absent scenario continued through publication and gave Student A one notice each for A01 and A02. That page had no horizontal overflow at 360, 768 and 1280 px. The Vite build, 14 of 14 client and mock tests and `checks/pa4-foundation.mjs` passed. Server tests, the contract checker and Express with PostgreSQL were not run. No automated regression test was added. Huy still needs to rebuild `client/dist/`.
