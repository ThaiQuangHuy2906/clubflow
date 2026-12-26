# ClubFlow — Team prompt library and actual-prompt register

**Active milestone** · [PA4 execution brief and actual requests](#pa4-execution-brief) · 7 December 2026, 22:00 (Vietnam time)
**Historical material below** · CSC13008 · Web Application Development · 24KTPM1 · PA3 deadline 30 November 2026, 22:00 (Vietnam time)
**Maintainer and sole merger** · Thái Quang Huy (24127177)

## A. Implementation prompt library

**Example invocation** · `Execute A1 from brief.md on pa3/hoc-applications.`

Select a task to copy its invocation and check its starting condition. To read the full prompt, open this file in the editor and enter the first source line in **Go to Line** (Ctrl+G). Record the actual message, task ID and source revision in the owner's evidence files. [Actual prompts sent](#b-actual-prompts-sent) · [Team plan](PA3_PLAN.md)

| Phase                   | Owner                  | Task index                                                                                                                                                              |
| ----------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared baseline         | Thái Quang Huy        | [T1 · API contract](#t1) · [T2 · Mock and contract verification](#t2) · [T3 · Shared React scaffold](#t3)                                                             |
| Campaign                | Thái Quang Huy        | [H1 · Public campaign](#h1) · [H2 · Authentication and role navigation](#h2) · [H3 · Campaign management](#h3) · [H4 · Interview configuration](#h4)                 |
| Applications            | Lê Nguyễn Quốc Học | [A1 · Applicant submission](#a1) · [A2 · My applications](#a2) · [A3 · Executive application review](#a3) · [A4 · Final decisions and notifications](#a4)            |
| Scheduling              | Trần Hoàng Phúc     | [S1 · Draft schedule generation](#s1) · [S2 · Schedule editing and conflict resolution](#s2) · [S3 · Schedule confirmation](#s3) · [S4 · Interviewer workspace](#s4) |
| Integration and release | Thái Quang Huy        | [I1 · PR review and integration](#i1) · [I2 · Final QA and packaging](#i2)                                                                                             |

### Shared baseline · Thái Quang Huy

24127177 · `main` · Completed on 23 November 2026. [T1 invocation](#t1-invocation) · [T2 messages](#t2-messages) · [T3 messages](#t3-messages)

#### T1

**API contract.** Start after Huy reviews and commits R0.

`Execute T1 from brief.md on main.` · Source lines 740–749

#### T2

**Mock and contract verification.** Start from the reviewed contract commit.

`Execute T2 from brief.md on main.` · Source lines 751–760

#### T3

**Shared React scaffold.** Start after the separate contract and mock commits and a successful full checker run.

`Execute T3 from brief.md on main.` · Source lines 762–770

### Campaign · Thái Quang Huy

24127177 · `pa3/huy-campaign`

#### H1

**Public campaign.** Start from the verified shared baseline.

`Execute H1 from brief.md on pa3/huy-campaign.` · Source lines 772–780

#### H2

**Authentication and role navigation.** Verify the working shared session after H1.

`Execute H2 from brief.md on pa3/huy-campaign.` · Source lines 782–790

#### H3

**Campaign management.** After H2, exercise the pristine creation scenario.

`Execute H3 from brief.md on pa3/huy-campaign.` · Source lines 792–800

#### H4

**Interview configuration.** After H3, connect the saved setup to scheduling.

`Execute H4 from brief.md on pa3/huy-campaign.` · Source lines 802–810

### Applications · Lê Nguyễn Quốc Học

24127044 · `pa3/hoc-applications`

#### A1

**Applicant submission.** Start from the verified baseline with an Applicant-authorized source for club slots.

`Execute A1 from brief.md on pa3/hoc-applications.` · Source lines 812–820

#### A2

**My applications.** After A1, check the two applications owned by Student A.

`Execute A2 from brief.md on pa3/hoc-applications.` · Source lines 822–830

#### A3

**Executive application review.** After A2, review and screen each application independently.

`Execute A3 from brief.md on pa3/hoc-applications.` · Source lines 832–840

#### A4

**Final decisions and notifications.** After A3, publish each decision and verify its notification.

`Execute A4 from brief.md on pa3/hoc-applications.` · Source lines 842–850

### Scheduling · Trần Hoàng Phúc

24127505 · `pa3/phuc-scheduling`

#### S1

**Draft schedule generation.** Start from the verified baseline and the C4 setup contract.

`Execute S1 from brief.md on pa3/phuc-scheduling.` · Source lines 852–860

#### S2

**Schedule editing and conflict resolution.** After S1, distinguish draft edits from the saved schedule.

`Execute S2 from brief.md on pa3/phuc-scheduling.` · Source lines 862–870

#### S3

**Schedule confirmation.** After S2, exercise the four independent confirmation gates.

`Execute S3 from brief.md on pa3/phuc-scheduling.` · Source lines 872–880

#### S4

**Interviewer workspace.** After S3, verify assignment, CV access and assessment eligibility.

`Execute S4 from brief.md on pa3/phuc-scheduling.` · Source lines 882–890

### Integration and release · Thái Quang Huy

24127177 · `main`

#### I1

**PR review and integration.** Inspect the exact baseline and PR heads. Consolidate evidence on integrated main after Huy merges.

`Execute I1 from brief.md on main.` · Source lines 892–901

#### I2

**Final QA and packaging.** Start on clean main after I1 and all three verified merges. Archive creation requires separate authorization.

`Execute I2 from brief.md on main.` · Source lines 903–916

## B. Actual prompts sent

Huy submitted Task 0 and R0 on 23 November 2026. Expand either record for the original wording. The R0 follow-up and the T1–T3 messages follow in order.

<details>
<summary>Task 0 · Planning and team setup (as displayed in chat)</summary>

```text
# ClubFlow PA3 — Task 0: Planning & Team Setup

You are the technical architect and planning assistant for our ClubFlow PA3 project.

**Repository:** https://github.com/ThaiQuangHuy2906/clubflow

**Scope: PLANNING ONLY. Do not implement application code yet.**

Your objective is to produce a concise, rubric-compliant development plan that allows three team members to work independently on separate Git branches, with Huy responsible for architecture, code review, integration, merging, and final QA.

Prioritize correctness, simplicity, clear file ownership, minimal merge conflicts, and minimal documentation overhead.

## 1. Inspect the official requirements and existing repository

Read these four supplied files from the local workspace:

- `course-materials/PA3-rubric-react-front-end.pdf`
- `course-materials/ClubFlow-final-project-brief.pdf`
- `course-materials/contract-check-README.md`
- `tools/contract-check.mjs`

If filenames differ, locate the corresponding files before proceeding.

The PA3 rubric is authoritative for PA3 grading and deliverables. The final project brief defines the business flow, scope, and Fix these requirements. The contract-check documentation and script define the automated API contract verification behavior.

Do not modify these supplied files.

If any file is missing or cannot be read, report the limitation explicitly. Do not invent requirements or claim to have inspected inaccessible content.

Inspect the existing PA2 repository, especially:

- `index.html`, `review.html`, `schedule.html`
- Existing CSS files and shared design patterns
- `PROTOTYPE.md`
- `AGENTS.md`
- `brief.md`
- `AI-LOG.md`
- Current Git structure and history

Identify which PA2 designs and styles can be reused when migrating to React.

Preserve the existing PA2 Git history. Avoid unnecessarily reading or duplicating large historical documents.

## 2. Team responsibilities and branch ownership

The team has three members, unchanged from PA2.

### Huy — Thái Quang Huy (24127177)

- Team leader and technical architect.
- Owns shared infrastructure, authentication, and C1–C4.
- Reviews and integrates all pull requests.
- Performs final integration testing, QA, and submission preparation.
- Is the only person authorized to merge into `main`.

Branch: `pa3/huy-campaign`

Feature folder:
`client/src/features/campaign/**`

### Học — Lê Nguyễn Quốc Học (24127044)

- Owns C5–C7 and C11.
- Applicant submission and application tracking.
- Executive application review.
- Executive final decisions and result publishing.
- Applicant results and notifications.

Branch: `pa3/hoc-applications`

Feature folder:
`client/src/features/applications/**`

### Phúc — Trần Hoàng Phúc (24127505)

- Owns C8–C10.
- Schedule generation, editing, conflict resolution, and confirmation.
- Interviewer dashboard, assigned CV access, and assessments.

Branch: `pa3/phuc-scheduling`

Feature folder:
`client/src/features/scheduling/**`

### Shared ownership

Huy controls shared infrastructure, including:

- React Router configuration and route guards
- Authentication context and session handling
- Shared API client and API conventions
- Shared layouts and reusable UI components
- Global styles and design tokens
- Vite configuration and dependencies
- `docs/api/**`
- `mock/**`

Each member should primarily modify files inside their assigned feature folder.

Feature-specific components and styles belong inside that feature folder unless explicitly approved as shared.

No member may modify another member's feature, shared infrastructure, API contract, or mock server without approval.

Design the architecture to minimize shared-file edits during parallel development.

## 3. Architecture and contract-first workflow

Plan a simple React application using:

- React + Vite under `client/`
- React Router
- Shared authentication context and hook
- Role-based routes and navigation
- One shared API request layer
- Relative `/api` requests only
- Vite `server.proxy` and `preview.proxy`
- Plain CSS or one approved CSS framework
- Reusable components only where useful

Avoid unnecessary dependencies, abstractions, configuration, and directories.

### Mandatory implementation order

The plan must follow this sequence:

1. All three members review the proposed API design.
2. Write `docs/api/` and commit the contract before implementing code that uses it.
3. Implement `mock/server.mjs` and `mock/data/` using Node.js built-in modules only, then commit the mock separately.
4. Prepare the required Demo accounts table in `FRONTEND.md`.
5. Run the supplied contract checker against a freshly started mock and inspect all FAIL and NOTE output.
6. Create the React/Vite shared scaffold, including the router, authentication, API client, common layouts, and feature entry-point placeholders.
7. Commit the scaffold separately and verify that its production build succeeds.
8. Create the three feature branches from the same approved `main` commit.
9. Implement the assigned features independently.
10. Huy reviews PRs, merges approved changes, and performs integration QA.

**Do not create the three feature branches before the shared baseline is ready.**

### Contract requirements

Plan an API contract that includes:

- `docs/api/README.md` with base path, authentication, consistent error shape, status codes, and complete endpoint table.
- Resource-specific contract files documenting roles, parameters, request field types, required fields, limits, success responses, and applicable errors.
- At least one runnable request/response example per endpoint.
- Correct example execution order, accounting for state changes.
- `Authorization: Bearer {{token:<name>}}` where required, with names matching the Demo accounts table in `FRONTEND.md`.
- A `## Changes` section for approved changes after frontend implementation begins.

The checker must have zero FAIL results. Review NOTE output for inaccurate examples.

Plan a clear location for recording later approved mock changes without creating unnecessary Markdown files.

### Mock requirements

The mock must:

- Run with `node mock/server.mjs`, without npm dependencies.
- Use port 3001 by default, configurable through `PORT`.
- Load deterministic seed data from `mock/data/`.
- Keep changes in memory and reset on restart.
- Implement `normal`, `slow`, `error`, and `empty` modes exactly as the rubric specifies.
- Provide tokens that remain valid across mock restarts.
- Respect role-specific access.
- Match the documented endpoint responses.
- Log method, path, and status for each request.
- Support every required flow state.

The frontend must never depend on undocumented API behavior.

PA4 must be able to replace the mock with Express without changing frontend API calls.

## 4. Plan all C1–C11 steps

Ensure every required step has a clear owner, route, API dependency, and acceptance criteria.

Cover:

- C1: Public campaign and sign-in requirement to apply.
- C2: Demo sign-in, role-specific home, sign-out.
- C3: Campaign draft, preview, dynamic position rows, validation, publication.
- C4: Interviewer assignments, availability, rooms, and slot duration.
- C5: Application submission, PDF <= 5 MB, motivation <= 300 words, availability, duplicate and closed-campaign handling.
- C6: Applicant's own applications, statuses, confirmed schedule, and results.
- C7: Application review, statistics, search, filter, sort, pagination, CSV export, readable drawer, notes, independent decisions.
- C8: Draft scheduling, Proposed/Unassigned/Conflict states, editing, resolution, saving, export.
- C9: Validated schedule confirmation, blocked conflicts/unassigned applications, read-only confirmed state.
- C10: Interviewer's assigned interviews, permitted CV access, one assessment per interview.
- C11: Executive Pass/Fail decisions, publication, applicant result viewing, and in-app notifications.

Preserve the official Student A example:

- A01: Content application.
- A02: Communications application.
- Both belong to the same applicant.
- They must remain independent throughout screening, scheduling, assessment, and final decisions.
- Their interviews must not overlap.

Use one coherent campaign timeline.

Explicitly resolve the demo lifecycle problem:

- Applications can be submitted while the campaign is open.
- Schedule confirmation is allowed only after applications close and all required conditions are met.
- The workflow must remain testable and deterministic.
- Do not bypass business validation merely to make the demo work.

Respect the brief's one-club, one-active-campaign, and one-interview-date scope.

Identify genuine product-owner decisions that require verification. Do not invent decisions or citations. Plan to document any relied-upon product-owner answers with links in `FRONTEND.md`.

## 5. Prevent integration and merge conflicts

Design the shared scaffold before splitting branches.

Define:

1. Exact browser routes and role permissions.
2. Feature entry-point exports.
3. Authentication context and hook interface.
4. Shared API client interface.
5. API response and error conventions.
6. Shared loading, error/retry, and empty-state conventions.
7. Feature-specific component and CSS conventions.
8. Ownership of cross-feature actions.
9. A process for requesting new endpoints, routes, shared components, or dependencies.

All required routes should be registered in the shared scaffold before branching.

Each feature developer should be able to implement their screens inside their assigned folder without editing the central router.

Missing shared functionality must be proposed to Huy, approved, and integrated into the shared baseline before teammates depend on it.

Cross-feature workflows must use the shared contract and API state, not direct imports of another member's internal components or hardcoded business data.

## 6. Minimal documentation

Create **only one new planning Markdown file**:

`PA3_PLAN.md`

It must be the single source of truth for project coordination, containing:

1. Concise architecture and PA2 migration strategy.
2. Proposed folder structure and shared interfaces.
3. C1–C11 ownership and task matrix.
4. Exact file ownership boundaries.
5. Dependencies and acceptance criteria.
6. Contract-first implementation phases.
7. Git branch and PR workflow.
8. Integration and QA checklist.
9. Internal milestones and deadlines.
10. Key risks and unresolved decisions.

Use compact tables, checklists, and actionable tasks. Do not reproduce the entire rubric.

### Update `AGENTS.md`

Replace outdated PA2 static-prototype instructions with concise PA3-wide assistant rules.

Include:

- Respect feature and shared-file ownership.
- Treat `docs/api/` as the API source of truth.
- Never invent undocumented endpoints.
- Stop and report a missing endpoint rather than silently adding one.
- Never change `docs/api/` or `mock/` during feature implementation without explicit authorization.
- Use relative `/api` paths only.
- Do not hardcode API-owned business data.
- Implement loading, error/retry, and empty states.
- Follow the agreed router, auth, API, and CSS conventions.
- Do not add dependencies without approval.
- Preserve semantic HTML, accessibility, and responsive behavior.
- Do not fabricate tests, AI logs, Git history, or review evidence.
- Review actual changes and tests before reporting completion.

Keep `AGENTS.md` short. Reference `PA3_PLAN.md` for detailed responsibilities instead of copying it.

### Update `brief.md`

The PA3 rubric requires `brief.md` to contain the instructions actually given to the assistant, not a retrospective summary.

Replace the PA2 brief with the actual PA3 task instructions supplied so far, beginning with this planning prompt, preserving their wording and order.

Do not invent previous prompts or claim future prompts have already been given.

If the exact original prompt cannot be recovered, state this limitation rather than reconstructing it as a supposed verbatim record.

The PA2 version must remain available through Git history.

Plan to append future real implementation prompts in order.

### Update `AI-LOG.md`

Preserve every existing PA2 entry.

Add a `## PA#3` heading and a truthful entry for this planning task.

Each PA3 task entry should identify:

- Tool and actual request.
- Changed: what the assistant actually changed.
- Checks: what was actually inspected or tested.
- Rejected: changes rejected, if any, and why.
- Corrective instructions, if applicable.

For the full milestone, aim to document at least two genuine assistant mistakes or rejected changes, including the check that detected each and the corrective prompt. Never manufacture mistakes to satisfy the rubric.

Do not claim Huy reviewed or approved this task before he actually does.

### Documentation restrictions

Do not create separate:

- `ARCHITECTURE.md`
- `OWNERSHIP.md`
- `TASKS.md`
- `QA_CHECKLIST.md`
- `WORKFLOW.md`
- Additional summary or planning files

Do not create `FRONTEND.md`, `SELF_ASSESSMENT_REPORT.md`, or `docs/api/*.md` during this planning-only task.

Plan their creation at the appropriate later stages.

Keep all required submission documentation in English.

## 7. Git workflow and quality control

Plan a simple, reviewable Git workflow.

Require:

- Preservation of PA2 commit history.
- Contract committed before mock and frontend API usage.
- Separate meaningful contract, mock, and scaffold commits.
- A clean Git checkpoint before each assistant implementation request.
- Meaningful commits for each step or coherent group of steps.
- Each member using their own Git name and email.
- Development on separate feature branches.
- No direct feature pushes to `main`.
- Huy as the sole reviewer and merger.
- PR review before integration.
- Review of `git diff -- docs/api mock` after assistant implementation tasks.
- Approved contract/mock changes documented in the appropriate `## Changes` section.
- No fabricated or retrospectively reconstructed commit history.

Include practical commands and procedures for:

1. Creating the three branches from the shared baseline.
2. Committing and pushing feature work.
3. Updating a branch from `main`.
4. Opening and reviewing PRs.
5. Handling shared changes and merge conflicts.
6. Merging approved work.
7. Running post-merge integration checks.

Avoid unnecessarily complicated Git workflows for this three-person team.

## 8. QA and grading requirements

Include a concise QA checklist mapped to the rubric.

Plan to verify:

### Main flow and access

- Every C1–C11 step through the app's own links and buttons.
- Correct role-based home screens and access restrictions.
- At least four demo accounts: `exec`, `studentA`, `int-content`, `int-comms`.
- A01 and A02 remaining independent.
- Sign-in redirect back to the originally requested protected route.
- Sign-out clearing authentication state.
- Direct navigation and refresh for every documented route.
- A not-found screen for unknown routes.
- Informative states for routes requiring a later workflow stage.

### API and forms

- All displayed main-flow business data loaded from the API.
- Correct shared state updates without page reloads.
- Loading states under `slow`.
- Retry behavior under `error`.
- Empty lists and zero counts under `empty`.
- No unnecessary repeated requests while loading.
- Debounced or cancellable API-backed search where relevant.
- Field-level validation and API 400 error mapping.
- Preservation of form values after errors.
- Prevention of double submission.
- PDF, motivation, duplicate application, and campaign deadline constraints.

### Scheduling and results

- Valid real conflicts involving applicants, interviewers, or rooms.
- Unassigned applications with understandable reasons.
- Confirmation blocked until all required conditions are satisfied.
- Read-only confirmed campaign/schedule behavior.
- Interviewers accessing only their assigned applications and CVs.
- Applicants accessing only their own applications and results.
- Internal screening notes hidden from Applicants and Interviewers.
- Final Pass/Fail results and in-app notifications.

### UI quality

- Responsive behavior at 360, 768, and 1280 px.
- No unwanted horizontal page scrolling.
- Readable application list and review drawer.
- Buttons and standalone links meeting mobile target-size requirements.
- Semantic landmarks, one `<h1>` per screen, appropriate heading hierarchy, and visible input labels.
- Zero W3C validation errors on rendered main-screen HTML.
- No Fix these issues from the official brief.

### Build and submission

- `npm run build` succeeds.
- `client/dist/` reflects the final code.
- `npx vite preview` works with the mock through `preview.proxy`.
- The production build works without external runtime network dependencies.
- All four mock modes are checked.
- Contract checker runs against a freshly started mock and reports zero FAIL.
- `FRONTEND.md` contains the required team, run instructions, demo accounts, routes, product-owner decisions, libraries, and Not done sections.
- `AI-LOG.md`, `brief.md`, `AGENTS.md`, and `SELF_ASSESSMENT_REPORT.md` satisfy the rubric.
- Git history supports the claimed implementation process.
- The submission ZIP includes `.git/` and `client/dist/`, excludes all `node_modules/`, and contains the repository folder itself.
- The self-assessment uses evidence for every criterion, and the ZIP filename matches its total.

## 9. Timeline

Final deadline:

**Monday, November 30, 2026, 22:00 — Asia/Ho_Chi_Minh.**

Propose the following internal schedule, adjusting only if a dependency requires it:

- November 23: Planning and architecture approval.
- November 24: API contract, mock, and contract verification.
- November 25: Shared React scaffold, baseline verification, and branch creation.
- November 26–28: Independent feature implementation.
- November 28 evening: Feature-completion target.
- November 29: Integration, end-to-end tests, and fixes.
- November 30: Final QA, build, documentation, ZIP verification, and submission.

Reserve November 29–30 primarily for integration and finalization, not initial feature implementation.

## 10. Strict execution boundaries

For this task, you may only create or modify these four Markdown files:

- `PA3_PLAN.md`
- `AGENTS.md`
- `brief.md`
- `AI-LOG.md`

Do not:

- Implement React application code.
- Create API contracts or mock server code.
- Create feature folders or placeholder pages yet.
- Install dependencies.
- Change package or Vite configuration.
- Modify existing PA2 HTML/CSS.
- Modify official reference materials or the checker.
- Create Git branches.
- Commit, push, merge, or open pull requests.
- Create additional Markdown documents.

This is a planning task, not the implementation phase.

Preserve unrelated pre-existing workspace changes. Do not overwrite them.

### Final self-check

Before responding, inspect the actual workspace diff and verify:

- Only the four authorized Markdown files were changed by this task.
- Every C1–C11 step has a responsible owner.
- Feature file boundaries are clear.
- Shared interfaces are planned sufficiently for independent implementation.
- API contract and mock precede frontend integration in the plan.
- The mock lifecycle can support the required scenarios without violating business rules.
- Demo accounts, direct routes, all four mock modes, and contract verification are covered.
- No unsupported assumptions or invented decisions are presented as facts.
- AI logs and Git evidence remain truthful.

If an unresolved issue exists, record it briefly in `PA3_PLAN.md`. Do not create an additional file.

## 11. Final response

After completing the planning task, provide:

1. **Architecture:** Brief overview of the proposed structure.
2. **Ownership:** Compact matrix for Huy, Học, and Phúc.
3. **Changes:** Exact files created or modified.
4. **Risks:** Important unresolved dependencies or decisions.
5. **Review:** What Huy should verify before approval.
6. **Commit:** A suggested Git commit message (do not commit).
7. **Next task:** A concise suggested prompt for Task 1 — API Contract only.

Do not automatically start Task 1.

**Stop after planning. Huy must review and approve the plan before implementation begins.**
```

</details>

<details>
<summary>R0 · Planning corrections and team prompt library</summary>

```text
# ClubFlow PA3 — Execute R0 and install the complete team prompt library

I am Thái Quang Huy, team lead for ClubFlow, CSC13008. Work in my existing repository, preserving its PA2 Git history. The deadline is November 30, 2026 at 22:00 in Asia/Ho_Chi_Minh.

EXECUTE R0 ONLY IN THIS INTERACTION.

This message already contains the complete text of all 17 future tasks. The blocks between BEGIN PROPOSED LIBRARY and END PROPOSED LIBRARY are reference material for you to store in brief.md. Receiving them today authorizes only the R0 documentation work. It does not authorize T1, T2, T3, feature implementation, branch creation, commits, pushes, merges or packaging.

Do not ask me to paste the prompt package again. Do not assume you can see my ChatGPT Work conversation.

================================================================
R0 — TASK 0 CORRECTIONS AND PA3 EVIDENCE SETUP
================================================================

1. Owner and starting point

Owner: Thái Quang Huy, 24127177. Check that I have already selected main. Inspect HEAD, git status --short, staged changes, unstaged changes and untracked files. If another branch is selected, tell me which one and stop before editing. If the four Task 0 files contain uncommitted work, identify and preserve it. Do not reset, stash, discard, stage or commit anyone’s work.

Read the current PA3_PLAN.md, AGENTS.md, brief.md and AI-LOG.md. Inspect the six existing PA2 member files under docs/ai-prompts/ and docs/ai-logs/. Read the available course rubric, ClubFlow final brief, contract-check guide and checker source. Locate equivalent filenames if necessary. Treat the rubric as the grading authority, the final brief as the business authority and the checker code as the authority for automated examples. Record any source you genuinely cannot inspect.

2. Authorized R0 writes

You may edit only:
- PA3_PLAN.md
- AGENTS.md
- brief.md
- AI-LOG.md
- docs/ai-prompts/huy.md
- docs/ai-logs/huy.md

Read Học’s and Phúc’s existing records without editing them. They will append their own PA3 sections on their first tasks. Preserve all existing PA2 entries. Preserve the actual Task 0 prompt already recorded in brief.md verbatim, including its original Markdown escapes. This is a newly authorized documentation task. Keep the original four-file scope of Task 0 historically accurate.

3. Apply these planning corrections where the current documents still need them

- Give each member write access to their own feature folder and their own two evidence files. Huy owns shared infrastructure, contract, mock and root evidence. Only Huy performs merges into main.
- Huy: client/src/features/campaign/**, docs/ai-prompts/huy.md, docs/ai-logs/huy.md.
- Học: client/src/features/applications/**, docs/ai-prompts/hoc.md, docs/ai-logs/hoc.md.
- Phúc: client/src/features/scheduling/**, docs/ai-prompts/phuc.md, docs/ai-logs/phuc.md.
- Update the Git staging guidance so each member includes their own evidence files with their feature changes. Consolidate root evidence after the verified shared baseline and after approved feature merges. Avoid simultaneous edits to Huy’s evidence files on main and his campaign branch.
- In the T1 handoff, require an Applicant-authorized source of club slot IDs for C5 that agrees with C4/C8. Distinguish C8 edit/conflict preview from Save Changes. Require the server to recheck saved assignments and confirmation. Make adding and removing department and position rows explicit in C3.
- For checker endpoint tables, put literal routes before overlapping parameter routes of the same method. In particular, GET /api/applications/export must precede GET /api/applications/:id if both are adopted. The checker credits the first matching row.
- Keep the proposed two-run demo. Use the default seed for direct routes, A01/A02 and the other applicant’s A03. On a separate fresh run, allow one Executive-only start-from-creation action before business writes. Preserve the accounts and catalogues needed for setup, reset the creation IDs deterministically, and create A01 then A02 through real submissions. Sign-in and reads must not consume that opportunity. Advancing the server clock must preserve records, move forward only and never waive a business rule.
- Test the same-applicant overlap with A01/A02. Use a different applicant such as A03 to isolate room and interviewer overlaps. Test each of the four C9 refusal conditions while the other conditions are satisfied.
- T3 supplies working shared auth and all route exports before the split. H2 verifies C2 and completes campaign-owned navigation. A demonstrated shared defect goes through Huy’s shared-change process.
- Keep genuinely unresolved product-owner behavior open. Record a decision in FRONTEND.md later only if the team actually has the relevant source link. Do not invent an answer.

4. Install the complete prompt library

In root brief.md, preserve the existing actual Task 0 prompt. Add this actual R0 request and a clearly identifiable section titled “Proposed implementation prompts — NOT YET EXECUTED”.

Use the exact 17 task blocks supplied below. Keep their IDs, wording and order. Make each task easy to find by ID. You may add an index or headings outside the quoted source. The bounded library inside the verbatim R0 message can serve as the proposed library, so the same large package need not appear twice in brief.md.

A later user may say “Chạy T1 theo brief.md trên main” or “Execute A1 from brief.md”. That authorizes only the named task, subject to its branch and approval gates. At that time:
- Record the exact short message the user genuinely sent.
- Identify the task block actually loaded by task ID, brief.md path and the Git revision used.
- Preserve any genuine modifications or corrective follow-ups verbatim.
- Do not claim the user pasted the long task block a second time.
- If the user actually sends a modified long prompt, record that submitted version.

5. Record real evidence

In docs/ai-prompts/huy.md append a clearly separated PA3 entry for R0. Preserve this entire received message as one actual R0 submission with its embedded reference package. Record task ID, owner, tool, actual branch, date and send time only if known. Mark missing transcript evidence and request the original instead of reconstructing it.

In docs/ai-logs/huy.md append one R0 entry with Tool, Asked for, Kept, Changed, Rejected and checks actually performed. Identify any check that caught an error. If nothing was rejected, say so truthfully and name the checks. Link to the prompt record.

In root AI-LOG.md preserve the PA2 entries above ## PA#3. Preserve the existing Task 0 entry. Consolidate R0 once. The 17 proposed tasks receive no execution entries today.

At release, root brief.md must faithfully show the real messages and the instructions they referenced. Remove any redundant active draft index once it is no longer needed. Preserve the historical R0 message and its clearly labeled reference payload. Unknown send times or cross-branch ordering must remain explicitly unknown.

6. Verify and stop

Inspect all changed paths, staged and unstaged diffs, new files and git diff -- docs/api mock. Compare the original PA2 log portion and Task 0 prompt before and after. Verify that the six PA2 member files survive, only the authorized paths changed through R0, and brief.md contains exactly these 17 future IDs:

T1 T2 T3 H1 H2 H3 H4 A1 A2 A3 A4 S1 S2 S3 S4 I1 I2

Report changed files, actual checks, missing evidence, decisions for Huy and the suggested commit message “docs: align PA3 planning and install team prompt library”. Stop for my review. Do not implement PA3 code or take a Git write action.

======================== BEGIN PROPOSED LIBRARY ========================
STATUS OF ALL 17 BLOCKS AT INSTALLATION: NOT YET EXECUTED

-------------------- T1 — API CONTRACT --------------------

1. Owner — Thái Quang Huy. Write the English API contract for C1–C11.
2. Start — Use clean, already-selected main after Huy has reviewed and committed R0. Record HEAD. Read AGENTS.md, PA3_PLAN.md, official rubric, final brief, checker guide and checker source. Inspect existing contracts and shared interfaces.
3. Writes — Only docs/api/**, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Huy consolidates root evidence at checkpoints. Stop before mock or frontend implementation.
4. Implement — Write docs/api/README.md with /api, Bearer auth, one error shape, statuses and every endpoint’s method, path, allowed roles and resource file. Put overlapping literal routes first. Write one ordered file per resource. Specify caller, path/query, body types, required fields, limits, success and applicable field-level 400, 401, 403, 404, 409 and mode-induced 500. End every file including README with ## Changes. Document the date/what/why policy for later approved contract and mock changes.
   Trace public campaign, auth, draft/publication, setup catalogues, safe Applicant slots, multipart applications, duplicate existing ID, scoped list/detail/CV, statistics, filters, export, private notes, screening, schedule generation/edit/save/confirmation, interviewer eligibility/assessment, per-application decisions and notifications. Specify role projections, locking and the approved demo lifecycle. Preserve A01/A02 independence. Escalate unresolved policy.
5. Check — Give every endpoint a concrete http request followed by its http answer. Use a successful JSON POST login example with email/password. Use Authorization: Bearer {{token:<name>}} with the planned Demo accounts names. Use checker-supported sh curl -F for multipart. For PDF/CSV document status/headers with no example body and plan a separate content check. Trace README first, then files alphabetically, top to bottom, on one fresh normal process. Account for automatic sign-ins, writes, clock changes and deterministic IDs. The checker does not substitute arbitrary earlier response IDs. Compare table and examples in both directions. Report static checks as static.
6. Evidence — In docs/ai-prompts/huy.md record the exact invocation and real follow-ups, task/owner/tool/branch/date, known send times only, and the source revision of any invoked library block. Mark gaps and ask for originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect status, staged/unstaged diffs, new files and git diff -- docs/api mock. Report coverage, decisions and gaps. Suggest “docs: specify the ClubFlow PA3 API contract”. All three members review. Huy makes a separate contract commit before T2. Do not switch branches, commit, push or merge.

-------------------- T2 — MOCK SERVER AND CONTRACT VERIFICATION --------------------

1. Owner — Thái Quang Huy. Implement the approved contract mock.
2. Start — Use clean main after the reviewed T1 contract commit. Record HEAD. Read AGENTS.md, PA3_PLAN.md, the committed docs/api examples, checker/guide and existing shared interfaces.
3. Writes — Only mock/server.mjs, mock/data/**, the Demo accounts section of FRONTEND.md, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Use Node built-ins only. A contract amendment requires Huy’s separate approval and recorded change.
4. Implement — node mock/server.mjs, PORT default 3001, deterministic seeds, in-memory writes, reset on restart, one method/path/status line per request. Provide stable role-bound tokens that survive restart. Add the English Demo accounts table with Name in examples, Role, E-mail or User name, Password, including exec, studentA, int-content and int-comms.
   Implement normal about 150 ms, slow about 2 s, error as a shaped 500 for every request except sign-in, and empty as recursively empty lists with zero list-derived totals while singleton records still resolve. Enforce the approved roles, privacy projections, PDF/motivation limits, deadlines, schedule rules, confirmation locks, assigned completed-interview assessments and publication notifications. Serve readable authorized demo PDFs. Implement both approved demo stories with collision-free IDs, one-shot pristine creation and forward-only clock. Reads and logins must preserve pristine state.
5. Check — Before every full checker run restart the normal mock. From root run node tools/contract-check.mjs --base http://localhost:3001. Report actual examples, endpoint coverage, exit code and every FAIL/NOTE with disposition. Correct mock defects against the contract. Also exercise four modes, token reuse after restart, closed/duplicate submissions, all four C9 gates, locked writes, private records, early/duplicate assessment and repeated publication. Open the PDF and inspect CSV content, MIME and audience. Separate these results from checker output.
6. Evidence — Record exact T2 invocation/follow-ups and their source revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks, including failed runs.
7. Finish — Inspect status, staged/unstaged diffs and git diff -- docs/api mock. Report changed files, commands, results and open issues. Suggest “feat: implement and verify the stateful ClubFlow mock”. Huy makes the separate mock checkpoint. Do not switch branches, commit, push or merge.

-------------------- T3 — SHARED REACT/VITE SCAFFOLD --------------------

1. Owner — Thái Quang Huy. Deliver the shared baseline.
2. Start — Use clean main after separate contract/mock commits, working demo accounts and successful full T2 verification. Record HEAD. Read AGENTS.md, PA3_PLAN.md route/export matrix, approved docs/api and existing shared interfaces.
3. Writes — Agreed client/ Vite entry/config, packages and lockfile, shared src files, and the three feature index placeholders. Build output may be generated under client/dist/. Write docs/ai-prompts/huy.md and docs/ai-logs/huy.md. At this checkpoint Huy may consolidate actual T1–T3 in root brief.md and AI-LOG.md. Use the approved React/Vite/React Router/plain CSS stack.
4. Implement — Register every planned route, named export, role home, link, access-denied view, early-stage message and unknown-route fallback. Implement a working single e-mail/text input, password and submit sign-in. Restore the one session context before guards run. Preserve authorized local return paths including query/fragment, distinguish 401/403, and clear private state on sign-out. Implement the agreed auth hook and relative /api client with Bearer, JSON, FormData, authenticated PDF/CSV blobs, cancellation and field errors. Supply shared loading, Retry and empty components, semantic layouts, CSS conventions and both server.proxy and preview.proxy for /api to http://localhost:3001. Expose approved Executive demo controls in the agreed location. Leave complete feature flows to the owners.
5. Check — In client/ run npm ci, exercise npm run dev, run npm run build, then test that dist with npx vite preview. Check both proxies, all exports and routes, every demo login, protected return, wrong role, direct load, refresh, Back, sign-out and unknown path. Smoke-test data states and the shell at 360/768/1280. Identify placeholders honestly.
6. Evidence — Record exact T3 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Request originals for gaps. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/detected errors.
7. Finish — Inspect all diffs including staged work and git diff -- docs/api mock. Report actual shared exports, routes, commands and gaps. Suggest “feat: establish shared React routing and API baseline”. Huy commits, verifies that exact SHA and publishes it as the baseline. Do not create/switch branches, commit, push or merge.

-------------------- H1 — C1 PUBLIC CAMPAIGN --------------------

1. Owner — Thái Quang Huy.
2. Start — Verify clean pa3/huy-campaign starts at the approved baseline SHA. Read AGENTS.md, PA3_PLAN.md C1, approved docs/api and actual router/auth/API/UI exports.
3. Writes — Only client/src/features/campaign/**, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Huy handles root evidence at checkpoints. Keep existing dependencies. Report missing shared/contract support.
4. Implement — Fetch the published campaign through the shared relative /api client. Render description, dates, instructions, departments, positions, quotas, descriptions and requirements. Give the screen its own title. Link Apply to the selected protected position route so a Visitor signs in and returns there. Provide a useful unpublished/empty state and keep draft data private.
5. Check — Seeded and unpublished campaign, two position links, direct load, refresh, Back, Visitor-to-Applicant return, slow loading, error/Retry, empty state and semantic layout at 360/768/1280. Identify any C5 destination still represented by a placeholder.
6. Evidence — Append exact H1 invocation/follow-ups and invoked revision to docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect status, staged/unstaged diffs and git diff -- docs/api mock. Report paths, results and gaps. Suggest “feat: display published campaign and position links”. Do not switch branches, commit, push or merge.

-------------------- H2 — C2 AUTHENTICATION AND ROLE NAVIGATION --------------------

1. Owner — Thái Quang Huy.
2. Start — Use clean pa3/huy-campaign after reviewed H1. Read AGENTS.md, PA3_PLAN.md C2, approved auth contract and actual T3 auth/router/API interfaces. Exercise the baseline first.
3. Writes — Only client/src/features/campaign/**, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Route a demonstrated shared auth/router defect to Huy’s separate shared-change checkpoint. Root evidence is Huy-controlled. Keep existing dependencies.
4. Implement — Complete campaign-owned navigation using the existing single session context and API-issued identity. Verify sign-in/out, role homes, authorized protected return, forbidden-role behavior and session restoration. Use relative /api. Keep form labels, inline errors, retained input, pending-submit protection and responsive navigation. If T3 already implements a behavior correctly, retain and test it.
5. Check — Sign in as exec, studentA, int-content and int-comms. Test invalid credentials, protected deep link with query, refresh, Back, wrong role, invalid session, sign-out and account switch. Verify Bearer on authenticated requests and absence of prior-account data.
6. Evidence — Record exact H2 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect status, staged/unstaged diffs and git diff -- docs/api mock. Report verified behavior, changes and unresolved shared defects. Suggest “test: verify role sign-in and protected navigation”, adjusted if feature code changed. Do not switch branches, commit, push or merge.

-------------------- H3 — C3 CAMPAIGN MANAGEMENT --------------------

1. Owner — Thái Quang Huy.
2. Start — Use clean pa3/huy-campaign after reviewed H2. Read AGENTS.md, PA3_PLAN.md C3/lifecycle, approved docs/api and actual shared interfaces.
3. Writes — Only client/src/features/campaign/**, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Keep root evidence for Huy’s checkpoints. Use approved dependencies and report missing interfaces.
4. Implement — Build the Executive form for campaign name, host club, description, opening/closing dates, instructions and dynamic departments/positions with quotas, descriptions and requirements. Add/remove either row type without losing unrelated values/errors. Save as Draft, reopen persisted data, preview current form values and publish valid data via relative /api. Apply the appropriate draft/publication rules, map field errors, retain inputs and block duplicate submits. Respect the C9 lock and link to review for the same campaign.
5. Check — Use the approved pristine story. Test missing nested fields, impossible dates, row removal, save/reopen, preview and publish. Verify the public view reflects API state and publishing creates no applications. Check double-submit, loading/Retry/empty, read-only state and three widths.
6. Evidence — Record exact H3 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Label gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report files, scenario results and gaps. Suggest “feat: manage campaign drafts, preview and publication”. Do not switch branches, commit, push or merge.

-------------------- H4 — C4 INTERVIEW CONFIGURATION --------------------

1. Owner — Thái Quang Huy.
2. Start — Use clean pa3/huy-campaign after reviewed H3. Read AGENTS.md, PA3_PLAN.md C4/C8, approved docs/api and actual auth/API/UI/feature exports.
3. Writes — Only client/src/features/campaign/**, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Root evidence is Huy-controlled. Keep existing dependencies and report missing contract/shared support.
4. Implement — Build the Executive setup form from the documented relative /api catalogue. Assign interviewers to one or more positions, enter availability on the campaign’s one interview date, select existing rooms and set one common 15/20/30-minute duration. Save and reopen authoritative settings. Honor the approved behavior when duration changes and when the schedule is confirmed. Preserve labels, field errors, entered values, pending protection and loading/Retry/empty states.
5. Check — Multiple qualifications, invalid/valid availability, chosen rooms, each duration, save/reopen, role denial and confirmed lock. Read the resulting slot, room, position and interviewer IDs through C8’s documented operation. Test three widths and distinguish an API handoff from an integrated UI test.
6. Evidence — Record exact H4 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report changed files, handoff evidence and gaps. Suggest “feat: configure campaign interviewers, availability and rooms”. Do not switch branches, commit, push or merge.

-------------------- A1 — C5 APPLICANT SUBMISSION --------------------

1. Owner — Lê Nguyễn Quốc Học, 24127044.
2. Start — Verify clean pa3/hoc-applications starts at the approved baseline SHA. Read AGENTS.md, PA3_PLAN.md C5, approved docs/api and actual protected route, upload client, auth and UI interfaces.
3. Writes — Only client/src/features/applications/**, docs/ai-prompts/hoc.md and docs/ai-logs/hoc.md. Huy owns shared files and both root evidence files. Keep existing dependencies and report missing fields/operations.
4. Implement — Build the labeled form with student information, selected position, PDF CV, motivation and available club slots from the Applicant-authorized API. Before sending reject non-PDF, files over 5 MB and statements over 300 words. Use shared relative /api FormData with browser-generated boundary. Map field errors, retain valid input and prevent duplicate writes. A duplicate opens the existing returned application ID. A closed-campaign error keeps the populated form on screen.
5. Check — In pristine creation submit Content then Communications as Student A and verify separate A01/A02. Repeat a position and open its existing record. Test the exact size limit, one byte over, non-PDF, 300/301 words, unavailable slots, and an unused position whose form is opened before closure and submitted afterward. Check request count, role, data states and three widths.
6. Evidence — Record exact A1 invocation/follow-ups and invoked revision in docs/ai-prompts/hoc.md with owner/tool/branch/date and known times only. Label gaps and request originals. Link docs/ai-logs/hoc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report files, tested limits and gaps. Suggest “feat: submit validated per-position applications”. Do not switch branches, commit, push or merge.

-------------------- A2 — C6 MY APPLICATIONS --------------------

1. Owner — Lê Nguyễn Quốc Học.
2. Start — Use clean pa3/hoc-applications after reviewed A1. Read AGENTS.md, PA3_PLAN.md C6/C9/C11, approved docs/api role projections and actual auth/router/API/UI exports.
3. Writes — Only client/src/features/applications/**, docs/ai-prompts/hoc.md and docs/ai-logs/hoc.md. Huy owns shared files and root evidence. Keep dependencies and report missing interfaces.
4. Implement — Load the signed-in Applicant’s list and directly addressable detail via relative /api. Show one row per application, position and screening status. Show personal interview time/room only after confirmation and an individual result only after publication. Keep A01/A02 independent and internal notes private. Provide informative early, loading, Retry, empty, forbidden and missing states.
5. Check — As Student A open A01/A02 directly, refresh and use Back. Check denial for seeded A03. Exercise screening statuses, before/after confirmation and before/after publication. Verify a private sibling result stays hidden, empty counts are zero and layouts work at three widths. A4 owns publication and notifications.
6. Evidence — Record exact A2 invocation/follow-ups and invoked revision in docs/ai-prompts/hoc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/hoc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report paths, ownership/stage checks and gaps. Suggest “feat: show applicant-owned applications and confirmed schedules”. Do not switch branches, commit, push or merge.

-------------------- A3 — C7 EXECUTIVE APPLICATION REVIEW --------------------

1. Owner — Lê Nguyễn Quốc Học.
2. Start — Use clean pa3/hoc-applications after reviewed A2. Read AGENTS.md, PA3_PLAN.md C7/C8, approved review/list/CV/export contracts and actual shared exports.
3. Writes — Only client/src/features/applications/**, docs/ai-prompts/hoc.md and docs/ai-logs/hoc.md. Huy owns shared files and root evidence. Keep existing dependencies and report missing operations.
4. Implement — Show API-derived application and distinct-applicant statistics. Implement search/filter/sort/pagination and full filtered CSV export. Keep filter/page state when the drawer closes. Keep the list and drawer readable with the CV and motivation statement. Use authenticated relative /api downloads. Add private Executive notes and per-application Shortlist Candidate/Reject. Update from the authoritative response or one refetch. Link to C8 when the campaign has at least one shortlisted application. Respect the confirmed lock, field errors and pending writes.
5. Check — Counts across pages, debounced/cancelled search, preserved filters, actual CSV contents, readable CV, note privacy and independent screening of A01/A02. Check C8 eligibility, slow/error/Retry/empty modes, keyboard operation and drawer/list readability at all three widths.
6. Evidence — Record exact A3 invocation/follow-ups and invoked revision in docs/ai-prompts/hoc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/hoc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report paths, handoff, tests and gaps. Suggest “feat: review and screen individual campaign applications”. Do not switch branches, commit, push or merge.

-------------------- A4 — C11 FINAL DECISIONS AND NOTIFICATIONS --------------------

1. Owner — Lê Nguyễn Quốc Học.
2. Start — Use clean pa3/hoc-applications after reviewed A3. Read AGENTS.md, PA3_PLAN.md C6/C10/C11, approved docs/api, verified product decisions and actual shared interfaces.
3. Writes — Only client/src/features/applications/**, docs/ai-prompts/hoc.md and docs/ai-logs/hoc.md. Huy owns shared files and root evidence. Keep dependencies and report missing policy or operations.
4. Implement — Load eligible applications and authorized assessment information on the Executive results route. Save Pass/Fail per application through shared relative /api. Keep a saved decision private until explicitly published. Reuse A2’s Applicant list/detail for results and show the owner’s in-app notifications. Use server publication state so retries and double-clicks do not duplicate notifications. Preserve role guards, form errors, pending protection and loading/Retry/empty.
5. Check — Save different outcomes for A01/A02. Publish only A01, inspect both details and notifications, retry publication, then publish A02. Verify exactly one notification per publication and no cross-applicant disclosure. Test direct routes, refresh and three widths. Identify API-only checks pending C10 integration.
6. Evidence — Record exact A4 invocation/follow-ups and invoked revision in docs/ai-prompts/hoc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/hoc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report files, publication observations and gaps. Suggest “feat: publish per-application results and notifications”. Do not switch branches, commit, push or merge.

-------------------- S1 — C8 DRAFT SCHEDULE GENERATION --------------------

1. Owner — Trần Hoàng Phúc, 24127505.
2. Start — Verify clean pa3/phuc-scheduling starts at the approved baseline SHA. Read AGENTS.md, PA3_PLAN.md C4/C7/C8, approved docs/api and actual scheduling/auth/API/UI interfaces.
3. Writes — Only client/src/features/scheduling/**, docs/ai-prompts/phuc.md and docs/ai-logs/phuc.md. Huy owns shared files and root evidence. Keep dependencies and report missing operations.
4. Implement — Build the Executive generation form for the single interview date, time window and common 15/20/30-minute duration. Read actual C4 qualifications, availability and rooms through the shared relative /api client. Use the approved setup operation when duration changes. Generate a draft for shortlisted applications using the agreed first available slot/interviewer/room order. Render Proposed, Unassigned with reason and genuine Conflict naming the overlap. Show correct totals and export the represented schedule.
5. Check — No shortlisted records, valid generation, unavailable qualification/time/room and a real conflict created through the approved fixture or edit operation. Verify totals, exclusion of rejected applications and CSV contents. Test validation, double-submit, loading/Retry/empty and a locally scrollable table at three widths. S2 owns Edit/Resolve/Assign/Save.
6. Evidence — Record exact S1 invocation/follow-ups and invoked revision in docs/ai-prompts/phuc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/phuc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report files, observed states/export and gaps. Suggest “feat: generate and export shortlisted interview drafts”. Do not switch branches, commit, push or merge.

-------------------- S2 — C8 SCHEDULE EDITING AND CONFLICT RESOLUTION --------------------

1. Owner — Trần Hoàng Phúc.
2. Start — Use clean pa3/phuc-scheduling after reviewed S1. Read AGENTS.md, PA3_PLAN.md C8/demo scenarios, approved docs/api preview/save rules and actual shared/scheduling interfaces.
3. Writes — Only client/src/features/scheduling/**, docs/ai-prompts/phuc.md and docs/ai-logs/phuc.md. Huy owns shared files, contract, mock and root evidence. Keep dependencies and report missing support.
4. Implement — Add Edit, Resolve and + Assign Slot for the selected application. Use API-owned people, qualifications, availability, rooms, duration and window. Recheck after each edit through the approved preview design. Identify both affected interviews and the shared applicant, interviewer or room. Explain an unassignable row. Keep unsaved edits separate from Save Changes. Persist via the documented relative /api operation and display the server-revalidated draft. Preserve failed input, inline errors, pending protection and the confirmed lock.
5. Check — Put A01/A02 in the same interval with different qualified interviewers and rooms. Verify the applicant conflict on both, then move one to an adjacent nonoverlapping interval. Use A03 or another distinct applicant to isolate an interviewer collision and a room collision separately. Test unavailable combinations, repair, save/reopen, failed save, data states and three widths.
6. Evidence — Record exact S2 invocation/follow-ups and invoked revision in docs/ai-prompts/phuc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/phuc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report changed files, separate collision results and gaps. Suggest “feat: edit and resolve interview slot conflicts”. Do not switch branches, commit, push or merge.

-------------------- S3 — C9 SCHEDULE CONFIRMATION --------------------

1. Owner — Trần Hoàng Phúc.
2. Start — Use clean pa3/phuc-scheduling after reviewed S2. Read AGENTS.md, PA3_PLAN.md C9/lifecycle, approved confirmation/lock contract and actual shared interfaces.
3. Writes — Only client/src/features/scheduling/**, docs/ai-prompts/phuc.md and docs/ai-logs/phuc.md. Huy owns shared files and root evidence. Keep dependencies. Send cross-owner defects to Huy.
4. Implement — Summarize the saved draft and explain blockers. Confirmation requires applications closed, every application reviewed, one qualified available assignment for every shortlisted application and no applicant/interviewer/room conflict. Identify offending IDs where applicable. Use the server’s decision through relative /api. Handle unsaved edits and prevent double confirmation. Show Confirmed and disable assignment, editing and regeneration. Keep the confirmed schedule viewable while assessment and final decisions proceed separately.
5. Check — Isolate each of the four refusal conditions with the other three satisfied. Record the actual reason/IDs. Repair and save the draft, confirm, refresh and exercise the documented locked writes. Verify personal schedules become visible to the correct roles and confirmation publishes no result. Test loading/Retry/empty, accessible summary and three widths. Identify API-only cross-feature observations.
6. Evidence — Record exact S3 invocation/follow-ups and invoked revision in docs/ai-prompts/phuc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/phuc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report files, each gate, lock checks and gaps. Suggest “feat: enforce schedule confirmation and read-only state”. Do not switch branches, commit, push or merge.

-------------------- S4 — C10 INTERVIEWER WORKSPACE --------------------

1. Owner — Trần Hoàng Phúc.
2. Start — Use clean pa3/phuc-scheduling after reviewed S3. Read AGENTS.md, PA3_PLAN.md C10/C11, approved interview/CV/assessment contract, verified field decisions and actual shared exports.
3. Writes — Only client/src/features/scheduling/**, docs/ai-prompts/phuc.md and docs/ai-logs/phuc.md. Huy owns shared files and root evidence. Keep dependencies and report missing policy or operations.
4. Implement — Build the Interviewer home and direct interview detail using authenticated relative /api. Show only the signed-in interviewer’s confirmed assignments and authorized CVs. Provide an informative pre-confirmation state. Keep screening notes private. Offer the approved labeled assessment form for an assigned, completed interview. Map field errors, retain input, prevent double submit and show the recorded assessment.
5. Check — Use int-content and int-comms. Verify assigned list/detail/readable CV, denial for another interviewer’s ID/CV, early assessment refusal, success after that interview ends and duplicate refusal. Confirm the assessment attaches to the application C11 reads. Exercise refresh, Back, loading/Retry/empty and three widths.
6. Evidence — Record exact S4 invocation/follow-ups and invoked revision in docs/ai-prompts/phuc.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/phuc.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection.
7. Finish — Inspect staged/unstaged diffs and git diff -- docs/api mock. Report changed files, tested roles/eligibility and gaps. Suggest “feat: add assigned interviewer workspace and assessments”. Do not switch branches, commit, push or merge.

-------------------- I1 — PR REVIEW, INTEGRATION AND EVIDENCE CONSOLIDATION --------------------

1. Owner — Thái Quang Huy. Only Huy authorizes and performs merges into main.
2. Start — Read AGENTS.md, PA3_PLAN.md Git/handoffs, approved docs/api, actual shared exports and all member evidence. Verify the frozen baseline, branch ancestry, each exact PR head and current main. Use refs or checkouts already selected by Huy.
3. Writes — Review feature code read-only. On Huy’s integrated main write only brief.md, AI-LOG.md, docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Feature owners fix their own work. Integrate Huy’s campaign records before adding further Huy entries on main.
4. Review — Compare each PR with the baseline. Inspect ownership, dependency/shared changes, undocumented operations, contract/mock drift, hardcoded data, relative /api, auth/privacy, state behavior, forms and responsive semantics. Compare member records with actual diffs. Give each finding a revision, file, observed behavior and reproduction/check. Recheck the latest head after corrections. Prepare findings for Huy without posting or merging.
   After Huy performs a merge, verify its real SHA, build on updated main and test the available C1→C5, C4/C7→C8, C9→C6/C10 and C10→C11→Applicant handoffs. Repeat the complete flow after the last merge. Distinguish integrated UI evidence from branch/API-only checks.
5. Consolidate — At approved checkpoints append real invocations and genuine corrections to root brief.md. Under ## PA#3 in root AI-LOG.md maintain one factual entry per actual task. Link member records, preserve PA2, retain known conversation order and disclose uncertain cross-branch ordering. Verify approved contract/mock changes have dated ## Changes entries. Refer to library blocks precisely when the user invoked a task by ID.
6. Evidence — Record exact I1 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Label gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and actual checks/error detection. Update the same I1 task entry as real merges occur.
7. Finish — Inspect PR/merge diffs, status, staged/unstaged changes and git diff -- docs/api mock. Report reviewed SHAs, observed merges, findings, fixes and gaps. Suggest “docs: consolidate reviewed PA3 features and evidence”. Do not post reviews, switch branches, commit, push or merge on Huy’s behalf.

-------------------- I2 — FINAL QA, SELF-ASSESSMENT AND PACKAGING --------------------

1. Owner — Thái Quang Huy. Verify the actual release.
2. Start — Use clean main after I1 and all three verified merges. Record HEAD. Read AGENTS.md, PA3_PLAN.md release checks, official rubric/final brief, approved docs/api, checker/guide, actual interfaces, templates, existing SELF_ASSESSMENT_REPORT.md and member evidence.
3. Writes — Required English release documents FRONTEND.md, brief.md, AI-LOG.md, SELF_ASSESSMENT_REPORT.md, Huy’s docs/ai-prompts/huy.md and docs/ai-logs/huy.md, and generated client/dist/. Return source defects to their owners and verify the corrected revision. Add no dependencies or separate planning documents.
4. Verify the product — In client/ run npm ci, check npm run dev and run npm run build after the final source change. Serve that exact dist with npx vite preview and the mock through preview.proxy. Exercise the app with external runtime network blocked. Walk C1–C11 through the app’s own links/buttons using the four demo accounts, the direct seed and the pristine creation story.
   Check A01/A02 independence, duplicate and closed applications, private notes, filters, authorized readable CV and CSV, three genuine conflict types, four C9 blockers, read-only confirmation, completed assigned assessments, per-application publication and nonduplicated notifications. Exercise normal, slow, error and empty. Verify request counts/debounce, loading, same-tab Retry after a normal restart, nested empty lists, available singleton records and zero totals.
   Direct-open and refresh every documented route at 360/768/1280. Check stage-specific messages, unknown routes, role return/denial, Back, sign-out, linked field errors, retained input and double-submit. Verify standalone targets at least 44 px tall at 360, no page overflow, table-only scrolling, readable drawer/list, landmarks, titles, headings, labels and keyboard access. Check all eight Fix these items. Run W3C Nu on rendered HTML from the main screens and record real results.
   Restart the normal mock and run the full checker. Record examples, endpoint coverage, exit, FAIL and NOTE details. Separately check file contents, role access, contract coverage of browser requests and dated ## Changes. Inspect git log --graph --all and path history for contract before mock before consumers, step checkpoints and actual authorship.
5. Verify the submission — Complete FRONTEND.md sections Team, How to run it, Demo accounts, Routes, Product owner decisions, Libraries, Not done. Use concrete seeded route paths, roles, C-steps, endpoints and stage requirements. Cite actual product-owner links only.
   Reconcile root brief.md with actual messages and invoked task revisions. Preserve Task 0 and the historically labeled R0 package. Keep one factual AI log entry per actual PA3 task and preserve PA2 above it. Update the existing SELF_ASSESSMENT_REPORT.md with names/IDs, nine actual PA3 criteria and maxima 25/10/10/10/15/5/10/10/5, claimed marks and concrete evidence per row, total, “What I did not manage” and “What I would do differently”. Obtain the team’s real score decision.
   Only when Huy explicitly authorizes creating and inspecting the archive, package the repository folder itself outside the repository as 24127044-24127177-24127505_<actual-total>.zip. Include hidden .git/, final client/dist/, source, mock, contract, rules and required documents. Exclude every node_modules/. Inspect entries, extract separately, verify history and run the extracted build against the mock. Compare the filename total with the report. Leave submission to the designated student.
6. Evidence — Record exact I2 invocation/follow-ups and invoked revision in docs/ai-prompts/huy.md with owner/tool/branch/date and known times only. Mark gaps and request originals. Link docs/ai-logs/huy.md with Tool, Asked for, Kept, Changed, Rejected and real checks/detected errors. Consolidate I2 in root evidence. Put final archive checks performed after the document freeze in the release handoff.
7. Finish — Inspect status, final build revision, staged/unstaged diffs and git diff -- docs/api mock. Report observed QA results, evidence, score status, incomplete work and archive status. Suggest “chore: finalize verified PA3 build and submission evidence”. Do not switch branches, commit, push, merge or submit.

========================= END PROPOSED LIBRARY =========================

For this interaction, return to the R0 instructions at the top. Complete the documentation setup, verify that all 17 future task blocks are present, report the R0 diff and stop for Huy’s review.
```

</details>

### R0 follow-up — presentation of the team brief

[Member prompt record](docs/ai-prompts/huy.md#r0-follow-up) · [Member log](docs/ai-logs/huy.md#r0) · [Root log](AI-LOG.md)

```text
Đây là follow-up của R0 về cách trình bày `brief.md`. Hãy dùng `git log --follow -- brief.md` để tìm và đọc **bản thư viện prompt khởi đầu của PA2**, rồi lấy bố cục thực tế của bản đó làm mẫu cho PA3.

Viết phần hướng dẫn bằng tiếng Anh. Đặt tiêu đề, một ví dụ gọi task và mục lục đủ 17 task ở đầu file. Nhóm theo giai đoạn và người phụ trách để mỗi thành viên tìm được ngay prompt của mình. Đặt hai bản ghi Task 0 và R0 trong các mục có thể thu gọn bằng `<details>`. Giữ nguyên từng byte của hai bản ghi, kể cả dấu escape, và chỉ giữ một bản đầy đủ của gói 17 prompt trong `brief.md`.

Kiểm tra Markdown Preview, các liên kết và nội dung nguyên văn trước/sau. Ghi nhận tin nhắn này là follow-up thật của R0 theo `AGENTS.md`. Dừng ở diff để Huy duyệt trước khi commit hoặc chạy T1.
```

### Shared baseline messages

Thái Quang Huy (24127177) · Codex · `main` · 23 November 2026. Each invocation selected its task block in `brief.md`. All three checkpoints contained the library from commit `b5fec5597b164de0861e23dca5d3b4fb3c4c37fb`. Exact send times are unavailable.

#### T1 invocation

T1 was read at `143d852`, lines 740–749. [Member record](docs/ai-prompts/huy.md#t1) · [Contract checks](AI-LOG.md#t1-api-contract)

~~~~text
Chạy T1 theo brief.md trên main.
~~~~

#### T2 messages

T2 was read at `7e4570e`, lines 751–760. Huy invoked the task, requested a review, authorized repairs, then approved the local commit. [Member record](docs/ai-prompts/huy.md#t2) · [Mock checks](AI-LOG.md#t2-mock-server-and-contract-verification)

~~~~text
Chạy T2 theo brief.md trên main
~~~~

~~~~text
Rà soát lại kĩ càng, khắc khe, kĩ tính đi.
~~~~

~~~~text
Sửa các lỗi trong phạm vi T2, chạy lại kiểm tra rồi dừng ở staged diff
~~~~

~~~~text
Commit T2 trên main. Chưa push, chưa chạy T3.
~~~~

#### T3 messages

T3 was read at `90db813`, lines 762–770. Huy invoked the task, requested a review, authorized repairs, then approved the local commit. [Member record](docs/ai-prompts/huy.md#t3) · [Scaffold checks](AI-LOG.md#t3-shared-react-scaffold)

~~~~text
Chạy T3 theo brief.md trên main.
~~~~

~~~~text
Rà soát kĩ càng, khắc khe, kĩ tính đi
~~~~

~~~~text
Sửa các lỗi trong phạm vi T3, chạy lại kiểm tra rồi dừng ở staged diff
~~~~

~~~~text
Commit T3 trên main. Chưa push.
~~~~

### Campaign messages from PR #6

Thái Quang Huy (24127177) used Codex on `pa3/huy-campaign`. H1–H4 started on 24 November 2026. The H4 scheduling follow-ups are dated 25 November. The task definitions in `brief.md` came from `521f3a9cc83e302ac796680bb5feb7b464bed024`. Exact send times are unavailable.

#### H1 invocation and follow-ups

Checkpoint `521f3a9`. Public campaign and position links. [Huy’s record](docs/ai-prompts/huy.md#h1) · [H1 log](AI-LOG.md#h1-public-campaign)

~~~~text
Execute H1 from brief.md on pa3/huy-campaign.
~~~~

~~~~text
Rà soát kĩ càng, khắc khe, kĩ tính xem có lỗi nào không? Nếu có thì lập checklist lỗi, sửa từng lỗi cho tôi.
~~~~

~~~~text
OK. Tôi cho phép commit
~~~~

#### H2 invocation and follow-ups

Checkpoint `50a5620`. The message preserves the original branch spelling. The work took place on `pa3/huy-campaign`. [Huy’s record](docs/ai-prompts/huy.md#h2) · [H2 log](AI-LOG.md#h2-sign-in-and-role-navigation)

~~~~text
Execute H2 from brief.md on pa3/huy-campain.
~~~~

~~~~text
Rà soát kĩ càng, khắc khe, kĩ tính thêm lần nữa đi. Xem còn có lỗi nào không?
~~~~

~~~~text
Sửa các lỗi đó cho tôi đi. Đảm bảo không sai sót, lập checklist từng lỗi, sửa từng lỗi nhé.
~~~~

~~~~text
Tôi duyệt cả hai phần. Commit phần sửa đăng nhập và điều hướng trên `main`, rồi commit bộ kiểm thử H2 trên `pa3/huy-campaign`. Chỉ commit trên máy, chưa push hay merge.
~~~~

~~~~text
Push `main` lên `origin`, tích hợp `origin/main` vào `pa3/huy-campaign` trên máy rồi chạy lại toàn bộ kiểm thử H2. Giữ nhánh campaign ở máy và báo kết quả cho tôi.
~~~~

#### H3 invocation and follow-ups

Checkpoint `451ba85`. Campaign draft, preview and publication. [Huy’s record](docs/ai-prompts/huy.md#h3) · [H3 log](AI-LOG.md#h3-campaign-management)

~~~~text
Execute H3 from `brief.md` on `pa3/huy-campaign`. Giữ nhánh trên máy, chạy các kiểm thử H3 và báo kết quả trước khi commit.
~~~~

~~~~text
Tôi duyệt H3. Commit các thay đổi đã stage trên `pa3/huy-campaign` với message `feat: manage campaign drafts, preview and publication`. Chỉ commit trên máy, chưa push hay merge.
~~~~

#### H4 invocation and follow-ups

Checkpoint `e8efdbe`. Interview setup, then two local checks at `0a4b96d` for the scheduling handoff. [Huy’s record](docs/ai-prompts/huy.md#h4) · [H4 log](AI-LOG.md#h4-interview-setup)

~~~~text
Execute H4 from `brief.md` on `pa3/huy-campaign`. Giữ nhánh trên máy, chạy các kiểm thử H4 và kiểm tra dữ liệu chuyển sang bước xếp lịch qua API. Báo kết quả trước khi commit.
~~~~

~~~~text
Tôi duyệt H4. Commit các thay đổi đã stage trên `pa3/huy-campaign` với message `feat: configure campaign interviewers, availability and rooms`. Chỉ commit trên máy, chưa push hay merge.
~~~~

~~~~text
Kiểm thử trên máy luồng từ cấu hình phỏng vấn H4 đến tạo và mở lại lịch trên giao diện C8. Đối chiếu với API và báo kết quả. Chưa push hay merge.
~~~~

~~~~text
Kiểm thử trên máy luồng H4 sang C8 sau khi S2 có nút Save Changes. Tạo, lưu và mở lại lịch bằng giao diện, rồi đối chiếu với `GET /api/schedule`. Chưa commit, push hay merge.
~~~~

### Applications messages from PR #4

Lê Nguyễn Quốc Học (24127044) used Codex on `pa3/hoc-applications` on 24 November 2026. A1–A4 used the definitions from brief revision `521f3a9cc83e302ac796680bb5feb7b464bed024`, blob `9ca5a5312b3cb14856ee8d487062008b6d6c4d32`. Each branch’s message order follows its member record. The exact order between branches is unknown.

#### A1 invocation and follow-ups

Checkpoint `521f3a9`. The merged member record preserves the invocation’s escape characters. [Học’s record](docs/ai-prompts/hoc.md#a1--c5-applicant-submission) · [A1 log](AI-LOG.md#a1-applicant-submission)

```text
Thực hiện A1 · C5 — Applicant Submission trong brief.md của ClubFlow PA#3. Owner là Lê Nguyễn Quốc Học (24127044). Dừng sau A1 để Học review.\

1\. Kiểm tra trước khi sửa\

Xác minh đúng repo ClubFlow, worktree sạch, nhánh pa3/hoc-applications và HEAD đúng SHA nền 521f3a9. Nếu sai, báo trạng thái thực tế và dừng trước khi sửa.\

Đọc AGENTS.md, PA3_PLAN.md mục C5, brief.md mục A1, hợp đồng GET /api/campaign trong docs/api/02-campaign.md và POST /api/applications trong docs/api/04-applications.md. Kiểm tra route và các export thực tế trong router.jsx, auth.jsx, api.js, ui.jsx và features/applications/index.jsx. Đọc rubric và final brief nếu có trong workspace, ghi rõ tài liệu nào thiếu.\

2\. Phạm vi chỉnh sửa\

Chỉ sửa client/src/features/applications/\*\*, docs/ai-prompts/hoc.md và docs/ai-logs/hoc.md. Giữ các export mà router đang dùng. Dùng React, CSS theo phạm vi feature và các tiện ích chung có sẵn. Giữ nguyên router, auth, API client, mock, hợp đồng API, dependencies và tài liệu gốc. Nếu thiếu phần dùng chung, ghi file hoặc API liên quan, tác động và cách tái hiện để Huy xử lý.\

3\. Triển khai ApplyPage tại /apply/:positionId\

\- Đọc vị trí, trạng thái nhận hồ sơ, profile và availabilityWindows từ GET /api/campaign với phiên Applicant. Điền sẵn năm trường. Họ tên, MSSV và khoa chỉ đọc. Email và điện thoại chỉnh được cho từng hồ sơ.\
\- Hiển thị các khung giờ API cung cấp và yêu cầu ít nhất ba ID khác nhau. Kiểm tra email, điện thoại, motivation không rỗng và tối đa 300 từ theo cách đếm trong hợp đồng. CV phải là PDF không rỗng, đúng đuôi, MIME và chữ ký %PDF-, tối đa 5.242.880 byte.\
\- Gọi POST /api/applications qua apiRequest và FormData. Gửi positionId, phone, email, motivation, cv và lặp availabilityWindowIds theo từng lựa chọn. Để trình duyệt đặt multipart boundary. Chỉ gửi các trường được liệt kê trong hợp đồng upload.\
\- Khi API trả created:false, mở /me/applications/:id bằng ID hồ sơ API trả về. Chặn hai lần gửi đồng thời. Hiển thị lỗi API cạnh trường tương ứng và giữ dữ liệu khi gửi thất bại, kể cả khi chiến dịch đóng sau lúc mở form.\
\- Xử lý loading, lỗi tải có Retry, vị trí không hợp lệ, chiến dịch chưa mở hoặc đã đóng và trường hợp thiếu khung giờ. Dùng label rõ ràng, nhóm lựa chọn có tên, thao tác được bằng bàn phím và hiển thị lỗi dễ tìm.\

4\. Kiểm thử và bàn giao\

\- Dùng mock và demo accounts trong FRONTEND.md. Trên luồng tạo chiến dịch từ trạng thái sạch, dùng Student A nộp Content rồi Communications. Kiểm tra hai ID riêng, đổi số điện thoại ở hồ sơ thứ hai và xác minh hồ sơ đầu cùng profile giữ số cũ. Nộp trùng một vị trí và xác minh mở đúng ID cũ.\
\- Kiểm tra hai so với ba khung giờ hợp lệ, khung không hợp lệ, PDF đúng giới hạn và vượt một byte, file không phải PDF, 300 và 301 từ, bấm gửi hai lần và quyền Applicant. Mở form khi còn hạn, cho Executive chuyển đồng hồ mock qua hạn rồi gửi từ phiên Applicant. Kiểm tra dữ liệu đã nhập còn nguyên.\
\- Chạy build và kiểm tra route ở 360, 768 và 1280 px. Ghi rõ lệnh, kết quả và mục chưa xác minh. Ghi nguyên văn prompt thực tế và revision của brief.md vào docs/ai-prompts/hoc.md. Ghi Tool, Asked for, Kept, Changed, Rejected và các kiểm tra thực tế vào docs/ai-logs/hoc.md.\
\- Cuối cùng, kiểm tra git status, git diff, git diff --cached và git diff -- docs/api mock. Báo danh sách file sửa, kết quả kiểm thử và việc còn vướng. Dừng ở working diff, không stage, commit, push, merge hoặc bắt đầu A2.
```

```text
Xác minh đúng repo ClubFlow, worktree sạch và SHA nền 521f3a9 đã có trong repo. Kiểm tra nhánh pa3/hoc-applications ở cả local và origin.\

\- Nếu chưa có nhánh ở cả hai nơi và các điều kiện còn lại đều đạt, tự tạo và chuyển sang nhánh từ đúng SHA nền bằng \`git switch -c pa3/hoc-applications 521f3a9\`. Không dừng để hỏi lại chỉ vì chưa có nhánh.\
\- Nếu nhánh đã có, dùng nhánh hiện có sau khi xác minh nó đúng SHA nền và chưa có thay đổi cần giữ. Nếu nhánh chỉ có trên origin, tạo nhánh local theo dõi nhánh đó sau khi xác minh. Không reset hoặc ghi đè nhánh có sẵn.\
\- Sau khi chuyển nhánh, xác minh lại repo, nhánh và HEAD rồi đồng bộ metadata theo AGENTS.md. Khi các kiểm tra đạt, đọc tài liệu đã liệt kê và triển khai A1 ngay. Dừng nếu sai repo, có thay đổi chưa lưu hoặc SHA không khớp.\

Quyền tạo và chuyển nhánh ở bước này chỉ để chuẩn bị A1. Sau khi triển khai và kiểm thử, dừng ở working diff để Học review. Không stage, commit, push, merge hoặc bắt đầu A2.
```

```text
nếu mọi thứ ổn thì commit A1, chuẩn bị làm phàn tiếp theo của Học
```

#### A2 invocation and follow-ups

Checkpoint `30bad3d`. Applicant list and detail. [Học’s record](docs/ai-prompts/hoc.md#a2--c6-my-applications) · [A2 log](AI-LOG.md#a2-my-applications)

```text
Thực hiện A2 · C6 — My Applications trong brief.md của ClubFlow PA#3. Owner là Lê Nguyễn Quốc Học (24127044). Dừng sau A2 để Học review.

1. Xác minh checkpoint

Kiểm tra đúng repo ClubFlow, nhánh pa3/hoc-applications và worktree sạch sau commit A1 đã review. Ghi lại SHA đầu phiên. Nếu A1 vẫn còn trong working diff hoặc chưa có commit, báo trạng thái thực tế và dừng trước khi sửa.

Đọc AGENTS.md, brief.md mục A2, PA3_PLAN.md mục C6/C9/C11 và phần Applicant trong docs/api/04-applications.md. Kiểm tra router, auth, apiRequest và các UI helper hiện có.

2. Triển khai hai màn hình Applicant

- /me/applications — Hoàn thiện MyApplicationsPage. Dùng GET /api/applications để hiển thị tổng số hồ sơ và một mục cho mỗi hồ sơ, có vị trí, trạng thái và link tới trang chi tiết. A01 và A02 phải xuất hiện riêng.
- /me/applications/:id — Hoàn thiện MyApplicationPage. Dùng GET /api/applications/:id để hiển thị hồ sơ tương ứng. Trang phải mở được bằng URL trực tiếp, refresh và quay lại danh sách bằng link hoặc nút Back của trình duyệt.
- Dùng dữ liệu Applicant do API trả về. Hiển thị Submitted cho đến khi kết quả sàng lọc được công bố. Khi API trả Rejected, hiển thị “Rejected at CV screening” và lý do dành cho ứng viên nếu có. Hiển thị giờ và phòng phỏng vấn khi `interview` có giá trị. Hiển thị Pass/Fail của đúng hồ sơ khi `result` có giá trị sau đợt công bố chung toàn chiến dịch.
- Xử lý loading, lỗi có Retry, danh sách rỗng với tổng bằng 0, 403 và 404. Giữ role guard và dùng `apiRequest()` qua cơ chế dùng chung hiện có. Không hiển thị ghi chú nội bộ, đánh giá phỏng vấn hoặc dữ liệu của người khác. Công bố kết quả và thông báo thuộc A4.

3. Giữ phạm vi A2

Chỉ sửa client/src/features/applications/**, docs/ai-prompts/hoc.md và docs/ai-logs/hoc.md. Giữ nguyên hành vi nộp hồ sơ của A1 và các named export của router. Nếu thiếu interface chung hoặc API, báo Huy phần bị ảnh hưởng và cách tái hiện. Không sửa shared code, mock, hợp đồng API hoặc dependencies.

4. Kiểm thử và bàn giao

- Với Student A, mở trực tiếp A01 và A02, refresh, dùng Back và xác minh A03 bị từ chối. Kiểm tra thêm ID không tồn tại.
- Với mock thật, kiểm tra trạng thái trước và sau công bố sàng lọc, trước và sau xác nhận lịch, trước và sau công bố kết quả toàn chiến dịch. Xác minh hai hồ sơ của cùng một người hiển thị đúng hai kết quả riêng. Dùng các API Executive đã có để chuẩn bị trạng thái kiểm thử nếu các màn hình phụ thuộc còn là khung.
- Chạy build. Kiểm tra cả hai route ở 360, 768 và 1280 px, gồm điều hướng bàn phím, tên link rõ ràng và không cuộn ngang. Báo chính xác điều gì đã chạy và điều gì còn thiếu bằng chứng.
- Ghi nguyên văn tin nhắn thực tế và revision của brief.md vào docs/ai-prompts/hoc.md. Ghi các thay đổi và kiểm tra thực tế vào docs/ai-logs/hoc.md.
- Kiểm tra git status, git diff, git diff --cached và git diff -- docs/api mock. Báo file đã sửa, kết quả kiểm thử và vấn đề còn vướng. Để nguyên working diff cho Học review. Không stage, commit, push, merge hay bắt đầu A3.
```

```text
commit A2, chuẩn bin làm A3
```

#### A3 invocation and follow-ups

Checkpoint `f5324a9`. Executive application review. The next-task request also starts A4. [Học’s record](docs/ai-prompts/hoc.md#a3--c7-executive-application-review) · [A3 log](AI-LOG.md#a3-executive-application-review)

```text
Thực hiện A3 · C7 — Executive Application Review trong brief.md của ClubFlow PA#3. Owner là Lê Nguyễn Quốc Học (24127044). Dừng sau A3 để Học review.

1. Xác minh đúng repo, nhánh pa3/hoc-applications và worktree sạch sau commit A2 đã review. Ghi lại SHA đầu phiên. Đọc AGENTS.md, brief.md mục A3, PA3_PLAN.md mục C7/C8, hợp đồng Executive trong docs/api/04-applications.md và các interface router, auth, API, UI hiện có.

2. Hoàn thiện ReviewPage tại /executive/applications. Dùng statistics từ API để hiển thị tổng số hồ sơ, số ứng viên duy nhất và số theo trạng thái của toàn chiến dịch. Dùng total riêng cho kết quả đã lọc. Làm tìm kiếm có debounce, hủy request cũ, lọc theo vị trí và trạng thái, sắp xếp và phân trang. Giữ các tham số trên URL khi đóng panel chi tiết.

3. Mở từng hồ sơ theo ID. Giữ danh sách và panel chi tiết dễ đọc bằng bàn phím và trên mobile. Hiển thị motivation và CV đọc được qua apiRequest với xác thực. Xuất CSV toàn bộ kết quả khớp bộ lọc và thứ tự hiện tại, bỏ tham số phân trang khỏi request xuất.

4. Tách hai thao tác lưu và công bố. PATCH /api/applications/:id/screening lưu Shortlisted/Rejected, ghi chú riêng và lý do dành cho ứng viên theo hợp đồng. POST /api/applications/:id/screening/publication công bố bản đã lưu của đúng hồ sơ. Khi lịch đã xác nhận, khóa chỉnh sửa screening; vẫn cho phép công bố review đã lưu theo hợp đồng. Chặn gửi lặp, giữ nội dung khi lỗi và cập nhật theo response hoặc tải lại một lần. Dùng statistics.shortlisted để mở link sang /executive/schedule, kể cả khi bộ lọc hiện tại không hiển thị hồ sơ shortlisted.

5. Kiểm thử với mock thật. Xác minh A01/A02 có quyết định độc lập, Applicant chỉ thấy kết quả đã công bố và không thấy ghi chú riêng. Kiểm tra thống kê qua nhiều trang, giữ bộ lọc khi đóng panel, nội dung CSV, CV đọc được, trạng thái khóa, lỗi/Retry, danh sách rỗng và điều hướng ở 360/768/1280 px. Chạy build và ghi rõ phần đã kiểm tra.

6. Chỉ sửa client/src/features/applications/** và hai file docs/ai-prompts/hoc.md, docs/ai-logs/hoc.md. Giữ hành vi A1/A2. Ghi nguyên văn prompt thực tế, revision của brief.md và kết quả kiểm thử. Kiểm tra diff, staged diff và git diff -- docs/api mock. Để working diff cho Học review. Không stage, commit, push, merge hay bắt đầu A4.
```

```text
Đã hoàn thành A3 check và commit nếu được. Sau đó làm tiếp theo
```

#### A4 invocation and handoff

Checkpoint `578dcbd`. The merged member record identifies the final message in [A3 invocation and follow-ups](#a3-invocation-and-follow-ups) as the A4 invocation. The A4-specific follow-up appears below. [Học’s record](docs/ai-prompts/hoc.md#a4--c11-final-decisions-and-notifications) · [A4 log](AI-LOG.md#a4-final-decisions-and-notifications)

```text
commit lại, nếu ổn và Học không còn task thì handoff và tạo PR
```

### Application review and repair messages

Huy used Codex for the initial review on a separate copy of PR #4. Học used Codex on `pa3/hoc-applications` for the follow-up. Each message remains with its recorded author and task.

#### PR 4 review messages from Huy

25 November 2026 in Huy’s prompt record. Review of `aea32f5` against the A1–A4 blocks at `521f3a9`. The last message authorized separate local evidence commits for two branches. [Huy’s record](docs/ai-prompts/huy.md#pr-4-application-review) · [Review findings](AI-LOG.md#pr-4-initial-review)

~~~~text
Rà soát PR #4 của Học theo A1–A4 trong `brief.md`. Kiểm thử trên máy những luồng chạy được, liệt kê lỗi và ghi rõ phần nào còn phụ thuộc vào C8–C10. Chưa sửa mã, commit, push hay merge.
~~~~

~~~~text
Tiếp tục
~~~~

~~~~text
Soạn nội dung review PR #4 để tôi gửi Học. Ghi rõ cách tái hiện ba lỗi, phần Học có thể sửa ở giao diện, phần cần Huy phối hợp ở API và tiêu chí kiểm thử lại. Chỉ soạn trong chat.
~~~~

~~~~text
Tôi duyệt. Trên từng nhánh `pa3/huy-campaign` và `pa3/huy-publication-revision`, kiểm tra diff rồi commit riêng `docs/ai-prompts/huy.md` và `docs/ai-logs/huy.md`. Chỉ commit trên máy, chưa push hay merge. Báo lại mã của cả hai commit.
~~~~

#### PR 4 repair request from Học

26 November 2026. C7 and C11 in `brief.md` at `80db1d0`, with the publication contract from `main` at `e3e8ad3`. [Học’s record](docs/ai-prompts/hoc.md#pr-4-review-fixes--c7-and-c11) · [Repair and retest](AI-LOG.md#pr-4-review-fixes)

```text
Cập nhật nhánh pa3/hoc-applications từ main rồi sửa cả 3 lỗi Huy yêu cầu trên PR #4, làm phân trang trước. Test lại 2 ca công bố trên hai tab, nếu ổn thì commit, push lên PR cũ và nhờ Huy review lại.
```

### Publication API evidence from PR #5

[PR #5](https://github.com/ThaiQuangHuy2906/clubflow/pull/5) merged the publication contract, mock and regression tests at `a74369d` with head `9f733e0`. The six messages below are reproduced verbatim and in order from `a1879eb:docs/ai-prompts/huy.md`. [Consolidated log](AI-LOG.md#pr-5-publication-revisions)

25 November 2026 · Thái Quang Huy (24127177) · Codex on `pa3/huy-publication-revision`, branched from `main` at `25bcf2a`. These shared API changes followed the A3 and A4 findings in PR #4. The referenced `brief.md` revision was `521f3a9`. Exact send times are unknown.

#### Shared API implementation

~~~~text
Học đã đồng ý phương án `revision`. Triển khai phần Huy trên nhánh riêng từ `main`: cập nhật hợp đồng API, mock, ví dụ và kiểm thử cho hai thao tác công bố. Kiểm tra tab cũ bị từ chối, sửa A02 không chặn công bố sơ tuyển A01, và gửi lại yêu cầu công bố kết quả không tạo thêm thông báo. Báo kết quả trước khi commit, push hay merge.
~~~~

#### Initial local commit

~~~~text
Tôi duyệt phần API `revision`. Stage năm tệp hợp đồng, mock và kiểm thử trên `pa3/huy-publication-revision`, rồi commit với message `feat: require reviewed revisions for publication`. Chỉ commit trên máy, chưa push hay merge.
~~~~

#### Initial branch publication

~~~~text
Push riêng nhánh `pa3/huy-publication-revision` lên `origin` và xác minh đầu nhánh trên GitHub là commit `ea2e2b7`. Chưa merge vào `main`.
~~~~

#### Publication audit and corrections

~~~~text
Bạn rà soát kĩ càng, khắc khe, kĩ tính, khó tính xem còn có lỗi nào xảy ra không? Nếu có hãy lập checklist sửa từng lỗi cho tôi nhé. Đảm bảo không sai sót.
~~~~

#### Audit local commit

~~~~text
Tôi duyệt ba thay đổi sau rà soát. Stage hai tệp hợp đồng và tệp kiểm thử trên `pa3/huy-publication-revision`, rồi commit với message `test: verify publication retries and per-application notifications`. Chỉ commit trên máy, chưa push hay merge.
~~~~

#### Audit branch publication

~~~~text
Push riêng `pa3/huy-publication-revision` lên `origin` và xác minh đầu nhánh trên GitHub là `9f733e0`. Chưa merge vào `main`.
~~~~

### Scheduling messages from PR #7

[PR #7](https://github.com/ThaiQuangHuy2906/clubflow/pull/7) merged C8–C10 at `5a8e234`. The excerpts below follow the order in [Phúc’s merged prompt record](docs/ai-prompts/phuc.md#pa3). The P1 team-chat and assignment attachments are abbreviated in that source. The visible messages and selected answers are reproduced as recorded. [Consolidated scheduling log](AI-LOG.md#p1-scheduling-flow-review)

Tool: Claude Code (VS Code extension), model Claude Opus 5.5 (`claude-opus-5-5`).
Owner: Trần Hoàng Phúc, 24127505. Date: 2026-11-24 (Asia/Ho_Chi_Minh). Exact send times were not recorded.
The rules file `AGENTS.md` was loaded automatically. Messages are in Vietnamese and are followed by an English gloss.

#### P1 · Review of Huy's Gate 1 question

Branch: `main` at `521f3a9`. Sent text: Huy's team-chat message about C5/C6, C8/C9 and the two demo runs, then the PA3 assignment text, both pasted in full (abbreviated here as `[...]`, not reworded), with:

```text
Huy mới giao việc cho tôi, tôi là Phúc, dể tôi gửi bạn yêu cầu của thầy cho dễ hiểu, trên repo HUy làm kha khá rồi

Bạn có thể đọc file rubric PA3 để hiểu hơn nha, có gì chưa rõ thì hỏi lại tôi nếu rõ rồi thì làm task Huy giao cho tôi đi
```

Gloss: Huy just assigned me this; here are the lecturer's requirements; read the PA3 rubric, ask if anything is unclear, otherwise do the task Huy gave me (check whether his proposed flow is enough for my part). Output: a drafted reply to Huy; no repository file changed. See [the log](docs/ai-logs/phuc.md#p1--review-of-huys-gate-1-question).

#### P2 · S1 C8 draft schedule generation

Branch: `pa3/phuc-scheduling`, created from `521f3a9` (= `origin/main`). Task block read: S1 in `brief.md` at `521f3a9`, lines 852–860.

```text
vậy bạn xem xét dựa trên rubric và Huy nói và làm tiếp đi, với lại nhánh đó có cũ không, hay cứ làm tiếp, trên github vẫn còn nhánh đó đó,
```

Gloss: so review it against the rubric and what Huy said and carry on; also, is that branch old, or should I just continue — that branch is still on GitHub. (The branch on GitHub was the merged PA2 branch `pa2/phuc-schedule`; S1 was started on a new `pa3/phuc-scheduling` from the baseline.) See [the log](docs/ai-logs/phuc.md#p2--s1-c8-draft-schedule-generation).

#### P3 · Commit and push S1

```text
vậy việc tôi xong chưa, nếu xong rồi thì commit pushs cho tôi đừng có dòng coauthored nha
```

Gloss: is my work done; if so, commit and push it for me, without a co-authored line. Answer given: only S1 is done (S2–S4 remain); S1 was committed on `pa3/phuc-scheduling` without a `Co-Authored-By` trailer and the branch was pushed.

#### P4 · Pull `main` and finish the remaining scheduling tasks

Tool: Claude Code (VS Code extension), model Claude Sonnet 5.5 (`claude-sonnet-5-5`). Date: 2026-11-28. Branch: `pa3/phuc-scheduling`. `origin/main` at `a824fa9` was merged first (merge commit `ac7690e`, no conflicts). Task blocks read: S2, S3 and S4 in `brief.md` at `ac7690e`, lines 862–890.

```text
Pull về đi, với lại hình như role tôi còn nhiều việc chưa xong lắm, giờ bạn xem phần nào chưa xong hãy hoàn thiện giúp tôi đi, làm kĩ nhé tránh cònlfict
```

Gloss: pull; my role still has a lot of unfinished work, find what is unfinished and complete it; work carefully and avoid conflicts.

The assistant asked how to commit and push the three remaining steps (the question text was written by the assistant). Selected answer:

```text
Commit từng bước + push (Recommended)
```

Gloss: after each step is finished and tested, commit it separately and push to `pa3/phuc-scheduling`; no co-author line, `main` untouched, no pull request.

Sent while S2 was being written:

```text
nhớ cập nhật AI-log nhé
```

Gloss: remember to update the AI log. See the log entries [S2](docs/ai-logs/phuc.md#p4--s2-c8-editing-conflicts-and-save-changes) and the entries after it.

#### P5 · Review finding on C9: confirmation with an unapplied edit

Tool: Claude Code (VS Code extension), model Claude Sonnet 5.5 (`claude-sonnet-5-5`). Date: 2026-11-28. Branch: `pa3/phuc-scheduling` at `4c5a9e6`. One message: a teammate's review comment, followed by my instruction.

```text
Phúc ơi, mình thấy một lỗi ở bước xác nhận lịch phỏng vấn (C9) trên bản 4c5a9e6. Sau khi lưu lịch và qua hạn nộp, mình mở Edit A02, đổi giờ từ 09:20–09:40 sang 09:40–10:00 và để ô sửa mở, chưa bấm Check and apply. Nút Approve & Confirm Schedule vẫn bấm được. Khi xác nhận, hệ thống khóa lịch ở giờ cũ 09:20–09:40.

Bạn sửa giúp để giao diện chặn xác nhận khi còn thay đổi chưa lưu nhé. Sửa xong, bạn chạy lại ca trên, mở PR vào main rồi gửi mình link PR và SHA đã kiểm để mình rà lại.


Bạn tôi mới góp ý như trên bạn xem xét và sửa lại + cập nhật ai log, tài liệu.... rồi commit push giúp tôi, có gì chưa rõ thì hỏi tôi
```

Gloss: the review says confirmation stays possible while the A02 editor holds an unapplied change, and locks the old time; block it, rerun the case, open a pull request into `main` and send the link and the tested SHA. My instruction: check it, fix it, update the AI log and documents, commit and push, and ask if anything is unclear.

The assistant asked two questions before changing code (the question texts were written by the assistant). Selected answers, in order: whether to open the pull request, and which documents to update (my two evidence files only, or `FRONTEND.md` as well).

```text
Mở PR (Recommended)
```

```text
Sửa thêm FRONTEND.md
```

See [the log](docs/ai-logs/phuc.md#p5--c9-fix-unapplied-edits-block-confirmation).

### Creation-to-release QA messages

28 November 2026 · Thái Quang Huy · Codex · `main` at `edb3d26`. [QA log](AI-LOG.md#creation-to-release-qa) · [QA report](checks/PA3_RELEASE_QA.md)

```text
Trên `main` tại `edb3d26`, chạy một lượt C1–C11 từ tạo chiến dịch đến công bố kết quả. Kiểm W3C Nu trên các trạng thái chính còn thiếu và báo kết quả trước khi đóng gói.
```

```text
tiếp tục đi
```

### Workspace audit request

28 November 2026 · Thái Quang Huy · Codex · repository integration baseline `main` at `a9b9893`. [Audit log](AI-LOG.md#workspace-audit-and-repairs) · [Checklist](checks/PA3_WORKSPACE_AUDIT.md)

```text
Bây giờ bạn rà soát toàn bộ mọi thứ có trong workspace này, xem có lỗi nào không? Rà soát kĩ càng, khắc khe, kĩ tính, khó tính vào nhé. Nếu có lỗi, thì phải lập checklist lỗi, rồi sửa từng lỗi cho tôi nhé.
```

Gloss: review the workspace rigorously, make a checklist of the defects that are found, and repair each one.

## PA4 execution brief

For the ClubFlow team. This is the active backend brief for the milestone due 7 December 2026 at 22:00 ICT. The PA3 instructions above describe the historical mock baseline. The [master checklist](PA4_Todo.md) maps every operation, screen, rule and artifact to its owner. Below are prepared prompts. An entry becomes execution evidence only when a member actually sends it and records the exact message and source revision.

Implement the reviewed `docs/api/` contract in Express 5 on Node 22 and PostgreSQL 17. Keep the existing React/Vite app on relative /api, one club/campaign, one interview date, the two documented [product-owner decisions](FRONTEND.md#product-owner-decisions), fixed seed and offline marking profile. Use pg, parameterized SQL, native scrypt, jsonwebtoken with HS256 verification, multer only on authenticated CV upload, native fetch and node:test; pins and module exports are in [the foundation checklist](PA4_Todo.md#shared-foundation-checkpoint). No package that requires an install script. Read PORT, DATABASE_URL, JWT_SECRET, UPLOAD_DIR, APP_TODAY and DEMO_ENABLED through one config module; protect uploads, real secrets and the lecturer's local materials. Only DATABASE_URL locates the DB. A missing JWT_SECRET stops startup. Real JWT time and the deterministic business clock are distinct.

Scope includes R1 publish validation, R2 valid applications, R3 uniqueness, R4 isolated screening, R5 first fit, R6 every edit rechecked, R7 confirmation and locking, R8 assigned assessment and final publication. Enforce S1 bound SQL/allowlists, S2 secret hygiene, S3 same-origin CORS policy, S4 resource authorization/private-note isolation and S5 bounded verified private PDFs. Every body/path/query is validated with the contracted status and error fields. Preserve identifiers, stale revision checks and durable state across restart. Shared architecture and contract first, then one independent feature branch per member, then integrated marking. Human approval remains necessary for commits, pushes, merges, destructive operations, tags and official submission. Huy verifies the complete result with npm ci --ignore-scripts, npm test on empty DB, fresh/repeated seed, checker full and per file, isolated BACKEND.md checks and the rebuilt offline browser walkthrough.

### PA4 Huy

```text
For Thái Quang Huy (24127177), team lead. Execute the next open, authorized slice of your PA4 work on feat/pa4-huy. Use main as the integration branch. Read these assigned issues in order:
https://github.com/ThaiQuangHuy2906/clubflow/issues/8 — contract reconciliation
https://github.com/ThaiQuangHuy2906/clubflow/issues/9 — shared Express/PostgreSQL foundation
https://github.com/ThaiQuangHuy2906/clubflow/issues/10 — campaign backend and browser integration

For #8, begin from the reviewed, committed setup. Own docs/api/*.md, PA4_Todo.md, brief.md, AI-LOG.md, FRONTEND.md migration note and your personal evidence. Compare all 94 historical executable examples and the 27 indexed methods with the rubric decisions in PA4_Todo.md. Resolve duplicate 409 with the owned ID, valid PDF with untrusted name, A01 private note, persistent seed/clock, verified tokens and per-file versus full replay. Keep the workflow's original positive, negative and stateful HTTP checks in a self-contained final transcript. Document actual amendments in Changes, obtain review and a separate integrated contract commit before implementation. Record differences expected on the PA3 mock. Do not edit the historical mock in this task.

For #9, own server/package*.json, server/.env.example, server/src/{app,index,config}.js, server/src/{db,middleware,auth,demo}/**, server/test/{foundation,helpers}/**, server/{eslint.config.js,.prettierrc.json,.prettierignore}, .github/workflows/pa4.yml, .gitignore, checks/pa4-foundation.*, client/package*.json, client/vite.config.js and client/src/{api.js,auth.jsx,router.jsx,main.jsx,ui.jsx,styles.css}. Establish the agreed empty router exports once, then transfer them. Own POST /api/auth/login and POST /api/demo/steps. Establish schema/seed, test infrastructure, C2, S1–S3, shared S4 and R7 support. Wire the real format/lint/HTTP test CI, real JWTs/roles, private storage, UTC+7 business clock and shared same-client transaction and locking rules. Test startup/refusals on the actual server, seed twice and prove isolated fixture helpers. Obtain review and merge authorization. Give Học and Phúc the integrated SHA, commands, column names, router/service exports, fixture entry points and verification before they begin.

After #9, run #10 concurrently with their #11/#12. Own server/src/campaign/**, server/test/campaign/** and client/src/features/campaign/** except Phúc's InterviewSetupPage.jsx, InterviewSetupFields.jsx, interviewSetupForm.js, interviewSetupForm.test.js, interview-setup.css and checks/verify_interview_setup.py. Own GET /api/campaign, GET and PUT /api/campaign/draft, POST /api/campaign/publication. Prove C1/C3, R1, R7 and safe role projections against the real API. Your evidence files are docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Use the Contract and seed decisions, Shared foundation checkpoint and Campaign checklist sections. Return the actual contract/feature handoffs; #13 has a separate prompt.

Use only the current project checkout. Check AGENTS.md, PA4_Todo.md, docs/api/, the current callers/tests and the issue on GitHub. Verify your own Git identity and a reviewed clean checkpoint. Obtain permission for any new directories and for every commit, push, merge, destructive DB operation or release. Do not advance into dependent work on an unmerged foundation. Do not alter another owner's files, the checker, contract, seeds or test expectations to get a pass. Escalate a shared defect to Huy with the affected caller and a failing check; continue independent work.

For each implementation slice, append the actual request and follow-ups verbatim to your own prompt file in order. Establish the real HTTP harness first. Write an English test named with the applicable R/S ID first, with a successful authorized control and an observable state assertion. Run it RED for the intended behavior, inspect the diff and obtain human approval to commit only the test and its genuine evidence. Ask for the implementation only after the RED checkpoint. Implement the smallest complete change, run the unchanged tests GREEN, then relevant regressions, permission, race and rollback checks. Inspect the whole diff, git diff -- server/test, git diff -- docs/api mock and git diff --cached against the starting commit. Keep feature/resource commits distinct from the test commits; no squash or history rewrite.

Append an English entry to your own log with actual date, tool, Asked for, Kept, Changed, Rejected, commands, results, human decisions, SHAs and limitations. Never manufacture an incident. Hand off exact paths, accepted criteria, commands/results, unresolved blockers, RED/GREEN commits and the PA4_Todo.md boxes the evidence supports. Reference the issue in your PR; Huy alone reviews/integrates, updates the shared checklist and closes after verification.
```

### PA4 Hoc

```text
For Lê Nguyễn Quốc Học (24127044), accountable for https://github.com/ThaiQuangHuy2906/clubflow/issues/11. Implement the Applications and results checklist on feat/pa4-hoc. Start only after https://github.com/ThaiQuangHuy2906/clubflow/issues/9 has a verified integrated main SHA and Huy supplies schema, routers, auth/transaction services, fixtures and test commands. Use your own checkout and create your branch from that SHA. The tracked checklist and contract contain the requirements; the lecturer's private directory is unnecessary.

Your complete write scope is server/src/applications/**, server/test/applications/**, client/src/features/applications/**, docs/ai-prompts/hoc.md and docs/ai-logs/hoc.md. Use the assigned createRouter(services) export. Huy owns entry point, schema, middleware, package/lock, CI, docs/api, root docs and generated dist. Phúc owns schedule and interview implementation. Keep shared and other members' files outside your diff.

Serve all seven methods in 04-applications: POST/GET /api/applications, GET /api/applications/export, GET /api/applications/:id and its /cv, PATCH its /screening and POST its /screening/publication. Serve GET /api/results, PUT /api/applications/:id/result, POST /api/results/publication and GET /api/notifications. Integrate C5/C6/C7/C11. Prove R2/R3/R4 and results-side R8, protected application writes under R7, S4 resource/projection controls and S5 upload/download safety. Cover S1 on every list/export parameter. Use the amended contract, including exact PDF bytes/size, 409 with the existing ID, scoped direct downloads, independently versioned screening and atomic one-per-application notices. Follow the shared campaign lock and transaction rules. Demonstrate cleanup and unchanged DB/files on refused uploads and duplicate races. Verify the A01 private marker never appears to either restricted role. Use foundation fixtures for isolated interview prerequisites; supply API-only setup for Huy's final integrated replay. Do not invent a screening-rejection notification.

Use the Applications and results checklist. Send Huy C5–C7/C11 browser evidence on real Express, exact R/S test names, API setup, commands and SHAs for BACKEND.md. Report shared/adjacent integration gates awaiting #12. Preserve PA3 personal evidence and append your PA4 sections only when you actually run this task.

Use only the current project checkout. Check AGENTS.md, PA4_Todo.md, docs/api/, the current callers/tests and the issue on GitHub. Verify your own Git identity and a reviewed clean checkpoint. Obtain permission for any new directories and for every commit, push, merge, destructive DB operation or release. Do not advance into dependent work on an unmerged foundation. Do not alter another owner's files, the checker, contract, seeds or test expectations to get a pass. Escalate a shared defect to Huy with the affected caller and a failing check; continue independent work.

For each implementation slice, append the actual request and follow-ups verbatim to your own prompt file in order. Establish the real HTTP harness first. Write an English test named with the applicable R/S ID first, with a successful authorized control and an observable state assertion. Run it RED for the intended behavior, inspect the diff and obtain human approval to commit only the test and its genuine evidence. Ask for the implementation only after the RED checkpoint. Implement the smallest complete change, run the unchanged tests GREEN, then relevant regressions, permission, race and rollback checks. Inspect the whole diff, git diff -- server/test, git diff -- docs/api mock and git diff --cached against the starting commit. Keep feature/resource commits distinct from the test commits; no squash or history rewrite.

Append an English entry to your own log with actual date, tool, Asked for, Kept, Changed, Rejected, commands, results, human decisions, SHAs and limitations. Never manufacture an incident. Hand off exact paths, accepted criteria, commands/results, unresolved blockers, RED/GREEN commits and the PA4_Todo.md boxes the evidence supports. Reference the issue in your PR; Huy alone reviews/integrates, updates the shared checklist and closes after verification.
```

### PA4 Phuc

```text
For Trần Hoàng Phúc (24127505), accountable for https://github.com/ThaiQuangHuy2906/clubflow/issues/12. Implement the Scheduling and assessments checklist on feat/pa4-phuc. Start only after https://github.com/ThaiQuangHuy2906/clubflow/issues/9 has a verified integrated main SHA and Huy supplies schema, router, auth/transaction services, fixtures and commands. Use the tracked specifications and your own checkout from that SHA.

Your complete write scope is server/src/scheduling/**, server/test/scheduling/**, client/src/features/scheduling/**, docs/ai-prompts/phuc.md, docs/ai-logs/phuc.md and exactly six existing paths inside client/src/features/campaign/: InterviewSetupPage.jsx, InterviewSetupFields.jsx, interviewSetupForm.js, interviewSetupForm.test.js, interview-setup.css and checks/verify_interview_setup.py. Huy owns campaign/index.jsx, client routing, proxy, manifests, DB schema/seed, CI, docs/api, root docs and generated dist. Học owns the CV endpoint and results. Keep other scopes outside your diff.

Use your assigned createRouter(services). Serve GET/PUT /api/campaign/setup, GET/PUT /api/schedule, POST /api/schedule/draft, GET /api/schedule/export, POST /api/schedule/confirmation, GET /api/interviews, GET /api/interviews/:id and POST its /assessment. Implement C4/C8/C9/C10, R5–R7, assessment R8 and assignment S4. Prove date/window freeze, deterministic ordered first-fit with qualifications, 15/20/30-minute grids and both availabilities, explicit unassigned reasons and rechecked two-sided resource conflicts. Preview must not persist. Save/confirm re-read revisions and live data under the common lock. Test all four confirmation refusals separately, valid confirmation/locking and atomic creation of interviews. Only the assigned interviewer may read an interview and assess it once after its end. Coordinate absence, final release and board revisions via the shared schema. Qualification is insufficient for CV access. Use real shortlisted/confirmed fixture preconditions from the foundation, then supply API-only setup and verify against Học's endpoints on the merged candidate.

Show the actual unassigned/conflict/refusal messages, protected CV access and assessment outcomes on the real browser/API, and send Huy exact R/S test names, SHA and commands for BACKEND.md. Preserve PA3 personal evidence and append your PA4 sections only upon execution.

Use only the current project checkout. Check AGENTS.md, PA4_Todo.md, docs/api/, the current callers/tests and the issue on GitHub. Verify your own Git identity and a reviewed clean checkpoint. Obtain permission for any new directories and for every commit, push, merge, destructive DB operation or release. Do not advance into dependent work on an unmerged foundation. Do not alter another owner's files, the checker, contract, seeds or test expectations to get a pass. Escalate a shared defect to Huy with the affected caller and a failing check; continue independent work.

For each implementation slice, append the actual request and follow-ups verbatim to your own prompt file in order. Establish the real HTTP harness first. Write an English test named with the applicable R/S ID first, with a successful authorized control and an observable state assertion. Run it RED for the intended behavior, inspect the diff and obtain human approval to commit only the test and its genuine evidence. Ask for the implementation only after the RED checkpoint. Implement the smallest complete change, run the unchanged tests GREEN, then relevant regressions, permission, race and rollback checks. Inspect the whole diff, git diff -- server/test, git diff -- docs/api mock and git diff --cached against the starting commit. Keep feature/resource commits distinct from the test commits; no squash or history rewrite.

Append an English entry to your own log with actual date, tool, Asked for, Kept, Changed, Rejected, commands, results, human decisions, SHAs and limitations. Never manufacture an incident. Hand off exact paths, accepted criteria, commands/results, unresolved blockers, RED/GREEN commits and the PA4_Todo.md boxes the evidence supports. Reference the issue in your PR; Huy alone reviews/integrates, updates the shared checklist and closes after verification.
```

### PA4 Integration

```text
For Thái Quang Huy (24127177). Execute https://github.com/ThaiQuangHuy2906/clubflow/issues/13 against the reviewed integrated main SHA. Its required issues are https://github.com/ThaiQuangHuy2906/clubflow/issues/10, https://github.com/ThaiQuangHuy2906/clubflow/issues/11 and https://github.com/ThaiQuangHuy2906/clubflow/issues/12. Consolidate genuine evidence after each approved merge; perform final acceptance after all three are integrated. Follow Integration and submission in PA4_Todo.md.

Own server/test/integration/**, checks/pa4-*, generated client/dist/**, BACKEND.md, FRONTEND.md, SELF_ASSESSMENT_REPORT.md, PA4_Todo.md, brief.md, AGENTS.md, AI-LOG.md and your personal prompt/log files. Return a discovered feature defect to its sole owner. For any regression implementation use the clean checkpoint, real HTTP RED and approved test commit, separate production change, unchanged GREEN, staged/test/contract diff review and human approval sequence. Keep root evidence incremental. Record the exact prompt, follow-ups and genuine limits.

Reproduce official offline marking on Linux Node 22 and PostgreSQL 17, 1 CPU, 1 GB and 256 processes. Verify npm ci --ignore-scripts, empty-DB npm test under 5 minutes, repeatable seed and ready in 30 seconds. Run all indexed examples together and each file and each BACKEND.md row on independent fresh seeds; inspect every NOTE. Run each originally committed rule test on final code. Complete the real C1–C11 walkthrough from rebuilt dist with no mock or external requests. Prove rotation/401, sign-out, persistence after restart, file safety, R1–R8, S1–S5, all protected roles and history. Submit nine English BACKEND.md sections and ten evidence-backed assessment rows. Report changes, checks and exact results, remaining blockers, commits and supported checklist boxes.

Require explicit approvals for new clean directories, destructive DB resets, commits, pushes, merges, packaging and tags. Zip the real repository folder including hidden .git and rebuilt dist, excluding local course tools, private course materials, real .env, uploads, node_modules, secrets and other archives. Extract and rerun official checks on the exact ZIP, compare SHA, hash and score in the filename. Give Huy the verified ZIP for manual Classroom submission. Preserve the submitted snapshot. Wait for Huy's explicit submission confirmation before any next-milestone work.
```

### PA4 actual requests

#### 4 December 2026 — Huy, setup

Codex, on clean `main` at `505bf94c372967fe60ed6b47e32f91694024dd18`. The attached English request follows verbatim, including its instructions about future milestones. Only its current PA4 setup authorization was executed. [Setup evidence](docs/ai-logs/huy.md#pa4-setup).

~~~~text
# CLUBFLOW — PA4 & PA5 MASTER SETUP AND EXECUTION PLAN

Repository: https://github.com/ThaiQuangHuy2906/clubflow

Act as a senior software architect, backend engineer, security engineer, QA lead, GitHub maintainer and strict CSC13008 lecturer.

Your objective is to prepare ClubFlow for PA4 and subsequently PA5, targeting the highest achievable marks through implementation correctness, security, complete rubric coverage, reproducibility, maintainability and authentic grading evidence.

Design the best possible execution plan while keeping collaboration between Huy, Hoc and Phuc simple, efficient and conflict-free.

Do not overengineer, duplicate specifications, introduce unnecessary workflows or expand beyond the official project scope. Prioritize correctness and quality over implementation time.

## 1. Inspect all authoritative materials

Before making changes, thoroughly inspect the actual workspace, repository structure, implementation, Git history, branches, collaborators, issues, pull requests, tests and configuration.

Read all relevant official materials in the local course-materials/ directory, particularly:

- ClubFlow-final-project-brief.pdf
- PA4-rubric-express-back-end.pdf
- PA5-rubric-harness-and-ai-dossier.pdf
- contract-check.mjs
- contract-check-README.md

Also locate and read the official AI-LOG.md and SELF_ASSESSMENT_REPORT templates if available.

Read the existing repository documents and implementation, particularly:

- AGENTS.md
- brief.md
- AI-LOG.md
- PA2_CLUBFLOW_SOURCE_OF_TRUTH.md
- PA3_PLAN.md
- FRONTEND.md
- PROTOTYPE.md
- SELF_ASSESSMENT_REPORT.md
- docs/api/
- docs/ai-logs/
- docs/ai-prompts/
- mock/
- client/
- checks/

Inspect the actual code and Git history rather than trusting documentation claims without verification.

Authority:

- The official assignment rubric governs grading.
- The final project brief and applicable product-owner decisions govern product behavior.
- docs/api/ governs the API contract.
- Existing PA3 implementation and evidence establish the baseline.

Identify and explicitly resolve discrepancies before implementation. Never silently invent requirements or change the contract to hide implementation defects.

The course-materials/ directory is private and local to Huy's machine. Never commit, push or include it in submission archives. Ensure it is ignored by Git and verify it is not tracked.

Prepare repository documentation and member prompts sufficiently complete for Hoc and Phuc to work without access to Huy's local course-materials/ directory.

## 2. Strict PA4 and PA5 separation

Both assignments are due December 7, 2026, at 22:00.

Execute the milestones sequentially:

Phase 1: PA4 setup, implementation, integration, verification, packaging and submission.

Phase 2: PA5 setup, harness dossier, final verification, packaging and submission.

For the current execution, perform PA4 setup only.

Do not create any of the following yet:

- PA5_Todo.md
- PA5-specific GitHub issues
- PA5 GitHub milestone
- PA5 working branches
- PA5 prompts or sections in brief.md
- PA5 sections in AI-LOG.md
- The final PA5 dossier
- The final Git tag

PA5 may begin only after Huy explicitly confirms that PA4 has been submitted.

Preserve the exact submitted PA4 commit and submission archive before transitioning to PA5. Create an identifiable PA4 submission tag after human approval.

Never modify the submitted PA4 snapshot.

Necessary harness improvements, automated gates, AI evidence and genuine incident recording during PA4 are part of PA4 and must not be postponed until PA5.

## 3. Preserve PA2 and PA3 content and history

Continue directly from the verified PA3 baseline.

Do not rebuild the project from scratch or unnecessarily replace working implementation.

Preserve existing PA2 and PA3 content, implementation, prompts, logs, product-owner decisions, evidence and Git history.

Specifically:

- Append a clearly separated PA4 section below the existing content of brief.md.
- Append a ## PA#4 section below PA2 and PA3 in AI-LOG.md.
- Preserve existing AI-LOG.md entries verbatim.
- Continue appending to existing personal files under docs/ai-prompts/ and docs/ai-logs/.
- Update AGENTS.md for PA4 while retaining applicable existing rules.
- Preserve FRONTEND.md and other previous milestone documents, appending necessary integration notes.
- Preserve previous self-assessments in clearly separated historical sections or immutable Git snapshots. Ensure the current root SELF_ASSESSMENT_REPORT.md unambiguously identifies the active milestone, criterion scores, evidence and total.

When PA5 is authorized, append the PA5 sections below PA4 in the same applicable files.

Do not overwrite previous milestone content.

The current PA4 section of brief.md must be independently readable as the actual PA4 assistant brief.

Clearly distinguish prepared prompt-library entries from prompts actually sent to an assistant.

Preserve actual prompts and follow-ups verbatim.

Never rewrite, backdate, fabricate or artificially reconstruct Git history.

## 4. Team ownership and parallel development

Maintain the team's existing functional ownership wherever appropriate.

Huy — Thái Quang Huy (24127177):

- Team lead and integration owner.
- Architecture, API contract and shared technical foundation.
- Express application structure.
- PostgreSQL schema, migrations and seed.
- Environment configuration.
- Authentication, JWT and shared authorization middleware.
- Central validation and error handling.
- Campaign-related backend and frontend.
- R1.
- Shared security infrastructure and S1–S3.
- Shared dependencies, configuration, integration testing, documentation, final QA and submission.

Hoc — Lê Nguyễn Quốc Học (24127044):

- Applications and application validation.
- CV uploads and authorized downloads.
- Duplicate application prevention.
- Screening and application isolation.
- Final results and notifications.
- R2–R4.
- Results-related responsibilities under R8.
- Resource-level S4 and S5.
- Corresponding frontend integration and HTTP tests.

Phuc — Trần Hoàng Phúc (24127505):

- Interviewer configuration, availability and rooms.
- Interview scheduling.
- First-fit draft generation.
- Schedule editing and conflict detection.
- Schedule confirmation and locking.
- Interviewer assessments.
- R5–R7.
- Assessment-related responsibilities under R8.
- Resource-level S4.
- Corresponding frontend integration and HTTP tests.

Verify these responsibilities against the actual repository, existing PA3 ownership, workload and integration dependencies.

Refine the division if necessary to achieve balanced, genuinely parallel work.

Huy must establish the shared foundation, contracts, database interfaces, module boundaries and test infrastructure before dependent implementation begins.

After that checkpoint, all three members should be able to work concurrently on independent modules.

Assign every shared file to exactly one owner.

Pay particular attention to:

- Database schema and migrations
- Application entry point and route registration
- Shared middleware
- package.json and package-lock.json
- Environment configuration
- Shared fixtures and test infrastructure
- docs/api/
- Shared frontend infrastructure
- Vite configuration
- AGENTS.md
- Root documentation
- PA4_Todo.md
- CI configuration
- Generated client/dist/

Huy owns shared files unless explicitly delegated with non-overlapping ownership.

Each member owns separate feature modules, feature tests and personal AI evidence files.

Define exact file paths, module interfaces, database relationships, route boundaries, transaction responsibilities and integration dependencies.

Where existing frontend files span multiple responsibilities, assign the entire shared file to one owner rather than allowing concurrent edits.

If unexpected cross-owner changes are required, stop the dependent change and report it to Huy.

Never silently edit another member's scope.

Use the simplest maintainable modular architecture appropriate for this project. Do not introduce microservices or unnecessary infrastructure.

## 5. Automatically create and configure GitHub issues

Repository: https://github.com/ThaiQuangHuy2906/clubflow

You are explicitly authorized to directly create and configure GitHub issues, labels, milestones and issue assignments using the authenticated GitHub CLI or available GitHub tools.

Do not merely prepare drafts, suggest issues or print issue content.

Perform the actual GitHub operations.

First:

- Verify GitHub authentication and repository permissions.
- Inspect existing collaborators, GitHub usernames, issues, labels, milestones, branches and pull requests.
- Identify the actual GitHub accounts of Huy, Hoc and Phuc from verified repository evidence.
- Reuse existing suitable labels and milestones.
- Avoid duplicate issues, conflicting assignments and unnecessary changes to historical PA2/PA3 records.

Create the PA4 milestone and all required PA4 issues now.

Set the milestone due date to December 7, 2026.

Do not create PA5-specific GitHub resources until Huy explicitly confirms PA4 submission.

Create a minimal but complete set of actionable issues grouped by coherent implementation deliverables.

Every issue must include:

- A concise English title prefixed with [PA4].
- Exactly one accountable owner.
- Assignment to the owner's verified GitHub account.
- The PA4 milestone.
- Relevant labels.
- Objective and implementation scope.
- Prerequisites and dependencies linked to actual issue numbers.
- Exact allowed file paths and prohibited cross-owner changes.
- Relevant API endpoints, rubric criteria and R/S rules.
- Implementation requirements.
- Mandatory tests-first sequence.
- Markdown acceptance checklist.
- Required verification and grading evidence.
- References to the corresponding PA4_Todo.md checklist and brief.md member prompt.
- Explicit completion and handoff conditions.

Prefer a small number of meaningful issues over excessive issue granularity.

Create only necessary labels, reusing existing labels where possible.

Use English for all issue titles and descriptions.

Use main as the integrated branch and one PA4 working branch per member:

- feat/pa4-huy
- feat/pa4-hoc
- feat/pa4-phuc

Follow existing branch conventions if they are more appropriate.

Prepare branch creation and synchronization instructions. Do not create remote branches or push changes without the required authorization.

Huy alone approves shared changes, reviews pull requests and merges into main.

Preserve genuine tests-first and feature-level commits. Do not squash away grading evidence, force-push shared history or reconstruct commit chronology.

Each pull request must reference its corresponding issues, describe actual changes, provide verification evidence and disclose remaining limitations.

Issues must remain open until their acceptance criteria have been verified and the work has been integrated.

Use the actual Git identity of the member performing the work.

After creating the issues:

- Record actual issue numbers and URLs in PA4_Todo.md.
- Reference assigned issues in each member's executable prompt in brief.md.
- Map every rubric requirement to an accountable issue.
- Verify that issue assignments, checklist ownership, dependencies and file boundaries agree.
- Ensure no work package is duplicated.

PA4_Todo.md is the authoritative execution checklist.

GitHub issues are the actionable work packages.

brief.md contains the executable assistant prompts.

Each serves its own purpose without unnecessary duplication.

Huy maintains the master checklist. Each member maintains their own AI evidence.

Query GitHub again after setup and verify that all required issues actually exist with the correct milestone, assignees, labels and dependencies.

Report actual issue numbers, URLs and assignments.

If authentication, permissions or collaborator identity cannot be verified, complete every operation that is safely possible and report the exact blocker.

Never guess usernames or claim successful GitHub operations without verification.

Do not ask Huy to manually create issues that you have permission to create yourself.

Obtain human authorization before commits, pushes, merges, destructive database operations, release tags or official submissions.

## 6. Create the definitive PA4_Todo.md

Create PA4_Todo.md at the repository root.

This must be the single authoritative PA4 execution checklist, designed to the highest standard of completeness, precision, correctness, maintainability and practical usability.

Cover all ten PA4 rubric criteria:

1. Contract served — 15 points.
2. Rules R1–R8 — 15 points.
3. Whole flow on the real API — 10 points.
4. Structure, database and seed — 5 points.
5. Sign-in, JWT and roles — 10 points.
6. Security flaws S1–S5 — 15 points.
7. Tests — 10 points.
8. Brief and rules file — 5 points.
9. AI-LOG.md — 10 points.
10. Commit history — 5 points.

Organize the checklist into:

- Baseline audit and setup.
- Architecture and contract preparation.
- Shared foundation checkpoint.
- Huy's implementation.
- Hoc's implementation.
- Phuc's implementation.
- Integration and cross-owner review.
- Security and regression verification.
- Documentation and evidence.
- Clean-copy marking simulation.
- Submission readiness.

Every actionable item must use a Markdown checkbox and identify:

- Owner.
- Corresponding GitHub issue.
- Prerequisites.
- Required implementation.
- Acceptance criteria.
- Verification method.
- Required evidence.

Map every endpoint, R1–R8, S1–S5, C1–C11, rubric criterion and submission artifact to the responsible task.

Include a concise file-ownership matrix and execution order showing what runs concurrently and what must wait.

Use simple, stable task names and actual file paths.

Do not duplicate issue descriptions or introduce complicated identifiers.

Do not mark anything complete without actual verification.

A code change, generated document or isolated passing test does not alone establish completion.

Huy updates the master checklist using verified handoffs and integrated evidence. Other members report completed items without concurrently editing the shared checklist.

Ensure PA4_Todo.md is complete enough that the team does not need another planning document.

## 7. Establish the PA4 technical baseline

Preserve the existing React/Vite frontend.

Prefer the following simple, reliable backend stack unless repository evidence justifies a better rubric-compliant choice:

- Node.js 22.
- Express.
- PostgreSQL 17.
- pg with parameterized queries.
- JWT with explicit algorithm and signature verification.
- bcryptjs or Node.js crypto.scrypt.
- Minimal centralized validation.
- A maintained multipart upload library.
- Local filesystem CV storage through UPLOAD_DIR.
- Node.js test runner or an appropriate HTTP testing framework.

Select and document exact libraries and conventions during setup.

Avoid packages requiring installation scripts, native compilation or external engine downloads.

The backend must satisfy the lecturer's actual marking environment:

- server/package.json.
- Committed server/package-lock.json.
- npm ci --ignore-scripts.
- PORT and all-interface binding.
- API under /api.
- DATABASE_URL as the only database connection source.
- Centralized environment configuration.
- Committed schema or migrations.
- Deterministic and repeatable npm run seed.
- npm test against an initially empty database.
- Offline operation after dependency installation.
- Startup within 30 seconds.
- Tests within 5 minutes.
- Compatibility with one CPU, 1 GB memory and the official process limit.

Document every environment variable in server/.env.example, with placeholders for secrets and appropriate deterministic non-secret defaults.

Use an explicit configurable application clock compatible with the official seed and PA3 walkthrough.

Never depend on the actual current date for the marking story.

Require JWT_SECRET at startup and fail clearly when missing. Never use a fallback secret.

Seed all five required demo accounts, Student A's A01 and A02, Student B's separate application, the required internal screening note on A01 and all related entities.

Inspect existing seed and contract identifiers before changing them.

The current PA3 contract already describes A03 and the next application as A04. Do not blindly shift identifiers a second time.

Ensure interviewer qualifications and assignments support both the intended workflow and PA4 security checks.

Preserve applicable product-owner decisions, screening publication behavior, first-fit scheduling, assessment restrictions and final-result publication semantics.

## 8. API contract and backend correctness

Audit every endpoint and example in docs/api/.

Preserve the PA3 API contract as the source of truth.

Do not invent unnecessary endpoints or replace working frontend interfaces.

The official contract checker runs examples sequentially across files.

The PA4 marking procedure also resets the database and server before each individual contract file and each BACKEND.md check.

Explicitly support both execution models:

- Complete ordered contract-check run.
- Each individual contract file on a fresh seed.
- Each documented BACKEND.md check on a fresh seed.

When examples require additional state, provide the necessary setup requests through the API and document changes in the appropriate Changes section.

Ensure those setup requests remain compatible with the complete ordered run.

Where the two execution models cannot be reconciled without a genuine contract amendment, resolve and document the discrepancy before implementing dependent code.

Never weaken authorization, validation or confirmed-state locking merely to make examples pass.

Make genuine contract corrections before corresponding implementation. Commit them separately and record what changed and why.

Keep the official contract checker unmodified.

Require correct status codes, response shapes, nested fields and documented error semantics.

Validate body, path and query inputs before use.

Handle malformed JSON, unknown fields, missing IDs, invalid types and invalid limits correctly.

Use the existing centralized error shape. Never expose stack traces.

Enforce all business rules on the server:

- R1: Campaign publication validation.
- R2: Valid applications and CVs only.
- R3: One application per student and position.
- R4: Independent screening decisions and notes.
- R5: Valid first-fit scheduling.
- R6: Recheck applicant, interviewer and room conflicts after every edit.
- R7: Confirmation prerequisites and immutable confirmed state.
- R8: Assigned interviewer assessment, per-application decisions and notifications.

Use database constraints and transactions where necessary to protect invariants against concurrent requests, duplicate submissions, stale-state changes and partial writes.

Keep existing demo-only workflow controls explicitly scoped and safe. They must not become a bypass for authentication, authorization, validation or protected business invariants.

## 9. Security requirements

Treat S1–S5 and JWT criteria as mandatory acceptance gates.

S1 — Injection prevention:

- Parameterize all database queries.
- Allowlist dynamic filter and sort fields.
- Test injection against sign-in and every relevant search, filter and sort parameter.

S2 — Secrets:

- No real secrets in code, configuration or Git history.
- No fallback credentials.
- Audit every accessible branch and commit.
- Verify startup failure without JWT_SECRET.
- Report any exposed secret for authorized human remediation.

S3 — CORS:

- Prefer same-origin relative /api requests through the existing proxy.
- Avoid unnecessary CORS.
- If required, use an explicit configured allowlist.
- Verify that unauthorized origins receive no permissive CORS headers.

S4 — Authorization:

- Verify role, ownership and assignment on every protected resource operation.
- Test successful authorized access and unauthorized access for every relevant role.
- Ensure applicants and interviewers never receive private screening notes through any endpoint, projection, list, export, download, error or nested response.

S5 — Upload security:

- Enforce the exact 5 MB limit.
- Verify PDF magic bytes.
- Generate storage names on the server.
- Prevent path traversal.
- Use private storage and authorized downloads.
- Serve stored CVs as application/pdf.
- Ensure rejected uploads leave no files or invalid application records behind.

Also verify:

- Password hashing.
- Identical responses for unknown accounts and incorrect passwords.
- JWT expiry no greater than 24 hours.
- Missing tokens.
- Forged signatures.
- Altered payloads.
- Expired tokens.
- alg:none.
- Server-side role enforcement.
- Sign-out clearing the frontend token.

Use synthetic demo and test data only.

Never commit real student CVs, personal data or credentials.

## 10. Mandatory tests-first development

For every implementation task, enforce this sequence:

1. Establish a clean Git checkpoint.
2. Record the actual assistant request.
3. Write meaningful HTTP tests before implementing the target behavior.
4. Run the tests and observe genuine RED failures for the correct reasons.
5. Inspect and commit the RED tests before implementation, after human approval.
6. Implement the smallest complete production change.
7. Run the unchanged tests and verify GREEN.
8. Run relevant regression and security checks.
9. Inspect the actual diff, including git diff -- server/test and staged changes.
10. Record genuine results, evidence and human review.
11. Commit the implementation separately after approval.

Use at least one real HTTP test named with each R1–R8 and S1–S5 identifier first.

Negative tests must include meaningful positive control requests where necessary, so missing endpoints cannot accidentally satisfy security tests.

Provide deterministic setup and test isolation against an initially empty database.

Keep test-first evidence verifiable after integration.

Never alter the test, contract, seed, assertion, gate or expected result merely to make failing implementation pass.

Do not leave skipped, focused or unfinished tests.

Do not mock critical production behavior instead of testing it.

Do not introduce CI steps that cannot fail.

Verify the originally committed test versions against final implementation.

Never fabricate RED/GREEN evidence, incidents, approvals or historical commits.

## 11. Append complete executable PA4 prompts to brief.md

Append a clearly separated PA4 section without modifying existing PA3 content.

The PA4 section must include:

- Current technical brief and constraints.
- Team responsibilities.
- Exact ownership boundaries.
- Shared foundation requirements.
- Integration dependencies.
- Approved execution order.
- Three complete, separately labelled, ready-to-copy AI-agent prompts:
  - Huy.
  - Hoc.
  - Phuc.
- A concise integration and final submission prompt for Huy.

Write all prompts in English.

Every member prompt must be directly usable by copying its entire text and pasting it into an AI coding agent.

Do not require complicated invocation syntax, cryptic identifiers, manual placeholder substitution or assembling multiple prompt fragments.

Each member prompt must independently identify:

- The member and assigned responsibilities.
- Actual GitHub issues and URLs.
- Exact allowed file paths.
- Prohibited cross-owner modifications.
- Required foundation and prerequisites.
- Relevant checklist items.
- Applicable endpoints, business rules and security requirements.
- Tests-first development sequence.
- Required verification.
- Git checkpoint and review requirements.
- AI evidence recording.
- Completion and handoff criteria.

Require the AI agent to perform the member's authorized work rather than merely generate another plan.

Dependent tasks must not begin until their prerequisites are verified.

At the end of every task, require the agent to report:

- Actual changes.
- Verified acceptance criteria.
- Test and gate results.
- Remaining blockers.
- Relevant commits.
- Checklist items supported by evidence.

Keep the prompts precise, powerful, self-contained and non-redundant.

Reference repository documentation instead of unnecessarily repeating the entire rubric.

Separate prepared prompts from actual execution records.

## 12. AI evidence and harness history

Continue using the existing evidence structure:

docs/ai-prompts/huy.md
docs/ai-prompts/hoc.md
docs/ai-prompts/phuc.md

docs/ai-logs/huy.md
docs/ai-logs/hoc.md
docs/ai-logs/phuc.md

Append PA4 sections to each member's own files.

Never edit another member's evidence.

Each AI agent must record exact actual prompts and genuine follow-ups chronologically.

For every AI-assisted task, record:

- Actual date and member.
- Tool used.
- Asked for.
- Kept.
- Changed.
- Rejected.
- Verification performed.
- Relevant test results.
- Commit references.
- Genuine human decisions.
- Remaining limitations.

Follow the official AI-LOG template.

Pay particular attention to genuine assistant mistakes, the checks that caught them, the requested corrections and the verification of those corrections.

Never invent mistakes or incidents to satisfy the rubric.

Record genuine test failures, gate failures, review findings and rule changes when they happen.

Huy must consolidate verified member evidence into the root AI-LOG.md incrementally after reviewed work is integrated, using separate meaningful commits.

Perform a final consolidation after all three members complete PA4.

Do not postpone all root AI-LOG.md updates until the end because PA5 explicitly grades the history of its growth.

Append the actual assistant requests to the execution-record section of brief.md in their real order.

Maintain genuine formatter, linter, tests and CI gates during PA4.

Audit the existing harness instead of assuming those gates already exist.

Introduce necessary missing gates as genuine PA4 engineering work.

Where actual findings justify assistant-rule changes, document the reason and commit the rules-file change separately.

Ensure AGENTS.md remains concise, product-specific, accurate and directly usable by AI coding agents.

Its never list must cover:

- Committing secrets.
- Unparameterized queries.
- Unrestricted CORS.
- Changing tests merely to pass.
- Unauthorized contract or seed changes.
- Schema changes outside the agreed mechanism.
- Cross-owner changes.
- Real personal data in prompts or fixtures.
- Fabricated evidence.

Preserve authentic evidence needed later for PA5 without creating PA5-specific documents or issues yet.

## 13. PA4 final verification and submission

Prepare a complete PA4 acceptance and submission checklist.

BACKEND.md must contain all nine required sections:

1. Team.
2. How to run it.
3. Demo accounts.
4. Data model.
5. Rules and checks.
6. Uploads.
7. Sign-in.
8. Product owner decisions.
9. Not done.

Include one traceable row for every R1–R8 and S1–S5 rule with:

- Actual enforcement file.
- Actual HTTP test name.
- Independently reproducible requests or commands.
- Required setup state.
- Expected results.

Record the exact seeded internal screening note on A01.

Document the database version, installation commands, startup instructions, test commands and every environment variable.

Verify all C1–C11 steps using rebuilt client/dist/ against the real Express server.

Confirm that:

- Frontend API paths remain relative.
- A 401 redirects to sign-in with an appropriate message.
- Signing out clears the token.
- Server validation messages are displayed.
- Unassigned reasons are displayed.
- Conflict reasons are displayed.
- Confirmation-refusal reasons are displayed.
- Authorized CV uploads and downloads work.
- Browser operation requires no external network.
- Created state survives server restart without reseeding.
- The frontend does not depend on the mock.

Simulate the official marking procedure from a fresh repository copy and isolated database:

- npm ci --ignore-scripts in server/.
- npm test against an initially empty database.
- npm run seed.
- Repeat seed and verify deterministic state.
- npm start.
- Full official contract checker.
- Individual contract-file checks with fresh seed and server.
- Every BACKEND.md rule and security check.
- Frontend build.
- Offline browser walkthrough.
- Restart and persistence verification.
- JWT secret rotation and frontend 401 behavior.
- Security and regression checks.
- Git history and secret audit.

Inspect every contract checker NOTE, not only its exit code.

Verify original tests, commit chronology, grading evidence and English-language submission documentation.

Prepare an honest SELF_ASSESSMENT_REPORT.md with one evidence-backed row per PA4 criterion.

Do not automatically claim 100/100.

After human approval, package one PA4 ZIP containing the repository folder, its real hidden .git directory and rebuilt client/dist/.

Exclude:

- All node_modules/.
- Real .env files.
- Uploaded files.
- course-materials/.
- Secrets.
- Unrelated temporary artifacts.
- Other submission archives.

Use the filename:

24127044-24127177-24127505_<verified-PA4-total>.zip

Extract the actual ZIP into a fresh directory and verify its contents, Git integrity, configuration, build, marking procedure and score consistency.

Preserve the exact verified archive and submission commit.

Huy submits PA4 manually.

Do not transition to PA5 until Huy explicitly confirms that submission has occurred.

## 14. PA5 transition — strictly deferred

Only after Huy explicitly confirms PA4 submission:

- Start from the exact preserved PA4 submission commit.
- Read the complete PA5 rubric again.
- Create PA5_Todo.md for the first time.
- Append the PA5 section below PA4 in the existing brief.md.
- Append PA5 sections to existing AI evidence files and root AI-LOG.md.
- Create the actual PA5 GitHub milestone, necessary labels and issues.
- Assign every issue to the verified GitHub account of its owner.
- Synchronize actual issue numbers and URLs with PA5_Todo.md and brief.md.
- Provide new ready-to-copy PA5 prompts for Huy, Hoc and Phuc.
- Preserve submitted PA2, PA3 and PA4 entries verbatim.

Apply the same automated GitHub setup, non-overlapping ownership and verification standards used in PA4.

Do not merely draft PA5 issues.

PA5_Todo.md must meet the same highest standards of correctness, completeness, precision, actionability and evidence traceability as PA4_Todo.md.

Cover all six PA5 criteria:

1. Rules file and its changes — 15 points.
2. Gates that run and can fail — 25 points.
3. Self-review — 25 points.
4. AI-LOG.md for the whole project — 20 points.
5. Human gates — 10 points.
6. Harness commit history — 5 points.

Use this initial division, refining it against actual remaining work:

Huy:

- Rules-file timeline.
- HARNESS.md ownership.
- Human gates.
- Historical evidence consolidation.
- Root documentation.
- Self-assessment.
- Integrated verification.
- Final release.

Hoc:

- Test-gate verification.
- Security regression verification.
- Genuine self-review evidence.
- Reproducibility of test results.
- Cross-checking incident and fix-commit references.

Phuc:

- Formatter and linter verification.
- CI workflow and gate verification.
- Evidence that each gate can fail.
- Genuine CI history.
- Required Actions screenshots.

Assign every shared file to exactly one owner.

Ensure all three members can perform their independent PA5 tasks concurrently.

Create HARNESS.md with all seven official sections:

1. Team.
2. The gates.
3. How to run them.
4. Rules file timeline.
5. Self-review.
6. Human gates.
7. What we would change.

Ground every historical claim in actual Git history, AI logs, gate outputs or CI runs.

Verify that formatter, linter and tests use documented commands and CI runs the same commands on every push.

For each gate, identify a genuine RED run or commit and corresponding correction.

Controlled gate-failure demonstrations must be genuine and accurately labelled, not misrepresented as historical assistant mistakes.

Identify at least three genuine self-review incidents from at least two milestones, including at least one caught by an automated gate, if supported by the available history.

Trace every incident to actual evidence, fix commits and subsequent rule changes or the documented reason no rule was needed.

Identify at least two genuine rules-file changes traceable to incidents or AI-log entries, if supported by history.

Document actual human approvals and at least one genuine task the team chose not to delegate, including the reason and matching evidence.

If historical evidence is missing, disclose the gap honestly. Do not fabricate past events or manufacture semester-long history.

Prepare:

- checks/gates-final.txt from real gate commands in a fresh copy.
- checks/ci-runs.png from the actual GitHub Actions page, showing runs from multiple milestones, including a genuine red run.
- Final SELF_ASSESSMENT_REPORT.md.
- Final frontend and backend build.

Prepare evidence against a verified release candidate, incorporate the required submission files, obtain approval and tag the exact submitted commit final.

Re-run all documented gate commands from a fresh checkout of final and verify that the archived evidence corresponds to that build.

If verification requires changes, do not silently move the final tag. Report the issue and follow an explicitly approved release correction process.

Prepare one independently verified PA5 ZIP containing the required repository folder, real .git directory, final tag, final build, rules, gate configuration, HARNESS.md, AI-LOG.md, checks and self-assessment.

Exclude node_modules/, real .env files, uploaded files, course-materials/, secrets and unrelated temporary artifacts.

Use:

24127044-24127177-24127505_<verified-PA5-total>.zip

The submitted PA5 build must be the exact build used for PA6.

Huy submits PA5 manually.

## 15. Current execution authorization and deliverables

Execute PA4 setup now.

You are authorized to:

- Inspect the local workspace and GitHub repository.
- Read the official materials.
- Audit the existing implementation, architecture, harness and evidence.
- Create PA4_Todo.md.
- Append PA4 to brief.md.
- Prepare the three complete member prompts.
- Update AGENTS.md for PA4.
- Append genuine setup evidence to the appropriate existing AI records.
- Configure Git ignore rules.
- Directly create the actual PA4 GitHub milestone.
- Directly create necessary GitHub labels.
- Directly create all required PA4 GitHub issues.
- Assign those issues to verified team members.
- Link issue dependencies.
- Synchronize actual issue references across repository documentation.
- Verify all completed setup operations.

Do not stop at planning or issue drafts.

Do not prematurely implement members' assigned feature work or bypass tests-first history.

Define the shared architecture, interfaces, ownership boundaries and foundation implementation requirements during setup.

Any foundation implementation must follow the recorded tests-first workflow and required authorization checkpoints.

Retain human approval for commits, pushes, merges, destructive operations, release tags and official submissions.

Do not begin PA5.

Before finishing, independently audit the entire setup as a strict lecturer and senior engineer.

Verify:

- Every PA4 rubric requirement is covered.
- Every API endpoint has an owner.
- Every C1–C11 step has an owner.
- Every R1–R8 and S1–S5 rule has an owner.
- Every required artifact has an owner.
- Every checklist item is actionable and verifiable.
- Actual GitHub issues exist and are correctly assigned.
- GitHub issues, PA4_Todo.md and brief.md agree.
- Workload distribution is reasonable.
- Parallel responsibilities have non-overlapping file ownership.
- Shared dependencies and integration order are explicit.
- All three member prompts are directly executable.
- Tests-first and Git history requirements are explicit.
- Previous milestone content and history are preserved.
- Local course materials and secrets are excluded.
- No grading evidence is fabricated.
- No unnecessary planning document or duplicated specification exists.
- No PA5-specific work has started.

Resolve every discovered setup defect within the authorized scope before reporting completion.

Your final response must be concise and in Vietnamese, containing:

1. Verified repository baseline.
2. Files created and updated.
3. Final team responsibility and file-ownership matrix.
4. Actual created GitHub issues, URLs, assignees and milestone.
5. Exact execution order and parallel work.
6. Locations of the three ready-to-copy PA4 prompts.
7. Verification results and unresolved blockers.
8. The exact next action Huy should take.

The setup must be complete, accurate, actionable, conflict-resistant, rubric-aligned and independently verifiable.

Do the actual workspace and GitHub setup. Do not merely describe what you intend to do.
~~~~


#### 4 December 2026 — Huy, setup PR authorization

<pre>Tôi duyệt tạo nhánh `feat/pa4-huy` ngay trong thư mục ClubFlow hiện tại. Kiểm tra lại diff, commit đúng 9 tệp setup PA4, push nhánh và mở PR vào `main` để tôi review. Dừng trước merge và trước khi sửa hợp đồng trong issue #8.  </pre>

#### 4 December 2026 — Huy, issue 8 contract reconciliation

Codex on `feat/pa4-huy` at `23882cce5ae4642e6929472e82f93127ee30e00b`. The current slice is issue #8.

~~~~text
For Thái Quang Huy (24127177), team lead. Execute the next open, authorized slice of your PA4 work on feat/pa4-huy. Use main as the integration branch. Read these assigned issues in order:
https://github.com/ThaiQuangHuy2906/clubflow/issues/8 — contract reconciliation
https://github.com/ThaiQuangHuy2906/clubflow/issues/9 — shared Express/PostgreSQL foundation
https://github.com/ThaiQuangHuy2906/clubflow/issues/10 — campaign backend and browser integration

For #8, begin from the reviewed, committed setup. Own docs/api/*.md, PA4_Todo.md, brief.md, AI-LOG.md, FRONTEND.md migration note and your personal evidence. Compare all 94 historical executable examples and the 27 indexed methods with the rubric decisions in PA4_Todo.md. Resolve duplicate 409 with the owned ID, valid PDF with untrusted name, A01 private note, persistent seed/clock, verified tokens and per-file versus full replay. Keep the workflow's original positive, negative and stateful HTTP checks in a self-contained final transcript. Document actual amendments in Changes, obtain review and a separate integrated contract commit before implementation. Record differences expected on the PA3 mock. Do not edit the historical mock in this task.

For #9, own server/package*.json, server/.env.example, server/src/{app,index,config}.js, server/src/{db,middleware,auth,demo}/**, server/test/{foundation,helpers}/**, server/{eslint.config.js,.prettierrc.json,.prettierignore}, .github/workflows/pa4.yml, .gitignore, checks/pa4-foundation.*, client/package*.json, client/vite.config.js and client/src/{api.js,auth.jsx,router.jsx,main.jsx,ui.jsx,styles.css}. Establish the agreed empty router exports once, then transfer them. Own POST /api/auth/login and POST /api/demo/steps. Establish schema/seed, test infrastructure, C2, S1–S3, shared S4 and R7 support. Wire the real format/lint/HTTP test CI, real JWTs/roles, private storage, UTC+7 business clock and shared same-client transaction and locking rules. Test startup/refusals on the actual server, seed twice and prove isolated fixture helpers. Obtain review and merge authorization. Give Học and Phúc the integrated SHA, commands, column names, router/service exports, fixture entry points and verification before they begin.

After #9, run #10 concurrently with their #11/#12. Own server/src/campaign/**, server/test/campaign/** and client/src/features/campaign/** except Phúc's InterviewSetupPage.jsx, InterviewSetupFields.jsx, interviewSetupForm.js, interviewSetupForm.test.js, interview-setup.css and checks/verify_interview_setup.py. Own GET /api/campaign, GET and PUT /api/campaign/draft, POST /api/campaign/publication. Prove C1/C3, R1, R7 and safe role projections against the real API. Your evidence files are docs/ai-prompts/huy.md and docs/ai-logs/huy.md. Use the Contract and seed decisions, Shared foundation checkpoint and Campaign checklist sections. Return the actual contract/feature handoffs; #13 has a separate prompt.

Use only the current project checkout. Check AGENTS.md, PA4_Todo.md, docs/api/, the current callers/tests and the issue on GitHub. Verify your own Git identity and a reviewed clean checkpoint. Obtain permission for any new directories and for every commit, push, merge, destructive DB operation or release. Do not advance into dependent work on an unmerged foundation. Do not alter another owner's files, the checker, contract, seeds or test expectations to get a pass. Escalate a shared defect to Huy with the affected caller and a failing check; continue independent work.

For each implementation slice, append the actual request and follow-ups verbatim to your own prompt file in order. Establish the real HTTP harness first. Write an English test named with the applicable R/S ID first, with a successful authorized control and an observable state assertion. Run it RED for the intended behavior, inspect the diff and obtain human approval to commit only the test and its genuine evidence. Ask for the implementation only after the RED checkpoint. Implement the smallest complete change, run the unchanged tests GREEN, then relevant regressions, permission, race and rollback checks. Inspect the whole diff, git diff -- server/test, git diff -- docs/api mock and git diff --cached against the starting commit. Keep feature/resource commits distinct from the test commits; no squash or history rewrite.

Append an English entry to your own log with actual date, tool, Asked for, Kept, Changed, Rejected, commands, results, human decisions, SHAs and limitations. Never manufacture an incident. Hand off exact paths, accepted criteria, commands/results, unresolved blockers, RED/GREEN commits and the PA4_Todo.md boxes the evidence supports. Reference the issue in your PR; Huy alone reviews/integrates, updates the shared checklist and closes after verification.
~~~~

#### 4 December 2026 — Huy, local contract commit approval

<pre>Tôi đã review hợp đồng #8. Duyệt commit local đúng 17 tệp tài liệu trên `feat/pa4-huy`. Báo SHA và kết quả kiểm tra sau commit. Dừng trước push.  </pre>

#### 4 December 2026 — Huy, contract publication and merge approvals

<pre>Duyệt push `feat/pa4-huy` tại `2373f9b` và mở PR vào `main` với `Refs #8`. Xác minh SHA trên GitHub, ghi kết quả checker và dừng trước merge.  </pre>

<pre>Tôi duyệt merge PR #15 tại `2373f9b` vào `main` bằng merge commit. Kiểm tra lại SHA và trạng thái CI ngay trước khi merge, rồi báo SHA tích hợp. Dừng trước issue #9.  </pre>

#### 4 December 2026 — Huy, issue 9 HTTP harness preparation

Codex on `feat/pa4-huy` at brief revision `ed8a200854b6796ed1584e2a10954ffac8ba2088`.

<pre>Duyệt tạo 5 thư mục `server/`, `server/src/`, `server/test/`, `server/test/helpers/`, `server/test/foundation/` trong checkout hiện tại. Đưa `feat/pa4-huy` tới SHA `ed8a200` bằng fast-forward, chuẩn bị bộ kiểm thử HTTP tối thiểu theo hợp đồng 404 và kiểm tra install hook của dependency trước khi xin duyệt cài. Dừng trước commit, push và các phần còn lại của #9.  </pre>

#### 4 December 2026 — Huy, approved install and 404 replay

<pre>Duyệt chạy `npm ci --ignore-scripts` trong `server/`, bao gồm việc tạo `server/node_modules/` và các thư mục con theo lockfile đã kiểm. Dùng Node 22.13+ trong dòng 22; nếu cần cài thêm runtime thì hỏi trước. Chạy nguyên bài 404, báo assertion và phản hồi HTTP thực tế. Dừng trước khi sửa handler, commit hoặc push.  </pre>

#### 4 December 2026 — HTTP foundation and 404 RED checkpoints

<pre>Kiểm tra diff và đề xuất danh sách tệp cho commit nền HTTP và commit RED 404 riêng. Xác minh thứ tự đó cho phép chạy lại đúng assertion đã thất bại. Dừng trước stage, commit, sửa handler và push.  </pre>

<pre>Duyệt stage và commit local đúng 4 tệp nền HTTP đã liệt kê. Kiểm tra diff đã stage trước khi commit và danh sách tệp từ SHA sau commit. Giữ bài 404 và 5 tệp hồ sơ ngoài commit. Dừng trước commit RED, sửa handler và push.  </pre>

<pre>Duyệt chạy lại nguyên bài 404 trên Node 22. Nếu status 404 đạt và assertion `Content-Type` vẫn nhận `text/html` thay vì `application/json`, cập nhật hồ sơ rồi stage và commit local đúng bài test cùng 5 tệp hồ sơ. Báo SHA và kết quả kiểm tra. Dừng trước sửa handler và push.  </pre>

#### 4 December 2026 — Huy, implement the API 404 fallback

<pre>Duyệt sửa tối thiểu handler cho đường dẫn API không tồn tại theo hợp đồng `404 NOT_FOUND`. Giữ nguyên bài test ở `61947c7`, chạy lại trên Node 22, báo kết quả và phản hồi JSON thực tế. Dừng trước commit và push.  </pre>

#### 4 December 2026 — Huy, local API 404 implementation commit approval

<pre>Duyệt kiểm tra diff và commit local đúng `server/src/app.js` cùng 5 tệp hồ sơ #9. Xác minh bài test giữ nguyên từ `61947c7`, chạy lại trên Node 22 và báo SHA. Dừng trước push và phần tiếp theo của #9.  </pre>

#### 4 December 2026 — Huy, startup positive control

<pre>Duyệt fast-forward `feat/pa4-huy` tới `2956402` và chuẩn bị entry point `npm start` tối thiểu dùng `createApp()` hiện có. Kiểm chứng ca cấu hình hợp lệ bằng HTTP thật trên Node 22, báo cổng và địa chỉ bind. Dừng trước triển khai kiểm tra `JWT_SECRET`, thao tác DB, commit và push.  </pre>

#### 4 December 2026 — Huy, local startup commit approval

<pre>Duyệt kiểm tra diff và commit local phần `npm start` cùng hồ sơ kiểm chứng. Chạy lại ca HTTP hợp lệ trên Node 22 và báo SHA. Dừng trước test hoặc triển khai kiểm tra `JWT_SECRET`, thao tác DB và push.  </pre>

#### 4 December 2026 — Huy, PA4 execution and S2 startup request

Brief revision: `b9322fc`.

~~~~text
Tôi là Thái Quang Huy (24127177), team lead ClubFlow. Hãy thực thi toàn bộ phần PA4 thuộc Huy theo thứ tự #9 → #10 → #13 và tự tiếp tục mọi việc đã đủ điều kiện. Dùng “PA4 Huy” và, khi đủ điều kiện, “PA4 Integration” trong brief.md làm đặc tả thực thi. Đọc AGENTS.md, PA4_Todo.md, docs/api/, rubric và issue tương ứng. Bắt đầu bằng kiểm tra GitHub, SHA, CI, Git identity và checkout thực tế. Mốc bàn giao gần nhất là main@b9322fc.

QUYỀN TÔI DUYỆT CHO ĐỢT NÀY
- Chỉ làm trong checkout ClubFlow hiện tại, trên feat/pa4-huy, tích hợp vào main. Được fast-forward an toàn; không tạo worktree, clone hay bản sao làm việc phụ. Giữ nguyên thay đổi chưa commit của người khác.
- Tôi duyệt tạo các thư mục đúng phạm vi Huy đã liệt kê trong checklist cho #9, #10 và #13. Được cài dependency đúng danh sách dự án sau khi kiểm tra phiên bản, lockfile và install hook; dùng npm ci --ignore-scripts. Khi cần dependency mới ngoài danh sách, hỏi tôi.
- Tôi duyệt stage, commit local theo từng mục đích, push nhánh, mở PR với Refs #N và merge bằng merge commit cho phần Huy đã review. Trước mỗi lần merge, xác minh lại head SHA, diff, trạng thái CI và các phép kiểm bắt buộc. Giữ nguyên các commit RED/GREEN. Không force-push, squash hoặc ghi lại lịch sử.
- Được tạo, seed và reset DB/schema PostgreSQL 17 cục bộ dành riêng cho test của đợt này. Trước thao tác phá huỷ phải xác minh đích thực sự là DB test riêng do đợt này tạo. Nếu chỉ có DATABASE_URL trỏ tới DB có sẵn, dùng chung hoặc chưa rõ chủ sở hữu, dừng phần DB và hỏi tôi. Không dùng cloud trả phí, deploy hay đưa secret vào log.

BẮT ĐẦU NGAY
- #9: làm bài RED S2 cho startup trước. Dùng entry point thật trên Node 22, một đối chứng hợp lệ gửi được HTTP và ba ca JWT_SECRET thiếu, rỗng, toàn khoảng trắng. Cô lập môi trường tiến trình con để .env của máy không làm sai kết quả. Ghi assertion và kết quả từng ca.
- Hoàn thành phần còn lại của #9 theo checklist: config/startup, schema/seed lặp lại được, login/JWT/role, demo clock, private storage, transaction/locking, fixture cô lập, router exports, format/lint/test và CI PostgreSQL 17. Trước khi bàn giao cho Học và Phúc, kiểm tra trên SHA đã tích hợp; chuẩn bị một tin nhắn có SHA, lệnh chạy, tên cột, exports, fixture và kết quả thật.
- #10: sau khi #9 đã tích hợp, làm bốn operation campaign và tích hợp trình duyệt thật; chứng minh C1/C3, R1, R7 và quyền xem dữ liệu. Huy có thể làm #10 trong khi Học làm #11 và Phúc làm #12. Giữ đúng sáu tệp C4 của Phúc và phạm vi ứng dụng của Học.
- #13: chuẩn bị bằng chứng độc lập khi có thể. Chỉ nghiệm thu toàn bộ sau khi #10/#11/#12 đã tích hợp. Chạy đúng cả hai chế độ checker, từng phép kiểm BACKEND.md trên seed riêng, kiểm tra restart, quyền, race/rollback, browser C1–C11 và dist offline. Hoàn thiện tài liệu tiếng Anh và bảng tự đánh giá dựa trên kết quả thật. Trình điểm đề xuất và phạm vi đóng gói cho tôi duyệt trước khi tạo ZIP/tag. Tôi tự nộp Classroom.

CÁCH LÀM LIÊN TỤC
- Với mỗi rule: đọc hợp đồng và caller, viết test HTTP có ID và đối chứng, chạy RED đúng nguyên nhân, kiểm tra diff rồi commit riêng test cùng bằng chứng. Lỗi import, DB chưa sẵn sàng hay sai môi trường không được tính là RED nghiệp vụ.
- Sau khi có SHA RED, gửi tôi MỘT tin ngắn gồm rule, SHA, assertion thực tế và câu duyệt triển khai để tôi trả lời. Có thể gom nhiều SHA RED độc lập đã thực sự kiểm chứng vào cùng một yêu cầu duyệt. Chỉ triển khai các rule sau khi nhận câu trả lời đó. Không tự sinh lời duyệt hoặc ghi prompt trước thành prompt sau.
- Khi tôi duyệt triển khai, tự làm trọn phần tương ứng: code tối thiểu, chạy nguyên test tới GREEN, regression phù hợp, kiểm tra diff, cập nhật bằng chứng, commit, push và mở PR. Gộp các rule liên quan trong một PR có thể review, giữ từng commit riêng. Khi cần tôi review, đưa một bản tổng hợp có head SHA, phạm vi, CI, kết quả và quyết định cần tôi xác nhận. Sau review, tự thực hiện các bước Git đã duyệt; không hỏi lại từng lệnh.
- Nếu bị chặn bởi việc của Học/Phúc, tiếp tục phần độc lập của Huy. Khi hết việc có thể làm, báo đúng blocker, ai xử lý và bằng chứng cần để tiếp tục. Không làm thay dưới danh tính đồng đội. Không báo hoàn thành khi chỉ mới có code, mock hoặc kế hoạch.
- Log nguyên văn yêu cầu thực tế theo thứ tự; ghi rõ lệnh, kết quả, SHA, giới hạn và quyết định của con người. Sau mỗi mốc chỉ báo ngắn: đã xong gì, bằng chứng ở đâu, đang làm tiếp gì, tôi có cần hành động không. Không dừng chỉ để đề xuất một bước đã được duyệt trong prompt này.
~~~~

#### 4 December 2026 — Huy, S2 startup implementation approval

<pre>Duyệt triển khai S2 từ RED `c8fa337`: từ chối khởi động trước khi mở cổng nếu `JWT_SECRET` thiếu, rỗng hoặc toàn khoảng trắng. Giữ nguyên test, chạy GREEN và regression, rồi tiếp tục commit, push và mở PR theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, PR 19 review and foundation continuation

<pre>Tôi đã review PR #19 tại `2b326da` và duyệt merge bằng merge commit nếu SHA, phạm vi 8 tệp và trạng thái CI vẫn phù hợp. Xác minh SHA tích hợp rồi tiếp tục #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, continue foundation verification

<pre>Tiếp tục đi.</pre>

#### 4 December 2026 — Huy, shared startup configuration implementation approval

<pre>Duyệt triển khai kiểm tra cấu hình khởi động từ RED `f958d72`. Từ chối trước khi mở cổng ở cả 5 ca đã tái hiện, giữ nguyên bài test, bổ sung `server/.env.example` theo checklist, rồi chạy GREEN và hồi quy trước khi commit, push và mở PR.  </pre>

#### 4 December 2026 — Huy, prompt evidence correction and PR 20 approval

<pre>1. Ảnh - Bạn bỏ cái dấu "\" đi được ko, sao cái prompt tôi gửi nó ko có cái "\" mà này nó lại hiện vậy, khắc phục cái lỗi đó đi, đừng bao giờ xảy ra nữa.
2. Tôi đã review PR #20 tại `7b54570` và duyệt merge bằng merge commit nếu SHA, phạm vi 9 tệp và trạng thái CI vẫn phù hợp. Xác minh SHA tích hợp rồi tiếp tục #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, PR 21 merge and schema and seed request

<pre>Tôi đã review PR #21 tại `17fa2d7` và duyệt merge bằng merge commit nếu SHA, phạm vi 8 tệp và CI vẫn phù hợp. Sau khi xác minh SHA tích hợp, tiếp tục phần schema và seed của #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, schema and demo seed implementation approval

<pre>Duyệt triển khai schema và seed demo của #9 từ RED `a47ab69` theo checklist. Giữ nguyên bài test. Hoàn thiện 5 tài khoản băm bằng scrypt, hồ sơ A01–A03, ghi chú riêng A01, CV riêng và bộ đếm A04. Chạy GREEN, kiểm tra seed lặp, cách ly và rollback trên PostgreSQL 17 riêng, rồi commit, push và mở PR với `Refs #9` theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, PR 22 merge and foundation continuation

<pre>Tôi đã review PR #22 tại `2d0d82b` và duyệt merge bằng merge commit nếu SHA, phạm vi 13 tệp và trạng thái CI vẫn phù hợp. Xác minh SHA tích hợp rồi tiếp tục #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, C2 sign-in implementation approval

<pre>Duyệt triển khai C2 từ RED `999836c`. Giữ nguyên hai bài test. Gắn `POST /api/auth/login` vào Express, tra tài khoản bằng truy vấn PostgreSQL có tham số, kiểm mật khẩu bằng scrypt và phát JWT HS256 có hạn tối đa 24 giờ. Trả đúng lỗi 400 và 401 theo hợp đồng, giữ nguyên trạng thái demo, chạy GREEN và hồi quy, rồi commit, push và mở PR với `Refs #9` theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, PR 23 merge and foundation continuation

<pre>Tôi đã review PR #23 tại `f593dbe` và duyệt merge bằng merge commit nếu SHA, phạm vi 13 tệp và trạng thái CI vẫn phù hợp. Xác minh SHA tích hợp rồi tiếp tục #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, shared S4 and demo steps implementation approval

<pre>Duyệt triển khai xác thực S4 dùng chung và `POST /api/demo/steps` từ RED `d1b74ba`. Giữ nguyên ba bài test. Xác minh JWT HS256 và hạn dùng, tra vai trò hiện tại trong PostgreSQL, rồi triển khai `beginCreation`, `pastClose` và `pastInterviews` theo hợp đồng. Dùng cùng một kết nối PostgreSQL cho giao dịch và khóa hàng chiến dịch. Chạy GREEN, hồi quy, kiểm tra yêu cầu đồng thời và rollback, rồi commit, push và mở PR với `Refs #9`.  </pre>

#### 4 December 2026 — Huy, PR 24 merge and foundation continuation

<pre>Tôi đã review PR #24 tại `d2d8d30` và duyệt merge bằng merge commit nếu SHA, phạm vi 11 tệp và trạng thái CI vẫn phù hợp. Xác minh SHA tích hợp rồi tiếp tục #9 theo quy trình đã duyệt.  </pre>

#### 4 December 2026 — Huy, PR 25 merge and foundation handoff

<pre>Tôi đã review PR #25 tại `7a3a08e` và duyệt merge bằng merge commit nếu SHA, phạm vi 34 tệp và cả hai lượt CI vẫn phù hợp. Sau merge, xác minh trên SHA tích hợp và hoàn tất hồ sơ bàn giao #9 cho Học và Phúc.  </pre>

#### 5 December 2026 — Huy, PA4 final corrections, integration and marking

Codex began on the local `feat/pa4-huy` checkout aligned to `main@60b3f73`. The actual request and scope decisions follow. [Review, test and verification evidence](checks/pa4-acceptance.md)

<pre>Bạn sửa hết toàn bộ luôn đi, cho hoàn thành hết PA4 cho tôi, đảm bảo không sai sót. Lập checklist lỗi và sửa từng lỗi cho tôi. Merge hết vào main, và hoàn thành PA4 cho tôi.</pre>

<pre>Duyệt trước cho các bản sửa PA4 của Huy, giữ riêng commit RED và bản sửa</pre>

<pre>Duyệt thư mục kiểm thử trong repo, reset DB chuyên dùng và tạo/kiểm ZIP</pre>

The personal registers retain the owners' executed messages and approvals. [Huy](docs/ai-prompts/huy.md) · [Học](docs/ai-prompts/hoc.md) · [Phúc](docs/ai-prompts/phuc.md)

#### 5 December 2026 — Huy, PA4 score and evidence review

<pre>Tôi muốn nó lên 100/100</pre>


## PA5 execution brief

For the ClubFlow team. After Huy integrates the setup on `main`, each member copies the **entire text block under their name once**. These three prepared prompts cover the assignment through review and handoff. Actual invocations belong in the execution record below. [Authoritative checklist](PA5_Todo.md) · [PA5 milestone, due 7 December 2026 at 22:00 ICT](https://github.com/ThaiQuangHuy2906/clubflow/milestone/2)

| Member | Issue and verified assignee | Dependency |
|---|---|---|
| Huy | [#40 · ThaiQuangHuy2906](https://github.com/ThaiQuangHuy2906/clubflow/issues/40) | Start independently. Final acceptance requires the merged handoffs from #38 and #39. |
| Hoc | [#38 · KoKoNutKing](https://github.com/ThaiQuangHuy2906/clubflow/issues/38) | Integrated setup on main. Its handoff unblocks #40. |
| Phuc | [#39 · thphuc06](https://github.com/ThaiQuangHuy2906/clubflow/issues/39) | Integrated setup on main. Its handoff unblocks #40. |

### Huy — Complete PA5 Execution Prompt

```text
I am Thái Quang Huy (24127177, ThaiQuangHuy2906), ClubFlow’s integrator. Execute my entire PA5 assignment through the verified submission handoff using this one request. My issue is https://github.com/ThaiQuangHuy2906/clubflow/issues/40. I alone approve integration and manually submit. Use the English dossier requirements and acceptance checkboxes in PA5_Todo.md, particularly “Huy · dossier and integration” and “Final build and release”.

1. Before editing, read AGENTS.md, PA5_Todo.md, my issue and its two dependencies, the prior assessment/AI logs, BACKEND.md, FRONTEND.md, the reviewed docs/api/, owner decisions, actual harness/workflow and relevant historical patches. Use the private PA5 rubric, official templates, final brief and checker where available to me. Verify the submitted PA4 SHA 691898608978fc6e817303158e354474e7b4a10f and archive digest in the checklist. Fetch live refs; check status, Git author/email, gh api user and the integrated setup on origin/main. Work in my primary checkout on feat/pa5-huy. Reuse existing branch/PR safely and record setup/base/head. If setup has not landed, finish its review/approval handoff first. Preserve others’ work. On resume, inspect actual files, refs, approvals, issues, runs and logs and continue only unfinished items.
2. Follow my exact writable paths in “Owners, writable paths and handoffs”; everything else is read-only. I own root documents, my personal evidence, final build and release evidence, and bounded late repairs. Học owns test evidence and Phúc owns CI evidence and the PNG. Route cross-owner changes to the named owner; continue independent work. Record this actual request and real follow-ups chronologically in docs/ai-prompts/huy.md and append dated Tool, Asked for, Kept, Changed and Rejected in docs/ai-logs/huy.md as work happens. Append verified activity to root brief.md and AI-LOG.md. Keep prepared prompts distinct. Preserve PA2–PA4 submissions and original tests verbatim.
3. Start all independent work now. Audit every rules-file change with git log --follow -p and verify merge-only wording, date, SHA, changed lines and actual motivation. Check two incident/log-to-rule links and correct AGENTS.md only where the project needs it. Trace human-controlled decisions, actual operator, reasons and sources; verify one real piece of work retained by humans against a matching log or record the gap. Inspect accessible Git history for secrets without printing them. Draft all seven English HARNESS.md sections from the checklist. Verify contributors and historical limits. Update checkboxes using actual evidence; no provisional score from ambition.
4. Review each available handoff independently: https://github.com/ThaiQuangHuy2906/clubflow/issues/38 (KoKoNutKing) and https://github.com/ThaiQuangHuy2906/clubflow/issues/39 (thphuc06). Open each original detector, fix diff, PR head, CI run, gate command, original test and screenshot. Check all actual diffs, including staged, new files, server/test and docs/api/mock boundaries. Return concrete defects to the owner. Obtain my approval before each exact-head merge, preserve commits, verify ancestry on main and integrate genuine members’ evidence as it arrives. Complete independent tasks first; then monitor outstanding reviews/handoffs where possible. If another person must act, give their issue, head, exact missing evidence and resume condition. Both accepted PRs are required for final release.
5. Consolidate the gate matrix, fresh-copy setup, historical timeline, at least three supported assistant mistakes across at least two milestones (one automated catch), human gates and evidence-based reflection. Follow the checklist to verify every cited commit, gate RED, restored GREEN and three sampled root log entries. State any unsupported historical criterion. Confirm the documentation works without the private checker; run my additional official PA4 acceptance separately. Run HTTP/security, literal originals, client/mock, both contract modes, independent per-rule checks, offline marking, both C1–C11 browser paths, PDF authorization, restart persistence and 401 behavior. Rebuild and verify client/dist against Express with mock stopped. For a genuine product defect, reproduce first with my reserved test/positive control, get its separate RED commit approved, correct inside my ownership and rerun unchanged GREEN and regressions. Investigate failures and repeat until acceptance or a documented external blocker.
6. Preserve earlier assessments. Write the official English PA5 report with member lines, six evidence-backed rows, the verified sum, omissions and reflection. Freeze the tested build and dist bytes in the approved Git tree. Independently verify the candidate in an approved fresh copy. Present the SHA and exact tag operation for my approval. Check out final in another approved fresh directory, run every documented gate and generate checks/gates-final.txt from actual tagged stdout/stderr and exit codes. Preserve and compare the candidate and tagged outputs. Keep the tag immutable; stop for a release correction if substantive results change. With explicit packaging approval, create the numerically scored ZIP, including real .git, the exact PA6 build and all required evidence, with the checklist exclusions. Extract the actual archive freshly; check CRC, Git integrity, SHA/tag, tracked bytes, dist hashes, dossier, filename/score and replay. Give me the ZIP path/hash, exact commit, outputs and limitations. I perform the Classroom upload; record submission only with confirmation.
7. Prepare meaningful, separate changes for rules, gates and AI evidence as they occur. Before any commit, push, PR publication, merge, new directory/fresh copy, destructive operation, tag or packaging, request the exact applicable human approval and continue automatically when approved. Never force-push, squash evidence or rewrite history. No additional task prompt is required. Report each accepted requirement, evidence path/SHA, pending decision and who must act.
```

### Hoc — Complete PA5 Execution Prompt

```text
I am Lê Nguyễn Quốc Học (24127044, KoKoNutKing). Execute my complete test-harness and self-review assignment through Huy’s verified PR handoff under https://github.com/ThaiQuangHuy2906/clubflow/issues/38. Use the “Học · tests and self-review” checkboxes and rubric 2, 3, 4 and 6 in PA5_Todo.md. The tracked materials are sufficient. I do not need access to Huy’s private course materials.

1. Before editing, inspect AGENTS.md, PA5_Todo.md, my live issue, prior personal/root evidence, checks/pa4-acceptance.md, BACKEND.md, FRONTEND.md, docs/api/, PA3_PLAN.md, the actual test runner/fixtures, callers, CI and relevant Git history. Verify my Git name/email and gh api user; fetch refs, inspect dirty/staged files and verify origin/main includes the integrated PA5 setup descended from PA4 691898608978fc6e817303158e354474e7b4a10f. In my existing primary checkout create or safely resume feat/pa5-hoc. Record actual base/head. On repeat, inspect current files, PRs, CI, approvals and logs and resume unfinished items without duplicating evidence or commits.
2. Write only the Học paths enumerated in the checklist and issue: checks/pa5-test-evidence.md, my prompt/log registers, the assigned server/client tests, campaign Python checks, mock test and two checks scripts. Preserve Huy’s two reserved release tests. Root docs, product sources, dependencies, configuration, other owners’ evidence and all other paths are read-only. Record this actual prompt and follow-ups verbatim in docs/ai-prompts/hoc.md and keep dated Tool, Asked for, Kept, Changed and Rejected entries in docs/ai-logs/hoc.md while working. Document real mistakes, corrections, commands, outcomes, SHAs and limits. Record human-only work only when verified.
3. Audit and execute every test work item. Use the checked-in Node 22/PG 17 instructions, a dedicated disposable DB and fresh authorized environment. Run npm ci --ignore-scripts and npm test in server/, plus the root command node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs. Inspect actual HTTP and security tests, positive/refusal controls, frontend/browser scope, TAP failure/zero-test handling, mocks, and what CI actually executes. Map each gate to purpose, config/origin, cwd, command, RED/repair and clean results. Trace first-added test blobs, run exact originals against the candidate and inspect RED-to-fix ancestry for R1–R8/S1–S5. Preserve the historical R6 mismatch and R3/S1/S3 limits. Record counts and skips on the actual SHA. If a genuine historical failure is missing, use a labelled controlled local demonstration with a restored GREEN. An existing historical limitation stays visible.
4. Establish at least three genuine assistant mistakes across two milestones, one originally caught by an automated gate. Follow the PA3 PR #4 review and PA4 gate/fix leads. For each cite the original assistant output/log, detector and observation, fix commit/diff, verification and subsequent rule or reason none was needed. Distinguish synthetic experiments, planned tests-first REDs and actual mistakes. Report only corroborated incidents. Investigate failures, repair only owned test/harness defects against independent expectations, preserve original assertions and rerun unchanged tests/regressions. For a product/config defect send Huy the path, expected contract, minimal defensive test evidence and owner needed; continue the other tasks.
5. Inspect every added/modified/staged file, git diff -- server/test, git diff -- docs/api mock and the full branch diff. Put a gate matrix, original-test results, incident rows and limitations in checks/pa5-test-evidence.md. Prepare separate meaningful commits under my actual identity. Request exact approvals before commit, push, PR publication, destructive operations or new directories/fresh copies. Resume automatically after approval. Do not merge into main. Open or prepare my PR to main for Huy with my tested head, commands/exits, evidence paths and outstanding limits. Check CI, address Huy’s feedback and verify the handoff/merge on https://github.com/ThaiQuangHuy2906/clubflow/issues/40. If waiting on another person, finish all independent tasks and give a resumable blocker with the exact decision required. Report every completed requirement, its evidence and what remains; the same prompt covers review corrections.
```

### Phuc — Complete PA5 Execution Prompt

```text
I am Trần Hoàng Phúc (24127505, thphuc06). Execute my complete formatter, linter and CI assignment through Huy’s verified PR handoff under https://github.com/ThaiQuangHuy2906/clubflow/issues/39. Follow “Phúc · formatting, lint and CI” and rubric 2, 3, 4 and 6 in PA5_Todo.md. Use the tracked files and GitHub; Huy’s private course materials are unnecessary.

1. Before editing, inspect AGENTS.md, PA5_Todo.md, my live issue, BACKEND.md, FRONTEND.md, checks/pa4-foundation.md, checks/pa4-acceptance.md, personal/root AI records, manifests/locks, test entry points, gate code, .github/workflows/pa4.yml and actual Actions history. Verify my Git name/email and gh api user, status/index, branches and live origin/main. Ensure the integrated setup descends from PA4 691898608978fc6e817303158e354474e7b4a10f. Create or safely resume feat/pa5-phuc in my primary checkout and record base/head. On repeat inspect current progress, approvals, PRs, images and CI before resuming only unfinished work.
2. Use only the exact Phúc file list in the issue and checklist: checks/pa5-ci-evidence.md, checks/ci-runs.png, my two registers, the existing workflow, both manifests and locks, the listed ESLint/Prettier files, lock preflight and marking shell script. Product/test sources, root/shared docs and other members’ files are read-only. Keep the actual invocation and real follow-ups verbatim in docs/ai-prompts/phuc.md; write dated Tool, Asked for, Kept, Changed and Rejected in docs/ai-logs/phuc.md during work. Log real checks, decisions, rejected changes, failures and fixes. Keep controlled demonstrations separate from assistant incidents.
3. Trace every non-test gate’s scope, tool/config, origin commit, command/cwd, execution location and actual failure. Cross-check test commands with Học’s interface, independently of his PR. Run the PA5_Todo command inventory on a fresh approved setup, with pinned Node 22, PostgreSQL 17, locked installs and Docker for isolated marking. Verify local/CI parity, real unfiltered pushes, propagated exit codes and actual job output. Check the historical Prettier/ESLint nonzero controls and reproduce whenever proof is insufficient. For missing RED evidence use a reversible harmless fixture/input only in an approved isolated environment or branch, run the documented command, record the intended failure, restore owned input and obtain clean GREEN. Do not weaken rules, suppress errors, change a test, or create a broken push for a photo. Correct only demonstrated issues within ownership; review exact config/lock diffs, obtain dependency approval if required, then repeat affected commands and CI.
4. Inspect real PA4 Actions jobs 47397749966 and 47398388842 and commits 39e9dd4 and 15cd992, including the failing marking step. Record run links, dates, event, head, original failure and correction. After approval, push meaningful PA5 work and verify a real PA5 run. Capture the actual repository Actions page as checks/ci-runs.png: show PA4 and PA5 plus a red run and the green correction where supported. Use a real page/filter and legible capture; no edited screenshot, montage or fabricated history. Record URL/filter, IDs, dates, conclusions and visible limitations in checks/pa5-ci-evidence.md. If blocked on a run/permission, verify other gates and prepare the rest of the handoff.
5. Inspect all staged/unstaged/new files, full branch diff, gate configs, server/test and docs/api/mock boundaries. Submit the evidence matrix, original image, exact commands, historical limits and real current head/run. Prepare meaningful separate commits as work occurs, requesting exact human approval before commit, push, PR publication, new directories/fresh copies and destructive operations. Resume automatically on approval. A second approved screenshot commit may follow the first genuine PA5 run. Prepare/open the PR to main for Huy, check final-head CI and handle review corrections in this assignment. Verify Huy’s received handoff on https://github.com/ThaiQuangHuy2906/clubflow/issues/40; Huy alone approves and merges. Report each requirement with evidence, remaining limitation and owner of any outstanding decision.
```

### PA5 execution record

Only a request actually sent appears here. Huy appends each member’s verified invocation and follow-ups after receiving the personal record.

<details>
<summary>5 December 2026 · Huy’s actual PA5 setup request</summary>

<pre># CLUBFLOW — PA5 MASTER SETUP AND AUTONOMOUS TEAM EXECUTION

Repository: https://github.com/ThaiQuangHuy2906/clubflow

PA4 has been successfully submitted. I explicitly authorize the transition to PA5.

Act as a senior software architect, harness engineer, security engineer, QA lead, GitHub maintainer and strict CSC13008 lecturer.

Your objective is to establish the complete PA5 execution environment and prepare the team to achieve the highest legitimately achievable marks, with maximum correctness, reproducibility, authentic evidence and minimum collaboration overhead.

The most important requirement is that, after your setup, each team member needs to copy and send only ONE complete prompt from brief.md to their AI coding agent to execute their entire assigned PA5 workload from start to finish.

Do not require separate prompts for individual issues, implementation steps, tests, reviews, documentation, corrections or handoffs.

Prioritize quality and correctness over implementation time. Avoid overengineering, unnecessary documentation, duplicated requirements and complicated workflows.

## 1. Inspect authoritative materials and the submitted baseline

Before making changes, thoroughly inspect the actual local workspace, repository implementation, Git history, branches, tags, collaborators, issues, pull requests, GitHub Actions runs, tests, configurations and historical evidence.

Read the complete official materials in the local course-materials/ directory, especially:

- PA5-rubric-harness-and-ai-dossier.pdf
- PA4-rubric-express-back-end.pdf
- ClubFlow-final-project-brief.pdf
- contract-check.mjs
- contract-check-README.md

Locate and read the official AI-LOG.md and SELF_ASSESSMENT_REPORT templates if available.

Inspect all relevant repository files, including:

- AGENTS.md
- brief.md
- AI-LOG.md
- PA4_Todo.md
- PA3_PLAN.md
- PA2_CLUBFLOW_SOURCE_OF_TRUTH.md
- BACKEND.md
- FRONTEND.md
- SELF_ASSESSMENT_REPORT.md
- docs/api/
- docs/ai-prompts/
- docs/ai-logs/
- checks/
- .github/workflows/
- server/
- client/
- mock/

Read actual implementations and historical diffs rather than relying only on documentation claims.

Verify the exact submitted PA4 commit using the submission archive, available tags and local evidence. Do not assume that the latest main commit is necessarily the submitted commit.

Preserve the exact submitted PA4 snapshot and archive.

The PA5 rubric is the authoritative grading specification. The final project brief, applicable product-owner decisions and docs/api/ govern product behavior.

Never commit, push or package course-materials/. Verify that it remains ignored and untracked.

Hoc and Phuc must be able to execute their entire assigned workload without access to Huy's private course-materials/ directory.

## 2. Preserve all previous milestones

Continue directly from the verified PA4 baseline.

Preserve all previously submitted PA2, PA3 and PA4 content, implementation, prompts, AI logs, evidence and Git history.

Append PA5 below the existing content of brief.md and AI-LOG.md.

Continue using the existing personal AI evidence files.

Preserve previous self-assessments while clearly identifying the current PA5 assessment and total.

Update AGENTS.md only where necessary to reflect genuine current requirements, conventions and lessons.

Never rewrite, backdate, fabricate or artificially reconstruct previous milestone history.

Do not unnecessarily rebuild the existing frontend, backend or harness.

PA5 is primarily the harness dossier and final-build milestone, not a new product-development assignment.

## 3. Establish complete rubric coverage

Audit the repository against all six PA5 criteria:

1. The rules file and how it changed — 15 points.
2. Gates that run and can fail — 25 points.
3. Self-review: what the harness caught — 25 points.
4. AI-LOG.md for the whole project — 20 points.
5. Human gates — 10 points.
6. Commit history of the harness — 5 points.

For every criterion, distinguish:

- Existing verified evidence.
- Existing evidence requiring further verification.
- Remaining actionable work.
- Historical limitations that cannot legitimately be repaired retroactively.
- Final acceptance requirements.

Inspect actual commits, configurations, AI logs, tests and CI runs before determining what remains.

Do not assume that a passing test, existing document or closed issue proves complete rubric compliance.

Target the highest rubric band wherever supported by genuine evidence. Never manufacture evidence to achieve a higher score.

## 4. Divide the entire PA5 workload among three members

Use the following initial responsibilities, refining the exact scope and workload after inspecting the actual repository.

Huy — Thái Quang Huy (24127177):

- Team leadership and integration.
- AGENTS.md audit and necessary rule improvements.
- Complete rules-file timeline.
- Human gates and genuine human decisions.
- HARNESS.md ownership and final consolidation.
- Root brief.md and AI-LOG.md.
- PA5_Todo.md.
- Verification of historical evidence.
- Review and integration of Hoc's and Phuc's work.
- Final regression verification.
- SELF_ASSESSMENT_REPORT.md.
- Final build, release evidence, Git tag and submission archive.

Hoc — Lê Nguyễn Quốc Học (24127044):

- Complete test-harness audit.
- Verification of backend HTTP tests, security tests and relevant frontend tests.
- Original test integrity and tests-first history.
- Reproducibility of test commands.
- Evidence that test gates genuinely detect incorrect behavior.
- Investigation of genuine assistant mistakes and self-review incidents.
- Verification of failure evidence, corrections and fix commits across milestones.
- Necessary authorized test-related improvements.
- Complete evidence handoff for HARNESS.md.

Phuc — Trần Hoàng Phúc (24127505):

- Complete formatter, linter and CI audit.
- Verification of existing gate configuration and execution commands.
- Consistency between local and CI commands.
- Evidence that formatter and linter gates genuinely fail when appropriate.
- Historical GitHub Actions RED/GREEN evidence.
- Genuine CI execution during PA5.
- Actual GitHub Actions screenshots.
- Necessary authorized formatter, linter and CI improvements.
- Complete evidence handoff for HARNESS.md.

All members must maintain their own AI prompts and logs.

Assign every writable file to exactly one owner, including package manifests, lockfiles, tests, gate configuration, workflow files and evidence files.

Huy exclusively owns shared root documentation and final integration artifacts.

Hoc and Phuc must deliver their dossier contributions through explicitly assigned evidence files, personal logs and pull requests rather than concurrently editing shared documents.

Keep the workload balanced and the ownership boundaries genuinely independent.

Allow all three members to begin their independent work concurrently after the setup is integrated.

Where a dependency exists, define the exact handoff and acceptance condition.

If an unexpected cross-owner modification is required, report it to Huy and continue independent work. Never silently modify another member's files.

## 5. Directly create the actual GitHub issues

You are explicitly authorized to create and configure the PA5 GitHub milestone, necessary labels, issues, dependencies and member assignments on ThaiQuangHuy2906/clubflow.

Use authenticated GitHub CLI or available GitHub tools.

Do not merely prepare issue drafts, suggest issue content or ask me to create issues manually.

Inspect existing GitHub resources first. Reuse suitable labels and avoid duplicate issues.

Verify the actual GitHub accounts of Huy, Hoc and Phuc using repository evidence and previous PA4 assignments.

Create a minimal but complete set of issues grouped by coherent ownership and deliverables. Prefer one primary execution issue per member, with a separate integration/release issue only if necessary.

Every issue must include:

- A concise English title prefixed with [PA5].
- Exactly one accountable owner and verified GitHub assignee.
- The PA5 milestone and relevant labels.
- Complete scope and deliverables.
- Applicable rubric criteria.
- Exact writable file boundaries.
- Prerequisites and actual issue dependencies.
- Markdown acceptance checklist.
- Required verification and authentic evidence.
- Explicit completion and handoff conditions.

Set the milestone deadline to December 7, 2026, at 22:00 ICT where supported.

Use main as the integrated branch and preferably one PA5 working branch per member:

- feat/pa5-huy
- feat/pa5-hoc
- feat/pa5-phuc

Follow existing repository conventions where more appropriate.

Huy alone approves integration and merges into main.

Preserve meaningful individual commits and genuine historical evidence. Never squash away grading evidence or force-push shared history.

Verify all created GitHub resources through actual GitHub queries.

Record their real issue numbers, URLs, assignees and dependencies in PA5_Todo.md and brief.md.

Do not guess usernames or claim that an operation succeeded without verification.

## 6. Create the definitive PA5_Todo.md

Create PA5_Todo.md at the repository root.

It must be the single authoritative PA5 execution checklist, meeting the highest standards of correctness, completeness, precision, actionability, maintainability and evidence traceability.

Organize it around:

- Submitted PA4 baseline.
- Repository and historical evidence audit.
- Team ownership and issue assignments.
- Huy's complete workload.
- Hoc's complete workload.
- Phuc's complete workload.
- Cross-owner handoffs and integration.
- All six rubric criteria.
- Final-build verification.
- Submission artifacts and release acceptance.

Every actionable item must have a Markdown checkbox, accountable owner, actual issue reference, necessary prerequisites, concrete acceptance condition, verification method and required evidence.

Map every rubric requirement and submission artifact to an accountable task.

Clearly distinguish completed work, remaining work and historical limitations.

Do not mark any item complete without actual verification.

Avoid redundant specifications and unnecessary task fragmentation.

Huy maintains the master checklist using verified member handoffs.

## 7. Generate exactly three complete execution prompts in brief.md

This is the central deliverable of the setup.

Append a clearly separated PA5 section below the existing PA4 content in brief.md without modifying previous milestone content.

The PA5 section must contain exactly three primary, complete, independently executable member prompts:

1. Huy — Complete PA5 Execution Prompt
2. Hoc — Complete PA5 Execution Prompt
3. Phuc — Complete PA5 Execution Prompt

Write all three prompts in English.

Each member must be able to copy their entire prompt once, paste it into their AI coding agent, and have that agent execute their complete assigned workload.

Do not require:

- Additional task-specific prompts.
- Separate issue invocation prompts.
- Manually substituted placeholders.
- Complicated task identifiers.
- Prompt assembly.
- Repeated instructions for routine implementation or verification.
- Access to private course materials.

Each prompt must contain or unambiguously reference:

- The member's identity and role.
- Actual assigned GitHub issues and URLs.
- Exact file ownership and prohibited modifications.
- Required repository documents and source-of-truth references.
- Branch and Git workflow.
- Complete ordered execution sequence.
- All assigned rubric requirements.
- Concrete deliverables.
- Tests and gate verification.
- Historical evidence investigation.
- Correction and regression requirements.
- Personal AI prompt and log recording.
- Commit and pull request requirements.
- Acceptance criteria.
- Final handoff conditions.

Each prompt must explicitly instruct the member's AI agent to:

1. Inspect the repository, assigned issues and checklist before editing.
2. Verify the correct branch, baseline and Git identity.
3. Execute every assigned task rather than merely describe a plan.
4. Automatically progress through independent tasks in the correct order.
5. Run the required checks and inspect actual outputs.
6. Investigate failures, identify root causes and implement authorized corrections.
7. Repeat verification until the acceptance conditions are satisfied or a genuine blocker is identified.
8. Inspect all actual diffs and protect previous tests, evidence and ownership boundaries.
9. Record authentic AI interactions, changes, rejected suggestions and verification results as work progresses.
10. Prepare meaningful commits and the complete pull request or handoff under the existing human approval rules.
11. Report every completed requirement, evidence location and unresolved limitation.

Do not ask for unnecessary clarification or routine continuation prompts. Make reasonable decisions within the assigned scope and record them.

Human approval remains mandatory for operations protected by AGENTS.md, including commits, pushes, merges, destructive operations, release tags and official submissions.

At an approval checkpoint, clearly state the exact operation requiring approval. Continue automatically after approval without requiring the member to send another task prompt.

If a genuine external dependency blocks one task, continue all other independent tasks. Provide an explicit blocked-state handoff when necessary.

The prompts must be resumable and idempotent: if an agent session ends or the same prompt is sent again, inspect the actual progress and continue unfinished work without duplicating completed changes, commits, issues or evidence.

Hoc's and Phuc's prompts must cover their complete workloads through verified handoff and pull request preparation.

Huy's prompt must cover both his own independent workload and the complete subsequent integration, dossier consolidation, final verification, self-assessment, final tag and submission archive.

Do not create a separate integration prompt for Huy.

Huy's single prompt must handle team dependencies by completing all independent work first, then integrating verified member handoffs when available. It must never falsely claim completion before those dependencies are satisfied.

Each prompt must be concise, precise, comprehensive, conflict-resistant and directly actionable.

Clearly separate prepared prompts from prompts actually sent. Do not record an unexecuted prompt as an actual AI interaction.

## 8. Define the mandatory harness and dossier acceptance requirements

Reuse and verify the existing PA4 harness.

Inspect the actual formatter, linter, test runner, HTTP and security tests, frontend tests, mock regressions, build checks, isolated marking checks and GitHub Actions workflows.

Require reproducible formatter, linter and test commands from a fresh copy.

Verify that CI runs the same documented commands on every push.

For every documented gate, identify its purpose, configuration, originating commit, actual command, execution location and genuine evidence that it can fail.

Use existing historical RED/GREEN evidence wherever possible.

Where failure evidence is missing, conduct accurately labelled controlled failure demonstrations in an isolated environment or authorized branch. Restore the correct state and verify GREEN.

Never misrepresent controlled experiments as historical assistant mistakes.

Never weaken assertions, skip tests, disable meaningful lint rules, suppress genuine failures or create gates that cannot fail.

Verify actual CI history across milestones. If earlier milestones lack CI runs, disclose the limitation honestly. Capture genuine PA5 runs without manufacturing earlier history.

HARNESS.md must be written in English with all seven official substantive sections:

1. Team.
2. The gates.
3. How to run them.
4. Rules file timeline.
5. Self-review.
6. Human gates.
7. What we would change.

Require the following:

Team:
Actual full names, student IDs and verified contributions.

The gates:
One row per gate with its purpose, tool, command, execution location, originating commit and real RED evidence.

How to run them:
Complete fresh-copy setup, dependency installation, database configuration, required environment variables, exact gate commands and GitHub Actions link.

Rules file timeline:
One row per actual rules-file change since its creation, identifying the date, commit, changed line and genuine reason. Trace at least two rule changes to authentic incidents or AI-log entries wherever supported.

Self-review:
Investigate at least three genuine assistant mistakes across at least two milestones, including at least one caught by an automated gate. For every supported incident, identify the incorrect assistant output, actual detection mechanism, correction, fix commit and resulting rule change or reason no rule was necessary.

Human gates:
Identify actual human-controlled operations, who performed them and where they are recorded. Document at least one genuine task the team chose not to delegate and why, supported by the corresponding AI-log evidence.

What we would change:
A concise, evidence-based reflection on which gate the team would introduce first in a future project and why.

Verify every historical claim against actual repository evidence.

If a historical requirement cannot legitimately be satisfied, document the precise gap and reflect it honestly in the self-assessment.

## 9. Preserve complete AI evidence

Continue using the existing files:

docs/ai-prompts/huy.md
docs/ai-prompts/hoc.md
docs/ai-prompts/phuc.md

docs/ai-logs/huy.md
docs/ai-logs/hoc.md
docs/ai-logs/phuc.md

Append PA5 sections without changing previous content.

Each member's AI agent must maintain only that member's personal evidence files.

Record exact actual prompts and follow-ups chronologically. Never invent unseen messages.

For each AI-assisted task, follow the official AI-LOG format:

- Actual date and task.
- Tool.
- Asked for.
- Kept.
- Changed.
- Rejected.

Include actual verification commands, results, relevant commits, genuine human decisions and unresolved limitations.

Focus on concrete assistant mistakes, the checks that caught them, requested corrections and verified outcomes.

Use Tool: none only for work genuinely performed without an assistant.

Huy incrementally consolidates verified member entries into the root AI-LOG.md under PA5 and appends actual prompts to the appropriate execution record in brief.md.

Do not postpone all logging until the end.

Keep genuine harness changes, rule changes and AI-LOG updates in meaningful separate commits.

Never fabricate or reconstruct historical evidence to satisfy the rubric.

## 10. Define complete final-build and release acceptance

Huy's single execution prompt must include the complete PA5 release workflow after the member handoffs are integrated.

Verify the final frontend and backend against the PA4 contract and all applicable ClubFlow requirements.

Run the necessary HTTP, security, contract, persistence, frontend and offline regression checks.

Any necessary product correction must use genuine tests-first development and preserve previous test integrity.

Rebuild client/dist/ and verify that the final build works independently of the mock.

Prepare all required PA5 submission artifacts:

- Complete frontend and backend.
- Real hidden .git directory.
- AGENTS.md.
- Formatter, linter and test-runner configurations.
- GitHub Actions workflow configuration.
- HARNESS.md.
- AI-LOG.md.
- brief.md.
- checks/gates-final.txt.
- checks/ci-runs.png.
- SELF_ASSESSMENT_REPORT.md.
- Environment example files.
- Other required existing project documentation.

Capture checks/gates-final.txt from actual gate executions in a fresh copy.

Capture checks/ci-runs.png from the actual GitHub Actions page, showing genuine runs from multiple milestones, including a RED run and its correction, as supported by the repository history.

Never fabricate or manipulate evidence screenshots.

Write an honest English PA5 SELF_ASSESSMENT_REPORT.md using the official template, with one evidence-backed row per criterion, correctly calculated total, remaining limitations and reflection.

Do not automatically claim 100/100.

Preserve the exact PA4 submission and previous assessment.

Prepare and verify the complete release candidate, including required evidence files.

Obtain human approval before creating the final tag.

Tag the exact approved submission commit as final.

Check out final into a fresh directory and execute every gate command documented in HARNESS.md.

Verify that checks/gates-final.txt corresponds to the actual final build and that the recorded gate commands and substantive results are reproducible. Preserve genuine final-run output and disclose any meaningful discrepancies.

Do not fabricate identical output or silently modify the tagged commit.

If the final verification fails, report the defect and follow an explicitly approved release correction process.

Package one PA5 ZIP containing the repository folder itself, its real hidden .git directory, final tag, complete build and required evidence.

Exclude:

- Every node_modules/ directory.
- Real .env files.
- Uploaded files.
- course-materials/.
- Secrets.
- Previous ZIP archives.
- Unnecessary temporary artifacts.

Use the filename:

24127044-24127177-24127505_&lt;verified-PA5-total&gt;.zip

Extract the actual ZIP into a fresh directory and verify its contents, Git integrity, final tag, build, reproducibility, evidence and filename/score consistency.

The submitted PA5 build must be the exact build used during PA6.

Huy performs the official submission manually.

## 11. Execute the actual PA5 setup now

Perform the workspace and GitHub setup rather than merely returning a plan.

You are authorized to:

- Audit the repository, submitted PA4 baseline and historical evidence.
- Create PA5_Todo.md.
- Append the complete PA5 section and exactly three primary execution prompts to brief.md.
- Update AGENTS.md where genuinely necessary.
- Record authentic setup prompts and AI logs.
- Configure necessary ignore rules.
- Directly create and configure the actual PA5 GitHub milestone, labels, issues, dependencies and verified member assignments.
- Establish exact non-overlapping file ownership.
- Synchronize all actual issue references.
- Verify all completed setup operations.

Do not prematurely execute the members' assigned workloads during setup.

Prepare the setup changes for Huy's review and integration so all members can obtain the same verified baseline from main.

Respect existing human approval requirements.

Before finishing, independently audit the entire setup as a strict lecturer, senior engineer and team lead.

Verify that:

- All six PA5 rubric criteria are completely covered.
- Every required deliverable has exactly one accountable owner.
- All actual GitHub issues exist and are correctly assigned.
- PA5_Todo.md, GitHub issues and brief.md agree.
- Parallel work has non-overlapping writable file ownership.
- Dependencies and handoffs are explicit.
- Previous submitted milestone content is preserved.
- All historical claims are grounded in genuine evidence.
- Every acceptance condition is objectively verifiable.
- All three member prompts are independently executable.
- Each member needs only one primary execution prompt for their entire workload.
- Huy's prompt includes complete final integration and submission preparation.
- No unnecessary follow-up prompt library or duplicated specification exists.
- Genuine blockers and historical limitations are disclosed.
- The release procedure satisfies PA5 and PA6 requirements.

Correct every discovered setup defect within the authorized scope before reporting completion.

Your final response must be concise and in Vietnamese, containing:

1. Verified PA4 baseline.
2. Existing PA5 evidence and remaining gaps.
3. Files created or updated.
4. Final responsibility and file-ownership matrix.
5. Actual GitHub issues, URLs, assignees and milestone.
6. Parallel execution order and necessary dependencies.
7. Exact locations of the three complete execution prompts in brief.md.
8. Setup verification results and genuine blockers.
9. The exact next action for Huy, Hoc and Phuc.

The final setup must be complete, precise, practical, conflict-resistant, rubric-aligned, independently verifiable and suitable for immediate end-to-end execution by each member's AI agent.

Do not merely provide a plan. Perform the actual setup.
</pre>

</details>


<a id="pa5-setup-publication-and-merge"></a>

#### 5 December 2026 — Huy, approve publication and merge of the PA5 setup

<pre>Tôi đã duyệt diff 8 tệp setup PA5. Hãy commit theo từng phần có ý nghĩa, push `feat/pa5-huy`, mở PR vào `main` và gửi tôi SHA để duyệt merge.&#32;&#32;
</pre>

<pre>Tôi duyệt merge PR #41 bằng merge commit nếu head vẫn là `3fd21494a6a45780e550866fc4a08191f02c83e3` và mọi kiểm tra của SHA này đều đạt. Sau merge, xác minh `main` trên GitHub và gửi tôi SHA tích hợp.
</pre>

<a id="pa5-huy-execution"></a>

#### 5 December 2026 — Huy, execute the PA5 integrator assignment

<pre>I am Thái Quang Huy (24127177, ThaiQuangHuy2906), ClubFlow’s integrator. Execute my entire PA5 assignment through the verified submission handoff using this one request. My issue is https://github.com/ThaiQuangHuy2906/clubflow/issues/40. I alone approve integration and manually submit. Use the English dossier requirements and acceptance checkboxes in PA5_Todo.md, particularly “Huy · dossier and integration” and “Final build and release”.

1. Before editing, read AGENTS.md, PA5_Todo.md, my issue and its two dependencies, the prior assessment/AI logs, BACKEND.md, FRONTEND.md, the reviewed docs/api/, owner decisions, actual harness/workflow and relevant historical patches. Use the private PA5 rubric, official templates, final brief and checker where available to me. Verify the submitted PA4 SHA 691898608978fc6e817303158e354474e7b4a10f and archive digest in the checklist. Fetch live refs; check status, Git author/email, gh api user and the integrated setup on origin/main. Work in my primary checkout on feat/pa5-huy. Reuse existing branch/PR safely and record setup/base/head. If setup has not landed, finish its review/approval handoff first. Preserve others’ work. On resume, inspect actual files, refs, approvals, issues, runs and logs and continue only unfinished items.
2. Follow my exact writable paths in “Owners, writable paths and handoffs”; everything else is read-only. I own root documents, my personal evidence, final build and release evidence, and bounded late repairs. Học owns test evidence and Phúc owns CI evidence and the PNG. Route cross-owner changes to the named owner; continue independent work. Record this actual request and real follow-ups chronologically in docs/ai-prompts/huy.md and append dated Tool, Asked for, Kept, Changed and Rejected in docs/ai-logs/huy.md as work happens. Append verified activity to root brief.md and AI-LOG.md. Keep prepared prompts distinct. Preserve PA2–PA4 submissions and original tests verbatim.
3. Start all independent work now. Audit every rules-file change with git log --follow -p and verify merge-only wording, date, SHA, changed lines and actual motivation. Check two incident/log-to-rule links and correct AGENTS.md only where the project needs it. Trace human-controlled decisions, actual operator, reasons and sources; verify one real piece of work retained by humans against a matching log or record the gap. Inspect accessible Git history for secrets without printing them. Draft all seven English HARNESS.md sections from the checklist. Verify contributors and historical limits. Update checkboxes using actual evidence; no provisional score from ambition.
4. Review each available handoff independently: https://github.com/ThaiQuangHuy2906/clubflow/issues/38 (KoKoNutKing) and https://github.com/ThaiQuangHuy2906/clubflow/issues/39 (thphuc06). Open each original detector, fix diff, PR head, CI run, gate command, original test and screenshot. Check all actual diffs, including staged, new files, server/test and docs/api/mock boundaries. Return concrete defects to the owner. Obtain my approval before each exact-head merge, preserve commits, verify ancestry on main and integrate genuine members’ evidence as it arrives. Complete independent tasks first; then monitor outstanding reviews/handoffs where possible. If another person must act, give their issue, head, exact missing evidence and resume condition. Both accepted PRs are required for final release.
5. Consolidate the gate matrix, fresh-copy setup, historical timeline, at least three supported assistant mistakes across at least two milestones (one automated catch), human gates and evidence-based reflection. Follow the checklist to verify every cited commit, gate RED, restored GREEN and three sampled root log entries. State any unsupported historical criterion. Confirm the documentation works without the private checker; run my additional official PA4 acceptance separately. Run HTTP/security, literal originals, client/mock, both contract modes, independent per-rule checks, offline marking, both C1–C11 browser paths, PDF authorization, restart persistence and 401 behavior. Rebuild and verify client/dist against Express with mock stopped. For a genuine product defect, reproduce first with my reserved test/positive control, get its separate RED commit approved, correct inside my ownership and rerun unchanged GREEN and regressions. Investigate failures and repeat until acceptance or a documented external blocker.
6. Preserve earlier assessments. Write the official English PA5 report with member lines, six evidence-backed rows, the verified sum, omissions and reflection. Freeze the tested build and dist bytes in the approved Git tree. Independently verify the candidate in an approved fresh copy. Present the SHA and exact tag operation for my approval. Check out final in another approved fresh directory, run every documented gate and generate checks/gates-final.txt from actual tagged stdout/stderr and exit codes. Preserve and compare the candidate and tagged outputs. Keep the tag immutable; stop for a release correction if substantive results change. With explicit packaging approval, create the numerically scored ZIP, including real .git, the exact PA6 build and all required evidence, with the checklist exclusions. Extract the actual archive freshly; check CRC, Git integrity, SHA/tag, tracked bytes, dist hashes, dossier, filename/score and replay. Give me the ZIP path/hash, exact commit, outputs and limitations. I perform the Classroom upload; record submission only with confirmation.
7. Prepare meaningful, separate changes for rules, gates and AI evidence as they occur. Before any commit, push, PR publication, merge, new directory/fresh copy, destructive operation, tag or packaging, request the exact applicable human approval and continue automatically when approved. Never force-push, squash evidence or rewrite history. No additional task prompt is required. Report each accepted requirement, evidence path/SHA, pending decision and who must act.
</pre>


<a id="pa5-huy-baseline-approval"></a>

#### 5 December 2026 — Huy, approve the local baseline checks

Huy selected this option when asked to authorize one baseline run under `.pa5-validation/preflight/`, its runtime subdirectories and cleanup of the test-owned schemas and `server/uploads/pa4-seed-*` fixtures created by the run.

<pre>Duyệt lượt kiểm thử baseline</pre>


<a id="pa5-huy-draft-approval"></a>

#### 5 December 2026 — Huy, approve the integrator draft checkpoint

Huy selected this option for a fast-forward to the approved setup, two commits covering the seven reviewed documents, push of the working branch and publication of a draft PR for issue #40. The approval covers the appended PA5 evidence in the brief and leaves the pre-existing editor changes in the working copy.

<pre>Duyệt 2 commit, push và Draft PR</pre>


<a id="pa5-phuc-execution"></a>

#### 6 December 2026 — Phuc, execute the PA5 formatter, linter and CI assignment (#39)

From [Phúc’s personal prompt register](docs/ai-prompts/phuc.md#pa5-1--pull-the-repository-and-execute-huys-assigned-pa5-block) (`feat/pa5-phuc`, base `eb83095798fadf462a1a3643b435869563737142`, head `991ca854f1144836c27e272367ac2d479da4fa2a`, merged via [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43)). Provenance: the prepared block `Phuc — Complete PA5 Execution Prompt` above was read from `main` at this request and not pasted verbatim into the message.

Initial request:

<pre>kéo repo về đi, sau đó xem prompt, brief Huy làm cho tôi,. Huy gửi tin nhắn "Setup PA5 đã có trên main. Mỗi bạn mở mục PA5 trong brief.md, copy toàn bộ khối dưới tên mình rồi gửi một lần cho AI agent đang mở repo ClubFlow.". Và tôi cần bạn làm toàn bộ việc mà Huy giao</pre>

Follow-up 1 (approving `.pa5-validation/phuc/`, the fresh clone and disposable Docker containers):

<pre>bạn làm được hết mà đúng không, làm đi, tôi bật docker rồi đso</pre>

Follow-up 2 (approving the first two commits without `Co-Authored-By`, pushing `feat/pa5-phuc` and opening PR #43):

<pre>đừng để coauthored by làm gì, với cả còn việc gì mà tôi có thể code thêm không, HUy sẽ là người gộp và test sau cũng được, đảm bảo xong toàn bộ</pre>

Follow-up 3 (approving the screenshot/run-evidence commit, the log commit and pushing them):

<pre>ok nha, và đồng thời xem coi có branch nào trên github thừa không thì xóa bớt nhé, làm xong đưa tôi tin nhắn ngắn gọn tôi handoff cho Huy qua tin nhắn</pre>


<a id="pa5-huy-pr43-review-and-merge"></a>

#### 7 December 2026 — Huy, review PR #43 and approve its merge into `main` (#39, #40)

Status check before review:

<pre>Kiểm tra trạng thái hiện tại, các issue, các PR, repo,.....</pre>

Independent review request for [PR #43](https://github.com/ThaiQuangHuy2906/clubflow/pull/43):

<pre>Thực hiện review chi tiết PR #43 (nhánh feat/pa5-phuc, head 991ca854f1144836c27e272367ac2d479da4fa2a, issue #39) tại repository d:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow.

Bối cảnh và phạm vi:
- Kiểm tra theo các yêu cầu của issue #39 và mục review/integrate của #40 trong PA5_Todo.md và AGENTS.md.
- Chỉ review và báo cáo kết quả cho Huy; không commit, không push, không approve và không merge PR #43 khi chưa có chấp thuận rõ ràng.

Các nội dung cần kiểm chứng:
1. Kiểm tra ancestry từ base eb83095798fadf462a1a3643b435869563737142, danh tính tác giả trên từng commit, và xác nhận toàn bộ diff chỉ nằm trong writable paths của Phúc (checks/pa5-ci-evidence.md, checks/ci-runs.png, docs/ai-logs/phuc.md, docs/ai-prompts/phuc.md), không chạm docs/api, mock, server/test, workflow hay lockfile.
2. Đọc toàn bộ checks/pa5-ci-evidence.md, docs/ai-logs/phuc.md và docs/ai-prompts/phuc.md; đối chiếu các lệnh, exit code, run ID, SHA và kết luận với GitHub Actions thực tế (47397749966, 47398388842, 47638227391, 47638246108, 47638787178, 47638792302) và với bảng gate trong HARNESS.md.
3. Mở kiểm tra ảnh checks/ci-runs.png xem có hiển thị rõ và trung thực các run PA4 đỏ/xanh và PA5, không cắt ghép, không lộ dữ liệu nhạy cảm hay tài liệu môn học riêng tư.
4. Đánh giá 2 câu hỏi Phúc nêu trong mô tả PR (mở rộng lock audit sang client/package-lock.json và bật branch protection cho main) kèm khuyến nghị ngắn gọn phù hợp với mốc PA5.

Đầu ra mong muốn: báo cáo review phân theo mức độ (Blocker / Cần sửa / Lưu ý), kết luận sẵn sàng hay chưa sẵn sàng để Huy approve merge PR #43 tại head 991ca854, và danh sách mục cần cập nhật vào HARNESS.md sau khi merge.</pre>

Explicit exact-head merge approval and dossier integration request:

<pre>Tôi phê duyệt merge PR #43 (nhánh feat/pa5-phuc, head 991ca854f1144836c27e272367ac2d479da4fa2a, issue #39) vào main bằng merge commit (không squash) tại repository d:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow.

Yêu cầu thực hiện:
1. Kiểm tra lại trước khi merge rằng head live của PR #43 vẫn đúng 991ca854f1144836c27e272367ac2d479da4fa2a và các check CI đều xanh. Không bật branch protection cho main và không mở rộng checks/pa4-foundation.mjs sang client/package-lock.json; để lại ghi chú review ngắn gọn trên PR #43 trả lời 2 câu hỏi của Phúc rồi thực hiện merge commit vào main.
2. Xác minh main trên origin sau merge, kiểm tra CI trên main, đồng bộ main local với origin/main và cập nhật nhánh feat/pa5-huy (đang ở 52e0f17) cho phù hợp mà không mất lịch sử commit.
3. Tích hợp bằng chứng #39 vào các file thuộc quyền ghi của Huy trên feat/pa5-huy:
   - Cập nhật HARNESS.md: bổ sung 7 synthetic controls (L1, L2, F1, E1, E2, E3, B1), link checks/pa5-ci-evidence.md và checks/ci-runs.png, phạm vi server/client lock audit (179 vs 54 package với fsevents optional), thực trạng main chưa bật branch protection, thống kê run PA4/PA5 chính xác (gồm #51-#55 của Huy, #56-#57 lúc chụp ảnh tại 3b9402c và #58-#59 tại 991ca85), và ghi chú MSYS_NO_PATHCONV=1 trên Windows Git Bash.
   - Tích 4 checkbox của Phúc trong PA5_Todo.md, cập nhật bằng chứng tiêu chí 2 trong SELF_ASSESSMENT_REPORT.md (giữ Pending), và nối nguyên văn các prompt/follow-up + log PA5 ngày 2026-12-06 của Phúc vào brief.md và AI-LOG.md (kèm ghi chú làm rõ câu "Not committed yet" ở docs/ai-logs/phuc.md:224 đã được commit ở acebfa6/991ca85).
4. Dừng trước khi commit/push các thay đổi mới trên feat/pa5-huy để báo cáo diff và xin phê duyệt commit/push riêng từ Huy.</pre>


<a id="pa5-huy-pr43-checkpoint-approval"></a>

#### 7 December 2026 — Huy, approve PR #43 integration commits, push and issue #39 closure (#39, #40)

<pre>Tôi đã kiểm tra diff 7 file tích hợp #39 trên nhánh feat/pa5-huy (hiện đang ở commit merge cục bộ 45a2ed41a993e1e29c99e592065a7806f6f19753) tại repository d:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow.

Tôi phê duyệt:
1. Kiểm tra lại git status và diff (không có file ngoài 7 file Huy-owned), tạo 2 commit riêng biệt trên feat/pa5-huy (không Co-Authored-By, không squash):
   - Commit 1: cập nhật dossier và checklist (HARNESS.md, PA5_Todo.md, SELF_ASSESSMENT_REPORT.md).
   - Commit 2: cập nhật sổ prompt/log gốc và của Huy (brief.md, AI-LOG.md, docs/ai-prompts/huy.md, docs/ai-logs/huy.md).
2. Push nhánh feat/pa5-huy lên origin (cập nhật Draft PR #42, vẫn giữ trạng thái Draft) và theo dõi CI đến khi hoàn tất.
3. Đóng issue #39 trên GitHub với ghi chú tham chiếu PR #43, merge commit 30e857163bcb69c572963a5ae765f3aefadb25e1 và main CI run 47728297597.
4. Báo cáo các SHA mới, kết quả CI trên feat/pa5-huy và trạng thái issue #38.</pre>


<a id="pa5-hoc-execution"></a>

#### 7 December 2026 — Hoc, execute the PA5 test gates and incident audit (#38)

From [Học’s personal prompt register](docs/ai-prompts/hoc.md#issue-38--pa5-execution-request--2026-12-07) (`feat/pa5-hoc`, base `30e857163bcb69c572963a5ae765f3aefadb25e1`, head `48d3e6992383f26621fd843a9858cf7cbaf8dd24`, merged via [PR #44](https://github.com/ThaiQuangHuy2906/clubflow/pull/44)). Provenance: Học composed the Vietnamese execution request below referencing issue #38, `PA5_Todo.md` and `Hoc — Complete PA5 Execution Prompt` in `brief.md` rather than pasting the prepared English block verbatim. PR #44 and its CI runs (`#63`, `#64`) were published after the recorded local commit approval (`Duyệt commit local`).

Initial request:

<pre>Thực hiện phần PA5 #38 của Lê Nguyễn Quốc Học (24127044, GitHub KoKoNutKing) trong ClubFlow. Kiểm chứng các bộ test, chạy lại phiên bản đầu tiên của các test, xác minh các lỗi thực tế của trợ lý và chuẩn bị PR có bằng chứng để Huy review. Hoàn thành các bước được phép và tiếp tục phần việc độc lập nếu đang chờ duyệt.

1. Xác minh checkout và phạm vi

Làm việc tại D:\Projects\School Project\clubflow. Thực hiện kiểm tra Git và đồng bộ metadata theo AGENTS.md trước khi thay đổi Git và sau khi chuyển nhánh. Đọc issue https://github.com/ThaiQuangHuy2906/clubflow/issues/38, mục “Học · tests and self-review · #38” trong PA5_Todo.md và mục “Hoc — Complete PA5 Execution Prompt” trong brief.md. Dùng các tài liệu này để đối chiếu tiêu chí 2, 3, 4 và 6.

Lần kiểm tra trước, main và origin/main cùng ở 30e8571, đã có setup PA5 và phần CI của Phúc. Checkout chính đang ở pa3/hoc-applications với 6 file sửa dở. Xác minh lại trạng thái thực tế, Git author, `gh api user`, nhánh và PR hiện có. Giữ nguyên phần PA3 đang làm dở. Chỉ tạo hoặc tiếp tục feat/pa5-hoc khi có checkout sạch phù hợp. Nếu cần thao tác với thay đổi PA3 hoặc tạo thư mục/bản sao mới, xin phép cho thao tác cụ thể và tiếp tục các bước đọc, kiểm kê trong lúc chờ.

2. Phân công việc có thể chạy song song

Được phép gọi subagent, bao gồm Kiro Worker. Giao việc đọc và xác minh theo hai hướng độc lập nếu môi trường hỗ trợ:

- Một subagent kiểm kê test, fixture, TAP reporter và cấu hình CI. Yêu cầu trả bảng R1–R8/S1–S5 với tên test, đường dẫn, tình huống được phép và bị từ chối, cùng các điểm thiếu bằng chứng.
- Dùng skill `kiro-worker` để giao Kiro truy vết lịch sử R6 và các đầu mối lỗi thực tế từ review PA3 PR #4 hoặc CI PA4. Yêu cầu trả SHA, file/diff hoặc permalink, kết quả quan sát ban đầu và các mắt xích chưa xác minh được.

Giới hạn các worker ở chế độ chỉ đọc. Agent chính tự đối chiếu các phát hiện, chạy các kiểm tra cần thiết và chịu trách nhiệm về báo cáo cuối. Nếu worker không khả dụng, tiếp tục trực tiếp.

3. Chạy test và lưu bằng chứng

Dùng Node 22.23.5, PostgreSQL 17 với DB kiểm thử riêng và khóa ký cục bộ. Theo BACKEND.md, chạy `npm ci --ignore-scripts` và `npm test` trong `server/`. Từ root chạy `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`. Đối chiếu lệnh, thư mục và phạm vi với CI. Ghi SHA, phiên bản, cwd, lệnh, exit code, số pass/fail/skip và đầu ra liên quan. Ghi rõ check nào là Node test, browser check hoặc kiểm tra thủ công.

Trong bản sao dùng một lần đã được phép, chạy lại nội dung nguyên bản của các test từ commit đầu tiên trên code ứng viên, với fixture và dependencies hiện tại. Đối chiếu với suite hiện tại. Truy vết R6 qua 83e23c4, 3b850f2 và 28d405c, rồi kiểm tra riêng các giới hạn của R3/S1/S3. Giữ nguyên assertions. Nếu thiếu bằng chứng RED lịch sử, có thể dùng một thử nghiệm có kiểm soát trong bản sao đã duyệt, ghi rõ kết quả nonzero và lần chạy lại exit 0 sau khi khôi phục.

4. Xác minh lỗi và xử lý phát hiện

Tìm ít nhất 3 lỗi thực tế của trợ lý qua ít nhất 2 milestone, trong đó ít nhất 1 lỗi ban đầu do kiểm tra tự động phát hiện. Với mỗi lỗi, trích đầu ra hoặc log gốc, nơi phát hiện, triệu chứng, commit sửa, kết quả kiểm chứng và quy tắc liên quan hoặc lý do không cần thêm quy tắc. Có thể bắt đầu từ review PA3 PR #4 và các lần chạy CI PA4. Ghi rõ mục nào thiếu bằng chứng. Các thử nghiệm có kiểm soát và RED dự kiến trong quy trình test-first không được tính là lỗi thực tế của trợ lý.

Chỉ sửa lỗi test/harness đã xác minh trong phạm vi ghi của Học ở issue #38. Nếu cần sửa, dùng quy trình RED/GREEN theo AGENTS.md và chạy lại kiểm tra liên quan. Với lỗi sản phẩm, cấu hình hoặc contract, gửi Huy vị trí, hành vi mong đợi và bằng chứng tái hiện, rồi tiếp tục phần việc độc lập.

5. Bàn giao

Viết `checks/pa5-test-evidence.md` bằng tiếng Anh, gồm bảng test, kết quả chạy bản gốc, bảng lỗi thực tế và các giới hạn còn lại. Lưu nguyên văn prompt và follow-up thực tế trong `docs/ai-prompts/hoc.md`. Ghi kết quả thực tế trong `docs/ai-logs/hoc.md` theo các trường Tool, Asked for, Kept, Changed và Rejected. Kiểm tra toàn bộ diff, file mới, staged diff, `git diff -- server/test` và `git diff -- docs/api mock` trước bàn giao.

Xin duyệt riêng theo AGENTS.md trước khi commit, push hoặc mở PR. Sau khi có phép, mở PR từ feat/pa5-hoc vào main, ghi `Refs #38`, đính kèm SHA đã test, lệnh và kết quả, ngoại lệ khi chạy test gốc, bảng lỗi và giới hạn còn lại. Kiểm tra CI trên đúng head và xử lý phản hồi của Huy. Huy duyệt và merge. Khi báo cáo, nêu rõ bằng chứng đã xác minh và, nếu còn chờ, quyết định cụ thể cần để tiếp tục.</pre>

Worktree approval:

<pre>pull main về chưa, sao lại sửa dở ? Được phép tạo worktree nhưng phải dọn dẹp sạch sau khi xong việc</pre>

Local evidence commit approval:

<pre>Duyệt commit local</pre>


<a id="pa5-huy-pr44-review-and-merge"></a>

#### 7 December 2026 — Huy, review PR #44 and approve ready-for-review and merge (#38, #40)

Independent review request for [PR #44](https://github.com/ThaiQuangHuy2906/clubflow/pull/44):

<pre>Học đã mở PR rồi, lên kiểm tra đi.</pre>

Explicit ready-for-review, exact-head merge and dossier integration approval:

<pre>Tôi xác nhận PR #44 (nhánh feat/pa5-hoc, head 48d3e6992383f26621fd843a9858cf7cbaf8dd24, issue #38) đã chốt để tích hợp và tôi phê duyệt chuyển PR #44 sang Ready for review rồi merge vào main bằng merge commit (không squash) tại repository d:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow.

Yêu cầu thực hiện:
1. Xác minh lại head live của PR #44 vẫn đúng 48d3e6992383f26621fd843a9858cf7cbaf8dd24 và các check CI đều xanh. Chuyển PR #44 từ Draft sang Ready for review, gửi review phê duyệt ngắn gọn bằng tiếng Anh, thực hiện merge commit vào main (không xóa nhánh feat/pa5-hoc) và theo dõi CI trên main đến khi hoàn tất.
2. Đóng issue #38 với comment tham chiếu PR #44 (head 48d3e699), merge commit SHA trên main và link main CI run thành công.
3. Đồng bộ main local với origin/main và merge main vào feat/pa5-huy (hiện ở 07a53dd) bằng merge commit không viết lại lịch sử.
4. Tích hợp đầy đủ bằng chứng #38 (cùng bản ghi phê duyệt commit/push/đóng #39 lúc 08:30 ngày 2026-12-07 và CI #61/#62 của 07a53dd) vào 7 file thuộc quyền ghi của Huy trên feat/pa5-huy: HARNESS.md, PA5_Todo.md, SELF_ASSESSMENT_REPORT.md (giữ Pending cho tới bước chấm điểm sau khi chạy kiểm chứng ứng viên tích hợp), brief.md, AI-LOG.md, docs/ai-prompts/huy.md và docs/ai-logs/huy.md.
5. Tự kiểm tra diff, ranh giới file, liên kết nội bộ và SHA; dừng trước khi commit/push phần cập nhật tài liệu mới trên feat/pa5-huy để báo cáo diff và chuẩn bị bước kiểm chứng ứng viên tích hợp cuối.</pre>


<a id="pa5-huy-candidate-verification-approval"></a>

#### 7 December 2026 — Huy, approve #38 integration checkpoint and integrated candidate verification (#40)

<pre>Tôi đã kiểm tra diff 7 file tích hợp #38 trên nhánh feat/pa5-huy (hiện ở commit merge cục bộ cc12cd2422aa0bdbd3266a23789df45220075c39) tại repository d:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow.

Tôi phê duyệt 2 bước nối tiếp sau:
1. Kiểm tra lại git status/diff đúng 7 file Huy-owned, tạo 2 commit riêng biệt trên feat/pa5-huy (không Co-Authored-By, không squash):
   - Commit 1: cập nhật dossier và checklist (HARNESS.md, PA5_Todo.md, SELF_ASSESSMENT_REPORT.md).
   - Commit 2: cập nhật sổ prompt/log gốc và của Huy (brief.md, AI-LOG.md, docs/ai-prompts/huy.md, docs/ai-logs/huy.md).
   Push feat/pa5-huy lên origin (giữ PR #42 ở trạng thái Draft) và xác minh CI push/PR xanh trên head mới.
2. Tôi phê duyệt tạo thư mục kiểm thử tạm .pa5-validation/candidate/ (cùng các thư mục con và cluster/DB PostgreSQL 17 cục bộ dùng riêng cho đợt kiểm tra này, không đụng vào .pa4-validation/ và gói PA4 gốc) để thực hiện mục "Verify the integrated candidate" và "Verify human control and AI evidence" trong PA5_Todo.md trên ứng viên tích hợp mới nhất:
   - Chạy toàn bộ cổng HARNESS.md bằng Node 22.23.5 và PostgreSQL 17.12: lock audit, Prettier, ESLint, npm test (72/72), client/mock tests (14/14), npm run build trong client/ (kiểm tra digest của client/dist/ so với gói PA4), và isolated marking nếu Docker Desktop sẵn sàng (hoặc ghi rõ đối chiếu với Linux CI #65).
   - Chạy original-test replay (xác nhận lại 70 pass / 1 fail R6), official PA4 checker đủ 2 chế độ (full + 11 file độc lập), 13 rule checks BACKEND.md, và cả 2 hành trình Chrome C1-C11 (direct seed & creation-to-release ở 360/768/1280 px, PDF bytes, restart persistence, forced 401 sign-in sau key rotation).
   - Quét lại secret và lịch sử tất cả ref/object Git hiện có (không in giá trị), rà soát đủ 6 tiêu chí rubric PA5 để chuẩn bị bản đề xuất điểm chi tiết cho SELF_ASSESSMENT_REPORT.md.
3. Dừng trước khi sửa điểm SELF_ASSESSMENT_REPORT.md, chuyển PR #42 sang Ready/merge vào main, tạo tag final hay đóng gói ZIP; báo cáo đầy đủ kết quả đo đạc, digest client/dist/, đề xuất điểm từng tiêu chí và các bước phê duyệt tiếp theo để Huy quyết định.</pre>


<a id="pa5-huy-maximum-score-audit"></a>

#### 7 December 2026 — Huy, reject premature 93/100 freeze and order maximum-score rubric audit (#40)

<pre>I do not approve freezing the current 93/100 self-assessment yet.

My target is 100/100 for PA5. Before finalizing the assessment, merging PR #42, creating the final tag or packaging the submission, perform an exhaustive, evidence-driven maximum-score audit and remediate every legitimate, actionable deficiency.

Act as an exceptionally strict CSC13008 lecturer, independent software auditor, senior harness engineer, security engineer and release engineer.

Your objective is to achieve the highest genuinely defensible PA5 score, ideally 100/100, through actual improvements and verifiable evidence rather than conservative assumptions, unsupported deductions or inflated claims.

Do not merely revise the self-assessment score. Improve the underlying evidence and implementation wherever necessary.

Do not restart PA5, recreate issues, duplicate documents or repeat completed work without a concrete verification reason.

## 1. Resume from the actual integrated candidate

Inspect the current local and remote repository state before making changes.

The last reported checkpoint was:

- PA4 submitted commit: 691898608978fc6e817303158e354474e7b4a10f
- Integrated main: 9ef01e84097377702a781455b94ff4c132c080b9
- feat/pa5-huy: 7728ffc437d4110f102d83de8ed717cb00d8d522
- Draft integration PR: #42
- Học's integrated handoff: PR #44
- Phúc's integrated handoff: PR #43
- Final integration and release: Issue #40

Verify these references against the actual current state. Resume from the latest valid checkpoint rather than blindly assuming they remain unchanged.

Preserve the exact submitted PA4 archive, commit, evidence and all historical milestone content.

Read the complete official PA5 rubric from course-materials/, the official templates, AGENTS.md, HARNESS.md, PA5_Todo.md, SELF_ASSESSMENT_REPORT.md, brief.md, AI-LOG.md, member evidence, gate configurations, workflow runs, PR reviews and relevant historical commits.

Treat the actual PA5 rubric as the grading authority. Do not invent additional grading requirements.

## 2. Reassess all six criteria strictly against the highest rubric bands

The previous proposed assessment was:

C1: 14/15
C2: 23/25
C3: 24/25
C4: 19/20
C5: 9/10
C6: 4/5
Total: 93/100

Independently challenge every proposed deduction.

For each criterion, identify:

- The exact official highest-band requirements.
- Verified repository evidence satisfying each requirement.
- Actual deficiencies supported by the rubric.
- Unnecessary or unsupported deductions.
- Actionable improvements.
- Irreversible historical limitations.
- The maximum defensible score after remediation.

Distinguish mandatory rubric requirements from optional best practices.

Do not deduct points merely because the repository lacks an optional tool, configuration, workflow or practice that the rubric does not require.

Do not award full marks merely because the highest-band requirements appear broadly satisfied. Verify the concrete evidence and explain any residual grading uncertainty.

## 3. Maximize C1 — Rules file and its changes (15/15)

Audit the complete AGENTS.md history since its creation, including every substantive revision and relevant merge.

Verify that the current rules are concise enough to read in two minutes, product-specific, actionable and consistent with the actual stack, commands, conventions and never list.

Inspect whether historical sections make the active rules unnecessarily long or ambiguous.

If necessary, make AGENTS.md more concise while preserving previous submitted content through immutable Git history and appropriate references. Do not delete historical evidence or alter submitted snapshots.

Verify that all documented commands exist and match HARNESS.md and CI.

Ensure the timeline records every actual change, its date, commit, changed rule and genuine reason.

Identify at least two concrete rule lines traceable to authentic incidents or AI-LOG entries.

The rubric permits rule changes traceable to AI-LOG entries; do not impose an additional requirement that both originate from production code defects.

Where actual current findings justify a new or refined rule, implement the improvement, record the real reason and preserve it in a separate genuine rules-file commit.

Do not invent an incident or add a meaningless rule merely to increase the historical change count.

Target: 15/15 with exact supporting evidence.

## 4. Maximize C2 — Gates that run and can fail (25/25)

Audit the actual seven documented gates and their configuration, commands, runtime prerequisites, historical origins and failure evidence.

Verify that formatter, linter and tests each run with a reproducible documented command from a fresh checkout and that CI executes the same commands on every push.

Check actual GitHub Actions workflow configuration and run logs.

The previous assessment deducted points because formatting and linting cover server/ only, no project pre-commit hook exists and CI began during PA4.

Reassess those deductions against the actual rubric.

Do not treat frontend-wide linting, a pre-commit hook, TypeScript, branch protection or CI dating back to PA2 as mandatory unless the official rubric explicitly requires them.

PA4 and PA5 are distinct milestones. Verify whether the existing genuine Actions screenshot already satisfies the requirement to show runs from more than one milestone, including a RED run followed by its correction.

For each documented gate:

- Verify its exact command and working directory.
- Verify its originating commit.
- Verify a genuine historical failure or accurately labelled controlled failure demonstration.
- Verify that the failure is meaningful and produces a nonzero exit.
- Verify restoration to the correct GREEN state.
- Verify that no configuration, assertion or gate was weakened.

Check whether any existing local-only controlled failure evidence needs stronger reproducibility or explicit supporting commands.

Where needed, perform minimal genuine gate-sensitivity demonstrations in an approved isolated environment or clearly labelled verification branch. Never contaminate the release candidate or misrepresent a deliberate experiment as a historical assistant mistake.

Inspect the original test assertions and the documented R6 original-oracle exception. Verify that the corrected oracle follows the contract and was committed before implementation.

Do not modify production behavior to satisfy a historically incorrect assertion.

PA4-specific historical test-first limitations must not automatically become PA5 deductions unless they actually violate PA5 gate-integrity or history requirements.

Ensure checks/gates-final.txt will be produced from actual execution of every documented gate on the exact final tag.

The local Windows environment reportedly lacks Docker. Use genuine Linux CI evidence where appropriate, but ensure the final Linux marking gate is executed against the exact final tagged commit using an actual Linux runner or equivalent environment. Do not substitute an older candidate run or fabricate local output.

Target: 25/25 with genuine gate failure, recovery and reproducibility evidence.

## 5. Maximize C3 — Self-review (25/25)

Independently verify all existing historical assistant incidents.

Start with:

- PA2 incorrect Schedule Edit targets: 63cda2d.
- PA3 filtered pagination defect: ecb1040.
- PA4 isolated Docker marking failure: 39e9dd4 -> 15cd992.
- PA4 missing Blob/FormData bindings: 4eee599 -> ba1b588.
- Additional genuine stale-publication and R6 oracle incidents where supported.

For each incident, inspect actual original code, detection evidence, logs, PR reviews, fixing diff and verification results.

Ensure at least three genuine incidents span at least two milestones and at least one was originally detected by an automated gate.

Prefer the strongest independently verifiable incidents over a longer collection of weak or overlapping claims.

For each selected incident, identify:

- What the assistant actually produced.
- Why it was incorrect.
- Which actual check caught it.
- The genuine repair.
- The exact fixing commit.
- The resulting rule change, or a concrete reason an existing rule already covered the failure.

The rubric explicitly permits an explanation of why no new rule was needed.

Do not deduct points merely because an existing effective rule made an additional rule unnecessary.

Do not classify planned tests-first RED runs or controlled mutation experiments as unintended assistant mistakes.

Investigate any genuine PA5 assistant mistakes already recorded, including actual tool, evidence, environment or release-verification mistakes. Include them only when they constitute relevant, independently verifiable harness incidents.

Strengthen weak explanations, broken references or ambiguous attribution without fabricating missing historical evidence.

Target: 25/25.

## 6. Maximize C4 — AI-LOG.md for the whole project (20/20)

Verify the exact immutable prefixes of AI-LOG.md against the submitted PA2, PA3 and PA4 snapshots.

Confirm that all previous entries remain unchanged.

Audit the complete AI-LOG history and personal member records:

docs/ai-prompts/huy.md
docs/ai-prompts/hoc.md
docs/ai-prompts/phuc.md

docs/ai-logs/huy.md
docs/ai-logs/hoc.md
docs/ai-logs/phuc.md

Verify chronological growth, actual member contributions, real prompts, tool names, Kept, Changed, Rejected, test evidence, corrections and commit references.

Reproduce the marker's sampling process using several entries across all three members and multiple milestones.

Identify any missing genuine PA5 task entries and complete them using only actual available prompts, outputs and observed evidence.

Where an earlier entry needs clarification, append a new dated correction or clarification. Never edit or retroactively reconstruct the original entry.

Verify that actual human approvals are not confused with assistant-generated proposals.

Keep AI-LOG updates in separate meaningful commits.

Ensure this actual maximum-score audit request and its genuine outcomes are recorded in the appropriate prompt and log files, brief.md and root AI-LOG.md.

Do not automatically deduct points for historical grouping if the actual rubric's highest-band requirements remain demonstrably satisfied. However, disclose any genuine incompleteness or lack of contemporaneous evidence.

Target: 20/20.

## 7. Maximize C5 — Human gates (10/10)

Audit actual human-controlled operations, irreversible actions, approval checkpoints and retained human work.

Verify who performed each action and where it is recorded.

Inspect actual approvals for integration, database reset, release decisions, score selection, tag creation and submission.

Distinguish a documented rule, a genuine human approval and an operation personally performed by a human.

Do not claim that an assistant operation was performed personally by a team member.

Verify at least one genuine task retained by the team rather than delegated, with the corresponding Tool: none or Rejected evidence and a concrete reason.

Review the existing PA2 validator-upload and score-selection records.

If the existing evidence is insufficient, identify a meaningful current verification or release decision that I should genuinely perform myself. Give me the exact action and acceptance condition. Record it only after I actually perform and confirm it.

Reassess the deduction for missing GitHub branch protection. The rubric permits evidence through rules, commit authorship, actual approvals, hooks or CI settings; branch protection is not automatically mandatory.

Do not change repository protection settings without my explicit approval.

Review server/.env.example and all other environment examples.

Distinguish non-sensitive deterministic marking configuration, placeholders, synthetic local credentials and genuine secrets.

Ensure sensitive configuration uses safe placeholders or empty values, while preserving required non-secret marking defaults and reproducible startup behavior.

Repeat the redacted secret and prohibited-path audit across all relevant local and remote refs, reachable history and final submission inputs.

Never expose detected secret values in logs, documentation or chat.

Target: 10/10.

## 8. Maximize C6 — Harness commit history (5/5)

Perform an independent path-specific Git history audit for:

- AGENTS.md
- AI-LOG.md
- Formatter configuration
- Linter configuration
- Test runner configuration
- Gate scripts
- CI workflow
- Relevant test files
- Historical milestone evidence

Inspect the exact chronology, author identities, commit messages and scope of each relevant change.

Investigate mixed commits 599f028 and 7a3a08e and any other potential history deficiencies.

Determine whether the full history satisfies the highest rubric band or whether earlier mixed commits genuinely prevent a defensible 5/5 claim.

Preserve all existing Git history.

Never rewrite, rebase, backdate, split, replace or fabricate historical commits to improve the score.

Never manufacture new empty commits or meaningless changes to create an appearance of better historical discipline.

For all genuine remaining PA5 improvements, use separate meaningful commits for distinct rules, gate, documentation and AI-log changes, with accurate authorship and explanations.

If an irreversible historical limitation remains, state its exact rubric consequence. Do not attempt to conceal it.

Target: 5/5 only if supported by the actual history.

## 9. Remediate every legitimate remaining deficiency

Do not stop after producing an audit report.

Implement every safe, authorized and materially useful improvement identified by the six-criterion audit.

Keep the existing working architecture, PA4 behavior, API contract and verified product scope.

Avoid unnecessary refactoring or additional dependencies.

For a genuine product defect, follow the existing tests-first procedure: meaningful RED with a positive control, separately approved test commit, minimal implementation, unchanged GREEN and regression verification.

For a genuine harness defect, preserve the original evidence, correct the gate without weakening it and verify meaningful failure and successful recovery.

Pay particular attention to the previously reported transient HTTP 401 failures. Investigate them only where justified by reproducible evidence. Do not invent a root cause, weaken JWT verification or change test expectations merely to obtain GREEN.

Preserve the documented historical R6 oracle exception transparently.

Continue using Issue #40 and PR #42 unless the actual repository state or a genuine scope boundary requires a different authorized path.

Do not create duplicate issues or redo merged member handoffs.

Update existing documents rather than creating redundant reports.

Use PA5_Todo.md as the single authoritative checklist.

## 10. Complete reproducible final-build preparation

Verify and preserve the exact PA4 archive hash.

Resolve the known Windows LF/CRLF client build discrepancy using the smallest legitimate reproducibility correction.

Review client/.gitignore, source line endings and the existing decision to freeze client/dist/ in the final Git tree.

Rebuild using the verified Node version and committed lockfiles.

Verify the expected HTML, JavaScript and CSS digests. If a legitimate approved product correction changes the build, document the new digests and reason rather than forcing equality with the old PA4 build.

Run the relevant regression suite on the resulting integrated candidate, including:

- All documented harness gates.
- Current backend HTTP and security tests.
- Client and mock regression tests.
- Official contract checker in full and per-file modes.
- R1–R8 and S1–S5 rule checks.
- Both real-API browser journeys.
- Authorized CV upload/download.
- Persistence after restart.
- JWT secret rotation and frontend 401 behavior.
- Offline runtime and the isolated Linux marking profile.
- Git integrity and secret audit.

Use previous verified results where the exact relevant inputs remain unchanged, but rerun affected checks after every material correction.

Do not report previously observed test counts as new execution results.

Keep the final tag and archive procedure consistent with the PA5 rubric.

The actual gates-final.txt must come from execution on the exact final tagged commit. Handle it as a generated release artifact included in the submission archive without creating a circular commit-hash dependency or silently moving the final tag.

Verify the real Actions screenshot, all required files, the self-contained .git directory, final build and reproducible gate commands before release.

## 11. Recalculate the maximum defensible self-assessment

After remediation and verification, independently grade the repository again against the actual PA5 rubric.

Do not reuse the previous 93/100 recommendation without reassessment.

Do not automatically choose 100/100 merely because that is my target.

Do not apply arbitrary precautionary deductions unrelated to the rubric.

For each criterion, present:

- Maximum points.
- Previous proposed score.
- Newly supported score.
- Exact highest-band requirement.
- Concrete evidence.
- Remaining limitation, if any.
- Reason any full score cannot be defended.

Distinguish the current verified candidate score from the projected final submission score that depends on final-tag replay and archive verification.

Calculate the total correctly.

If 100/100 is genuinely defensible, recommend 100/100.

If any criterion cannot legitimately receive full marks, identify the precise reason, whether it can still be improved, and the highest defensible total.

Do not finalize the numerical claim in SELF_ASSESSMENT_REPORT.md or the ZIP filename until I explicitly approve the recalculated score.

Preserve the previous PA2, PA3 and PA4 assessments.

## 12. Execution authority and stopping conditions

Proceed with the actual audit and authorized local remediation now.

Follow AGENTS.md and existing file ownership, scope and human approval requirements.

Do not perform unauthorized commits, pushes, merges, destructive operations, remote protection changes, final tagging, packaging or official submission.

Prepare exact diffs and group approval requests coherently while preserving distinct meaningful commits and genuine tests-first checkpoints.

Do not request unnecessary routine clarification. Continue all independent work within the authorized scope.

Record every genuine action, finding, correction, verification result and unresolved blocker in the existing PA5 evidence structure.

Do not prematurely declare completion.

Before finishing, conduct a second independent review as a strict marker who has never seen the project.

Challenge every full-score claim against the rubric, actual repository state, original evidence and reproducibility.

Resolve every remaining legitimate actionable deficiency within the authorized scope.

Your final response must be in Vietnamese and contain:

1. Verified repository and PR state.
2. Unsupported deductions removed from the previous 93/100 assessment.
3. Actual deficiencies discovered.
4. Actual improvements implemented.
5. Verification commands and real results.
6. A six-criterion before/after score table.
7. Exact evidence supporting each proposed score.
8. Irreversible historical limitations.
9. Maximum defensible total out of 100.
10. Remaining human actions or approvals.
11. The exact next release action.

If the target of 100/100 cannot be legitimately achieved, explain precisely why instead of fabricating evidence or lowering the standard.

My objective is the strongest possible actual submission, not merely a document claiming 100/100.

Execute the audit and remediation. Do not return only another plan.</pre>

<a id="pa5-huy-99-approval"></a>

#### 7 December 2026 — Huy, approve projected 99/100 assessment, separated commits and PR #42 merge (#40)

<pre>Tôi phê duyệt mức tự đánh giá PA5 dự kiến là 99/100:

- C1 — Rules file: 15/15.
- C2 — Gates: 25/25.
- C3 — Self-review: 25/25.
- C4 — AI-LOG.md: 20/20.
- C5 — Human gates: 10/10.
- C6 — Commit history: 4/5.

Tên ZIP dự kiến: 24127044-24127177-24127505_99.zip.

Repository: https://github.com/ThaiQuangHuy2906/clubflow

Tiếp tục trực tiếp từ checkpoint Maximum Score Audit vừa hoàn thành. Không kiểm toán lại toàn bộ dự án, không setup lại PA5, không tạo Issue mới và không thực hiện thêm những cải tiến không cần thiết.

Mục tiêu hiện tại là hoàn thiện ứng viên release, bảo toàn toàn bộ bằng chứng, tích hợp PR #42 và đưa main về trạng thái sẵn sàng tạo tag final.

## 1. Xác minh checkpoint

Kiểm tra trạng thái thực tế của local và remote, nhánh feat/pa5-huy, main, PR #42, Issue #40, Git identity, working tree và toàn bộ diff chưa commit.

Checkpoint được báo cáo gần nhất:

- feat/pa5-huy: 7728ffc437d4110f102d83de8ed717cb00d8d522
- main: 9ef01e84097377702a781455b94ff4c132c080b9

Xác minh các thay đổi đúng phạm vi sở hữu của Huy.

Bảo toàn tuyệt đối ZIP PA4 đã nộp, các snapshot PA2–PA4 và lịch sử Git.

## 2. Hoàn thiện ứng viên 99/100

Cập nhật SELF_ASSESSMENT_REPORT.md theo mức điểm đã phê duyệt, có đầy đủ bằng chứng cho từng tiêu chí, tổng điểm chính xác và giới hạn lịch sử của C6.

Mức 99/100 là mức tự đánh giá dự kiến của bản nộp sau khi hoàn thành mọi kiểm chứng release, không phải kết quả chấm chính thức.

Giữ nguyên nội dung các báo cáo PA2, PA3 và PA4.

Hoàn thiện các thay đổi đã thực hiện trong vòng Maximum Score Audit.

Kiểm tra:

- AGENTS.md ngắn gọn, đầy đủ và đồng bộ với HARNESS.md.
- Tất cả liên kết, anchor và SHA đều hợp lệ.
- HARNESS.md có đầy đủ bảy phần chính thức.
- Các biến môi trường nhạy cảm hoặc phụ thuộc môi trường được để trống hoặc sử dụng placeholder phù hợp; các mặc định phi bí mật cần thiết phải được giải thích và nhất quán với hướng dẫn chạy.
- Cả ba digest của client/dist/ tái lập chính xác trên checkout sạch.
- Git không tự chuyển đổi line endings khiến các file dist đã đóng băng khác byte khi checkout.
- AI-LOG.md giữ nguyên tuyệt đối các prefix PA2–PA4.
- Không có secrets, course-materials/, uploaded files hoặc validation artifacts bị đưa vào Git.

Không sửa backend, business rules, API contract hoặc các test assertions nếu không phát hiện lỗi thực tế cần khắc phục.

## 3. Commit theo từng phần độc lập của harness

Tôi phê duyệt việc tạo các commit cần thiết trên feat/pa5-huy trong phạm vi đã kiểm tra.

Không ép số lượng commit cố định. Tách theo bản chất thay đổi để đáp ứng tốt nhất tiêu chí C6.

Tách riêng các nhóm thay đổi hợp lý:

- AGENTS.md.
- Environment configuration.
- Build reproducibility và frozen client/dist/.
- HARNESS.md, PA5_Todo.md và self-assessment.
- Root AI-LOG.md.
- Actual prompt records và personal AI evidence.

Sau khi commit AGENTS.md, bổ sung đúng SHA thực tế vào Rules file timeline trong HARNESS.md.

Mỗi commit phải có nội dung thực chất, đúng tác giả và thông điệp tiếng Anh giải thích thay đổi.

Không squash, rebase, force-push, backdate, rewrite lịch sử hoặc tạo commit giả.

Ghi nhận prompt phê duyệt này nguyên văn và kết quả thực tế vào đúng hệ thống AI evidence hiện có.

Không đánh dấu hoàn thành những công việc chưa thực hiện.

## 4. Push, kiểm tra CI và merge PR #42

Tôi phê duyệt push feat/pa5-huy lên origin và chuyển PR #42 sang Ready for review.

Xác minh toàn bộ CI checks trên đúng head mới, bao gồm cả verify và marking.

Nếu có lỗi, giữ nguyên bằng chứng RED, điều tra nguyên nhân và xử lý hợp lệ theo AGENTS.md. Không làm yếu gates hoặc thay đổi kỳ vọng chỉ để CI xanh.

Không tự approve PR bằng chính tài khoản tác giả. Ghi nhận phê duyệt thực tế của Huy bằng hình thức hợp lệ hoặc sử dụng review thực tế từ thành viên khác nếu cần.

Tôi phê duyệt merge PR #42 bằng merge commit, không squash, với điều kiện:

- Toàn bộ diff đúng phạm vi được phê duyệt.
- Exact PR head được xác minh.
- Tất cả required checks đều GREEN.
- Không có unresolved blocker hoặc unexpected change.
- Không có merge conflict chưa được review.
- Các điều kiện freeze và assessment thực sự được đáp ứng.

Sử dụng exact-head protection khi merge.

Đồng bộ local main với origin/main và kiểm tra CI mới trên đúng merge commit.

Giữ nguyên nhánh feat/pa5-huy và toàn bộ lịch sử.

## 5. Chuẩn bị giai đoạn release cuối

Sau khi main được tích hợp thành công và toàn bộ CI checks xanh, xác định chính xác:

- Main SHA sẽ được gắn tag final.
- Toàn bộ dist digests.
- Trạng thái required submission artifacts.
- Phương án chạy đủ bảy gates trên exact final commit.
- Phương án lấy Linux marking output từ đúng commit được tag final, ưu tiên một CI run trực tiếp trên tag final.
- Phương án sinh checks/gates-final.txt từ kết quả thực tế mà không tạo circular commit dependency.
- Quy trình đóng gói và kiểm chứng độc lập ZIP.
- Các checkpoint phê duyệt còn lại.

Chưa tạo tag final, chưa push tag, chưa đóng gói ZIP và chưa đóng Issue #40.

Dừng tại checkpoint main đã tích hợp và CI GREEN.

## 6. Báo cáo kết quả

Báo cáo bằng tiếng Việt, ngắn gọn và chính xác:

1. Các thay đổi thực tế.
2. Danh sách commit và SHA.
3. Trạng thái PR #42.
4. Exact main SHA sau merge.
5. CI run URLs và kết quả thực tế.
6. Điểm tự đánh giá dự kiến 99/100 và mọi giới hạn còn lại.
7. Trạng thái checklist PA5.
8. Những yêu cầu release chưa hoàn thành.
9. Một prompt phê duyệt cuối cùng, điền sẵn exact SHA, để tôi thực hiện toàn bộ bước tag final, fresh-copy verification, gates-final.txt, packaging và independent extraction verification.

Không yêu cầu tôi tự điền placeholder hoặc ghép nhiều prompt.

Không tuyên bố bản nộp đã hoàn thành khi chưa kiểm chứng tag final và ZIP thực tế.

Thực hiện công việc ngay, không chỉ trả về kế hoạch.</pre>


<a id="pa6-execution-brief"></a>

## PA6 execution brief

For the ClubFlow team (`24127044-24127177-24127505`). After Huy publishes and merges the PA6 setup ([Issue #45](https://github.com/ThaiQuangHuy2906/clubflow/issues/45)) onto `main`, verifies post-merge `main` CI, closes `#45`, and confirms the integrated PA6 setup SHA, each member copies the **single standalone English prompt under their own name** into their chosen AI coding agent in their existing primary checkout.

- **Important distinction:** The three fenced `text` blocks below are **prepared execution prompts**, **not** evidence of already-executed member work. Actual invocations and follow-ups belong chronologically in each member's `docs/ai-prompts/<member>.md` and under [PA6 execution record](#pa6-execution-record) once actually sent.
- **Non-cyclic 5-checkpoint flow (`P02`):** Native GitHub dependencies remain strictly acyclic (`#45` -> `#46`, `#47`, `#48` -> `#49`). Each member executes independently from the integrated `#45` setup SHA and opens a **Draft PR (`Refs #N`, never `Closes #N`) immediately at Checkpoint A with zero waiting on teammates**. Peer cross-reviews and W1 cross-reference alignment happen asynchronously on open Draft PRs (Checkpoint B), followed by remediation & Ready-for-Review (Checkpoint C), and Huy's exact-head merge + post-merge `main` CI + manual per-issue closure **within each member issue's Checkpoint D (completing BEFORE `#49` starts)**. Only after `#46`, `#47`, and `#48` are all closed does `#49` (Checkpoint E) verify the integrated `main` state, run final integrated acceptance, finalize deliverables, verify green immutable CI on the pushed submission/demo-candidate SHA **before** claiming `W2.1`, confirm manual submission, and run Meet rehearsal (re-verifying `W2.1` + changed-row disclosure if any post-submission commit lands).
- **Candidate vs final deliverables (`P03` / `P16`):** `#46–#48` produce draft/candidate slides, video script/dry-run, demo runbook, and `W2.1` procedure; final verified slides, final integrated `<= 4-min` main-flow video, final runbook, and final `SELF_ASSESSMENT_REPORT.pdf` are produced/verified on the integrated `#49` `main` build, with an **existing** immutable green CI URL on the actual pushed submission/demo-candidate SHA backing any `W2.1` claim before hand-in (and post-submission re-verification + changed-row disclosure if the demo SHA changes before the slot).
- **Authoritative references:** [PA6_Todo.md](PA6_Todo.md) · [Undated PA6 Milestone (#3)](https://github.com/ThaiQuangHuy2906/clubflow/milestone/3) · [Active PA6 Self-Assessment Draft](SELF_ASSESSMENT_REPORT.md#pa6-self-assessment) · [AGENTS.md](AGENTS.md).

| Member | Verified Identity & Branch | Assigned GitHub Issues | Rubric Coverage | Start, Checkpoints & `#49` Supporting Role |
|---|---|---|---:|---|
| Thái Quang Huy | `24127177` · `@ThaiQuangHuy2906` · `feat/pa6-huy` | [#45](https://github.com/ThaiQuangHuy2906/clubflow/issues/45), [#46](https://github.com/ThaiQuangHuy2906/clubflow/issues/46), [#49](https://github.com/ThaiQuangHuy2906/clubflow/issues/49) | **33 / 100** (`15` build + `18` workflow) | Publish `#45` -> execute `#46` + Draft PR (`Refs #46`) -> merge & close `#46/#47/#48` in Checkpoint D -> lead `#49` integrated verification, final slides, `SELF_ASSESSMENT_REPORT.pdf` & Form payload. |
| Lê Nguyễn Quốc Học | `24127044` · `@KoKoNutKing` · `feat/pa6-hoc` | [#47](https://github.com/ThaiQuangHuy2906/clubflow/issues/47) | **34 / 100** (`22` build + `12` workflow + W1 lead) | Start from `#45` `main` SHA -> execute `#47` + Draft PR (`Refs #47`) -> cross-review `#48` -> co-own `#49` final integrated `<= 4-min` main-flow video & W1 sign-off. |
| Trần Hoàng Phúc | `24127505` · `@thphuc06` · `feat/pa6-phuc` | [#48](https://github.com/ThaiQuangHuy2906/clubflow/issues/48) | **33 / 100** (`23` build + `10` workflow) | Start from `#45` `main` SHA -> execute `#48` + Draft PR (`Refs #48`) -> cross-review `#46/#47` -> co-own `#49` pre-submission & demo-SHA `W2.1` CI, Meet rehearsal & fallback proof. |

### 1. Huy — PA6 Lead, Campaign/Auth, W1.2/W2.3/W3/W4, Shared Infrastructure and Final Integration

```text
# ClubFlow PA6 — Execution Prompt for Thái Quang Huy (Lead, Campaign/Auth, W1.2/W2.3/W3/W4, Slides & Final Integration)

1. Verified Member Identity & GitHub Issues
- Name & Student ID: Thái Quang Huy — 24127177
- GitHub Account: ThaiQuangHuy2906 (sole integrator and merger to `main`)
- Assigned Milestone & Issues: Undated PA6 Milestone (#3, https://github.com/ThaiQuangHuy2906/clubflow/milestone/3) — no internal deadlines or due dates
  * Setup publication (if not yet merged & closed): Issue #45 (https://github.com/ThaiQuangHuy2906/clubflow/issues/45)
  * Parallel member execution (33 rubric points + candidate 3-slide deck + Oral A pack): Issue #46 (https://github.com/ThaiQuangHuy2906/clubflow/issues/46)
  * Final integration, 25-row acceptance, final deliverables, self-assessment PDF/Form, rehearsal & release: Issue #49 (https://github.com/ThaiQuangHuy2906/clubflow/issues/49)

2. Baseline vs Integrated Setup Starting Point
- Immutable PA5 submitted baseline & `final` tag SHA: `576fe5a61d5df8f41153e597cebecbce79ad5ce0` (PA5 archive `.pa5-validation/release/24127044-24127177-24127505_99.zip`, SHA-256 `6e9681e6d3db6df16286fbbde7adcbc400a28016a4747cbbab2797dd4d3ef1f9`; PA4 archive `.pa4-validation/24127044-24127177-24127505_97.zip`, SHA-256 `159479b48d191044d484264904e3d508d356a67ee64261033d87d384353532a3`). Never move, delete or alter `git tag final` or either archive.
- Before beginning #46 execution: verify `git status -sb`, `git config user.name`, `git config user.email`, and `gh auth status`. If Issue #45 setup is still local or open on `feat/pa6-huy`, complete its human-approved commit, push, PR (`Refs #45` — never `Closes #45`), green CI (`verify` + `marking`), exact-head merge to `main`, post-merge `main` CI verification, and manual closure of #45 first. Then confirm the actual integrated PA6 setup SHA (`git fetch origin && git rev-parse origin/main`), record it in `PA6_Todo.md`, and share that exact SHA with Học (#47) and Phúc (#48). Never invent an unpublished setup SHA.
- Branch `feat/pa6-huy` from (or fast-forward to) the verified integrated PA6 setup SHA on `main`. On resume, inspect actual files, commits, PRs, CI runs and logs and continue only unfinished items without duplicating commits or log entries.

3. Assigned Rubric Coverage (33 / 100 Points) & Complete Responsibilities
- Final Build (15 points — live real-browser & real-DB verification required; do not assume zero defects from historical PA4/PA5 CI alone):
  * F1 (3 pts): Published campaign page (Visitor) — description, UTC+7 dates, instructions, departments, positions with quotas & requirements, `Apply` redirecting Visitor to `/sign-in` and returning after Applicant login.
  * F2 (6 pts, S4): Sign-in and roles (Everyone) — 5 demo accounts across 3 roles, role-specific homes (`/executive/campaign`, `/me/applications`, `/interviewer/interviews`), role-only screens & `403 FORBIDDEN` isolation, sign-out clearing `sessionStorage`, signed-out protected route -> `/sign-in` -> return, and `401` expiry/key-rotation redirect with message.
  * F3 (6 pts, R1): Create and publish a campaign (Executive) — details, UTC+7 opening/closing dates, instructions, adding/removing department & position rows with quotas/descriptions/requirements, `Save as Draft`, `Preview Campaign`, `Publish Campaign`, per-field `400 VALIDATION` refusal preserving draft/published snapshots, and `Begin creation walkthrough` behavior (opening date `<= 2026-11-16 < closesAt`).
- LLM Workflow (18 points):
  * W1.2 (2 pts, binary `2 / 0` — candidates pending true pre-handoff chronology audit): Strictly verify which commit genuinely existed **before the prompt was handed to the assistant** (NEVER assume a commit created after receiving the prompt is pre-handoff!): check Candidate A (PA3 PR #4: branch head `aea32f5e` before Học's prompt `hoc.md:328` vs post-prompt merge `80db1d0d` -> `ecb10408`), Candidate B (PA4 Issue #11 / PR #33 `screening.js` slice ONLY: `b49ffa9d` before Học's continuation prompt vs post-prompt RED `19a0ae06` -> `66c6b2aa`, and true pre-review `73730841` before Huy's review prompt `brief.md:2588–2597` -> `e9ece55d`/`e2e82a35`, strictly excluding unrelated `ba1b588`/`a1f0bde4`), and Alternate C (true pre-review `fe2ab65d` before Huy's review prompt vs post-prompt RED `d24301c6` -> `395e516a`), then align with Học's (#47) locked single selection.
  * W2.3 (4 pts — accurate scope boundaries, no overstatement): Demonstrate layered anti-tampering controls without claiming any single automated check catches every weakened assertion: (1) ESLint `no-restricted-syntax` in `server/eslint.config.js:26–38` (probe `E3`) catches static `.only/.skip/.todo/runOnly` markers; (2) runtime `server/test/helpers/required-tap.js:4–30` catches `0`-test/empty/dynamic-skip/`todo`/`cancelled` runs; (3) 40-file first-committed test-blob replay (`checks/pa5-test-evidence.md`) detects post-commit drift in pre-existing test files vs their first committed blob (catching R6 `83e23c4b` -> `3b850f28`), not weak brand-new tests; and (4) human review across working-tree (`git diff`), staged (`git diff --cached`), approved RED-to-GREEN (`git diff <red-sha>..<green-sha>`), and PR baseline-to-head (`git diff <base-main-sha>..<pr-head-sha>`) diffs on `server/test docs/api mock`, distinguishing legitimate approved test additions/corrections from unauthorized weakening. Do not add new CI jobs or Git hooks where this diff review suffices.
  * W3.1–W3.3 (6 pts): Project-specific `AGENTS.md` (`W3.1`, stack/ports `3001`/`5173`/`4173`, `R1–R8`/`S1–S5`, verbatim CI commands, exclusive paths, never-list); incident-driven change `6d3e393` (`W3.2`, binary `2 / 0`, `git show 6d3e393 -- AGENTS.md` + `docs/ai-prompts/huy.md:1784`, plus `742740c`); and **causal audit for `W3.3`** (never claim generic clean diffs as proof — verify verbatim whether `git show 7a2413a` + `docs/ai-logs/huy.md:1206` prove the `6d3e393` rule actively caught/stripped incoming transport escapes, and whether `docs/ai-logs/phuc.md:208` / `docs/ai-logs/hoc.md:785` prove the exclusive-path rule stopped live cross-owner edits; record any remaining causal gap honestly).
  * W4.1–W4.3 (6 pts): Concrete `Changed`/`Rejected` lines matching commits across all 3 members (`W4.1`); traced human gates & approvers (`W4.2`, SQL schema lock, blank `.env.example` secrets, exact-SHA merges); and **`W4.3` kept strictly PENDING until a genuine human-only PA6 task is actually performed without any AI assistant** — never write `Tool: none` in advance, never reinterpret AI-executed work as human-only, and never edit PA2–PA5 entries.
- Additional Lead Responsibilities (balanced with Học & Phúc supporting `#49`):
  * Shared architecture, auth, PostgreSQL 17 transactions/locks, `S1–S4`, and official `contract-check.mjs` verification.
  * **Candidate** 3-slide English deck draft in `#46` -> **Final** verified `24127044-24127177-24127505_slides.pdf` on integrated `main` in `#49` (strictly 3 slides by default unless authoritative instructor clarification supports the optional 4th workflow slide).
  * Code-linked Vietnamese/English Oral Level A study pack for Architecture, Routing/Auth, DB/Transactions, Campaign (`F1–F3`, `R1`), `S1–S4`, and Harness/Workflow (`checks/pa6-huy-campaign-and-workflow.md`).
  * Independent exact-head PR review, merge, post-merge CI verification, and manual closure of `#46`, `#47`, and `#48` in Checkpoint D (before `#49` starts); then in `#49`: integrated `main` verification (rebuilding official `client/dist/` if needed), root `AI-LOG.md` & `brief.md` consolidation, team-approved `SELF_ASSESSMENT_REPORT.md` -> English `SELF_ASSESSMENT_REPORT.pdf` export & Google Form payload verification, and final release coordination, with Học owning final integrated video/W1 sign-off and Phúc owning pre-submission & demo-SHA `W2.1` CI, Meet rehearsal choreography, and cold-start fallback proof.

4. Exact Allowed and Forbidden Writable Paths (Tracked, Prospective & Local-Only)
- Unconditional tracked PA6 writable paths: `PA6_Todo.md`, `AGENTS.md`, `HARNESS.md` (only if synchronizing committed PA6 `AGENTS.md` SHA or verified gate evidence), `AI-LOG.md`, `SELF_ASSESSMENT_REPORT.md`, `brief.md`, `BACKEND.md`, `FRONTEND.md`, `.gitignore`, `.gitattributes`, `checks/pa6-huy-*.md` (primary: `checks/pa6-huy-campaign-and-workflow.md`), `checks/pa6-final-*.md` (in `#49` only, if needed), `docs/ai-prompts/huy.md`, `docs/ai-logs/huy.md`, plus `SELF_ASSESSMENT_REPORT.pdf` **only if** the team explicitly approves hosting the PDF via the public GitHub repository instead of a scoped Google Drive `"anyone with the link"` URL.
- Ignored local-only workspace (create only when needed and approved; never pre-create empty folders): `.pa6-validation/huy/` (during `#45/#46`, incl. candidate 3-slide PDF draft) and `.pa6-validation/final/` (shared final staging during `#49`, single writer at a time, incl. final `24127044-24127177-24127505_slides.pdf` & `SELF_ASSESSMENT_REPORT.pdf` exports).
- Conditional product/test paths (ONLY if a genuine defect is reproduced and an approved RED regression test is committed separately first): `server/src/{index,app,config}.js`, `server/src/{db,middleware,auth,demo,campaign}/**`, `server/test/{helpers,foundation,campaign,integration}/**`, `server/{package*.json,.env.example,eslint.config.js,.prettierrc.json,.prettierignore}`, `client/{package*.json,vite.config.js,index.html,.gitignore,dist/**}`, `client/src/{main.jsx,api.js,auth.jsx,router.jsx,ui.jsx,styles.css}`, `client/src/features/campaign/**` **EXCEPT Phúc's 6 named C4 files** (`InterviewSetupPage.jsx`, `InterviewSetupFields.jsx`, `interviewSetupForm.js`, `interviewSetupForm.test.js`, `interview-setup.css`, `checks/verify_interview_setup.py`), `.github/workflows/pa4.yml`, `checks/pa4-{foundation.mjs,marking.sh}`, `mock/**`, and `docs/api/**` (requires explicit prior contract decision). **Do NOT modify `checks/pa4-rules.mjs`** to adapt to wrong CLI usage.
- Strictly forbidden (read-only): Học's tracked & local paths (`server/{src,test}/applications/**`, `client/src/features/applications/**`, `checks/pa6-hoc-*.md`, `docs/ai-{prompts,logs}/hoc.md`, `.pa6-validation/hoc/`), Phúc's tracked & local paths (`server/{src,test}/scheduling/**`, `client/src/features/scheduling/**`, the 6 C4 files, `checks/verify_schedule_generation.py`, `checks/pa6-phuc-*.md`, `docs/ai-{prompts,logs}/phuc.md`, `.pa6-validation/phuc/`), and all immutable PA2–PA5 historical files, tags and archives (`PA2_CLUBFLOW_SOURCE_OF_TRUTH.md`, `PA3_PLAN.md`, `PA4_Todo.md`, `PA5_Todo.md`, `PROTOTYPE.md`, `docs/SHARED_CSS_CONTRACT.md`, `index.html`, `review.html`, `schedule.html`, `css/**`, `screenshots/**`, `checks/QA.md`, `checks/PA3_*`, `checks/pa4-{foundation,acceptance}.md`, `checks/pa5-*`, `checks/ci-runs.png`, `.pa4-validation/**`, `.pa5-validation/**`, `course-materials/**`).

5. Non-Cyclic 5-Checkpoint Workflow & Exact Verification Commands
- Follow `Reuse -> Verify -> Repair when necessary -> Re-verify`. Do not refactor working PA4/PA5 modules.
- **Checkpoint A (Independent Work & Draft PR — ZERO waiting on teammates):** Once `#45` is merged and closed, run all #46 verification and author `checks/pa6-huy-campaign-and-workflow.md` + candidate 3-slide draft, then open a **Draft PR (`Refs #46`)** immediately so Phúc can review `#46` and Học can consume your verified `W1.2` `git diff` SHAs asynchronously without circular waits.
- **Checkpoint B (Async Peer Cross-Review & W1 Alignment):** Address Phúc's cross-review on `#46`; confirm `W1.2` alignment on Học's Draft PR (`#47`).
- **Checkpoint C (Remediation & Ready-for-Review):** Fix any genuine review findings, re-verify all suites, and mark `#46` Ready for Review (`Refs #46`).
- **Checkpoint D (Per-Issue Review, Exact-Head Merge, Post-Merge `main` CI & Manual Closure — completes BEFORE `#49` starts):** Within each member issue (`#46`, `#47`, `#48`), independently review the Ready PR exact head (including baseline-to-head and RED-to-GREEN diffs on `server/test docs/api mock`), confirm green PR CI (`verify` + `marking`), merge via `--match-head-commit`, verify post-merge `main` CI, and **manually close** `#46`, `#47`, and `#48`.
- **Checkpoint E (`#49` Final Integrated Acceptance, Deliverables & Demo — starts ONLY AFTER `#46`, `#47`, and `#48` are all closed):** Confirm all three issues are closed and integrated on `origin/main` (rebuilding official tracked `client/dist/` via Huy's `(cd client && npm run build)` if any merged client fix requires it; consolidating root `AI-LOG.md` & `brief.md`), run full integrated real-product acceptance on `main` (mandatory full rubric main flow starting from `Begin creation walkthrough` -> Executive publishes campaign -> two new applications created live -> conflict/refuse/resolve/confirm -> assessment -> `Pass`/`Fail` + notices -> reload persistence; Direct Seed strictly supplemental/fallback), finalize 3-slide PDF and Học's final integrated video, push the integrated submission/demo-candidate SHA to `origin/main` and have Phúc verify an **already-green immutable GitHub Actions CI URL (`W2.1`) BEFORE claiming `W2.1`** in `SELF_ASSESSMENT_REPORT.pdf` & Google Form (avoiding self-referential SHA loops), confirm manual submission, and complete Meet rehearsal + post-submission `W2.1` re-verification & changed-row disclosure if any later commit updates the demo SHA before the slot. Keep `#49` open until all three gates pass: (1) Submission Readiness, (2) Submission Confirmation, (3) Demo & Oral Readiness.
- **Dynamic full-suite verification (`P06` — PA5 `576fe5a6` baseline counts were `72` server tests, `14` client/mock tests, `119` contract examples, `13` rules; PA6 requires ALL current suites to pass with `0` fail/skip/todo/cancelled, original assertions intact, and every count delta explained):**
  * Root: `node checks/pa4-foundation.mjs` and `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`
  * Backend (`server/`, Node `22.23.5`, dedicated PostgreSQL 17 DB, `DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, random `JWT_SECRET`): `npm run format:check`, `npm run lint`, `npm test`
  * Frontend (`client/`, `P13`): Huy owns official tracked `client/dist/**` — use `npm run build -- --outDir ../.pa6-validation/huy/client-dist --emptyOutDir` + `npm run preview -- --outDir ../.pa6-validation/huy/client-dist --host 127.0.0.1 --port 4173 --strictPort` for non-destructive build/preview verification (preserving `client/vite.config.js` `/api -> http://localhost:3001` proxy), and run official `npm run build` ONLY when intentionally updating tracked `client/dist/` after an approved client fix.
  * Official contract checker (stop Express -> `npm run seed` in `server/` with `DEMO_ENABLED=true` -> start `npm start` BEFORE the full run AND before EACH `--only <file.md>` run): `node course-materials/contract-check.mjs --repo . --base http://localhost:3001` (and `--only <file.md>` for each spec file).
  * **Single-rule business/security verification (`P01` — `checks/pa4-rules.mjs` accepts ONE rule ID + optional URL; NEVER pass multiple rule IDs!):** For EACH rule in `R1`, `S1`, `S2`, `S3`, `S4`, execute a fresh cycle: stop Express -> run `npm run seed` in `server/` (`DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`) -> start `npm start` in `server/` -> run `node checks/pa4-rules.mjs <RULE_ID> http://localhost:3001` from repo root.
  * Real-browser verification (`client/dist/` via `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` -> Express `:3001`): test `F1–F3` including `Begin creation walkthrough`, reload persistence, Visitor `Apply -> /sign-in`, 3 role tabs, cross-role `403`, and rotated-key `401`.

6. Mandatory 14-Step RED/GREEN Protocol & Test Protection
- If (and only if) verification exposes a genuine product defect inside your writable scope: (1) inspect requirement & code, (2) reproduce failure, (3) establish expected behavior & positive control, (4) write a meaningful failing regression test, (5) verify it fails for the intended reason, (6) obtain human approval and commit the RED test separately, (7) apply the minimal production fix (rebuilding `client/dist/` if `client/` changed), (8) verify the unchanged test turns GREEN, (9) rerun full regressions, (10) inspect working-tree (`git diff`), staged (`git diff --cached`), approved RED-to-GREEN (`git diff <red-sha>..<green-sha>`), and baseline-to-head (`git diff <base-main-sha>..<head-sha>`) diffs on `server/test docs/api mock`, (11) sync affected specs & docs (`docs/api/`, `BACKEND.md`, `FRONTEND.md`, `HARNESS.md`, `PA6_Todo.md`), (12) log AI evidence, (13) obtain push/PR approval, (14) update PR. Never weaken tests, skip assertions, silence lint, or stage artificial defects.

7. AI Evidence, Deliverables & Human Approval Gates
- Record this actual prompt and all follow-ups verbatim (no transport escapes; keep literal backslashes) in `docs/ai-prompts/huy.md` and append dated `Tool`, `Asked for`, `Kept`, `Changed`, `Rejected` entries in `docs/ai-logs/huy.md`. Never pre-log `Tool: none`.
- Obtain explicit human approval before creating any new directory/disposable DB, committing, pushing, opening/marking a PR ready, merging to `main`, creating/moving release tags, publishing external links, or submitting. Do not self-approve your own PR on GitHub. Always use `Refs #N` (never `Closes #N`).
- External course obligations (not internal deadlines): hand-in Sunday, 27 December 2026, 22:00 ICT; Meet demo Tuesday, 29 December 2026, 13:30–17:10 ICT (expected 14:00 ICT with MSc. Mai Anh Tuấn; assistant closed during workflow & oral). Understand exact scoring rules: fractional `Partial` values (`1.5`/`3.5`/`2.5`), binary `W1.2`/`W3.2`, honesty adjustment, `factor = min(1.2, 3 * c / 100, oral_level_cap)` (`±5%` equal-share treatment; caps `A=1.2, B=1.0, C=0.75, D=0.5, E=0`).

8. Objective Acceptance Criteria & Safe Stopping Conditions
- Stop safely and ask for approval at every protected human gate (new disposable DB/folder, commit, push, PR ready/merge, score/share agreement, external upload, manual Classroom/Form hand-in), or after opening Draft PR `Refs #46` while waiting for peer review / `#47` & `#48` PR handoffs. Never claim 100/100 or mark checkboxes done before verified live evidence exists.
```

### 2. Học — Application Lifecycle, W1 Case Coordination and Main-flow Recording

```text
# ClubFlow PA6 — Execution Prompt for Lê Nguyễn Quốc Học (Application Lifecycle, Coherent W1 Case Coordination & Main-Flow Video)

1. Verified Member Identity & GitHub Issue
- Name & Student ID: Lê Nguyễn Quốc Học — 24127044
- GitHub Account: KoKoNutKing
- Assigned Milestone & Issue: Undated PA6 Milestone (#3, https://github.com/ThaiQuangHuy2906/clubflow/milestone/3) — no internal deadlines or due dates -> Issue #47 (`[PA6] Verify F5–F7 & F11 application lifecycle, coordinate W1 dossier, cross-review scheduling, and prepare main-flow video`, https://github.com/ThaiQuangHuy2906/clubflow/issues/47).

2. Baseline vs Integrated Setup Starting Point
- Pre-setup PA5 immutable baseline & `final` tag SHA: `576fe5a61d5df8f41153e597cebecbce79ad5ce0`. Never move or alter `git tag final` or prior archives.
- Prerequisite: Wait until Huy merges the PA6 setup PR (Issue #45, https://github.com/ThaiQuangHuy2906/clubflow/issues/45) into `main`, verifies post-merge `main` CI, closes `#45`, and announces the integrated PA6 setup SHA.
- Before editing in your primary checkout: verify `git config user.name`, `git config user.email`, and `gh auth status` (`KoKoNutKing`); run `git fetch origin`, `git switch main`, `git pull --ff-only origin main`, confirm `git rev-parse HEAD` matches the integrated PA6 setup SHA on `origin/main` (descended from `576fe5a61d5df8f41153e597cebecbce79ad5ce0`), and create or safely resume `feat/pa6-hoc` (`git switch -c feat/pa6-hoc`). All required specifications, contracts, guides and Git history are tracked in the repository; private `course-materials/` PDFs are not required.

3. Assigned Rubric Coverage (34 / 100 Points) & Complete Responsibilities
- Final Build (22 points — live real-browser & real-DB verification required; do not assume zero defects from historical PA4/PA5 CI alone):
  * F5 (7 pts, R2, R3, S5): Apply (Applicant) — fixed prefilled profile (read-only name/student ID/faculty from session, per-application editable email/phone), PDF CV `<= 5 MB` (`5,242,880` B, `%PDF-` magic bytes, generated UUID storage outside served trees), motivation statement `<= 300` words, `>= 3` distinct offered availability windows (PO Ruling #2), second distinct position creating a separate application, same position returning `409 DUPLICATE_APPLICATION` and opening the existing application, and closed campaign (`409 APPLICATIONS_CLOSED`) showing the error while retaining all entered form values and attached file.
  * F6 (4 pts, S4): My applications (Applicant) — one row per owned application showing screening status (`Submitted`, then `Shortlisted` or `Rejected at CV screening` + optional reason once screening is published), confirmed interview date/time/room after schedule confirmation, final `Pass`/`Fail` once campaign results are published, and strict owner isolation (`403 FORBIDDEN` cross-applicant).
  * F7 (7 pts, R4, S1, S4): Application review (Executive) — statistics, debounced literal search (`'`/`%` safe), status & position filters, sort, pagination clamping, formula-safe CSV export without private notes, readable side-by-side drawer beside the list (`>= 1280px` CSS viewport width) displaying statement and inline/downloadable PDF CV, Executive-only `privateNote` (`PA4 internal: verify the Content writing sample.` never exposed to Applicants/Interviewers), sibling independence (`Shortlist`/`Reject` on `A01` leaves `A02` unchanged), two-step `Save screening` + `Publish saved screening`, and filter preservation when closing the drawer.
  * F11 (4 pts, R8, S4): Results (Executive, then Applicant) — per-application `Pass`/`Fail` + explicit `Attended`/`Absent` handling for unassessed interviews (PO Ruling #2), single revision-checked campaign-wide `Publish campaign results`, owner-only visibility, and one `resultPublished` in-app notification per shortlisted application (`2` for `studentA` with `A01`/`A02`, `0` for rejected `studentB`).
- LLM Workflow (12 points + Accountable Lead for Complete 5-Row Coherent W1 Case):
  * W1.1 (4 pts), W1.3 (4 pts), W1.4 (4 pts), coordinating Huy (`W1.2`, #46) and Phúc (`W1.5`, #48) so all five rows describe **strictly ONE coherent real change without conflating unrelated PR commits (`P09`)**:
    - **Candidate A (Candidate — PA3 PR #4 Review Fix):** `docs/ai-prompts/hoc.md:328` + A3/A4 constraints (`brief.md:832–850, 1153–1183`, `AGENTS.md@521f3a9` protecting `docs/api/` & `mock/`) -> verify true pre-handoff branch head **`aea32f5e`** (existed *before* prompt `hoc.md:328`) vs post-prompt merge `80db1d0d` -> `ecb10408` (`ReviewPage.jsx`, `ReviewDetail.jsx`, `ResultsPage.jsx`; `0` B in tests/contracts/mock) after Huy's Chrome review `6044796865` -> `npm run build` + `14` Node tests + 2-tab Chrome check (`docs/ai-logs/hoc.md:601–616`) + PR #4 approval `6091596055` -> `AI-LOG.md:243–250, 285–293` (literal `Rejected`). *Honest nuance:* predates PA4 GitHub Actions CI.
    - **Candidate B (Candidate — PA4 Issue #11 / PR #33 `screening.js` Slice ONLY):** `brief.md:1401–1417` (explicit `"Do not alter ... test expectations to get a pass"`) + `docs/ai-prompts/hoc.md:333–372, 416–424` + `brief.md:2588–2597` -> verify true pre-handoff commit **`b49ffa9d`** (before Học's continuation prompt; post-prompt RED `19a0ae06` -> `66c6b2aa` is the RED-to-GREEN boundary, NOT pre-handoff!) and true pre-review head **`73730841`** (before Huy's review prompt) -> Huy PR #33 review REDs `93f476ba`/`4a6f89bd` -> `screening.js` fixes `e9ece55d`/`e2e82a35` -> Actions CI `#34/#35` (`47396728953`, `47397089317`) -> `AI-LOG.md:451–458`. **Strictly EXCLUDE unrelated PR #33 commits `ba1b588` (storage) and `a1f0bde4` (read-scope)** — never combine separate PR slices into one change! Document true pre-handoff chronology, multi-slice continuation prompt (`hoc.md:419`), Huy-authored review-fix commits (`brief.md:2592–2594`), and `Changed:`-vs-`Rejected:` wording (`AI-LOG.md:455`) transparently.
    - *(Alternate C candidate verified separately: PA4 PR #32 `scheduling/router.js` — true pre-review `fe2ab65d` before Huy's review prompt -> post-prompt RED `d24301c6` -> fix `395e516a`.)*
    - Evaluate Candidate A vs Candidate B honestly against W1.1–W1.5 and recommend ONE single primary case (keeping the other strictly as a clean alternate).
- Additional Responsibilities (Candidate in `#47` -> Final on Integrated Build in `#49`):
  * **In `#47` (Candidate):** Prepare main-flow shot list/script and optional dry-run recording inside ignored `.pa6-validation/hoc/` proving timing (`<= 4 minutes`) and legibility across the **full mandatory rubric main flow** (`Begin creation walkthrough` -> Executive publishes campaign -> Interview setup -> Applicant creates two new applications live -> screening & publish -> close -> draft schedule + genuine applicant conflict + refused confirm -> resolve & confirm -> lock -> interviews & assessment -> `Pass`/`Fail` + publish -> Applicant result & notices; Direct Seed is NEVER the default substitute for mandatory campaign-publish steps).
  * **In `#49` (Final Co-Owner):** Record and verify the **final** `24127044-24127177-24127505_main-flow.mp4` (`<= 4 minutes`) on the **integrated `main` build** (re-recording if any integrated change affects visible screens/flows), compute SHA-256 inside `.pa6-validation/hoc/` or `.pa6-validation/final/`, and prepare the examiner-accessible YouTube link ONLY after explicit human approval.
  * Author code-linked Vietnamese/English Oral Level A study guide for `applications` client/server modules (`F5–F7, F11`, `R2–R4, R8, S1, S4, S5`) in `checks/pa6-hoc-applications-and-w1.md`.
  * Post independent technical cross-review on Phúc's scheduling, confirmation, assessment, and demo-runbook PR (#48, https://github.com/ThaiQuangHuy2906/clubflow/issues/48).

4. Exact Allowed and Forbidden Writable Paths (Tracked, Prospective & Local-Only)
- Unconditional tracked PA6 writable paths: `checks/pa6-hoc-*.md` (primary: `checks/pa6-hoc-applications-and-w1.md`), `docs/ai-prompts/hoc.md`, `docs/ai-logs/hoc.md`.
- Ignored local-only workspace (create only when needed and approved; never pre-create empty folders): `.pa6-validation/hoc/` (store `.pa6-validation/hoc/client-dist/` local Vite build/preview output, local `24127044-24127177-24127505_main-flow.mp4`, and validation artifacts here — `.gitignore` ignores `/.pa6-validation/`; NEVER modify tracked `client/dist/**` or `client/vite.config.js`, and NEVER commit `.mp4` files, generated `client-dist/`, or uploads!).
- Conditional product/test paths (ONLY if a genuine defect in `F5, F6, F7, F11` is reproduced and an approved RED regression test is committed separately first): `server/src/applications/**`, `server/test/applications/**`, `client/src/features/applications/**`.
- Strictly forbidden (read-only): All root documents (`PA6_Todo.md`, `AGENTS.md`, `HARNESS.md`, `AI-LOG.md`, `SELF_ASSESSMENT_REPORT.md`, `brief.md`, `BACKEND.md`, `FRONTEND.md`), `docs/api/**`, `mock/**`, `.github/workflows/**`, `checks/pa4-*`, `client/dist/**`, shared/campaign/scheduling modules, Huy's and Phúc's personal registers/evidence/local folders (`docs/ai-{prompts,logs}/{huy,phuc}.md`, `checks/pa6-{huy,phuc}-*.md`, `.pa6-validation/{huy,phuc}/`), and all immutable PA2–PA5 historical files and archives. Report any cross-owner defect or `client/dist/` rebuild need to Huy with path, symbol, reproduction, expected behavior and failing check while continuing independent work.

5. Non-Cyclic 5-Checkpoint Workflow & Exact Verification Commands
- Follow `Reuse -> Verify -> Repair when necessary -> Re-verify`.
- **Checkpoint A (Independent Work & Draft PR — ZERO waiting on Huy or Phúc):** Once `#45` is merged and closed, run all `#47` checks, author `checks/pa6-hoc-applications-and-w1.md` (with your independent `W1.1/W1.3/W1.4` verification and Candidate A vs B analysis + candidate main-flow video script/dry-run), and open a **Draft PR (`Refs #47` — never `Closes #47`) immediately** without waiting for `#46` or `#48`.
- **Checkpoint B (Async Cross-Review & W1 Alignment):** Post your cross-review on Phúc's open Draft PR (`#48`), address Phúc's cross-review on `#47`, and merge Huy's (`W1.2`) and Phúc's (`W1.5`) verified references into the single locked W1 table in `checks/pa6-hoc-applications-and-w1.md`.
- **Checkpoint C (Remediation & Ready-for-Review):** Resolve any findings, verify working-tree (`git diff`), staged (`git diff --cached`), RED-to-GREEN (`git diff <red-sha>..<green-sha>`), and baseline-to-head (`git diff <base-main-sha>..<head-sha>`) diffs on `server/test docs/api mock` plus clean `git status -- client/dist client/vite.config.js`, re-verify all suites, and mark your PR Ready for Review (`Refs #47`).
- **Checkpoint D (Exact-Head Merge, Post-Merge `main` CI & Manual Closure of `#47` — completes BEFORE `#49` starts):** Huy reviews exact PR head, merges `#47` to `main` via `--match-head-commit`, verifies post-merge `main` CI, and manually closes `#47`.
- **Checkpoint E (`#49` Final Integrated Video & Rehearsal — starts ONLY AFTER `#46`, `#47`, and `#48` are all closed):** Record/verify the final integrated `<= 4-min` main-flow video on the integrated `main` build (never pre-finalizing before integration), confirm YouTube accessibility after approval, and join team share agreement and Meet rehearsal.
- **Dynamic full-suite verification (`P06` — PA5 `576fe5a6` baseline counts were `72` server tests, `14` client/mock tests, `13` rules; PA6 requires ALL current suites to exit `0` with `0` fail/skip/todo/cancelled, original assertions intact, and any count delta explained):**
  * Install locks if needed: `(cd server && npm ci --ignore-scripts)` and `(cd client && npm ci --ignore-scripts)` (Node `22.23.5`).
  * Backend (`server/`, dedicated PostgreSQL 17 DB, `PORT=3001`, `DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, random `JWT_SECRET`): `npm run format:check`, `npm run lint`, `npm test`.
  * Root & Owner-Scoped Frontend Build/Preview (`P13` — NEVER modify tracked `client/dist/**` or `client/vite.config.js`!): `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`, `(cd client && npm run build -- --outDir ../.pa6-validation/hoc/client-dist --emptyOutDir)`, and `(cd client && npm run preview -- --outDir ../.pa6-validation/hoc/client-dist --host 127.0.0.1 --port 4173 --strictPort)` (retains `/api -> http://localhost:3001` proxy; read-only `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` on tracked `client/dist/` is also valid when no client file changed). Never commit `.pa6-validation/hoc/client-dist/`; if an approved client fix merges, Huy rebuilds official `client/dist/`.
  * **Single-rule business/security verification (`P01` — `checks/pa4-rules.mjs` accepts ONE rule ID + optional URL; NEVER pass multiple rule IDs! Do NOT edit `checks/pa4-rules.mjs`):** For EACH rule in `R2`, `R3`, `R4`, `R8`, `S1`, `S4`, `S5`, execute a fresh cycle: stop Express -> run `npm run seed` in `server/` (`DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`) -> start `npm start` in `server/` -> run `node checks/pa4-rules.mjs <RULE_ID> http://localhost:3001` from repo root.
  * Real-browser verification (owner-scoped `.pa6-validation/hoc/client-dist/` or read-only `client/dist/` via Vite preview `:4173` -> Express `:3001`) across separate `exec`, `studentA`, and `studentB` windows with page reloads after every write: explicitly test closed-campaign input retention (`409 APPLICATIONS_CLOSED` alert + intact inputs/file), duplicate-position `409` redirect, `>= 1280px` side-by-side drawer readability, two-step `Save screening` + `Publish saved screening`, and post-`Advance past interviews` `Pass`/`Fail` + `Absent` handling and owner notifications.

6. Mandatory 14-Step RED/GREEN Protocol, AI Evidence & Human Gates
- If a genuine defect in `applications` is reproduced, follow the full 14-step RED/GREEN procedure in `AGENTS.md` / `PA6_Todo.md` (reproduce -> positive control -> separate human-approved RED test commit -> minimal fix -> unchanged GREEN -> full regression & 4-layer diff checks (`git diff`, `git diff --cached`, `git diff <red-sha>..<green-sha>`, `git diff <base-main-sha>..<head-sha>` on `server/test docs/api mock`) + sync affected docs). Never weaken tests or stage artificial bugs.
- Record this actual prompt and all follow-ups verbatim in `docs/ai-prompts/hoc.md` (no transport escapes; preserve literal backslashes) and append dated `Tool`, `Asked for`, `Kept`, `Changed`, `Rejected` entries in `docs/ai-logs/hoc.md` (never pre-write `Tool: none`).
- Obtain explicit approval from Học before creating new directories/disposable DBs, committing, pushing `feat/pa6-hoc`, opening/marking PR ready (`Refs #47`), or uploading any video to YouTube. Never merge into `main` (Huy alone merges).
- Study Huy's and Phúc's modules alongside your own for Oral Level A (`cap = 1.2`, `factor = min(1.2, 3 * c / 100, oral_level_cap)` with `±5%` equal-share rule; external hand-in Sunday, 27 December 2026, 22:00 ICT; Meet slot Tuesday, 29 December 2026, expected 14:00 ICT, assistant closed).

7. Objective Acceptance Criteria & Safe Stopping Conditions
- Stop safely at any human approval boundary (new validation directory/DB, commit, push, PR publication, external YouTube upload) or after opening Draft PR `Refs #47` while waiting on Phúc's PR for cross-review / Huy's `#49` integration. Never close `#47` via PR keyword, never merge into `main`, and never claim unverified scores.
```

### 3. Phúc — Scheduling/Assessments, W1.5/W2.1/W2.2, CI and Demo Readiness

```text
# ClubFlow PA6 — Execution Prompt for Trần Hoàng Phúc (Setup/Scheduling/Assessments, W1.5/W2.1/W2.2, CI Gates & Live Demo/Fallback Readiness)

1. Verified Member Identity & GitHub Issue
- Name & Student ID: Trần Hoàng Phúc — 24127505
- GitHub Account: thphuc06
- Assigned Milestone & Issue: Undated PA6 Milestone (#3, https://github.com/ThaiQuangHuy2906/clubflow/milestone/3) — no internal deadlines or due dates -> Issue #48 (`[PA6] Verify F4 & F8–F10 scheduling/assessments, W1.5/W2.1/W2.2 CI gates, cross-review F1–F3/F5–F11, and deliver demo & fallback runbook`, https://github.com/ThaiQuangHuy2906/clubflow/issues/48).

2. Baseline vs Integrated Setup Starting Point
- Pre-setup PA5 immutable baseline & `final` tag SHA: `576fe5a61d5df8f41153e597cebecbce79ad5ce0`. Never move or alter `git tag final` or prior archives.
- Prerequisite: Wait until Huy merges the PA6 setup PR (Issue #45, https://github.com/ThaiQuangHuy2906/clubflow/issues/45) into `main`, verifies post-merge `main` CI, closes `#45`, and announces the integrated PA6 setup SHA.
- Before editing in your primary checkout: verify `git config user.name`, `git config user.email`, and `gh auth status` (`thphuc06`); run `git fetch origin`, `git switch main`, `git pull --ff-only origin main`, confirm `git rev-parse HEAD` matches the integrated PA6 setup SHA on `origin/main` (descended from `576fe5a61d5df8f41153e597cebecbce79ad5ce0`), and create or safely resume `feat/pa6-phuc` (`git switch -c feat/pa6-phuc`). All required contracts, guides, workflows and Git history are tracked in the repository.

3. Assigned Rubric Coverage (33 / 100 Points) & Complete Responsibilities
- Final Build (23 points — live real-browser & real-DB verification required; do not assume zero defects from historical PA4/PA5 CI alone):
  * F4 (4 pts): Interview setup (Executive) — interviewers assigned to `1+` qualified positions, non-overlapping availability slots, rooms chosen from seeded list (`Room A`, `Room B`, `Room C`), one campaign-wide slot duration (`15`, `20`, or `30` minutes), and offered-window freeze (`409 AVAILABILITY_LOCKED`) after the first accepted application while duration/rooms/interviewers stay editable until confirmation (PO Ruling #1 & #2).
  * F8 (8 pts, R5, R6): Draft schedule (Executive) — date, time window & duration, `Generate Draft` first-fit (`submitted_at ASC, id ASC` among `Shortlisted` only), row states (`Proposed`, `Unassigned` with deterministic reason, `Conflict` naming both overlapping application IDs and shared applicant/interviewer/room resource while permitting adjacent half-open slots), `Edit` / `Resolve` / `+ Assign Slot` -> `Check and apply` -> `Save Changes`, and `Export CSV` (`schedule.csv`).
  * F9 (6 pts, R7): Confirm the schedule (Executive) — pre-confirmation summary, `409 CONFIRMATION_BLOCKED` refusal across all 4 independent conditions (intake still open before `Advance past close`, unreviewed `Submitted` application, `Unassigned`/ineligible shortlisted row, or `Conflict` overlap) naming offending IDs, atomic `IV-<id>` interview creation, and confirmed read-only UI + server-side `409 LOCKED` across campaign, setup, intake, screening and schedule writes.
  * F10 (5 pts, R8, S4): Interviews and assessments (Interviewer) — assigned interviews and PDF CVs of those applications only (`403 FORBIDDEN` for unassigned interviewers even if qualified for the position; zero `privateNote` leakage), post-confirmation & post-interview timing gate (`Advance past interviews`, `409 INTERVIEW_NOT_ENDED` before end), and one immutable assessment per interview (`201` then `409 ALREADY_ASSESSED`).
- LLM Workflow (10 points):
  * W1.5 (2 pts): Independently verify the matching root `AI-LOG.md` `Changed`/`Rejected` entries against exact Git commit SHAs and diffs for ALL W1 candidates — Candidate A (`AI-LOG.md:243–250, 285–293` matching `ecb10408`, verifying pre-prompt `aea32f5e` vs post-prompt merge `80db1d0d`), Candidate B (`AI-LOG.md:451–458` matching `screening.js` fixes `e9ece55d`, `e2e82a35`, `e424e99c`, verifying pre-prompt `b49ffa9d` vs post-prompt RED `19a0ae06` and pre-review `73730841`, strictly excluding unrelated `ba1b588`/`a1f0bde4` and noting `Changed:`-vs-`Rejected:` wording accurately), and Alternate C (`AI-LOG.md:455` matching `395e516a` from pre-review `fe2ab65d`), supplying the verified mapping to Học (#47) without editing another member's personal logs.
  * W2.1 (4 pts — **evidence-before-claim & non-circular ownership, `P03` / `P16`**):
    - **In `#48` (Candidate Procedure & Branch CI):** Prepare the exact `W2.1` verification procedure and verify green `verify` + `marking` CI on `feat/pa6-phuc` (building on immutable PA5 `576fe5a6` baseline runs `#70` `47765589264` & `#71` `47767019349`).
    - **In `#49` Gate 1 (Pre-Submission Evidence BEFORE Claiming `W2.1`):** After the integrated submission/demo-candidate commit is pushed to `origin/main`, verify an **already-green immutable external GitHub Actions `verify` + `marking` run URL** for that exact pushed SHA so the `W2.1` claim in `SELF_ASSESSMENT_REPORT.pdf` rests strictly on existing verified evidence (avoiding self-referential SHA loops).
    - **In `#49` Gate 3 (Post-Submission Demo SHA Check):** If any legitimate improvement commit advances `origin/main` after submission and before the live slot, independently re-verify a green immutable GitHub Actions run URL for the new exact pushed demo SHA and prepare the changed-row examiner disclosure.
  * W2.2 (4 pts): Genuine assistant-caused failing automated checks and their repair commits — primary cases: (1) `39e9dd45` failing Actions `marking` job `145267696692` (run `#36` `47397749966`, Docker `exit 125` read-only `tmpfs` mount, captured in `checks/ci-runs.png`) -> fixed in `15cd992b` (green run `#38` `47398388842`); (2) `4eee5995` failing `npm run lint` (`no-undef` on `FormData`/`Blob`) -> fixed in `ba1b5889` — clearly distinguished from intentional TDD RED (`#22` `47350399765`) and labelled PA5 synthetic probes (`L1..B1`).
- Additional Responsibilities (Candidate in `#48` -> Final Certification in `#49`):
  * **In `#48` (Candidate):** Author the integrated 15-minute live demo runbook (`checks/pa6-phuc-demo-and-ci.md`) making the **full mandatory rubric main flow** (`Begin creation walkthrough` -> Executive publishes campaign -> Interview setup -> Applicant creates two new applications live -> independent screening + publish -> `Advance past close` -> draft schedule + genuine applicant conflict + refused confirm -> resolve & confirm + lock -> Applicant/Interviewer views -> `Advance past interviews` -> assessment -> `Pass`/`Fail` + publish -> Applicant result & 2 notices + reload persistence) the **Primary path**, while restricting Direct Seed (`A04`/`A05`) strictly to supplemental feature checks or documented fallback (`P04`). Run initial cold-start verification on your machine.
  * **In `#49` (Final Co-Owner):** Lead the full-team cold-start Meet rehearsal on the **integrated `main` commit**, finalize the runbook if any integrated change affected steps/UI, and certify second-computer `< 3-minute` cold-start fallback proof on the exact integrated demo commit.
  * Author code-linked Vietnamese/English Oral Level A study guide for C4 Setup, Scheduling/First-fit, Conflict Detection, Confirmation Lock, Assessments & CI Gates (`checks/pa6-phuc-demo-and-ci.md`).
  * Post independent technical cross-reviews on BOTH Huy's (`#46`) and Học's (`#47`) PRs.

4. Exact Allowed and Forbidden Writable Paths (Tracked, Prospective & Local-Only)
- Unconditional tracked PA6 writable paths: `checks/pa6-phuc-*.md` (primary: `checks/pa6-phuc-demo-and-ci.md`), `docs/ai-prompts/phuc.md`, `docs/ai-logs/phuc.md`.
- Ignored local-only workspace (create only when needed and approved; never pre-create empty folders): `.pa6-validation/phuc/` (store `.pa6-validation/phuc/client-dist/` local Vite build/preview output and local cold-start/Docker/fallback logs here — NEVER modify tracked `client/dist/**` or `client/vite.config.js`, and NEVER commit `.pa6-validation/`).
- Conditional product/test paths (ONLY if a genuine defect in `F4, F8, F9, F10` is reproduced and an approved RED regression test is committed separately first):
  * `server/src/scheduling/**`, `server/test/scheduling/**`, `client/src/features/scheduling/**`, `checks/verify_schedule_generation.py`.
  * **Wildcard exception — ONLY the 6 named PA4 C4 files** under `client/src/features/campaign/`: `InterviewSetupPage.jsx`, `InterviewSetupFields.jsx`, `interviewSetupForm.js`, `interviewSetupForm.test.js`, `interview-setup.css`, `checks/verify_interview_setup.py`.
- Strictly forbidden (read-only): All root documents (`PA6_Todo.md`, `AGENTS.md`, `HARNESS.md`, `AI-LOG.md`, `SELF_ASSESSMENT_REPORT.md`, `brief.md`, `BACKEND.md`, `FRONTEND.md`), `.github/workflows/pa4.yml`, `checks/pa4-*`, `server/{package*.json,eslint.config.js,.prettierrc.json,.prettierignore}`, `client/{package*.json,vite.config.js,dist/**}`, all other `client/src/features/campaign/**` files outside the 6 named C4 files, `applications` modules, `docs/api/**`, `mock/**`, Huy's and Học's personal registers/evidence/local folders (`docs/ai-{prompts,logs}/{huy,hoc}.md`, `checks/pa6-{huy,hoc}-*.md`, `.pa6-validation/{huy,hoc}/`), and all immutable PA2–PA5 historical files/archives. If shared CI or test-infrastructure changes are needed, report exact path, symbol, reproduction, expected behavior and evidence to Huy rather than editing shared files.

5. Non-Cyclic 5-Checkpoint Workflow & Exact Verification Commands
- Follow `Reuse -> Verify -> Repair when necessary -> Re-verify`.
- **Checkpoint A (Independent Work & Draft PR — ZERO waiting on Huy or Học):** Once `#45` is merged and closed, run all `#48` checks, author `checks/pa6-phuc-demo-and-ci.md` (with `F4/F8–F10` live checks, `W1.5/W2.2` verification, `W2.1` procedure, candidate 15-minute runbook, initial cold-start check, and Oral A guide), and open a **Draft PR (`Refs #48` — never `Closes #48`) immediately** without waiting for `#46` or `#47`.
- **Checkpoint B (Async Cross-Review & W1 Alignment):** Post independent cross-reviews on Huy's open Draft PR (`#46`) and Học's open Draft PR (`#47`); supply your verified `W1.5` mapping to Học; address Học's cross-review on `#48`.
- **Checkpoint C (Remediation & Ready-for-Review):** Resolve any findings, verify working-tree (`git diff`), staged (`git diff --cached`), RED-to-GREEN (`git diff <red-sha>..<green-sha>`), and baseline-to-head (`git diff <base-main-sha>..<head-sha>`) diffs on `server/test docs/api mock` plus clean `git status -- client/dist client/vite.config.js`, re-verify all suites, and mark your PR Ready for Review (`Refs #48`).
- **Checkpoint D (Exact-Head Merge, Post-Merge `main` CI & Manual Closure of `#48` — completes BEFORE `#49` starts):** Huy reviews exact PR head, merges `#48` to `main` via `--match-head-commit`, verifies post-merge `main` CI, and manually closes `#48`.
- **Checkpoint E (`#49` Final Integrated Verification & Rehearsal — starts ONLY AFTER `#46`, `#47`, and `#48` are all closed):** Verify an already-green immutable CI URL on the pushed submission/demo-candidate SHA **before** claiming `W2.1` in `SELF_ASSESSMENT_REPORT.pdf`, certify cold-start fallback & rehearsal on the integrated build, and re-verify exact-demo-SHA CI + changed-row disclosure if any legitimate post-submission commit lands before the live slot.
- **Dynamic full-suite verification (`P06` — PA5 `576fe5a6` baseline counts were `72` server tests, `14` client/mock tests, `13` rules; PA6 requires ALL current suites to exit `0` with `0` fail/skip/todo/cancelled, original assertions intact, and any count delta explained):**
  * Backend (`server/`, Node `22.23.5`, dedicated PostgreSQL 17 DB, `DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`, random `JWT_SECRET`): `npm run format:check`, `npm run lint`, `npm test`.
  * Root & Owner-Scoped Frontend Build/Preview (`P13` — NEVER modify tracked `client/dist/**` or `client/vite.config.js`!): `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`, `(cd client && npm run build -- --outDir ../.pa6-validation/phuc/client-dist --emptyOutDir)`, and `(cd client && npm run preview -- --outDir ../.pa6-validation/phuc/client-dist --host 127.0.0.1 --port 4173 --strictPort)` (retains `/api -> http://localhost:3001` proxy; read-only `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` on tracked `client/dist/` is also valid when no client file changed). Never commit `.pa6-validation/phuc/client-dist/`; if an approved client fix merges, Huy rebuilds official `client/dist/`.
  * Isolated Docker marking (root, Windows Git Bash): `MSYS_NO_PATHCONV=1 bash checks/pa4-marking.sh`.
  * **Single-rule business/security verification (`P01` — `checks/pa4-rules.mjs` accepts ONE rule ID + optional URL; NEVER pass multiple rule IDs! Do NOT edit `checks/pa4-rules.mjs`):** For EACH rule in `R5`, `R6`, `R7`, `R8`, `S4`, execute a fresh cycle: stop Express -> run `npm run seed` in `server/` (`DEMO_ENABLED=true`, `APP_TODAY=2026-11-16T08:00:00+07:00`) -> start `npm start` in `server/` -> run `node checks/pa4-rules.mjs <RULE_ID> http://localhost:3001` from repo root.
  * Real-browser verification (owner-scoped `.pa6-validation/phuc/client-dist/` or read-only `client/dist/` via Vite preview `:4173` -> Express `:3001`, `DEMO_ENABLED=true`, PostgreSQL 17) across `exec`, `studentA`, `int-content`, and `int-comms` tabs with reload persistence after every write.
  * Official Meet slot limits (not internal task deadlines): Tuesday, 29 December 2026, 13:30–17:10 ICT (expected 14:00 ICT, MSc. Mai Anh Tuấn; join `>= 15 min` early; physical student IDs, cameras/mics, entire-screen sharing, **all AI assistants closed on all 3 computers**): `30s` commit check, `30s` 3-slide overview, `5m` full mandatory main flow + remaining callouts, `4m` workflow evidence (`W1–W4`), `3 x 1.5m` Vietnamese oral Q&A; verified 3-tier recovery drill (`< 3 min` Tier-1 machine switch -> Tier-2 code walkthrough + end-of-session retry -> Tier-3 recording fallback noting `1/2` partial recording-only scoring rule).

6. Mandatory 14-Step RED/GREEN Protocol, AI Evidence & Human Gates
- If a genuine defect in C4/`scheduling` is reproduced, follow the full 14-step RED/GREEN procedure in `AGENTS.md` / `PA6_Todo.md` (reproduce -> positive control -> separate human-approved RED test commit -> minimal fix -> unchanged GREEN -> full regression & 4-layer diff checks (`git diff`, `git diff --cached`, `git diff <red-sha>..<green-sha>`, `git diff <base-main-sha>..<head-sha>` on `server/test docs/api mock`) + sync affected docs). Never edit tests to go green or stage artificial failures.
- Record this actual prompt and all follow-ups verbatim in `docs/ai-prompts/phuc.md` (no transport escapes; preserve literal backslashes) and append dated `Tool`, `Asked for`, `Kept`, `Changed`, `Rejected` entries in `docs/ai-logs/phuc.md` (never pre-write `Tool: none`).
- Obtain explicit approval from Phúc before creating local validation folders/DBs, committing, pushing `feat/pa6-phuc`, or opening/marking PR ready (`Refs #48`). Never merge into `main` (Huy alone merges). Study Huy's and Học's modules alongside your own for Oral Level A (`cap = 1.2`, `factor = min(1.2, 3 * c / 100, oral_level_cap)`).

7. Objective Acceptance Criteria & Safe Stopping Conditions
- Stop safely at every human approval gate (new validation folder/DB, commit, push, PR publication) or after opening Draft PR `Refs #48` while waiting on Huy's (#46) / Học's (#47) PRs for cross-review or `#49` integration. Never close `#48` via PR keyword, never merge into `main`, and never claim unverified scores.
```

<a id="pa6-execution-record"></a>

### PA6 execution record

Only requests actually sent to an assistant appear below. Prepared prompts above carry zero execution claim until invoked and logged by their accountable member.

<details>
<summary>12 December 2026 · Huy’s actual PA6 setup request (#45)</summary>

<pre># ClubFlow PA6 — Master Setup, Balanced Team Execution & Final Acceptance

Act as a Principal Software Engineer, Software Architect, QA Lead, Security Reviewer, Release Engineer, GitHub Project Maintainer and exceptionally rigorous academic rubric auditor.

Repository:
https://github.com/ThaiQuangHuy2906/clubflow

Course: CSC13008 — 24KTPM1.
Assignment: PA#6 — Final Demo and Individual Oral.

## 1. Mission

Continue the team's actual PA4 and PA5 operating model for PA6.

PA6 is the final verification, remediation, demonstration and individual defense of the existing ClubFlow project, not a new development project.

Objectives:

- Maximize the legitimately achievable team score toward 100/100.
- Prepare all three members for Oral Level A.
- Balance rubric responsibilities approximately 33–34–33 and balance actual remaining workload.
- Preserve established PA4 functional ownership wherever appropriate.
- Reuse valid implementation, tests, infrastructure, documentation and evidence from PA2–PA5.
- Fix every legitimate remaining deficiency without unnecessary scope expansion.
- Maintain academic honesty, reproducibility, independent verification and human control.

Follow this principle:

Reuse → Verify → Repair when necessary → Re-verify.

Execute the actual PA6 setup now.

Do not begin the three members' full implementation assignments during this session.

## 2. Read authoritative materials from the existing repository

The required course materials are already available locally under:

course-materials/ClubFlow-final-project-brief.pdf
course-materials/PA6-rubric-final-demo-and-oral.pdf

Read both PDFs completely, including all pages, tables, scoring criteria, exceptions, submission requirements and oral assessment rules.

Also inspect relevant existing materials:

course-materials/PA4-rubric-express-back-end.pdf
course-materials/PA5-rubric-harness-and-ai-dossier.pdf
course-materials/contract-check-README.md
course-materials/contract-check.mjs

Use the actual current PA6 rubric as the primary grading authority.

The obsolete build-40/explanation-60 scoring scheme no longer applies.

The current scoring scheme is:

- Final Build: 60 points.
- LLM Workflow: 40 points.
- Individual oral: determines the cap on each member's individual factor.

PA6 may continue improving the submitted PA5 product until the actual demo slot, provided the demonstrated commit is pushed before that slot.

Official supplementary references:

Examiner schedule:
https://docs.google.com/spreadsheets/d/1_9NGEeyAkCaiHyMNVPhp4eQ2qOWIzvCxfG3i2qmNtu0/edit

Self-assessment template:
https://drive.google.com/open?id=1Wl2sqJvz_zk0h7rZc7_zpXH1Pb9yGOkH

Team self-assessment form:
https://docs.google.com/forms/d/e/1FAIpQLSce0a9DVxhWa6JSFBE7LOvG1inrBg1V40jVO90cH2HS502YKA/viewform

Inspect these references where accessible through authorized means.

Do not invent information from inaccessible sources.

Do not require inaccessible supplementary references to block independent setup work unless they are genuinely necessary for a specific decision.

Reconcile conflicting instructions explicitly, including the slide-count wording that specifies at most three slides while also mentioning an optional fourth workflow slide. Default to three slides unless authoritative clarification supports the fourth.

Verify actual applicable product-owner decisions before interpreting feature requirements or exclusions.

Keep course-materials and other private course files out of Git, public artifacts and external disclosures.

## 3. No internal deadlines or calendar-based work restrictions

Do not create internal deadlines, target completion dates, sprint schedules, calendar-based milestones, time estimates or daily execution plans.

Do not assign due dates to individual members or GitHub Issues.

If a GitHub PA6 milestone is used to group related issues, leave its due date unset.

Do not create unnecessary GitHub Projects boards, sprint boards or additional scheduling infrastructure.

Organize execution exclusively through:

- Logical phases.
- Ownership.
- Actual dependencies.
- Readiness conditions.
- Acceptance criteria.
- Verification gates.
- Human approvals.

Members should be able to progress at their own pace and work concurrently whenever dependencies permit.

Official course submission and demo deadlines remain authoritative external obligations. Record them accurately where necessary for submission compliance, but do not convert them into internal task deadlines.

The team prioritizes correctness, completeness and quality rather than artificial internal scheduling restrictions.

## 4. Recover the actual PA4 and PA5 workflow

Read and inspect the existing:

- PA3_PLAN.md.
- PA4_Todo.md.
- PA5_Todo.md.
- PA2_CLUBFLOW_SOURCE_OF_TRUTH.md.
- AGENTS.md.
- brief.md.
- AI-LOG.md.
- HARNESS.md.
- SELF_ASSESSMENT_REPORT.md.
- BACKEND.md.
- FRONTEND.md.
- docs/api/.
- docs/ai-prompts/.
- docs/ai-logs/.
- checks/.
- Existing CI configuration.
- Relevant Git commits, branches, tags, issues, milestones and PRs.

Recover the team's actual PA4/PA5 practices:

- Shared foundation and contract checkpoints.
- Functional ownership.
- Exclusive writable paths.
- Parallel member execution.
- GitHub issue assignments and dependencies.
- Prepared and actually executed prompts.
- RED/GREEN regression testing.
- Independent PR reviews.
- Exact-head approvals.
- Evidence preservation.
- Human gates.
- Maximum-score remediation.
- Final acceptance and release procedures.

Do not replace this established workflow without a verified reason.

## 5. Verify the immutable PA5 baseline

Before editing:

- Verify the existing repository, remote URL, branch, HEAD, origin/main and working-tree state.
- Verify Git identity and authenticated GitHub permissions.
- Inspect current tags, issues, branches, PRs and CI.
- Locate the actual submitted PA5 archive, final tag, final gate evidence and submission receipt where available.
- Verify archive integrity, SHA-256, Git history, tracked contents and compiled distribution as applicable.
- Establish the actual PA5 submitted baseline and PA6 starting SHA.

Historical reference information only:

- PA5 PR #42 merged at 576fe5a6 in the previously inspected repository.
- PA5 projected self-assessment was 99/100.
- The previously inspected PA5_Todo.md still contained pending release-verification tasks.

Verify the current reality rather than assuming these historical observations remain accurate.

Distinguish verified repository state, verified submission evidence and unverified historical claims.

Preserve all previous submissions, archives, tags, logs, original tests, prompts, commits and documentation.

Never modify or overwrite the PA5 submission archive or move an existing final tag.

Preserve existing uncommitted user work.

Never fabricate or retrospectively rewrite earlier evidence.

If a baseline discrepancy blocks dependent operations, document it and continue independent safe setup work.

## 6. Construct the complete PA6 rubric matrix

Cover all 25 scoring rows.

Final Build — 60 points:

F1  Published campaign page — 3.
F2  Sign-in and roles — 6.
F3  Create and publish a campaign — 6.
F4  Interview setup — 4.
F5  Apply — 7.
F6  My applications — 4.
F7  Application review — 7.
F8  Draft schedule — 8.
F9  Confirm the schedule — 6.
F10 Interviews and assessments — 5.
F11 Results — 4.

LLM Workflow — 40 points:

W1.1 Actual assistant brief and constraints — 4.
W1.2 Commit before assistant handoff — 2.
W1.3 Actual post-change check and result — 4.
W1.4 Human modification/rejection, rationale and commit — 4.
W1.5 Matching Changed/Rejected AI-LOG entry — 2.

W2.1 Test run on the actual demo commit — 4.
W2.2 Genuine assistant-caused failing check and repair — 4.
W2.3 Effective protection against assistant manipulation of tests — 4.

W3.1 Project-specific assistant instructions — 2.
W3.2 Instructions changed after an incident — 2.
W3.3 A specific instruction preventing a subsequent actual mistake — 2.

W4.1 Actual Changed/Rejected entries matching commits — 2.
W4.2 Actual human gate and identified approver — 2.
W4.3 Genuine human-only task, Tool: none, with rationale — 2.

For every scoring row, identify:

- Exact authoritative requirement.
- Applicable scoring levels.
- Applicable product-owner decisions.
- Current implementation.
- Relevant file paths, functions, endpoints and database entities.
- Applicable PA4 rules R1–R8 and security checks S1–S5.
- Existing tests, commits, CI, prompts and AI logs.
- Missing behavior or evidence.
- Required acceptance checks.
- Positive and negative controls.
- Responsible member.
- Dependencies.
- Live demonstration procedure.
- Current verification and acceptance status.

Preserve actual Full, Partial and None scoring rules, including legitimate fractional feature scores.

Do not award full points solely because implementation exists or unit tests pass.

Do not claim 100/100 before final verification.

## 7. Perform a rigorous initial product audit

Inspect existing frontend, backend, database, specifications, tests, CI and historical evidence.

Verify actual technology versions, package manifests, lockfiles, ports, environment variables and startup commands.

Audit all F1–F11 requirements, including:

F1:
Published campaign information, dates, instructions, departments, positions, quotas, requirements and Apply sign-in redirection.

F2:
Three roles, correct role-specific home, protected routes, role isolation, sign-out and redirect-return behavior.

F3:
Campaign creation, required fields, date validation, department/position operations, draft saving, preview and publication.

F4:
Interviewer-to-position assignments, availability, existing rooms and campaign-wide duration of 15, 20 or 30 minutes.

F5:
Student information, PDF CV maximum 5 MB, statement maximum 300 words, availability, distinct applications, duplicate-position handling, closed-campaign refusal and retention of entered values.

F6:
Application-specific statuses, confirmed interviews, published results and applicant ownership isolation.

F7:
Statistics, search, filters, sort, pagination, CSV export, readable review drawer, private CV access, statements, internal notes and independent screening decisions.

F8:
Draft scheduling, first-fit generation, Proposed/Unassigned/Conflict states, meaningful reasons, applicant/interviewer/room conflict detection, editing, resolution, assignment, saving and export.

F9:
Confirmation summary, prerequisites, unresolved-application refusal, confirmed read-only state and server-side mutation protection.

F10:
Assigned interviews, authorized CV access and one assessment per interview after confirmation.

F11:
Application-specific Pass/Fail, result publication, applicant visibility and in-app notifications.

Audit cross-cutting concerns:

- Authentication and authorization.
- Private resources and internal-note confidentiality.
- Upload validation.
- Database integrity and transactions.
- Relevant concurrency risks.
- State transitions.
- Date/time consistency.
- Confirmation locking.
- Error handling.
- Persistence.
- Export correctness.
- Secrets and privacy.
- Startup and recovery.
- Genuine frontend/API integration.

Distinguish:

- Already verified functionality.
- Functionality requiring current re-verification.
- Confirmed defects.
- Suspected defects.
- Accepted limitations.
- Missing evidence.
- Missing PA6-specific deliverables.

Do not redesign or refactor working functionality merely to create work.

Perform read-only inspection and appropriately approved non-destructive baseline checks during setup.

Defer full implementation and remediation to the assigned member execution phase.

## 8. Audit the actual LLM workflow evidence

Reuse valid PA2–PA5 evidence instead of unnecessarily recreating it.

Inspect original prompts, commits, diffs, AI logs, CI runs, test results, rules-file changes, PR discussions and actual human decisions.

For W1, identify one coherent real change:

Actual brief
→ Pre-handoff commit
→ Assistant-generated change
→ Actual check
→ Human modification or rejection
→ Corresponding correction commit
→ Matching AI-LOG entry.

All five W1 rows must describe the same real change.

Học is accountable for assembling and verifying the entire W1 case. Huy and Phúc supply their assigned supporting evidence.

Prepare an alternate real case where supported by the existing history.

For W2:

- Identify genuine assistant-caused failures and their repair commits.
- Verify original detectors and actual results.
- Distinguish genuine incidents from intentional TDD RED tests, synthetic gate probes and controlled sensitivity experiments.
- Verify effective protection against unauthorized test weakening.
- Plan exact-demo-SHA verification.

For W3:

- Verify the project-specific instructions.
- Trace an actual incident-driven rules change.
- Identify a subsequent actual case demonstrating that a specific instruction prevented a mistake.

For W4:

- Verify real Changed/Rejected entries against commits.
- Verify the actual human decision and approver.
- Verify at least one genuine human-only task with Tool: none and its rationale.

Do not stage artificial incidents or falsely describe assistant-executed work as human-only.

If historical evidence is insufficient, document the limitation and plan legitimate prospective improvements where appropriate.

Never fabricate or rewrite the past.

## 9. Establish balanced team ownership

Verify actual member identities and GitHub permissions.

Thái Quang Huy — 24127177.
GitHub: ThaiQuangHuy2906.

Lê Nguyễn Quốc Học — 24127044.
GitHub: KoKoNutKing.

Trần Hoàng Phúc — 24127505.
GitHub: thphuc06.

Use the following target allocation.

### Huy — 33 rubric points

Final Build:
F1, F2, F3 = 15.

LLM Workflow:
W1.2 = 2.
W2.3 = 4.
W3.1–W3.3 = 6.
W4.1–W4.3 = 6.
Total workflow = 18.

Additional responsibilities:

- Team leadership and final integration.
- Shared architecture, authentication, database and security.
- Shared contracts and infrastructure.
- Independent final PR acceptance.
- Architecture diagram and slides.
- Consolidated self-assessment.
- Final release and submission coordination.

### Học — 34 rubric points

Final Build:
F5, F6, F7, F11 = 22.

LLM Workflow:
W1.1 = 4.
W1.3 = 4.
W1.4 = 4.
Total workflow = 12.

Additional responsibilities:

- Complete W1 evidence-case coordination.
- Application lifecycle demonstration.
- Main-flow video preparation, recording coordination and verification.
- Independent cross-review of Phúc's scheduling and assessment work.

### Phúc — 33 rubric points

Final Build:
F4, F8, F9, F10 = 23.

LLM Workflow:
W1.5 = 2.
W2.1 = 4.
W2.2 = 4.
Total workflow = 10.

Additional responsibilities:

- Scheduling and assessment demonstration.
- CI and quality-gate evidence.
- Integrated demo runbook and rehearsal coordination.
- Startup and fallback verification.
- Independent cross-review of Huy's and Học's functional work.

For W1.5, verify the matching AI-LOG entry belonging to the same selected W1 change.

Do not rewrite another member's personal records.

All members contribute evidence for their own actual work and learn the entire project.

## 10. Balance actual remaining workload

The 33–34–33 allocation is rubric responsibility coverage, not individual marks or contribution shares.

Assess actual remaining work using:

- Existing functional completeness.
- Confirmed defect complexity.
- Verification effort.
- Evidence-reconciliation effort.
- Documentation responsibilities.
- Cross-review effort.
- Integration and release responsibilities.
- Demo preparation.
- Oral preparation.
- Dependencies and risks.

Do not recreate completed work merely to make workloads appear equal.

Avoid assigning most shared documentation, integration and preparation work to Huy by default.

Delegate supporting work appropriately.

Preserve functional ownership where practical.

Prefer balancing supplementary tasks before transferring established feature modules.

Maintain 33–34–33 where feasible. If exact numerical allocation conflicts with coherent evidence, actual workload balance or safe ownership, propose the smallest justified adjustment for Huy's approval.

Never infer contribution shares from rubric weights, issue counts or Git commit counts.

Actual contribution shares must be agreed by the team based on genuine work.

## 11. Define exclusive writable paths and dependencies

Recover PA4's actual module ownership and verify it against the current repository.

Huy retains ownership of shared infrastructure, root documents, database interfaces, API contracts, shared configuration, authentication infrastructure, final distribution and integration.

Học owns application lifecycle modules, CV handling, screening, results, notifications, associated feature tests and personal records.

Phúc owns interview setup, scheduling, conflict handling, confirmation, assessments, associated feature tests and personal records.

Preserve the six specifically assigned PA4 C4 files under client/src/features/campaign/ where still applicable:

- InterviewSetupPage.jsx.
- InterviewSetupFields.jsx.
- interviewSetupForm.js.
- interviewSetupForm.test.js.
- interview-setup.css.
- checks/verify_interview_setup.py.

Verify actual paths before assigning them.

Assign exactly one writer to every shared file within each execution phase.

Where Phúc requires shared CI or test-infrastructure changes, establish an explicit ownership handoff or request the change from Huy.

Define precise allowed and forbidden paths for each member.

No concurrent overlapping writes.

Cross-owner defects must be reported with affected path, symbol, reproduction, expected behavior, evidence and requested dependency.

Continue independent work while dependencies are resolved.

## 12. Create actual GitHub Issues

You are explicitly authorized to create and configure actual PA6 GitHub Issues, assignments, labels, issue dependencies and one undated PA6 milestone for grouping issues.

Do not merely draft issue descriptions.

Before modifying GitHub:

- Verify authentication and repository permissions.
- Inspect existing issues, milestones, labels, collaborators, branches and PRs.
- Reuse appropriate existing resources.
- Avoid duplicate or redundant issues.
- Preserve all historical PA2–PA5 resources.

Create a minimal, meaningful issue structure covering:

- Baseline verification and PA6 setup.
- Shared foundation or contract blockers, only if needed.
- Huy's assigned responsibilities.
- Học's assigned responsibilities.
- Phúc's assigned responsibilities.
- Independent integration and full-product verification.
- Maximum-score remediation and final acceptance.
- Submission artifacts and self-assessment.
- Demo rehearsal and fallback readiness.
- Individual oral preparation and final release.

Combine or split issues according to actual dependencies and meaningful acceptance boundaries.

Do not create unnecessary micro-issues.

Every issue must have:

- One accountable assignee.
- Relevant rubric IDs.
- Concrete scope and exclusions.
- Exact writable paths.
- Read-only dependencies.
- Required work and evidence.
- Objective acceptance criteria.
- Tests and negative controls.
- AI evidence requirements.
- Human approval boundaries.
- Branch and PR handoff requirements.
- Actual dependency links.

Create native blocked-by relationships where supported.

Verify dependency direction and ensure the graph is acyclic.

Where native dependencies are unavailable, record explicit linked dependencies in issue bodies and PA6_Todo.md.

Do not set issue or milestone due dates.

Do not create calendar schedules or sprint deadlines.

Do not close issues solely because an assistant claims completion.

Return actual GitHub issue numbers, links, assignees and dependencies.

## 13. Continue the existing documentation system

Use the existing root files as the continuing source of truth.

Create only the new central execution checklist:

PA6_Todo.md

Follow the actual PA4_Todo.md and PA5_Todo.md structure.

Include:

- Authority and requirements reconciliation.
- Verified PA5 baseline.
- Actual PA6 starting SHA.
- Team identities and balanced responsibilities.
- Exact exclusive writable paths.
- Actual GitHub issue links and dependencies.
- Complete 25-row rubric matrix.
- Existing completed work and reusable evidence.
- Confirmed defects and evidence gaps.
- Member execution checklists.
- Test and verification requirements.
- Integration and independent review.
- Final acceptance.
- Submission requirements.
- Demo and fallback readiness.
- Oral preparation.

Every checkbox must have an accountable owner and objectively verifiable completion conditions.

Mark only genuinely completed and verified work.

Continue directly in the existing:

AI-LOG.md

Append a clearly separated PA6 section while preserving all previous milestone entries verbatim.

SELF_ASSESSMENT_REPORT.md

Add the active PA6 self-assessment section to the existing file.

Keep all previous PA2–PA5 assessments unchanged in clearly separated historical sections.

The PA6 section must contain the required contribution information, all 25 scoring rows, concrete evidence and honest limitations.

Do not prematurely finalize numerical claims or contribution shares during setup.

brief.md

Append the PA6 setup and execution sections. Preserve all prior prompts and actual historical requests.

AGENTS.md

Update active project-specific instructions for PA6. Preserve applicable rules, actual commands, stack, ports, ownership, business constraints, security requirements, test protections and human gates.

HARNESS.md

Update only when actual gates, instructions or verified workflow evidence require synchronization.

BACKEND.md and FRONTEND.md

Update when implementation or behavior actually changes.

Continue using the existing personal registers:

docs/ai-prompts/huy.md
docs/ai-prompts/hoc.md
docs/ai-prompts/phuc.md

docs/ai-logs/huy.md
docs/ai-logs/hoc.md
docs/ai-logs/phuc.md

Do not create redundant files such as AI-LOG-PA6.md, SELF_ASSESSMENT_PA6.md or brief-PA6.md.

Do not create empty placeholder documents.

Additional PA6-specific evidence or deliverable files are permitted only when they serve a necessary distinct purpose.

## 14. Generate exactly three complete English execution prompts

Append exactly three primary standalone member execution prompts to the existing brief.md.

1. Huy — PA6 Lead, Campaign/Auth, W1.2/W2.3/W3/W4, Shared Infrastructure and Final Integration.

2. Học — Application Lifecycle, W1 Case Coordination and Main-flow Recording.

3. Phúc — Scheduling/Assessments, W1.5/W2.1/W2.2, CI and Demo Readiness.

Each prompt must contain:

- Verified member identity.
- Actual GitHub issue IDs.
- Verified baseline and shared starting-point instructions.
- Assigned rubric rows.
- Complete responsibilities.
- Exact allowed and forbidden paths.
- Actual dependencies.
- Reusable completed work.
- Required implementation and evidence.
- Test and RED/GREEN requirements.
- Human approval boundaries.
- Git and PR procedure.
- Required documentation updates.
- Cross-review responsibilities.
- Deliverable and demo responsibilities.
- Oral preparation requirements.
- Objective acceptance criteria.
- Safe stopping conditions.

Distinguish the pre-setup baseline from the future integrated setup SHA.

Do not invent a SHA for an unpublished setup commit. The common execution SHA must be confirmed after setup publication and integration.

Each member must be able to copy their own complete prompt and execute it using their existing checkout and chosen AI Agent.

Do not hardcode a particular agent, model or reasoning effort.

Do not include internal deadlines or calendar-based restrictions.

Prepared prompts are not evidence of actual execution.

## 15. Preserve RED/GREEN and test protection

For each confirmed legitimate product defect:

1. Inspect the authoritative requirement and existing implementation.
2. Reproduce the failure.
3. Establish correct expected behavior and a positive control.
4. Prepare a meaningful failing regression test.
5. Verify that the test fails for the intended reason.
6. Obtain required approval and checkpoint the regression separately.
7. Apply the smallest correct production repair.
8. Verify the unchanged regression test becomes GREEN.
9. Run affected and broader regression checks.
10. Review the complete diff.
11. Synchronize affected specifications and documentation.
12. Record actual AI evidence and decisions.
13. Obtain required publication approval.
14. Open or update the assigned PR.

Never weaken tests, skip failures, loosen assertions, manipulate fixtures, silence lint, bypass authorization or modify contracts solely to obtain green results.

If an existing test genuinely contradicts an authoritative requirement, preserve the original evidence and obtain separate approval for the smallest legitimate correction.

Use controlled failure probes only when useful and accurately label them.

Do not create artificial product defects to manufacture workflow evidence.

## 16. Preserve the actual Git and human-approval workflow

Proposed member branches:

feat/pa6-huy
feat/pa6-hoc
feat/pa6-phuc

Verify existing branches and ancestry before reuse or creation.

Members must start from the verified integrated setup SHA using their own Git identity and authenticated account.

Use:

- Clean checkpoints.
- Separate meaningful commits.
- Traceable issue references.
- Independently reviewable PRs.
- Exact-head approvals.
- Required CI.
- Merge commits preserving evidence history.
- Post-merge main verification.
- Evidence-backed issue closure.

Huy retains final integration authority.

Cross-review does not authorize teammates to merge into main.

Do not self-approve author-owned PRs through GitHub. Record actual manual review and satisfy repository requirements.

Require explicit human approval for:

- Sensitive contract, schema, role and security decisions.
- Cross-owner changes.
- Commits and pushes.
- PR publication and ready-for-review transitions.
- Merges.
- New validation areas and disposable databases where required.
- Destructive actions.
- Release tags.
- Final packaging.
- External artifact publication.
- Submission.

The present request authorizes the specified PA6 GitHub coordination operations and necessary setup-document edits.

It does not authorize arbitrary future commits, pushes, merges, tagging or submission.

Never force-push, backdate, rewrite or squash evidence-bearing history.

Do not weaken repository protections.

## 17. Preserve actual AI evidence

Continue recording actual prompts and follow-ups verbatim and chronologically in the existing registers.

Use the course AI-LOG format:

Tool:
Asked for:
Kept:
Changed:
Rejected:

Record actual dates, decisions, checks, results, commits and limitations.

Each member edits only their own personal records.

Huy consolidates verified evidence into the root AI-LOG.md and brief.md.

Clearly distinguish:

- Prepared prompts.
- Actually executed prompts.
- Assistant-generated work.
- Human review.
- Human modifications.
- Automated verification.
- Human decisions and approvals.

Use Tool: none only for genuine human-only work.

Do not invent Changed/Rejected entries, incidents, approvals or evidence.

Record the actual PA6 setup execution, including this request and any real follow-ups.

Do not record the three prepared member prompts as already executed.

## 18. Define complete Final Build acceptance

The final product must work through the real frontend, real API and real PostgreSQL database.

The mandatory demonstration journey must cover, subject to verified product-owner decisions:

- Executive creates and publishes a campaign.
- Applicant applies for two different positions with a PDF CV.
- Two distinct applications are created during the demonstration.
- Executive reviews and shortlists both independently.
- Applications close through a legitimate supported mechanism.
- Executive generates a draft schedule.
- A genuine applicant scheduling conflict is demonstrated.
- Confirmation is refused while the conflict remains.
- Executive resolves the conflict and confirms.
- Confirmed read-only protections are verified.
- Applicant and Interviewer see their authorized interviews.
- Interviewer submits an assessment.
- Executive records and publishes Pass/Fail.
- Applicant sees the result and in-app notification.

Use separate authenticated role windows or browser contexts.

Use only permitted seed data.

Do not pre-create the two target applications.

Use synthetic student data and synthetic PDF CVs.

Never use mocks, manual database edits, fake frontend state or simulated success as evidence of working features.

Cover remaining rubric requirements through additional acceptance scenarios.

Verify actual HTTP behavior, role/resource isolation, positive and negative controls, persistence after reload, business-rule boundaries, confirmation locks, startup and recovery.

Re-run applicable existing PA4/PA5 checks and official checker.

Expected historical gates to verify include:

- node checks/pa4-foundation.mjs
- npm run format:check in server/
- npm run lint in server/
- npm test in server/
- node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs
- npm run build in client/
- bash checks/pa4-marking.sh
- Official contract checker.
- Independent business-rule checks.
- Real browser acceptance journeys.

Verify current commands and prerequisites rather than assuming historical commands are unchanged.

Record exact commit, command, cwd, versions, exit status, counts and evidence.

Do not claim unavailable or skipped checks as PASS.

Reuse immutable historical evidence without unnecessary expensive replays.

Run current final-build verification on the exact demo commit.

## 19. Define examiner-facing workflow evidence

Create a compact evidence index using existing documents where practical.

Map every rubric claim to actual:

- File paths and functions.
- Relevant line ranges.
- Commits and diffs.
- Tests and results.
- CI runs.
- Prompt and AI-log entries.
- Human approvals.
- Live demonstration actions.

Prepare one coherent primary W1 case and an alternate case where available.

Organize W1–W4 so they can be presented within the official four-minute workflow segment.

Use screenshots only as supplemental evidence.

Every claim must be demonstrable and explainable by the team.

For W2.1, use actual exact-demo-SHA test evidence, such as an immutable CI run URL.

Avoid self-referential Git commit or test-log claims.

## 20. Define submission deliverables

Plan and assign the actual required PA6 deliverables.

### A. Slides PDF

Owner: Huy.
Supporting members: Học and Phúc.

Filename:
24127044-24127177-24127505_slides.pdf

English.

Default to three slides:

1. Built scope and applicable product-owner decisions.
2. One accurate architecture diagram covering frontend, API, database, sign-in and roles.
3. Honest remaining limitations.

Use an optional fourth workflow slide only if supported by authoritative clarification.

Design for the official 30-second slide presentation.

### B. Main-flow video

Owner: Học.
Supporting members: Huy and Phúc.

Filename:
24127044-24127177-24127505_main-flow.mp4

Or the permitted link.

Maximum four minutes.

Record the actual product running through the real API and database.

Verify content, readability, duration, playback and examiner accessibility.

Prepare the required YouTube link.

Do not fabricate functionality or use deceptive editing.

Do not publish externally without approval.

### C. Self-assessment report

Owner: Huy.
Supporting members: Học and Phúc.

Continue directly in the existing SELF_ASSESSMENT_REPORT.md.

Preserve all previous milestone assessments.

The active PA6 section must include:

1. Who did what, with genuinely agreed contribution shares.
2. Claimed scores for F1–F11.
3. Claimed scores for W1.1–W4.3.
4. What does not work yet.

Include concrete evidence for each claim.

Use valid rubric scoring levels and current honesty-adjustment rules.

After final team approval, export the PA6 report as:

SELF_ASSESSMENT_REPORT.pdf

Write the official report in English.

Do not export unrelated historical PA2–PA5 sections into the PA6 submission unless explicitly required.

### D. Team self-assessment form

Owner: Huy or another explicitly authorized team member.

Prepare exact form-entry data:

- Student IDs in ascending order.
- Agreed contribution shares.
- All 11 feature scores.
- All 14 workflow scores.
- YouTube demo link.
- Accessible SELF_ASSESSMENT_REPORT.pdf link.

Verify complete consistency with the approved PDF.

Only one member submits.

The last submitted form response counts.

Do not automatically submit the Classroom assignment or form.

Do not create a new PA6 source ZIP merely because PA4/PA5 required one.

Preserve the original PA5 submission archive for historical and fallback use.

## 21. Define live demo and fallback readiness

Phúc owns the integrated demo runbook and rehearsal coordination.

Official slot structure:

- Commit check: 30 seconds.
- Slides: 30 seconds.
- Main flow and remaining features: 5 minutes.
- Workflow evidence: 4 minutes.
- Individual questions: approximately 1.5 minutes per member.

These are official presentation duration limits, not internal task deadlines.

Prepare exact presenter responsibilities, browser windows, demo accounts, terminal commands, repository tabs, evidence navigation, data and transitions.

Before the actual slot:

- Product already running.
- Database appropriately seeded.
- Frontend and backend started.
- Role windows signed in.
- All members have the demonstrated commit.
- Demonstrated code committed and pushed.
- Each member ready for entire-screen sharing.
- Student ID, camera and microphone ready.
- Join the examiner's Meet as required by the official rubric.

Rehearse genuine cold startup and the complete main flow.

Verify another member's computer can run the same commit.

Prepare fallback according to the official recovery, retry and recording rules.

Do not assume recording-only evidence earns full live-demo credit.

Do not run the assistant during workflow presentation.

Keep the assistant closed on all members' computers during individual oral assessment.

## 22. Prepare all members for Oral Level A

Every member must understand the entire project, including teammates' code and assistant-written code.

Prepare code-linked oral study and mock-viva material covering:

- Architecture.
- Frontend routing and state.
- API and database.
- Authentication and authorization.
- Campaign lifecycle.
- Applications and CV privacy.
- Screening.
- Scheduling algorithm.
- Applicant/interviewer/room conflict detection.
- Confirmation locking.
- Assessments, results and notifications.
- Business rules R1–R8.
- Security checks S1–S5.
- Error handling and persistence.
- Dependencies.
- Tests, CI and Git.
- Actual AI workflow, incidents and human gates.

For each important topic, provide:

- Exact folder, file and function.
- Relevant source excerpt.
- What the code does.
- Why it exists.
- How it was tested.
- What would break if changed.
- Likely follow-up questions.

Use Vietnamese for oral preparation with English technical terminology when appropriate.

Require independent understanding, not memorized answers.

Teach navigation with git log --author, git show, git blame, editor search, tests and DevTools.

Preserve the actual scoring model:

factor = min(1.2, n × c / 100, oral_level_cap)

individual_mark = min(100, team_mark × factor)

Apply the rubric's equal-share treatment within five percentage points of 100/n.

Oral caps:
A = 1.2.
B = 1.0.
C = 0.75.
D = 0.5.
E = 0.

The oral is not a separate points category.

Never manipulate declared contribution shares.

## 23. Define maximum-score final acceptance

After member execution:

- Independently review each PR and exact head.
- Resolve legitimate review findings.
- Obtain Huy's approval before integration.
- Verify main and CI after integration.
- Execute the integrated real-product acceptance.
- Independently verify all 25 rubric rows.
- Challenge unsupported deductions and unsupported full-score claims equally.
- Remediate every legitimate actionable deficiency.
- Re-run affected and full regression checks.
- Verify security, persistence, startup and reproducibility.
- Synchronize affected specifications and documentation.
- Verify evidence and submission artifact consistency.
- Rehearse demo and fallback.
- Approve the maximum defensible self-assessment.
- Establish actual submission and demo readiness.

Do not freeze prematurely when legitimate deficiencies remain fixable.

Do not claim unsupported points to reach 100/100.

Preserve the PA5 archive and existing final tag.

PA6 may legitimately modify production code and produce a new distribution.

Do not require PA6 build hashes to match the historical PA5 build after legitimate changes.

Distinguish PA5 submitted SHA, PA6 starting SHA, PA6 submission SHA and actual PA6 demo SHA.

If improvements occur after submission but before the demo:

- Preserve the submitted artifacts.
- Verify the new demo commit.
- Identify changed rubric rows.
- Prepare the required disclosure to examiners.

Do not silently alter submitted evidence.

## 24. Maintain minimal scope and disk efficiency

Use existing primary checkouts, tools, tests and infrastructure.

Do not create unnecessary clones, worktrees, ZIPs, dependency installations, database copies, duplicated logs or screenshots.

Do not introduce unnecessary frameworks, services, dependencies, agents, plugins or hooks.

Avoid speculative refactoring and unnecessary UI redesign.

Use a narrowly scoped ignored PA6 validation area only when necessary and approved.

Preserve essential evidence.

Inventory and clean up only authorized disposable task resources after verification, ensuring no active process or unresolved investigation requires them.

Never delete prior submissions, required evidence, backups, project data, shared resources or unrelated files without explicit approval.

## 25. Execute the actual PA6 setup now

Complete:

1. Read the actual authoritative course materials.
2. Recover the actual PA4/PA5 workflow.
3. Verify the PA5 baseline and current repository.
4. Audit current product implementation and historical evidence.
5. Construct the complete 25-row rubric matrix.
6. Identify reusable completed work, confirmed defects and evidence gaps.
7. Validate the proposed 33–34–33 allocation.
8. Balance actual remaining workload.
9. Define exclusive writable paths and dependencies.
10. Create actual GitHub PA6 issues and coordination resources without due dates.
11. Create PA6_Todo.md.
12. Append exactly three primary English execution prompts to brief.md.
13. Update AGENTS.md.
14. Continue the existing AI-LOG.md and personal evidence registers.
15. Prepare the PA6 section in the existing SELF_ASSESSMENT_REPORT.md without premature claims.
16. Prepare the proposed setup publication sequence.
17. Independently review and correct all legitimate setup deficiencies.

Use subagents only where they materially improve accuracy or productivity.

Prefer independent, non-overlapping read-only evidence research.

Do not execute the three member assignments.

Do not begin bulk product modifications or create final submission artifacts.

Do not create internal deadlines, timelines or calendar schedules.

Do not perform unapproved commits, pushes, PR publication, merges, tagging or submission.

Stop at the independently reviewed local setup checkpoint, ready for Huy's publication approval.

## 26. Independent setup acceptance gate

Verify:

- All official PA6 requirements are represented.
- All 11 feature rows and 14 workflow rows exist.
- Final Build totals 60.
- LLM Workflow totals 40.
- Total rubric weight is 100.
- Every scoring row has one accountable owner.
- Target responsibility allocation is 33–34–33 or an explicitly justified adjustment.
- Actual remaining workload is reasonably balanced.
- W1 is based on one coherent real change.
- Writable paths are non-overlapping.
- Dependencies are valid and acyclic.
- Actual GitHub issues match PA6_Todo.md.
- No internal deadlines or issue/milestone due dates exist.
- Exactly three primary execution prompts exist.
- Existing AI-LOG.md and SELF_ASSESSMENT_REPORT.md are continued.
- Earlier milestone content and evidence remain intact.
- No redundant documentation or unnecessary infrastructure exists.
- No unsupported score claims exist.
- No fabricated evidence exists.
- No private course materials or secrets were added.
- Human approval boundaries remain effective.
- The setup diff remains within authorized scope.

Correct legitimate setup defects before reporting readiness.

Do not confuse setup publication readiness with final product, submission or demo readiness.

## 27. Final response contract

Report in Vietnamese using Tôi–Bạn.

Provide:

1. Overall status:
   READY FOR SETUP PUBLICATION,
   READY WITH DOCUMENTED LIMITATIONS,
   or BLOCKED.
2. Verified PA5 baseline and actual repository state.
3. Authority reconciliation and unresolved questions.
4. Reusable completed implementation and evidence.
5. Confirmed defects and evidence gaps.
6. Complete rubric coverage summary.
7. Balanced responsibilities and actual workload comparison.
8. Exclusive file ownership.
9. Actual GitHub issue and milestone URLs.
10. Verified dependencies.
11. Created and updated files.
12. Exact locations of the three member execution prompts.
13. Actual verification commands and results.
14. Remaining blockers, limitations and risks.
15. Proposed setup publication sequence.
16. Explicit statement of prohibited operations not performed.
17. Đề xuất nên làm tiếp theo, including concise copyable prompts.

Do not repeat entire documents when their exact paths and headings are available.

Be exceptionally rigorous, evidence-driven, practical, precise and academically honest.

Prioritize the maximum genuinely achievable PA6 result rather than superficial completion, artificial scheduling, unnecessary work or unsupported claims.

Proceed with the actual PA6 setup now.</pre>

</details>

<a id="pa6-setup-remediation"></a>
<details>
<summary>13 December 2026 · Huy’s actual PA6 independent setup review remediation &amp; evidence handoff request (#45)</summary>

<pre># ClubFlow PA6 — Independent Setup Review Remediation & Evidence Handoff

Tiếp tục trực tiếp từ checkpoint PA6 Master Setup hiện tại trên feat/pa6-huy. Không thực hiện lại toàn bộ setup, không tạo lại milestone/issues, không bắt đầu ba nhiệm vụ thành viên.

Kết quả independent review:
HOLD — chưa phê duyệt publication.

Giữ nguyên baseline PA5, tag final, milestone PA6 #3, Issues #45–#49, native dependency graph, phân bổ rubric 33–34–33, functional ownership PA4 và tám file setup hiện tại.

Hãy rà soát, xác minh độc lập và khắc phục toàn bộ các phát hiện sau:

P01 — Invalid business-rule commands.
Kiểm tra checks/pa4-rules.mjs và toàn bộ command trong Issues, PA6_Todo.md, brief.md cùng ba Execution Prompts. Script nhận một rule và một server URL tùy chọn, không nhận nhiều rule IDs. Sửa mọi command sai. Quy định seed/reset phù hợp trước mỗi invocation. Không sửa script đang hoạt động để thích ứng với hướng dẫn sai.

P02 — Hidden execution dependency cycles.
Giữ native DAG #45 -> #46/#47/#48 -> #49. Tách rõ các checkpoint: independent work, Draft PR/evidence handoff, cross-review, remediation, final acceptance. Không để điều kiện cross-review hoặc W1 evidence khiến các thành viên chờ nhau trước khi mở Draft PR. Kiểm tra cả dependency logic trong Issues và prompts, không chỉ native blocked_by.

P03 — Premature final deliverables and exact-demo-SHA evidence.
Phân biệt draft/candidate deliverables tại #46–#48 với final acceptance tại #49. Phúc chuẩn bị và sở hữu W2.1, nhưng exact-demo-SHA test evidence chỉ được chốt khi demo SHA thực sự tồn tại. Video, slides, runbook và self-assessment phải được xác minh trên integrated build; cập nhật hoặc quay lại khi thay đổi ảnh hưởng nội dung. Không tạo vòng phụ thuộc với commit cuối.

P04 — Main-flow completeness.
Primary live demo và video phải bao phủ main flow bắt buộc trong rubric, bao gồm Executive publish campaign và hai application mới được tạo trong journey. Direct seed chỉ dùng cho supplemental testing hoặc documented fallback, không mặc định thay thế các bước bắt buộc. Kiểm tra tính hợp lệ của demo controls, seed, state transitions và giới hạn chính thức.

P05 — Issue closure.
Thay các hướng dẫn Closes #N bằng Refs #N nếu auto-close xảy ra trước khi acceptance hoàn tất. Huy chỉ đóng từng issue sau khi kiểm định đúng SHA, merge, main CI và toàn bộ acceptance tương ứng. Không đóng #49 chỉ vì final integration PR đã merge. Phân biệt submission readiness, submission confirmation và demo readiness.

P06 — Dynamic test counts.
72/72, 14/14, 119/119 và 13/13 là historical baseline evidence, không phải giới hạn cố định của PA6. Final acceptance phải kiểm tra toàn bộ current suites, bảo toàn original tests/assertions, giải thích mọi count change và xác minh exact SHA. Không làm yếu hoặc bỏ test để đạt green. Kiểm tra mọi command, cwd, prerequisite và expected result.

P07 — Exclusive ownership.
Phân biệt tracked writable paths với ignored local-only resources. Kiểm tra quyền sở hữu .pa6-validation/ giữa Huy, Học, Phúc và final integration. Định nghĩa phạm vi riêng theo owner khi cần, không tạo trước thư mục dư thừa. Kiểm tra cả prospective new paths, generated artifacts và wildcard exceptions. Không chỉ partition danh sách 227 path cố định.

P08 — Minimal gitignore scope.
Kiểm tra sự cần thiết của quy tắc *.mp4 toàn repository khi recording đã lưu trong ignored .pa6-validation/. Giữ phạm vi ignore tối thiểu phù hợp và không làm ảnh hưởng legitimate project assets.

P09 — W1 coherent evidence.
Independently verify the selected PA4 Issue #11 / PR #33 case. Identify the exact single real change, actual invoked prompt, pre-handoff SHA, assistant change, actual check, genuine human modification/rejection and rationale, corresponding commit, and matching AI-LOG entry. Do not combine unrelated changes or treat all events within one PR as one coherent case. Verify alternate cases similarly. Record genuine evidence gaps without fabrication.

P10 — W3.3 and W2.3 evidence strength.
Distinguish W3.2 incident-driven instruction changes from W3.3 actual subsequent mistake prevention. Clean diffs alone do not automatically prove a specific rule prevented a mistake. Verify the causal evidence or mark it pending. For W2.3, demonstrate an effective mechanism against unauthorized test weakening, not merely generic rules or passing tests. Prefer existing valid controls and minimal prospective improvements if needed.

P11 — W4.3.
Keep W4.3 pending until a genuine human-only task is actually performed. Do not write Tool: none in advance or reinterpret AI-executed work as human-only. Preserve all historical evidence.

P12 — Actual workload balance.
Keep target rubric ownership 33–34–33. Produce a concise workload comparison using low/medium/high effort, actual remaining defects, verification, evidence, artifacts, cross-review and integration. Balance supplementary tasks and #49 supporting responsibilities without changing PA4 functional ownership unnecessarily. No internal deadlines, calendar schedules, sprints or time estimates.

Additionally:

- Replace any overconfident claim of zero blocking product defects with an accurate statement limited to completed inspection and checks. Distinguish historical CI from current runtime verification.
- Confirm all 25 rubric rows, exact scoring levels, fractional Partial values and binary W1.2/W3.2.
- Verify actual official requirements, including examiner slot, slide-count ambiguity, self-assessment template, honesty adjustment and recording fallback. Do not expose reports or personal information more broadly than required; ensure authorized examiner accessibility.
- Keep current AI-LOG.md and SELF_ASSESSMENT_REPORT.md; preserve earlier milestone sections verbatim.
- Keep exactly three standalone English execution prompts in brief.md.
- Maintain no internal deadlines or due dates.
- Update the existing GitHub Issues #45–#49 in place where required; do not recreate them.
- Synchronize PA6_Todo.md, AGENTS.md, brief.md, existing self-assessment, AI evidence and relevant issue bodies.
- Record this actual remediation prompt and its real execution outcome in the existing evidence registers.
- Re-run the existing setup verification gate and extend its checks to cover every independent-review finding. Do not weaken existing checks.

Perform a final independent self-review. Inspect the actual full content of all eight setup files, not just filenames or summaries.

For review handoff, prepare one minimal review ZIP containing:

1. Full contents of the eight current setup files, preserving relative paths.
2. Complete baseline-to-working-tree diff, including the new untracked PA6_Todo.md.
3. Actual GitHub metadata and issue bodies for #45–#49, milestone #3 and native dependencies.
4. Setup verification script or actual reproducible verification commands and results.
5. A finding-by-finding remediation ledger for P01–P12.
6. A concise manifest with baseline SHA and file hashes.

You are authorized to create this review-only ZIP in the existing ignored .pa6-validation/ area, if safe. Do not include .git, node_modules, previous submission ZIPs, private course PDFs, real .env files, credentials, uploads or unrelated project files. Preserve original evidence. Avoid unnecessary copies.

Provide exact local ZIP path, byte size and SHA-256 so Huy can upload it to ChatGPT for independent review.

Do not commit, push, open PR, merge, tag, close issues, submit or begin member execution.

Stop at the reviewed local remediation checkpoint.

Report in Vietnamese:
- Overall status.
- P01–P12 disposition and actual evidence.
- All files/issues updated.
- Verification results.
- Remaining blockers and limitations.
- Review ZIP path, size and SHA-256.
- Đề xuất nên làm tiếp theo.

Prioritize correctness and actual evidence over superficial completion.</pre>

</details>

<a id="pa6-setup-remediation-p13-p16"></a>
<details>
<summary>13 December 2026 · Huy’s actual PA6 final targeted setup remediation request (P13–P16, #45)</summary>

<pre># ClubFlow PA6 — Final Targeted Setup Remediation

Tiếp tục từ checkpoint PA6 setup đã remediation P01–P12 trên feat/pa6-huy.

Independent Review đã trực tiếp xác minh:
- Review ZIP và manifest hợp lệ.
- Reverse patch khôi phục chính xác cả 7 file baseline PA5.
- Git blob SHA 7/7 khớp GitHub.
- Nội dung lịch sử PA2–PA5 được bảo toàn.
- GitHub Issues #45–#49, Milestone #3, native DAG, phân bổ 33–34–33 và toàn bộ 25 rubric rows hợp lệ.

Không làm lại các phần đã được chấp nhận.

Chỉ xử lý bốn phát hiện còn lại:

P13 — Generated build vs exclusive ownership.
Học và Phúc bị cấm ghi client/dist/** nhưng Execution Prompts vẫn yêu cầu npm run build và kiểm thử bản build tại client/dist/.
Xác minh và quy định chính xác cách build/preview từ ignored owner-specific validation output, giữ nguyên API proxy và không sửa shared Vite configuration.
Huy sở hữu client/dist/ chính thức. Học và Phúc không commit generated distribution của mình.
Đồng bộ checklist, prompts và Issues bị ảnh hưởng.

P14 — Remaining semantic dependency contradiction.
#49 bị block bởi #46/#47/#48 nhưng PA6_Todo.md §8 và Issue #49 vẫn giao nhiệm vụ merge và đóng chính các Issue này.
Đưa việc review, merge, post-merge main CI và manual closure về Checkpoint D của từng member issue.
#49 chỉ bắt đầu sau khi cả ba Issue đã được nghiệm thu và đóng, xác minh trạng thái tích hợp rồi thực hiện integrated final acceptance.
Giữ nguyên 5 Issues và native DAG.

P15 — Effective committed/staged diff protection.
Không sử dụng git diff -- server/test docs/api mock như bằng chứng duy nhất vì lệnh này không bao phủ staged hoặc already committed changes.
Bổ sung kiểm tra working tree, staged diff, reviewed baseline-to-head diff và approved RED-to-GREEN diff phù hợp với từng checkpoint.
Phân biệt legitimate approved test additions/corrections với unauthorized test weakening.
Chỉnh lại mọi nhận định quá rộng rằng original-blob replay, ESLint hoặc TAP gate phát hiện được mọi assertion bị làm yếu.
Không thêm CI, hook hoặc infrastructure mới nếu cơ chế diff review hiện tại đủ hiệu quả.

P16 — Evidence before submission claims.
Trước khi chốt W2.1 trong self-assessment, phải có test/CI evidence trên pushed submission/demo candidate SHA thực tế.
Chốt claim dựa trên bằng chứng đã tồn tại.
Sau khi nộp bài, nếu demo SHA thay đổi hợp lệ, Phúc xác minh lại exact-demo-SHA CI và chuẩn bị disclosure các rubric rows thay đổi.
Dùng immutable external CI URLs/release evidence để tránh self-referential SHA loops.

Additional consistency checks:
- W1 Candidate A/B/C vẫn là ứng viên. Xác minh mốc pre-handoff thực sự trước khi claim W1.2; không mặc định một commit tạo sau khi nhận prompt là pre-handoff commit.
- W3.3 và W4.3 tiếp tục pending đến khi có bằng chứng thực tế.
- Giữ đúng 33–34–33, 25 rubric rows, 3 English Execution Prompts và PA4 ownership.
- Không thêm deadline nội bộ, sprint, timeline hoặc issue due date.
- AGENTS.md phải giữ explicit approval cho release tags và yêu cầu đồng bộ affected specifications/documentation.
- Duy trì đúng existing AI-LOG.md, SELF_ASSESSMENT_REPORT.md, brief.md và personal registers.
- Không sửa production code, historical evidence hoặc PA5 final tag trong lượt setup này.

Cập nhật đồng bộ các file và GitHub Issues hiện tại ở những đoạn bị ảnh hưởng.

Kiểm định lại đúng các phát hiện P13–P16 và regression-check P01–P12. Không thay thế semantic review bằng việc chỉ tìm từ khóa.

Record actual remediation prompt and execution outcome in existing evidence registers.

Cập nhật review handoff ZIP hiện có trong ignored .pa6-validation/huy/, gồm tám file setup mới nhất, full patch, GitHub metadata, verification results và remediation ledger. Không tạo nhiều ZIP dư thừa.

Báo cáo kết quả, đường dẫn và SHA-256 mới.

Dừng trước commit, push, PR, merge, tag hoặc issue closure. Chờ publication approval.

Không mở rộng phạm vi ngoài những phát hiện cụ thể trên.</pre>

</details>

<a id="pa6-setup-publication-approval"></a>
<details>
<summary>13 December 2026 · Huy’s actual PA6 setup publication approval (#45)</summary>

<pre># ClubFlow PA6 — Approved Setup Publication

Tôi phê duyệt xuất bản PA6 Setup cho Issue #45.

ChatGPT Independent Setup Review đã trả về APPROVE, xác nhận P01–P16 được xử lý, 25 rubric rows, phân bổ 33–34–33, 3 Execution Prompts, 5 GitHub Issues, native DAG và lịch sử PA2–PA5 đạt yêu cầu setup.

Approved review ZIP SHA-256:
0562a01cc01b7b19cb99a0122300c61adc3993aa0982b753327c369c2661736b

Immutable PA5 baseline:
576fe5a61d5df8f41153e597cebecbce79ad5ce0

Tiếp tục session hiện tại trên feat/pa6-huy.

1. Xác minh working tree khớp đúng 8 file setup đã được phê duyệt trong review ZIP. Kiểm tra git status, git diff --check, baseline, remote main, tag final, Git identity và GitHub authentication. Không có source code, tests, contracts, private materials hoặc .pa6-validation/ bị stage ngoài phạm vi.

2. Ghi nhận nguyên văn yêu cầu phê duyệt này và quyết định independent review vào các prompt/log registers hiện có. Chỉ cho phép những bổ sung evidence trung thực cần thiết cho publication.

3. Tôi cho phép tạo các commit tách bạch:
   - AGENTS.md và .gitignore.
   - PA6_Todo.md và SELF_ASSESSMENT_REPORT.md.
   - brief.md và personal prompt/log registers của Huy.
   - AI-LOG.md.

4. Push feat/pa6-huy và mở PR vào main sử dụng Refs #45, không sử dụng Closes #45.

5. Kiểm tra toàn bộ PR diff, exact head SHA và hai CI jobs verify + marking. Nếu tất cả đạt, tôi cho phép merge bằng merge commit với --match-head-commit.

6. Xác minh post-merge main CI xanh, tag final và các archive PA4/PA5 nguyên vẹn. Chỉ sau khi toàn bộ acceptance criteria của #45 đạt mới đóng Issue #45.

7. Đồng bộ checkout local an toàn, xác nhận exact integrated PA6 setup SHA trên origin/main.

8. Cung cấp ba Execution Prompt locations và hai tin nhắn riêng, có thể copy gửi trực tiếp cho Học và Phúc, bao gồm exact shared starting SHA, Issue, branch và hướng dẫn bắt đầu đúng phạm vi.

Không tạo deadline nội bộ, không thay đổi phân bổ 33–34–33, không sửa lịch sử, không bắt đầu triển khai #46–#48, không chạy final acceptance #49.

Không bypass bất kỳ gate nào. Nếu phát hiện lỗi hoặc CI thất bại, dừng thao tác phụ thuộc và báo cáo chính xác.

Kết thúc bằng báo cáo publication, PR URL, commit SHAs, CI URLs, trạng thái #45 và Đề xuất nên làm tiếp theo.</pre>

</details>


<a id="pa6-huy-execution-46"></a>
<details>
<summary>13 December 2026 · Huy’s actual PA6 execution request and runtime continuation (#46 Checkpoint A)</summary>

<pre># ClubFlow PA6 — Huy Execution

PA6 Master Setup (#45) has been independently approved, published, merged and verified.

Repository:
https://github.com/ThaiQuangHuy2906/clubflow

Integrated setup SHA:
0db4695f022c7a79010bc6e972da049347657f89

Immutable PA5 final SHA:
576fe5a61d5df8f41153e597cebecbce79ad5ce0

Execute Issue #46 for Thái Quang Huy.

Read AGENTS.md, PA6_Todo.md, the actual GitHub Issue #46, both official PA6 PDFs in course-materials/, and the complete Huy Execution Prompt in brief.md, lines 4006–4069, at the integrated setup SHA.

Treat that execution prompt as the primary task specification. Follow it completely.

Verify the existing feat/pa6-huy branch and safely fast-forward it to the integrated setup SHA. Do not recreate the branch unnecessarily.

Complete all independent Checkpoint A responsibilities without waiting for Học or Phúc.

Reuse verified PA2–PA5 implementation and evidence. Re-verify actual behavior, remediate genuine defects using the approved RED/GREEN workflow, and maximize defensible rubric coverage.

Respect exclusive ownership, test protections, human approval gates, documentation synchronization and authentic AI evidence requirements.

Do not fabricate W1, W3.3 or W4.3 evidence.

Do not introduce internal deadlines or unnecessary infrastructure.

Minimize temporary disk usage. Clean up authorized disposable resources once their evidence has been preserved and verified.

Prepare the required candidate slides, workflow dossier and code-linked oral material.

Stop at the appropriate approval gates and prepare the Draft PR using Refs #46.

Do not merge into main, close #46 or begin final integrated acceptance #49 prematurely.

Report in Vietnamese using Tôi–Bạn, including actual evidence, remaining findings, verification results and Đề xuất nên làm tiếp theo.</pre>

<pre>Tiếp tục</pre>

</details>


<a id="pa6-huy-checkpoint-a-publication-approval"></a>
<details>
<summary>13 December 2026 · Huy’s actual PA6 #46 Checkpoint A publication and scoped cleanup approval (#46)</summary>

<pre># ClubFlow PA6 — Issue #46 Checkpoint A Publication

Tôi phê duyệt commit, push và mở Draft PR cho Checkpoint A của Issue #46, dựa trên báo cáo kiểm chứng hiện tại.

Tiếp tục trên feat/pa6-huy tại repository ClubFlow.

Integrated setup baseline:
0db4695f022c7a79010bc6e972da049347657f89

Immutable PA5 final:
576fe5a61d5df8f41153e597cebecbce79ad5ce0

## 1. Pre-publication verification

Kiểm tra lại:
- Git identity, authenticated GitHub account, branch, HEAD và git status.
- Full diff của đúng 8 file Checkpoint A.
- git diff --check.
- Exclusive writable paths.
- Bốn lớp diff protection, bao gồm Backend Tests, Client Tests, test helpers, CI gates, contracts và mock liên quan.
- Không có thay đổi production code, original tests, client/dist hoặc shared configuration ngoài phạm vi đã duyệt.
- Bảo toàn toàn bộ lịch sử PA2–PA5 và PA6 Setup.
- Không có secrets, private course materials hoặc ignored validation resources bị stage.

Chỉ ghi nhận các kết quả thực sự có bằng chứng.

Giữ W1.2 ở trạng thái chờ đối chiếu coherent W1 case với Học; W3.3 phải công khai mọi giới hạn của causal evidence; W4.3 tiếp tục PENDING cho đến khi có công việc human-only thực sự.

Không tự chốt điểm PA6 hoặc contribution shares.

## 2. Approved commits

Ghi nguyên văn yêu cầu phê duyệt này vào các evidence registers hiện có.

Tôi cho phép tạo đúng 3 commit tách bạch theo kế hoạch:

Commit 1 — Dossier & Checklist:
- checks/pa6-huy-campaign-and-workflow.md
- PA6_Todo.md
- HARNESS.md
- SELF_ASSESSMENT_REPORT.md

Commit 2 — Prompt & Personal Log:
- brief.md
- docs/ai-prompts/huy.md
- docs/ai-logs/huy.md

Commit 3 — Root AI-LOG:
- AI-LOG.md

Sử dụng Git identity thực tế của Thái Quang Huy. Không squash, force-push hoặc viết lại lịch sử.

Không đánh dấu checkbox Draft PR hoàn thành trước khi PR thực sự tồn tại. Có thể cập nhật checkbox đó trong Checkpoint B để tránh tạo commit dư thừa.

## 3. Push and Draft PR

Tôi cho phép push feat/pa6-huy lên origin và mở Draft PR vào main.

Sử dụng Refs #46, không dùng Closes #46.

Kiểm tra toàn bộ PR diff, exact head SHA và hai GitHub Actions jobs verify + marking.

Nếu phát hiện lỗi hoặc CI thất bại, ghi nhận nguyên nhân và dừng tại cổng phê duyệt phù hợp.

Không tự approve PR, không chuyển Ready for Review, không merge main và không đóng #46.

## 4. Scoped cleanup

Tôi cho phép xóa duy nhất file review setup cũ:

.pa6-validation/huy/clubflow-pa6-setup-review-handoff.zip

Trước khi xóa:
- Xác minh đường dẫn tuyệt đối nằm đúng trong checkout ClubFlow.
- Xác minh đúng file review setup #45 đã hoàn thành.
- Kiểm tra SHA-256 và bảo đảm không có tiến trình hoặc công việc đang phụ thuộc vào file.

Giữ nguyên candidate slides PDF, nguồn tạo slides cần thiết, hồ sơ bằng chứng Checkpoint A và tất cả ZIP bài nộp PA4–PA5.

Không xóa thư mục cha hoặc các tài nguyên khác.

Báo cáo dung lượng thu hồi thực tế và inventory còn lại trong .pa6-validation/huy/.

## 5. Cross-review handoff

Sau khi Draft PR và CI hoàn tất, cung cấp:
- Ba commit SHA.
- Draft PR URL.
- Exact PR head SHA.
- Full diff summary.
- CI URLs và kết quả thực tế.
- Tin nhắn ngắn gửi Phúc để cross-review #46.
- Tin nhắn ngắn gửi Học để đối chiếu W1.2.
- Đường dẫn PDF candidate slides để tôi kiểm tra trực tiếp.
- Các evidence gaps và pending tasks còn lại.

Dừng tại Checkpoint B, chờ cross-review.

Không bắt đầu #49, không tạo deadline nội bộ và không làm lại công việc đã xác minh thành công.

Báo cáo bằng tiếng Việt, Tôi–Bạn, kèm Đề xuất nên làm tiếp theo.</pre>

</details>


<a id="pa6-huy-checkpoint-b-status-46"></a>
<details>
<summary>14 December 2026 · Huy’s actual PA6 Checkpoint B status check and approval to post the W1.2 confirmation on PR #52 (#46, #47)</summary>

<pre>Kiểm tra trạng thái hiện tại trên repo, các issue, các PR,..... Xem thử tôi có cần làm gì không?</pre>

<pre>Đăng comment xác nhận W1.2 lên PR #52 đi</pre>

</details>


<a id="pa6-huy-checkpoint-c-review-46"></a>
<details>
<summary>14 December 2026 · Huy’s actual PA6 Checkpoint C request to record the #52 confirmation and address Phúc’s #51 review, and the commit, push and reply approval (#46)</summary>

<pre>Trong repo ClubFlow tại "D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow", nhánh `feat/pa6-huy` (Draft PR #51, Refs #46), làm hai việc theo đúng AGENTS.md. Chỉ sửa file thuộc quyền Huy; không đụng server/, client/, mock/, docs/api/, .github/.

(A) Ghi log cho comment xác nhận W1.2 Huy đã đăng lên PR #52 ngày 2026-12-14 (https://github.com/ThaiQuangHuy2906/clubflow/pull/52#issuecomment-7684910085). Ghi nguyên văn hai prompt của người dùng theo thứ tự thời gian vào `docs/ai-prompts/huy.md`: "Kiểm tra trạng thái hiện tại trên repo, các issue, các PR,..... Xem thử tôi có cần làm gì không?" và "Đăng comment xác nhận W1.2 lên PR #52 đi". Thêm entry Tool/Asked for/Kept/Changed/Rejected có ngày vào `docs/ai-logs/huy.md` và `AI-LOG.md`, theo định dạng các entry PA6 hiện có. Tool là Claude Code và gh CLI. Bằng chứng: `git diff --shortstat 80db1d0d ecb10408` cho 5 file, +217/−42; `aea32f5e..80db1d0d` không sửa `client/src/features/applications/`; `54f9bfd..b49ffa9d` thêm 10 dòng vào `docs/ai-prompts/hoc.md`.

(B) Xử lý review của Phúc trên PR #51 (đọc bằng `gh pr view 51 --json reviews`): (1) trong `brief.md` dòng khoảng 4156, sửa tham chiếu Alternate C từ `AI-LOG.md:443–446` thành `AI-LOG.md:455`, kiểm tra nội dung dòng 455 trước khi sửa; (2) trong `checks/pa6-huy-campaign-and-workflow.md` dòng khoảng 240, thay câu "interviewer_id = req.user.id" bằng mô tả đúng với `readAssigned` trong `server/src/scheduling/interviews.js`: đọc interview theo ID, trả 404 nếu không tồn tại, 403 nếu được gán cho người khác, và router kiểm tra quyền trước khi validate query (commit `395e516`); (3) chỉ khi PR #53 của Phúc đã ổn định, thêm link tới `checks/pa6-phuc-demo-and-ci.md` vào các dòng F4, F8–F10, W1.5, W2.1, W2.2 trong `PA6_Todo.md` §5 và `SELF_ASSESSMENT_REPORT.md`, giữ trạng thái pending nếu bằng chứng chưa merge. Ghi log cho cả phần (B) theo cùng quy ước.

Chạy `git diff --check` và xác nhận diff so với `origin/main` không chạm thư mục product. Hỏi người dùng trước khi commit, push, chuyển PR sang Ready for Review hoặc đăng reply lên PR. Khi xong, báo lại diff, kết quả kiểm tra và bản nháp reply gửi Phúc.</pre>

<pre>Commit, push rồi đăng reply cho Phúc đi</pre>

</details>


<a id="pa6-huy-pr52-acceptance-47"></a>
<details>
<summary>14 December 2026 · Huy’s actual status check, exact-head review request for PR #52, and the merge and closure approvals for #47 (#46, #47)</summary>

<pre>Kiểm tra trạng thái hiện tại trên repo, các issue, các PR,..... Xem thử tôi có cần làm gì không?</pre>

<pre>Trong repo ClubFlow tại "D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow" (đọc AGENTS.md và PA6_Todo.md trước), hãy review PR #52 (issue #47, tác giả Học) ở đúng head fc450635afc47364ec5b8936064d594447129a4a so với base main 0db4695f022c7a79010bc6e972da049347657f89. PR chỉ đổi 3 file của Học: checks/pa6-hoc-applications-and-w1.md, docs/ai-logs/hoc.md, docs/ai-prompts/hoc.md. Kiểm tra: (a) diff không chạm server, client, mock, docs/api, .github, checks/pa4-*; (b) mọi SHA, số dòng và thống kê diff trong bảng W1 (ca A = PA3 PR #4: aea32f5e là mốc trước bàn giao, 80db1d0d..ecb10408 = 5 file +217/−42) tái lập được bằng git; (c) tiêu chí nghiệm thu của issue #47 đã đạt hoặc được ghi rõ là chưa đạt; (d) CI verify + marking xanh trên chính SHA đó. Báo cáo finding theo mức độ, có file:line. Không merge, không comment lên GitHub, không đóng issue khi chưa được Huy duyệt rõ ràng. Nếu Huy duyệt: merge bằng gh pr merge 52 --merge --match-head-commit fc450635afc47364ec5b8936064d594447129a4a, chờ CI push trên main xanh, rồi mới hỏi Huy trước khi đóng #47.</pre>

<pre>duyệt merge #52</pre>

<pre>duyệt đóng #47</pre>

</details>


<a id="pa6-huy-item3-links-46"></a>
<details>
<summary>14 December 2026 · Huy’s actual request to link Học’s merged evidence and Phúc’s #53 evidence into the rubric rows, and the commit and push approval (#46)</summary>

<pre>Trong repo ClubFlow tại "D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow", nhánh feat/pa6-huy (PR #51 Draft, Refs #46; main hiện ở 439a0a60ffb7390145d4674a65e01594adffb155 sau khi merge PR #52, issue #47 đã đóng), hãy làm mục 3 trong review của Phúc trên #51: liên kết bằng chứng trong checks/pa6-phuc-demo-and-ci.md (PR #53, head be291947db033b1d278a11740c08de8301fe56c6, Học đã re-check, không còn finding) vào các dòng F4, F8–F10, W1.5, W2.1, W2.2 của PA6_Todo.md §5 và SELF_ASSESSMENT_REPORT.md. Các dòng này vẫn giữ trạng thái pending đến khi #53 merge. Dùng permalink tới be29194 để không có link hỏng trên main. Đồng thời trỏ các dòng W1 và F5–F7, F11 tới checks/pa6-hoc-applications-and-w1.md, file này đã có trên main. Trước khi sửa, cập nhật feat/pa6-huy từ origin/main nếu cần và kiểm tra không có conflict. Chỉ sửa file thuộc quyền của Huy theo AGENTS.md và PA6_Todo.md §4A. Ghi prompt nguyên văn vào brief.md và docs/ai-prompts/huy.md, ghi log Tool/Asked for/Kept/Changed/Rejected vào docs/ai-logs/huy.md và AI-LOG.md, mỗi loại một commit riêng có "Refs #46". Hỏi Huy trước mỗi lần commit, push và trước khi chuyển #51 sang Ready. Sau khi push, xác nhận CI verify + marking xanh trên head mới.</pre>

<pre>duyệt commit và push</pre>

</details>


<a id="pa6-hoc-execution-47"></a>

#### 13–14 December 2026 — Học, execute #47 Checkpoints A–C

From [Học’s personal prompt register](docs/ai-prompts/hoc.md#issue-47--pa6-checkpoint-a--2026-12-13) (`feat/pa6-hoc`, base `0db4695f022c7a79010bc6e972da049347657f89`, head `fc450635afc47364ec5b8936064d594447129a4a`, merged via [PR #52](https://github.com/ThaiQuangHuy2906/clubflow/pull/52) as `439a0a6`). Copied verbatim by Huy at `#49`; the labels are Học’s. The source block Học’s first request invoked is the prepared prompt at [brief.md lines 4073–4132](brief.md#L4073-L4132) and is not repeated here. The pasted handoff from Phúc is quoted material, as Học’s register states.

**Actual request received as pasted text**

<pre>Thực hiện trọn Checkpoint A của ClubFlow PA6 Issue #47 cho Lê Nguyễn Quốc Học (24127044, KoKoNutKing). Bàn giao Draft PR từ feat/pa6-hoc vào main với Refs #47 khi đủ bằng chứng và quyền.

## Hoàn thành khi
1. Xác minh nhánh xuất phát từ BASE = 0db4695f022c7a79010bc6e972da049347657f89, #45 đã đóng, verify và marking xanh tại BASE. Giữ nguyên checkout PA3 và tag final.
2. Các suite hiện hành, build, bảy rule và kiểm thử trình duyệt F5–F7, F11 đạt tiêu chí #47 trên Express 5 + PostgreSQL 17. Có số đếm thực, không fail, skip, todo hoặc cancelled.
3. checks/pa6-hoc-applications-and-w1.md có bằng chứng runtime, một ca W1 xuyên suốt năm dòng, hai phương án dự phòng, hướng dẫn Oral A Việt–Anh gắn với mã và kịch bản quay. Đã xem lại bản quay thử đầy đủ, dễ đọc, tối đa 4 phút.
4. Hai sổ AI của Học ghi đúng diễn biến. Diff đúng phạm vi. Draft PR có URL, head SHA và trạng thái CI đã kiểm tra. Nếu thiếu quyền hoặc bằng chứng, báo chính xác phần còn thiếu.

## Nguồn và quyền
- Đọc https://github.com/ThaiQuangHuy2906/clubflow/issues/47 và https://github.com/ThaiQuangHuy2906/clubflow/blob/0db4695f022c7a79010bc6e972da049347657f89/brief.md#L4073-L4132. Trích nguyên khối Execution Prompt từ git show &lt;BASE&gt;:brief.md, dòng 4073–4132, kiểm tra đúng tên Học và áp dụng toàn văn. Trong PowerShell, thay &lt;BASE&gt; bằng SHA thật và dùng Select-Object -Skip 4072 -First 60.
- Theo AGENTS.md cấp máy và tại BASE, PA6_Todo.md, HARNESS.md, BACKEND.md, FRONTEND.md, docs/api/ và các nguồn W1 được dẫn. Rubric quyết định tiêu chí, hợp đồng và quyết định PO quyết định hành vi. Làm bản quay thử vì #47 yêu cầu dù brief gọi là tùy chọn.
- Chỉ ghi ba tệp đã nêu gồm báo cáo trên, docs/ai-prompts/hoc.md và docs/ai-logs/hoc.md. Dữ liệu tạm chỉ ở .pa6-validation/hoc/ đã duyệt và bị Git bỏ qua. Giữ nguyên tài liệu gốc, mock, hợp đồng, CI, thư mục thành viên khác, client/dist và client/vite.config.js. Ngoại lệ sửa lỗi ở bước 5.
- Kiểm tra quyền đã cấp rõ ràng trong phiên. Nếu thiếu, hỏi Học gộp một lần về worktree mới, thư mục validation, DB riêng được phép seed/reset, commit tài liệu, push nhánh và mở Draft PR. Không suy diễn quyền từ prompt bàn giao. Tiếp tục mọi việc độc lập đã được phép.

## Thực hiện
1. Dùng cwd thật và workdir tường minh. Theo AGENTS.md cấp máy, kiểm tra root, git-dir, common-dir, branch, HEAD, status, worktree list, remote, Git identity và gh auth status. Đồng bộ metadata bằng codex_git_context.py --sync theo quy định trước thao tác Git, sau đổi nhánh hoặc commit. Kiểm tra lại sau attach. Ngoại lệ quyền helper ở chat cũ chỉ áp dụng cho phiên đó. Nếu sai repo hoặc bị chặn, dừng thao tác phụ thuộc và báo lỗi thực.
2. Checkout D:\Projects\School Project\clubflow lần trước có sửa đổi PA3. Không stash, reset, clean hay switch trên checkout bẩn. Fetch origin, xác minh BASE và quan hệ với final. Dùng worktree sạch riêng tại C:\Users\CYBORG\.codex\worktrees\pa6-hoc\clubflow nếu cần, attach vào chat bằng công cụ chính thức và dùng đường dẫn trả về. Trong checkout sạch, cập nhật main bằng git pull --ff-only origin main, đối chiếu HEAD và origin/main với BASE, rồi tạo feat/pa6-hoc. Nếu nhánh đã có, xác minh lịch sử và tiếp tục an toàn. Nếu main đã tiến, giữ BASE và hỏi Học khi chỉ dẫn về SHA xung đột. Không ghi đè nhánh.
3. Dùng Node 22.23.5, DB PostgreSQL 17 riêng và biến môi trường đúng mục 5 của Execution Prompt. Xác minh đích DB trước khi seed. Cài npm ci --ignore-scripts ở server và client nếu cần. Chạy node checks/pa4-foundation.mjs ở root, npm run format:check, npm run lint, npm test ở server và node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs ở root. Build và preview từ client theo đúng lệnh --outDir ../.pa6-validation/hoc/client-dist trong brief. Với từng ID R2, R3, R4, R8, S1, S4, S5, dừng Express của phiên, npm run seed, npm start trong server, chờ sẵn sàng rồi chạy node checks/pa4-rules.mjs &lt;ID&gt; http://localhost:3001 từ root. Một ID mỗi lần. Giải thích chênh lệch số test so với PA5.
4. Lập bảng đối chiếu từng điều kiện #47 với bước thử, kỳ vọng, thực tế và bằng chứng. Dùng trình duyệt thật qua preview :4173, phiên riêng cho từng vai trò, reload sau mỗi lần ghi thành công. Kiểm tra đủ biên PDF, số từ, lịch rảnh, hai vị trí, trùng hồ sơ, giữ dữ liệu và file khi đóng đơn, phân quyền, thống kê, tìm kiếm, lọc, CSV, drawer ở 1280px, phân trang, ghi chú riêng, lưu rồi công bố, xung đột revision, điểm danh, kết quả và số thông báo từng chủ hồ sơ. Quay thử từ Begin creation walkthrough đến kết quả và thông báo theo toàn bộ chuỗi #47, gồm xung đột thật, từ chối xác nhận, sửa, khóa và góc nhìn Interviewer. Dùng dữ liệu giả. Direct Seed chỉ cho kiểm tra phụ. Đo thời lượng, xem lại và ghi mốc cảnh, giữ MP4 ngoài Git.
5. Nếu lỗi chưa rõ, dùng diagnosing-bugs hoặc tái hiện và kiểm chứng từng giả thuyết. Nếu xác nhận lỗi thuộc Học, dùng tdd hoặc làm thủ công đủ 14 bước RED/GREEN của PA6_Todo.md. Chỉ thêm test trong server/test/applications/** theo quy trình, có đối chứng dương và xin duyệt riêng commit RED trước khi sửa tối thiểu trong server/src/applications/** hoặc client/src/features/applications/**. Chạy lại nguyên test và toàn bộ hồi quy. Không làm yếu assertion. Lỗi ngoài phạm vi thì ghi đường dẫn, symbol, cách tái hiện, kỳ vọng và check thất bại để Huy xử lý.
6. Tự đối chiếu Git, review, Actions, brief.md, sổ Học và AI-LOG.md cho A/B/C. Kiểm tra A bằng aea32f5e trước bàn giao và 80db1d0d..ecb10408 để cô lập sửa lỗi. Với B, git diff 54f9bfd b49ffa9d -- docs/ai-prompts/hoc.md cho thấy chính b49ffa9d đã ghi prompt tiếp tục. Phân biệt mốc bắt đầu code với thời điểm gửi, kiểm tra riêng 73730841 trước review, chỉ xét screening.js. Với C, kiểm tra fe2ab65d → d24301c6 → 395e516a. Chọn một ca có bằng chứng mạnh nhất, ghi giới hạn về thời gian, tác giả, CI và Changed/Rejected. Không ghép ca hay giả định Huy và Phúc đã xác nhận. Viết Oral A theo luồng UI → API → DB → kiểm thử, dẫn file và dòng.
7. Ghi bằng tiếng Anh theo mẫu PA5, giữ nguyên văn yêu cầu thực nhận, các follow-up và khối gốc đã áp dụng, phân biệt nguồn trích với tin nhắn thật. Ghi ngày, #47, revision, Tool, Asked for, Kept, Changed, Rejected và kết quả thật. Kiểm tra git diff, git diff --cached, git diff --check, các diff giới hạn server/test docs/api mock ở working tree, staged, RED..GREEN nếu có và BASE..HEAD sau commit. Kiểm tra git status -- client/dist client/vite.config.js và toàn bộ danh sách file. Không stage secret, upload, dữ liệu cá nhân, MP4 hay build.
8. Khi đạt A và đã được duyệt, commit đúng danh tính Học, push feat/pa6-hoc. Dùng pr hoặc tự viết mô tả gồm mục tiêu, thay đổi, cách kiểm tra, giới hạn và Refs #47. Mở hoặc cập nhật đúng Draft PR, kiểm tra head và CI. Không chờ #46/#48 để mở Draft. Dừng tại Draft, chưa đăng cross-review, chuyển Ready, merge, đóng issue hay upload video. B–E và video chính thức #49 thuộc giai đoạn sau.

## Cách phối hợp
Chỉ tải từng skill đã nêu tại bước cần dùng. Nếu môi trường hỗ trợ subagent, có thể giao một agent chỉ đọc lịch sử W1 và một agent chỉ đọc mã Applications cùng test để tìm khoảng trống kiểm chứng. Yêu cầu trả về kết luận ngắn kèm SHA hoặc file:dòng. Tự kiểm chứng và tích hợp. Không giao quyền ghi hoặc dùng chung DB kiểm thử cho agent phụ.

Báo cáo bằng tiếng Việt theo bốn tiêu chí hoàn thành, kèm lệnh và kết quả, file thay đổi, đường dẫn bản quay cục bộ, URL PR, SHA, CI và phần chưa xác minh. Không tự chấm điểm.</pre>

**Actual replies in order**

The first three selections covered the worktree and validation directory, the dedicated database, then the conditional documentation commit, push and Draft PR.

<pre>Cho phép toàn bộ nhóm này
Cho phép DB mới riêng clubflow_pa6_hoc
Duyệt cả commit, push và Draft PR khi đạt A</pre>

Follow-up after the escalation request was denied.

<pre>Mình duyệt ngoại lệ riêng cho phiên này để chạy codex_git_context.py --sync với quyền hiện tại vì sandbox đã tắt. Tiếp tục hoàn thành Checkpoint A #47 và mở Draft PR khi đủ bằng chứng.</pre>

Selection after the official attachment left the stored chat cwd unchanged.

<pre>Duyệt ngoại lệ cwd cho riêng worktree pa6-hoc phiên này</pre>

**Issue #47 · Checkpoint B requests and peer handoff**

Tool: Codex. Revision: `0db4695f:brief.md`, #47 Checkpoint B. Actual messages in order follow.

<pre>Tiếp tục Checkpoint B của #47. Kiểm tra Phúc đã mở Draft PR cho #48 chưa, nếu có thì review kỹ và đăng cross-review. Đối chiếu phản hồi của Huy và Phúc về W1 trên PR #52. Giữ PR ở Draft.</pre>

<pre>Okay nhắc Phúc hoặc huy về thứ tôi cần làm đi</pre>

<pre>Sau khi Phúc hoàn tất thì tôi cần làm gì ta. Phúc là chuyển PR đó sang Ready hả ta</pre>

<pre>Check lại coi cần đợi ai không. Nếu có hãy viết 1 câu nhắn mess cho người cần thiết</pre>

The following message includes a peer handoff pasted by Học. It is quoted material, not a direct instruction from Phúc to this assistant.

<pre>Học ơi, mình xong Checkpoint A của #48 rồi nha. Draft PR #53: [**https://github.com/ThaiQuangHuy2906/clubflow/pull/53**](https://github.com/ThaiQuangHuy2906/clubflow/pull/53)  Theo PA6_Todo thì Học là người cross-review #48, nhờ Học review giúp mình (Checkpoint B) nhé: - File chính: checks/pa6-phuc-demo-and-ci.md (F4, F8–F10 chạy thật trên PostgreSQL 17, R5–R8/S4, W1.5, W2.1, W2.2, runbook demo 15 phút, cold start, Oral guide) - Chỉ đổi 3 file của mình (file bằng chứng + 2 file AI log), không đụng code/test/dist. CI verify + marking đều xanh.  Mình cũng review PR #52 của Học rồi: [**https://github.com/ThaiQuangHuy2906/clubflow/pull/52#pullrequestreview-6320943022**](https://github.com/ThaiQuangHuy2906/clubflow/pull/52#pullrequestreview-6320943022) Trong đó có bảng đối chiếu W1.5 (AI-LOG [↔](https://static.xx.fbcdn.net/images/emoji.php/v9/tc3/1/16/2194.png) commit) cho case A/B/C để Học dùng cho hồ sơ W1. Mình đồng ý chọn case A (PR #4). Có 2 chỗ nhỏ: InterviewSetupPage.jsx là file C4 của mình chứ không phải của Huy, và video cuối cho #49 nên quay màn hình thật thay vì ghép ảnh.  Học review xong thì báo mình để mình sửa rồi chuyển PR sang Ready for Review nha. Cảm ơn Học! &amp;#x20;

Đây nha, Phúc đã làm xong</pre>

**Issue #47 · Checkpoint B publication follow-up · 14 December 2026**

<pre>Check lại, sau đó duyệt commit, push tạo PR nếu cần hoặc báo teamate nếu cần</pre>

**Issue #47 · Checkpoint C · 14 December 2026**

<pre>Soạn 1 mesage cho Phúc và huy</pre>

<pre>Học ơi, mình sửa xong 2 điểm Học review trên PR #53 rồi nha (head be29194):
1. Kịch bản demo §7: thêm bước Check and apply trước Save Changes (Resolve → Check and apply → Save Changes → Confirm), kèm ghi chú cho người demo là Save Changes và Approve &amp; Confirm bị khóa khi edit chưa apply.
2. Bằng chứng F8 §3a: chạy thêm trên trình duyệt với seed mới. Generate Draft để A02 bị Unassigned ("Every suitable slot, interviewer and room is already taken."), rồi + Assign Slot → Check and apply → Save Changes (revision 1), reload vẫn còn lịch.
Mục §11 có bảng ghi review của Học và cách sửa từng điểm. Học check lại giúp mình để chuyển Ready nha. Cảm ơn Học!</pre>

<pre>okay Thực hiện tiếp cho tôi đi</pre>

Approval for #52 after the W1 commit, push and green CI:

<pre>Duyệt Ready và gửi SHA cho Huy khi CI xanh</pre>


<a id="pa6-phuc-execution-48"></a>

#### 13–14 December 2026 — Phúc, execute #48 Checkpoints A–C (PA6-1 to PA6-3)

From [Phúc’s personal prompt register](docs/ai-prompts/phuc.md#pa6-1--find-huys-pa6-assignment-then-execute-48-checkpoint-a) (`feat/pa6-phuc`, base `0db4695f022c7a79010bc6e972da049347657f89`, head `be291947db033b1d278a11740c08de8301fe56c6`, merged via [PR #53](https://github.com/ThaiQuangHuy2906/clubflow/pull/53) as `a8185ed`). Copied verbatim by Huy at `#49`; the labels are Phúc’s. As in PA5, the prepared execution prompt in this file was read by the assistant, not pasted.

**PA6-1 · Find Huy's PA6 assignment, then execute #48 Checkpoint A**

First message:

<pre>Bạn xem coi hiện tại hình như HUy có phân công việc cho tôi làm gì á phải không check thử xem</pre>

Second message:

<pre>nhớ viết ai log này nọ giống tôi đã từng làm nha, bạn rõ hết chưa, có thể hỏi tôi nếu chưa chắc nhé, được thì tiến hành luôn đi</pre>

Answers to the assistant's four approval questions (multiple choice in the app; the third answer was typed):

<pre>Máy bạn chưa có PostgreSQL 17, Node là 22.15.1 (cần 22.23.5) và Docker Desktop đang tắt. ... Bạn duyệt cách này không? -&gt; Duyệt, tôi bật Docker (Recommended)
Khi xong Checkpoint A, mình commit trên feat/pa6-phuc, push và mở Draft PR (Refs #48) luôn, hay dừng lại để bạn xem trước? -&gt; commit push nhưng đừng ghi coauthor gì nhé
Giống PA5, commit có bỏ dòng Co-Authored-By không? -&gt; Bỏ Co-Authored-By
Phần cross-review PR #51 (Huy) và #52 (Học): mình đăng review lên GitHub dưới tài khoản của bạn, hay viết nháp vào file để bạn tự đăng? -&gt; Đăng luôn lên GitHub</pre>

**PA6-2 · Post the branch CI evidence, then record and push**

Sent after the assistant asked whether to post a comment with the run ID on PR #53 once CI turned green:

<pre>Đăng khi CI xanh</pre>

Sent after the assistant asked whether to record this message now and push, or fold it into the fixes after Học's review:

<pre>Ghi và push luôn</pre>

Sent while the assistant was preparing this log commit:

<pre>vậy tôi đã xong hết việc để đợi HUy review chưa</pre>

**PA6-3 · Message for Học, then fix Học's review of PR #53**

Sent after the assistant explained that Học reviews PR #53 before Huy:

<pre>cho tôi đoạn tin nhắn để nhắn Học đi</pre>

Pasted from Học's reply, without other words of Phúc's:

<pre>Phúc ơi, mình review PR #53 xong rồi nha. Có 2 chỗ cần bổ sung về bước Check and apply trong kịch bản demo và bằng chứng F8, mình ghi cụ thể trên GitHub rồi. Bạn sửa xong báo mình check lại để chuyển Ready nha. Cảm ơn Phúc!</pre>

Sent after Docker Desktop was found stopped:

<pre>tôi mở docker rồi</pre>

Sent after the assistant asked whether to commit, push and draft a message for Học:

<pre>Commit the working tree changes with a sensible message.</pre>

Two later approvals are not in Phúc’s register, because they were given after its last commit (`be29194`). Phúc sent their exact text to Huy on 14 December 2026; the PR #53 timeline records the Ready for Review event by `thphuc06` at 2026-12-14T08:54:19Z.

Approval to push `857633b` and `be29194`:

<pre>Push luôn</pre>

Checkpoint C approval to mark PR #53 Ready for Review (before 2026-12-14 08:54Z):

<pre>Chuyển Ready luôn</pre>


<a id="pa6-huy-pr51-ready-merge-46"></a>
<details>
<summary>14 December 2026 · Huy’s actual approvals to reply to Phúc and mark #51 Ready, merge #51 and close #46, the follow-up status question, and the #53 reminder (#46, #48)</summary>

Recovered from the agent’s local continuity record written in the same session, in order; the chat transcript was not re-read.

<pre>duyệt đăng reply cho Phúc và chuyển #51 sang Ready</pre>

<pre>duyệt merge #51</pre>

<pre>duyệt đóng #46</pre>

<pre>là giờ cần làm gì?</pre>

<pre>soạn tin nhắn nhắc Phúc chuyển #53 sang Ready</pre>

<pre>duyệt đăng comment nhắc Phúc lên #53</pre>

</details>


<a id="pa6-huy-pr53-acceptance-48"></a>
<details>
<summary>14 December 2026 · Huy’s actual status check, Checkpoint D request for PR #53, the merge and closure approvals for #48, and the team-message request (#48)</summary>

The second message was drafted by the assistant in its previous reply and pasted by Huy unchanged.

<pre>Kiểm tra trạng thái hiện tại trên repo, các issue, các PR,..... Xem thử tôi có cần làm gì không?</pre>

<pre>Mục tiêu: hoàn tất Checkpoint D cho issue #48 của repo ClubFlow tại D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow (GitHub ThaiQuangHuy2906/clubflow). Tôi là Huy, người duy nhất được merge vào main.

Bối cảnh đã kiểm chứng ngày 2026-12-14: PR #53 (nhánh feat/pa6-phuc, tác giả thphuc06) đã Ready ở head be291947db033b1d278a11740c08de8301fe56c6. Học đã re-review đúng SHA này và không còn finding. PR chỉ đổi 3 file của Phúc (checks/pa6-phuc-demo-and-ci.md, docs/ai-logs/phuc.md, docs/ai-prompts/phuc.md). Không có diff trong server, client, mock, docs/api và .github. CI push 49191779031 và pull_request 49191780595 có verify + marking success. Merge-tree với origin/main 35d3b56 sạch.

Việc cần làm:
1. Xác nhận head của PR #53 vẫn là be29194. Nếu head đã đổi thì dừng và báo lại.
2. Review độc lập nội dung checks/pa6-phuc-demo-and-ci.md: đối chiếu các SHA, run ID, số test (72 server, 14 client/mock) và tham chiếu file:line với repo và GitHub Actions. Kiểm tra W2.1 không tự tham chiếu vòng. Kiểm tra prompt trong docs/ai-prompts/phuc.md có đầy đủ entry Tool/Asked for/Kept/Changed/Rejected trong docs/ai-logs/phuc.md tương ứng. Báo finding theo mức độ, kèm file:line.
3. Dừng lại và hỏi tôi duyệt merge. Chỉ khi tôi duyệt mới chạy: gh pr merge 53 --merge --match-head-commit be291947db033b1d278a11740c08de8301fe56c6. Sau đó kiểm tra CI push trên main (verify + marking) cho merge commit.
4. Chỉ khi tôi duyệt riêng: đóng #48 với comment chấp nhận, ghi merge commit, run CI trên main và các mục còn hoãn sang #49 (W2.1 trên SHA nộp bài/demo, cold start, rehearsal). Dùng "Refs", không dùng "Closes".

Ràng buộc: không push, không sửa file, không động vào tag final (576fe5a6). Không ghi gì vào AI-LOG hay register ở bước này. Ghi lại nguyên văn các prompt duyệt của tôi để đưa vào commit register của #49.</pre>

<pre>Là giờ cần làm gì?</pre>

<pre>duyệt merge #53</pre>

<pre>duyệt đóng #48</pre>

<pre>soạn tin nhắn báo Học và Phúc</pre>

</details>


<a id="pa6-huy-issue49-start-49"></a>
<details>
<summary>14 December 2026 · Huy’s actual #49 start request, the approval to edit files for the consolidation, and the commit, push and Draft PR approval (#49)</summary>

The first message was drafted by the assistant in its previous reply and pasted by Huy unchanged.

<pre>Mục tiêu: bắt đầu issue #49 (Final Integration) của repo ClubFlow tại D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow (GitHub ThaiQuangHuy2906/clubflow). Tôi là Huy, chủ #49 và là người duy nhất merge vào main. Đọc AGENTS.md, PA6_Todo.md §8 và body của issue #49 trước khi làm.

Trạng thái đã kiểm chứng ngày 2026-12-14: #46, #47, #48 đã đóng. origin/main ở a8185ed5a69a417c6f045534686c21246e14751e (merge PR #53), CI push run #95 49250382081 có verify + marking success (72/72 server, 14/14 client/mock). Các merge trước đó: 439a0a6 (PR #52) và 35d3b56 (PR #51). Tag final phải giữ nguyên ở 576fe5a61d5df8f41153e597cebecbce79ad5ce0.

Việc cần làm (chỉ phần precondition của #49 trong PA6_Todo.md §8):
1. Tạo nhánh làm việc cho #49 từ origin/main mới nhất theo quy ước repo (feat/pa6-huy). Không rewrite history. Cập nhật nhánh bằng merge hoặc fast-forward từ origin/main.
2. Xác minh trạng thái tích hợp: 3 issue đã đóng, 3 head của PR (fc45063, acf11d1, be29194) đều có trong origin/main, CI trên main xanh. Chạy git diff 576fe5a6..origin/main -- server/test docs/api mock và xác nhận không có test nào bị làm yếu. Ghi rõ từng thay đổi hợp lệ nếu có.
3. Chạy acceptance đầy đủ theo lệnh trong AGENTS.md và HARNESS.md: format:check, lint, npm test trên PostgreSQL 17 riêng với JWT_SECRET ngẫu nhiên, test client/mock, checks/pa4-foundation.mjs, checks/pa4-marking.sh, contract checker và 13 single-rule pa4-rules.mjs (seed mới trước mỗi rule). Chỉ rebuild client/dist nếu có thay đổi source client đã merge.
4. Lập kế hoạch gộp brief.md và AI-LOG.md (## PA#6), giữ nguyên byte phần PA2–PA5. Danh sách prompt duyệt của Huy chưa được ghi (phải ghi nguyên văn, theo thứ tự thời gian) nằm trong Project State. Lấy danh sách đó bằng: python -X utf8 "C:\Users\Quang Huy\agent-state\project_state.py" locate, rồi đọc file STATUS.md. Hai lần duyệt của Phúc (push 857633b/be29194 và chuyển Ready PR #53) phải xin Phúc nguyên văn; nếu chưa có thì để placeholder rõ ràng.
5. Ghi lại 2 nit P3 để xử lý trong #49: checks/pa6-phuc-demo-and-ci.md:160 (câu trả lời oral số 2: chữ hiển thị trên UI đến từ client scheduleText.js:62, không phải describe.js), và các câu chữ lỗi thời trong SELF_ASSESSMENT_REPORT.md §4 dòng 87, FRONTEND.md:109, BACKEND.md:89, brief.md:3.

Ràng buộc: không commit, push, mở PR, merge hoặc đăng gì lên GitHub khi tôi chưa duyệt rõ ràng. Không sửa test, contract hay seed. Trước mỗi lần merge, kiểm tra closingIssuesReferences của PR. Báo kết quả từng bước kèm lệnh và output thực tế, rồi dừng lại hỏi tôi trước khi sửa file.</pre>

<pre>duyệt sửa file #49 theo kế hoạch</pre>

<pre>duyệt commit và push #49</pre>

</details>


<a id="pa6-huy-walkthrough-49"></a>
<details>
<summary>14 December 2026 · Huy’s question about the remaining work, his actual #49 browser main-flow walkthrough request and the approval to record the results in PR #54 (#49)</summary>

The second message was drafted by the assistant in its previous reply and pasted by Huy unchanged.

<pre>Là giờ cần làm gì cho tốt nhất, 100/100?</pre>

<pre>Mục tiêu: chạy walkthrough main-flow bắt buộc của PA6 trên browser cho repo ClubFlow tại D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow, nhánh feat/pa6-huy (Draft PR #54, Refs #49, head 136ce76). Kết quả là bằng chứng acceptance cho issue #49.

Bối cảnh đã kiểm chứng ngày 2026-12-14: product code trên nhánh giống hệt origin/main a8185ed và tag final 576fe5a6. Các gate đã pass: 72/72, 14/14, 13/13 single rule, 119/119 contract. Máy không có Docker. Dùng Node 22.23.5 tại .pa4-validation/node-v22.23.5-win-x64 (chỉ đọc). Dùng PostgreSQL 17.12 tại .pa4-validation/postgres17, nhưng phải chép sang một thư mục có đường dẫn ASCII ngoài repo vì postgres.exe lỗi với đường dẫn tiếng Việt. Bản PostgreSQL này không có createdb/psql, nên tạo database bằng thư viện pg của server. Trong Git Bash, thêm Node vào PATH theo dạng /d/... chứ không dùng d:/... Biến môi trường truyền qua process, không tạo server/.env: DATABASE_URL tới database riêng, JWT_SECRET ngẫu nhiên, UPLOAD_DIR ngoài repo, APP_TODAY=2026-11-16T08:00:00+07:00, DEMO_ENABLED=true, PORT=3001.

Việc cần làm: theo đúng PA6_Todo.md §6B. Chạy npm run seed, rồi npm start. Chạy client bằng npm run preview -- --host 127.0.0.1 --port 4173 --strictPort trên client/dist đã commit. Đi hết luồng trong các context browser riêng cho exec, studentA và int-content: Begin creation walkthrough, F3 publish, F4 setup, F1/F2/F5 nộp A01 Content và A02 Communications qua UI với file PDF giả bắt đầu bằng %PDF-, F7 rồi F6 shortlist, Save screening và Publish saved screening, Advance past close, F8 generate và tạo conflict cố ý, F9 xác nhận bị từ chối rồi resolve (Check and apply rồi Save Changes) và confirm, reload và kiểm tra 409 LOCKED, F10 phạm vi interviewer và 1 assessment, F11 Pass/Fail cùng 2 notice còn sau reload. Ghi lại từng bước với kết quả thực tế. Bước nào không làm được trên UI thì nói rõ, không được đánh dấu là đã pass. Nếu phát hiện lỗi sản phẩm, dừng lại và báo kèm cách tái hiện; không tự sửa.

Ràng buộc: không sửa source, test, contract, seed hay client/dist. Không commit, push hay đăng gì lên GitHub khi Huy chưa duyệt. Không dùng dữ liệu cá nhân thật. Sau khi xong, dừng PostgreSQL, giải phóng port 3001/4173 và báo kết quả theo bảng, kèm đề xuất nội dung bổ sung vào checks/pa6-huy-campaign-and-workflow.md §8.</pre>

<pre>duyệt ghi kết quả walkthrough vào #54</pre>

</details>


<a id="pa6-huy-secret-scan-49"></a>
<details>
<summary>14 December 2026 · Huy’s actual #49 all-ref zero-secret scan request, his question about the next steps and the approval to record the scan in PR #54 (#49)</summary>

The first message was drafted by the assistant in its previous reply and pasted by Huy unchanged.

<pre>Mục tiêu: chạy all-ref zero-secret scan cho issue #49 của repo ClubFlow tại D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow (GitHub ThaiQuangHuy2906/clubflow), nhánh feat/pa6-huy, Draft PR #54 (Refs #49), head b913827. Đây là mục còn thiếu duy nhất của checkbox "Execute integrated 25-row maximum-score acceptance" trong PA6_Todo.md §8. Các phần khác đã pass: gates trên a8185ed và browser walkthrough trên 136ce76, xem checks/pa6-huy-campaign-and-workflow.md §8.

Việc cần làm: đọc AGENTS.md (S2: zero committed secrets) và các tài liệu PA4/PA5 mô tả cách quét secret trước đây (tìm "secret" trong checks/ và HARNESS.md). Dùng lại đúng phương pháp đó nếu có. Nếu không có, quét toàn bộ lịch sử của mọi ref (git log --all -p, kèm tag) để tìm file .env đã commit, giá trị JWT_SECRET hoặc DATABASE_URL có mật khẩu, private key và token. Báo từng phát hiện kèm commit, file và dòng, không in giá trị secret. Phân biệt rõ placeholder hoặc giá trị test với secret thật.

Ràng buộc: chỉ đọc. Không sửa file, không commit, không push, không rewrite history, không động vào tag final 576fe5a6. Báo lệnh đã chạy kèm kết quả thực tế, rồi dừng lại hỏi Huy trước khi ghi kết quả vào dossier §8.</pre>

<pre>Là giờ cần làm gì tiếp?</pre>

<pre>duyệt ghi kết quả secret scan vào #54</pre>

</details>


<a id="pa6-huy-acceptance-tick-49"></a>
<details>
<summary>14 December 2026 · Huy’s approval to tick the #49 integrated acceptance checkbox (#49)</summary>

<pre>duyệt tick checkbox acceptance #49</pre>

</details>


<a id="pa6-huy-phuc-approvals-49"></a>
<details>
<summary>14 December 2026 · Huy’s message forwarding Phúc’s two missing #48 approvals, and his approval to commit, push and tick the #49 precondition checkbox (#49)</summary>

<pre>Phúc gửi nè: 
"

Huy ơi, đây là nguyên văn 2 prompt mình đã gõ cho agent trong #48 (copy y nguyên):
(1) Duyệt push 2 commit 857633b và be29194 lên feat/pa6-phuc:
Push luôn
(2) Duyệt chuyển PR #53 sang Ready for review (event ready_for_review lúc 2026-12-14T08:54:19Z = 15:54:19 giờ VN):
Chuyển Ready luôn

"</pre>

<pre>duyệt commit, push và tick precondition #49</pre>

</details>


<a id="pa6-huy-shares-49"></a>
<details>
<summary>14 December 2026 · Huy’s report of the team’s equal-share decision, the share figures, the request to write the Tool: none entry and the approval to commit and push (#49)</summary>

<pre>Nhóm chúng tôi quyết định share đều.</pre>

Answers given in the assistant's question form. The questions were, in short: “Nhóm chọn share đều. Ở Section 1 của SELF_ASSESSMENT_REPORT.md, tổng share phải đúng bằng 100 và cùng con số đó phải nhập vào Google Form, nên cần ghi theo dạng số nào?” (options: decimal or integer splits) and “Lúc quyết định share đều, cả 3 người có tắt hoàn toàn AI assistant không?”.

<pre>33.33/33.34/33.33</pre>

<pre>Nhóm chúng tôi không dùng AI. Bạn viết dùm tôi (Huy) luôn đi.</pre>

Sent after the assistant asked Huy to confirm the meeting date (14 December 2026) and the reason written in the `Tool: none` entry:

<pre>duyệt commit và push share</pre>

</details>


<a id="pa6-huy-scores-49"></a>
<details>
<summary>14 December 2026 · Huy’s request for proposed self-assessment scores and Huy’s approval of them (#49)</summary>

<pre>Bạn chấm cho tụi tôi luôn đi, rồi tụi tôi sẽ coi thử như nào, và duyệt sau</pre>

Sent after the assistant proposed 100 / 100 (60 build, 40 workflow, `W2.1` conditional on the submission-SHA CI run) with a reason and a risk for each row:

<pre>duyệt điểm đề xuất</pre>

Sent after the assistant reported the filled scores and their checks:

<pre>duyệt commit và push điểm
duyệt commit và push điểm</pre>

</details>


<a id="pa6-huy-final-docs-49"></a>
<details>
<summary>14 December 2026 · Huy’s merge approval for PR #54, the next-step question and the report of the team’s AI-free score review (#49)</summary>

<pre>duyệt Ready và merge #54</pre>

Sent after the assistant merged PR #54 and reported the remaining steps:

<pre>Là giờ cần làm gì tiếp?</pre>

Sent after the assistant pointed out that `PA6_Todo.md` Gate 1 item 3 requires all three members to approve the scores without an AI assistant:

<pre>Nhóm đã duyệt lại điểm, giữ nguyên 100</pre>

Answers given in the assistant's question form. The questions were “Để ghi entry `Tool: none` cho buổi duyệt điểm (Gate 1 mục 3 yêu cầu cả 3 thành viên duyệt, không có AI): buổi duyệt diễn ra thế nào?” and “PR tài liệu cuối nên đi trên nhánh nào?”.

<pre>Cả 3, không AI, 14/12</pre>

<pre>feat/pa6-huy (Recommended)</pre>

Sent after the assistant reported the prepared changes and their checks:

<pre>duyệt commit, push và mở PR bản cuối</pre>

</details>


<a id="pa6-huy-ui-redesign-2026-12-18"></a>
<details>
<summary>18 December 2026 · Huy’s request for comprehensive UI/UX redesign, product polish, repository restructuring and presentation assets (post-PR #55 review branch)</summary>

~~~~text
# CLUBFLOW — COMPREHENSIVE UI/UX REDESIGN & PRODUCT POLISH

## 1. Role & Mission

Hãy đảm nhiệm đồng thời vai trò:

- Senior UI/UX Designer.
- Senior Product Designer.
- Senior Frontend Engineer.
- Design System Engineer.
- Accessibility Specialist.
- Quality Assurance Engineer.
- Product Reviewer.

Nhiệm vụ là trực tiếp rà soát, cải thiện, cải tiến, thiết kế lại và nâng cấp toàn diện UI/UX của ClubFlow lên mức chất lượng cao nhất có thể đạt được một cách hợp lý trong phạm vi hiện tại của dự án.

Tôi muốn ClubFlow không còn mang cảm giác của một website bài tập sinh viên, mà phải có diện mạo, trải nghiệm sử dụng, tính nhất quán và mức độ hoàn thiện của một sản phẩm phần mềm chuyên nghiệp, có thể tự tin trình diễn trước giảng viên và đưa vào portfolio.

Không chỉ thay đổi màu sắc, typography, border radius hoặc shadow một cách hời hợt.

Hãy cải thiện toàn diện cả Visual Design, User Experience, Information Architecture, Interaction Design, Design System, Accessibility, Responsiveness, Usability, Frontend Quality và Product Polish.

Chủ động đưa ra các quyết định thiết kế phù hợp. Không yêu cầu tôi quyết định từng chi tiết nhỏ nếu có thể tự đánh giá và xử lý một cách an toàn.

## 2. Project Context

Repository:

https://github.com/ThaiQuangHuy2906/clubflow

ClubFlow là hệ thống quản lý quy trình tuyển thành viên câu lạc bộ sinh viên, thuộc môn CSC13008 — Web Application Development tại HCMUS.

Dự án đã trải qua PA#2 đến PA#6 và đang ở giai đoạn chuẩn bị Final Project Presentation, Live Demo và Submission.

Kiến trúc hiện tại bao gồm:

- React.
- Vite.
- Node.js.
- Express.
- PostgreSQL.
- REST API.
- JWT Authentication.
- Role-based Authorization.
- Private CV Storage.

Các vai trò chính:

- Visitor.
- Applicant.
- Executive.
- Interviewer.

Trước khi làm bất cứ thay đổi nào, hãy xác minh thông tin trên với trạng thái thực tế mới nhất của repository và local workspace.

Không mặc định rằng tài liệu cũ luôn phản ánh chính xác implementation hiện tại.

## 3. Non-negotiable Constraints

Đây là nhiệm vụ nâng cấp UI/UX và hoàn thiện sản phẩm, không phải viết lại toàn bộ ClubFlow hoặc mở rộng phạm vi nghiệp vụ.

Bắt buộc:

- Bảo toàn toàn bộ chức năng F1–F11.
- Bảo toàn các business rules R1–R8.
- Bảo toàn các security rules S1–S5.
- Bảo toàn các Product Owner Decisions đã được xác nhận.
- Bảo toàn API contract hiện hành.
- Bảo toàn database schema, dữ liệu và data integrity.
- Bảo toàn authentication và authorization.
- Bảo toàn toàn bộ demo flow hiện tại.
- Bảo toàn các test assertions và acceptance criteria hợp lệ.
- Bảo toàn phạm vi đã thống nhất của từng thành viên.
- Bảo toàn lịch sử Git và các submission artifacts trước đây.
- Không thay đổi hoặc di chuyển immutable Git tag `final`.
- Không làm mất các tài liệu, evidence hoặc lịch sử PA#2–PA#6.
- Không thay đổi ngôn ngữ giao diện hiện tại nếu không có yêu cầu chính thức.
- Không tạo thêm chức năng nghiệp vụ chỉ để giao diện trông phong phú hơn.

Ưu tiên thay đổi presentation layer và client-side UX.

Nếu phát hiện một lỗi thực sự ở backend hoặc business logic:

1. Xác minh lỗi bằng bằng chứng tái hiện được.
2. Đánh giá mức độ ảnh hưởng.
3. Phân biệt lỗi cần sửa ngay với vấn đề ngoài phạm vi.
4. Tuân thủ quy trình sửa lỗi và regression testing hiện hành của repository.
5. Không tự ý mở rộng phạm vi sang một đợt backend refactoring.

Không đánh đổi correctness, reliability, security, accessibility hoặc data integrity để lấy tính thẩm mỹ.

## 4. Phase A — Understand & Audit the Current Product

Trước tiên, đọc và đối chiếu các nguồn liên quan trong repository, bao gồm nhưng không giới hạn:

- AGENTS.md
- brief.md
- FRONTEND.md
- BACKEND.md
- HARNESS.md
- PA2_CLUBFLOW_SOURCE_OF_TRUTH.md
- PA3_PLAN.md
- PA4_Todo.md
- PA5_Todo.md
- PA6_Todo.md
- PROTOTYPE.md
- SELF_ASSESSMENT_REPORT.md
- docs/api/
- docs/SHARED_CSS_CONTRACT.md
- client/src/
- client/package.json
- server/src/
- server/test/
- checks/
- screenshots/
- Existing GitHub issues and pull requests when accessible.

Phân biệt rõ:

- Historical documentation.
- Current authoritative requirements.
- Current implementation.
- Existing known limitations.
- Pending submission requirements.

Không chỉnh sửa prototype HTML/CSS lịch sử hoặc immutable evidence chỉ vì chúng không khớp với giao diện React mới.

Khởi chạy ứng dụng thực tế bằng frontend, backend và PostgreSQL tương ứng.

Không chỉ đọc source code rồi suy đoán UI.

Sử dụng browser automation, developer tools, screenshots và các công cụ kiểm tra phù hợp để trực tiếp trải nghiệm ứng dụng.

Nếu môi trường thiếu công cụ cần thiết, chủ động cài đặt hoặc thiết lập công cụ phù hợp trong phạm vi được phép, bao gồm Docker, Playwright, Chromium hoặc các dependencies phục vụ kiểm thử.

Không thêm dependency vào production application chỉ vì tiện cho việc kiểm tra.

Không sử dụng dữ liệu hoặc secrets thật ngoài phạm vi cần thiết.

Khảo sát toàn bộ:

- Routes.
- Pages.
- Layouts.
- Navigation.
- Components.
- Forms.
- Tables.
- Dialogs.
- Drawers.
- Dropdowns.
- Buttons.
- Inputs.
- Filters.
- Status indicators.
- Notifications.
- Empty states.
- Loading states.
- Error states.
- Success states.
- Responsive behavior.
- Authentication states.
- Permission-restricted states.
- Complete recruitment workflow.

Đánh giá giao diện dưới góc nhìn của từng vai trò, không chỉ Executive.

Chụp lại Before screenshots của các màn hình và trạng thái quan trọng.

Xác định nguyên nhân gốc rễ của các vấn đề UI/UX hiện tại.

## 5. Phase B — Establish a Coherent Design Direction

Xây dựng một design direction thống nhất cho toàn bộ ClubFlow dựa trên:

- Bản chất sản phẩm.
- Đối tượng người dùng.
- Môi trường sử dụng trong trường đại học.
- Đặc điểm của recruitment management workflow.
- Brand identity hiện tại.
- Mức độ phức tạp của các thao tác quản trị.
- Yêu cầu trình diễn sản phẩm.

Phong cách mục tiêu:

- Modern.
- Professional.
- Clean.
- Refined.
- Premium.
- Minimal but expressive.
- Product-oriented.
- Human-centered.
- Visually coherent.
- Timeless rather than trend-dependent.

ClubFlow phải có bản sắc thị giác riêng, không giống một generic AI-generated dashboard hoặc một admin template chưa được tùy chỉnh.

Có thể tham khảo các sản phẩm chất lượng cao như:

- Linear.
- Notion.
- Stripe Dashboard.
- Vercel.
- Ashby.
- Greenhouse.
- Lever.

Chỉ tham khảo các nguyên tắc thiết kế và interaction patterns phù hợp.

Không sao chép máy móc giao diện, thương hiệu hoặc tài sản thiết kế của các sản phẩm khác.

Chủ động đánh giá và lựa chọn hướng thiết kế tốt nhất cho ClubFlow.

Tránh các anti-patterns:

- Excessive gradients.
- Excessive glassmorphism.
- Excessive shadows.
- Excessive rounded corners.
- Random decorative elements.
- Unnecessary animations.
- Excessive whitespace without purpose.
- Overcrowded layouts.
- Generic dashboard cards everywhere.
- Cards nested inside other cards without purpose.
- Inconsistent icon styles.
- Arbitrary typography.
- Arbitrary colors.
- Unnecessary visual noise.
- Fake charts or meaningless metrics.
- Decorative UI that reduces usability.

Không chạy theo xu hướng chỉ vì chúng đang phổ biến.

## 6. Phase C — Refine the Design System

Rà soát design system hiện tại và cải thiện theo nhu cầu thực tế.

Thiết lập Single Source of Truth phù hợp cho các design decisions dùng chung.

Bao gồm:

### 6.1. Color System

- Brand colors.
- Primary and secondary colors.
- Neutral palette.
- Surface colors.
- Text colors.
- Border colors.
- Interactive states.
- Semantic colors.
- Status colors.
- Accessible color combinations.

Màu sắc phải có mục đích rõ ràng.

Các trạng thái nghiệp vụ như Submitted, Shortlisted, Rejected, Unassigned, Conflict, Confirmed, Pass và Fail phải được phân biệt chính xác và nhất quán.

Không chỉ sử dụng màu sắc làm phương tiện duy nhất truyền đạt trạng thái.

### 6.2. Typography

Cải thiện:

- Font selection.
- Font weights.
- Font sizes.
- Heading hierarchy.
- Body text.
- Supporting text.
- Labels.
- Captions.
- Line height.
- Letter spacing.
- Text wrapping.
- Numeric alignment.
- Readability.
- International character rendering.

Đảm bảo giao diện có typography hierarchy rõ ràng ngay cả khi nhìn từ xa hoặc thông qua màn hình chia sẻ Google Meet.

Ưu tiên font có thể hoạt động ổn định khi demo, không phụ thuộc không cần thiết vào CDN hoặc kết nối Internet.

### 6.3. Layout & Spacing

Thiết lập nhất quán:

- Spacing scale.
- Grid.
- Container width.
- Page width.
- Section spacing.
- Alignment.
- Padding.
- Margins.
- Responsive breakpoints.
- Content density.
- Vertical rhythm.

Không sử dụng quá nhiều giá trị tùy ý.

### 6.4. Component System

Cải thiện và thống nhất các reusable components:

- Buttons.
- Icon buttons.
- Form controls.
- Checkboxes.
- Radio controls.
- Select controls.
- Search fields.
- Filters.
- Tables.
- Pagination.
- Tabs.
- Badges.
- Cards where appropriate.
- Alerts.
- Notifications.
- Tooltips where useful.
- Modals.
- Drawers.
- Loading indicators.
- Skeletons where useful.
- Empty states.
- Error states.
- Navigation.
- Page headers.
- Section headers.

Đảm bảo các interaction states phù hợp:

- Default.
- Hover.
- Focus-visible.
- Active.
- Selected.
- Disabled.
- Loading.
- Success.
- Warning.
- Error.
- Read-only.

Không tạo một design system hoặc component library phức tạp vượt quá nhu cầu của ClubFlow.

Áp dụng KISS, DRY, AHA, YAGNI và Composition over Inheritance hợp lý.

## 7. Phase D — Comprehensive Page & Flow Redesign

Rà soát và cải thiện mọi màn hình thực tế của ứng dụng.

Không bỏ qua các màn hình phụ hoặc các vai trò ít được sử dụng.

### 7.1. Public Campaign

Cải thiện:

- First impression.
- Campaign presentation.
- Campaign timeline.
- Recruitment information.
- Departments.
- Positions.
- Requirements.
- Quotas.
- Calls to action.
- Application deadline visibility.
- Pre-publication and closed-intake states.
- Mobile experience.

Người dùng phải nhanh chóng hiểu ClubFlow là gì, câu lạc bộ đang tuyển những vị trí nào và họ cần thực hiện hành động gì.

Trang public campaign cần đủ đẹp và rõ ràng để có thể sử dụng làm product showcase hoặc screenshot trong presentation.

Không thêm marketing claims, fake statistics hoặc nội dung nghiệp vụ không có thật.

### 7.2. Authentication

Cải thiện:

- Sign-in layout.
- Form clarity.
- Field labels.
- Validation feedback.
- Error messages.
- Loading states.
- Keyboard navigation.
- Authentication state transitions.
- Role-based navigation.
- Session expiry experience.

Không thay đổi authentication protocol hoặc làm suy yếu authorization.

### 7.3. Executive Workspace

Cải thiện toàn bộ workspace của Executive:

- Navigation.
- Page hierarchy.
- Campaign editor.
- Campaign preview.
- Campaign publication.
- Interview setup.
- Applicant management.
- Screening.
- Scheduling.
- Schedule confirmation.
- Results management.

Executive phải dễ dàng biết:

- Họ đang ở bước nào.
- Trạng thái hiện tại của chiến dịch.
- Các thao tác khả dụng.
- Hành động tiếp theo cần thực hiện.
- Dữ liệu nào đã lưu.
- Dữ liệu nào chưa lưu.
- Thao tác nào bị khóa.
- Điều kiện nào đang ngăn một hành động.
- Hành động nào có hệ quả khó hoàn tác.

Tận dụng thông tin và trạng thái đã có trong hệ thống, không tự tạo dữ liệu giả để xây dựng dashboard.

### 7.4. Campaign Editor & Interview Setup

Tối ưu các form phức tạp:

- Logical grouping.
- Section hierarchy.
- Field arrangement.
- Add/remove interactions.
- Required field indicators.
- Contextual instructions.
- Inline validation.
- Draft state visibility.
- Preview clarity.
- Save and publish actions.
- Error recovery.
- Unsaved changes communication.

Không làm mất dữ liệu người dùng đã nhập khi request thất bại.

Không thay đổi các Product Owner Decisions liên quan đến campaign deadlines, interview date, availability windows và các điều kiện khóa.

### 7.5. Applicant Application Flow

Tối ưu trải nghiệm:

- Position selection.
- Application form.
- Prefilled profile information.
- Editable fields.
- Motivation input.
- CV upload.
- Availability selection.
- Submission.
- Validation errors.
- Duplicate application handling.
- Application status tracking.
- Interview information.
- Results and notifications.

Ứng viên phải hiểu rõ những gì được yêu cầu và trạng thái hồ sơ của mình.

Giữ nguyên các quy định hiện tại về:

- Motivation word limit.
- Offered availability windows.
- Minimum selected windows.
- PDF upload validation.
- Duplicate application prevention.
- Ownership-based access control.

### 7.6. Application Review & Screening

Đây là một trong các màn hình nghiệp vụ trọng yếu.

Cải thiện:

- Information density.
- Table readability.
- Search and filtering.
- Pagination.
- Sorting.
- Status hierarchy.
- Row actions.
- Application detail presentation.
- CV access.
- Review drawer.
- Screening actions.
- Private note presentation.
- Applicant-facing reasons.
- Screening publication.
- Feedback after state changes.
- Empty and error states.

Giữ nguyên các ràng buộc phân quyền và private data.

Không làm mất filter, pagination hoặc context khi mở và đóng detail view.

Không tiết lộ internal/private notes cho Applicant.

### 7.7. Scheduling & Conflict Resolution

Đây là một trong những chức năng kỹ thuật và nghiệp vụ nổi bật nhất của ClubFlow.

Đầu tư đặc biệt vào UI/UX của:

- Schedule generation.
- Schedule preview.
- Scheduling table.
- Assignment editing.
- Applicant availability.
- Interviewer availability.
- Room allocation.
- Unassigned applications.
- Conflict visualization.
- Conflict explanations.
- Conflict resolution.
- Schedule summary.
- Save actions.
- Confirmation actions.
- Read-only confirmed schedule.
- CSV export.

Các trạng thái Conflict, Unassigned và Confirmed phải có visual hierarchy rõ ràng.

Executive phải dễ dàng xác định:

- Vấn đề nằm ở đâu.
- Đối tượng nào đang xung đột.
- Nguyên nhân của xung đột.
- Cần sửa những thông tin nào.
- Vì sao chưa thể xác nhận lịch.
- Điều kiện nào đã được đáp ứng.

Không che giấu lỗi nghiệp vụ hoặc server rejection chỉ để giao diện trông đẹp.

Bảo toàn first-fit scheduling, conflict revalidation, revision checking và confirmation gates.

Không sửa thuật toán scheduling chỉ vì muốn thay đổi cách trình bày.

### 7.8. Interviewer Workspace

Cải thiện:

- Assigned interviews.
- Date and time readability.
- Interview details.
- Applicant information.
- CV access.
- Assessment forms.
- Assessment submission.
- Already-submitted states.
- Permission-restricted states.

Tập trung vào hiệu suất sử dụng và clarity.

Không hiển thị thông tin hoặc chức năng ngoài quyền của Interviewer.

### 7.9. Results & Notifications

Cải thiện:

- Results overview.
- Applicant results.
- Assessment status.
- Pass/Fail presentation.
- Attended/Absent handling.
- Publication controls.
- Confirmation experience.
- Notification presentation.
- Applicant-facing results.

Phân biệt rõ:

- Saved versus published data.
- Internal versus applicant-visible data.
- Draft versus final results.
- Editable versus locked states.

Giữ nguyên campaign-wide result publication và owner-only notifications.

## 8. Cross-cutting UX Requirements

Cải thiện mọi luồng tương tác dựa trên các nguyên tắc:

- Nielsen's Usability Heuristics.
- User-Centered Design.
- Recognition rather than recall.
- Visibility of system status.
- Error prevention.
- Progressive disclosure.
- Consistency and standards.
- Principle of Least Astonishment.
- Clear feedback.
- User control.
- Cognitive load reduction.

Mỗi màn hình phải trả lời được:

1. Tôi đang ở đâu?
2. Tôi đang nhìn thấy thông tin gì?
3. Trạng thái hiện tại là gì?
4. Tôi có thể làm gì?
5. Tôi nên làm gì tiếp theo?
6. Điều gì xảy ra sau khi tôi thao tác?
7. Nếu có lỗi, tôi cần xử lý như thế nào?

Các primary actions phải rõ ràng.

Các secondary actions không được cạnh tranh thị giác không cần thiết với primary actions.

Các destructive hoặc irreversible actions phải được trình bày đúng mức độ hệ quả.

Không sử dụng confirmation dialog cho mọi thao tác một cách máy móc.

Không thêm friction không cần thiết.

Rà soát toàn bộ microcopy để đảm bảo:

- Clear.
- Concise.
- Consistent.
- Actionable.
- Grammatically correct.
- Appropriate to the product domain.

Giữ đúng ý nghĩa nghiệp vụ và các thuật ngữ đã được quy định trong rubric hoặc API contract.

## 9. Responsive Design

ClubFlow phải thực sự responsive, không chỉ thu nhỏ giao diện desktop.

Kiểm tra tối thiểu các viewport:

- 320px.
- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Đánh giá:

- Mobile.
- Tablet.
- Laptop.
- Desktop.
- Large desktop.
- Browser zoom.
- Narrow viewport.
- Long-content scenarios.

Đặc biệt chú ý:

- Navigation behavior.
- Complex forms.
- Dense data tables.
- Dialogs and drawers.
- Action bars.
- Responsive typography.
- Long names and labels.
- Horizontal and vertical overflow.
- Touch target sizes.
- Content wrapping.
- Scroll behavior.
- Sticky elements when useful.

Không có unintended horizontal overflow.

Với complex tables cần horizontal scrolling hợp lý, giới hạn scrolling trong đúng container và bảo toàn khả năng tiếp cận thông tin.

Không ẩn dữ liệu hoặc chức năng quan trọng trên mobile chỉ để layout đẹp hơn.

## 10. Accessibility

Hướng tới WCAG 2.2 Level AA trong phạm vi ứng dụng.

Rà soát và cải thiện:

- Semantic HTML.
- Heading hierarchy.
- Accessible names.
- Labels.
- Color contrast.
- Keyboard accessibility.
- Focus indicators.
- Focus order.
- Focus management.
- Modal focus behavior.
- Form error announcements.
- Status announcements.
- Alternative text.
- Screen reader compatibility.
- Reduced motion support.
- Touch target accessibility.
- Appropriate ARIA usage.
- Browser zoom and reflow.

Ưu tiên native HTML semantics trước khi bổ sung ARIA.

Không dùng ARIA để che giấu structural accessibility issues.

Kết hợp automated accessibility checks với manual keyboard testing.

Không tuyên bố đạt WCAG compliance hoàn toàn chỉ vì một công cụ automated audit cho kết quả tốt.

## 11. Motion & Micro-interactions

Cải thiện micro-interactions có mục đích:

- Hover feedback.
- Focus feedback.
- Button interactions.
- Form validation transitions.
- Drawer and modal transitions.
- Loading feedback.
- State change feedback.
- Notification transitions.

Motion phải:

- Subtle.
- Consistent.
- Responsive.
- Non-distracting.
- Performance-conscious.
- Compatible with reduced-motion preferences.

Không thêm animation chỉ để tạo cảm giác hiện đại.

Không delay thao tác hoặc làm giảm khả năng sử dụng.

## 12. Performance & Frontend Engineering

Đảm bảo UI mới không làm ứng dụng nặng nề hoặc thiếu ổn định.

Rà soát:

- Unnecessary re-renders.
- Duplicate requests.
- Unnecessary dependencies.
- Oversized assets.
- CSS duplication.
- CSS conflicts.
- Layout shifts.
- Rendering performance.
- Loading behavior.
- Request failure behavior.
- Race conditions.
- Repeated-click behavior.
- Memory/resource cleanup where relevant.
- Production build behavior.

Áp dụng hợp lý:

- KISS.
- YAGNI.
- DRY.
- AHA.
- Separation of Concerns.
- Single Source of Truth.
- High Cohesion.
- Low Coupling.
- Composition over Inheritance.
- Progressive Enhancement.
- Secure by Design.
- Accessible by Design.

Không overengineer.

Không refactor toàn bộ architecture khi không có lý do.

Không migrate sang framework, component library hoặc CSS framework mới chỉ vì sở thích cá nhân.

Chỉ bổ sung production dependency khi có lợi ích rõ ràng và chi phí tương xứng.

Ưu tiên giải pháp phù hợp với stack và kiến trúc hiện tại.

## 13. Visual & Usability Quality Review

Sau khi triển khai, trực tiếp kiểm tra giao diện với tư duy của một Senior Product Designer khó tính.

Không tự đánh giá dựa trên việc code đã build thành công.

Rà soát từng màn hình về:

- Visual hierarchy.
- Composition.
- Balance.
- Alignment.
- Proximity.
- Contrast.
- Repetition.
- Rhythm.
- Typography.
- Color harmony.
- Whitespace.
- Information density.
- Consistency.
- Readability.
- Discoverability.
- Interaction clarity.
- Accessibility.
- Responsiveness.
- Brand coherence.
- Perceived quality.
- Professional appearance.
- Completeness.

Tìm và sửa các vấn đề thường gặp như:

- Misalignment.
- Inconsistent spacing.
- Inconsistent padding.
- Unclear hierarchy.
- Awkward line breaks.
- Clipped content.
- Overlapping content.
- Uneven component sizes.
- Broken borders.
- Excessive visual noise.
- Weak contrast.
- Ambiguous actions.
- Poor empty states.
- Missing loading feedback.
- Poor error recovery.
- Inconsistent interaction states.
- Layout shifts.
- Mobile layout defects.
- Long-text rendering defects.

Không hài lòng với kết quả chỉ ở mức "trông ổn".

Thực hiện các vòng audit, improvement và verification có mục đích cho đến khi các vấn đề đáng kể đã được giải quyết và việc cải thiện tiếp chỉ còn mang lại lợi ích không tương xứng.

Không lặp vô hạn hoặc sửa đi sửa lại chỉ vì sở thích thẩm mỹ chủ quan.

## 14. Verification & Regression Testing

Chạy các verification gates phù hợp với repository.

Không giảm test coverage hoặc thay đổi test expectations chỉ để làm cho test pass.

Nếu các test hiện hành phụ thuộc vào DOM structure hoặc visual presentation đã thay đổi hợp lệ, đánh giá và cập nhật test một cách có kiểm soát, giữ nguyên toàn bộ business assertions và security assertions.

Thực hiện đầy đủ các kiểm tra liên quan:

- Frontend production build.
- Existing frontend and mock tests.
- Existing backend tests.
- API contract checks.
- Relevant rubric checks.
- Existing CI checks.
- Browser smoke tests.
- Responsive testing.
- Keyboard navigation testing.
- Automated accessibility testing.
- Visual regression review.
- Console error inspection.
- Network request inspection.
- Complete role-based workflows.

Tái hiện đầy đủ main flow thực tế:

1. Executive creates a campaign.
2. Executive publishes the campaign.
3. Executive configures interviews.
4. Visitor opens the public campaign.
5. Applicant signs in.
6. Applicant submits applications.
7. Executive reviews applications.
8. Executive saves and publishes screening decisions.
9. Executive generates a draft schedule.
10. Executive creates or encounters a conflict.
11. System explains the conflict and blocks confirmation.
12. Executive resolves the conflict.
13. Executive confirms the schedule.
14. Interviewer opens an assigned interview.
15. Interviewer submits an assessment.
16. Executive saves and publishes results.
17. Applicant views results and notifications.

Kiểm tra thêm các negative paths, boundary conditions và permission restrictions tương ứng với rubric.

Xác minh reload persistence và trạng thái sau khi backend restart khi cần thiết.

Sử dụng môi trường và dữ liệu kiểm thử riêng.

Không phá hủy hoặc reset dữ liệu thực của người dùng.

Không tuyên bố đã kiểm thử một trường hợp nếu thực tế chưa kiểm thử.

## 15. Presentation & Demo Readiness

Sau khi UI/UX được nâng cấp, chuẩn bị các visual assets chất lượng cao phục vụ bước thiết kế Final Project Slides và video demo tiếp theo.

Tạo một bộ screenshots thực tế, có chủ đích, bao gồm:

- Public Campaign.
- Sign-in.
- Executive Campaign Management.
- Campaign Editor.
- Interview Setup.
- Applicant Application Form.
- My Applications.
- Application Review.
- Draft Schedule.
- Conflict Resolution.
- Confirmed Schedule.
- Interviewer Workspace.
- Interview Assessment.
- Results.
- Applicant Notifications.

Chụp cả desktop và mobile ở những màn hình có giá trị minh họa.

Sử dụng dữ liệu demo hợp lý, nhất quán và không chứa thông tin cá nhân thật.

Yêu cầu đối với screenshots:

- High resolution.
- Crisp text.
- Consistent viewport.
- Consistent browser zoom.
- Accurate product states.
- No unrelated browser tabs.
- No debug overlays.
- No developer tools unless needed as technical evidence.
- No unnecessary cursor or tooltip obstruction.
- No secrets.
- No fabricated functionality.
- No misleading mockups.

Có thể tạo contact sheet hoặc visual overview giúp tôi nhanh chóng đánh giá toàn bộ giao diện mới.

Không chỉnh sửa ảnh chụp theo cách làm sai lệch chức năng hoặc giao diện thực tế của sản phẩm.

Tách riêng các assets phục vụ presentation khỏi historical QA evidence.

Chỉ lưu những screenshots thực sự có giá trị.

Lưu ý:

Nhiệm vụ hiện tại KHÔNG bao gồm thiết kế Final Project Slides.

Việc làm Slide sẽ được thực hiện trong một nhiệm vụ riêng theo phong cách trình chiếu cá nhân của tôi.

Không tự ý quyết định phong cách Slide thay tôi.

Tuy nhiên, UI/UX và screenshots được tạo ra trong nhiệm vụ này phải đủ chất lượng để sử dụng trong presentation sau đó.

## 16. Resource & Tool Usage

Được phép chủ động sử dụng các tài nguyên và công cụ khả dụng trong phạm vi nhiệm vụ, bao gồm:

- Browser automation.
- Playwright.
- Chromium.
- Developer Tools.
- Accessibility auditing tools.
- Visual inspection tools.
- Screenshot tools.
- Docker.
- Local runtime.
- Existing testing infrastructure.
- Design tools or integrations when available.
- Official technical documentation when necessary.

Nếu môi trường hỗ trợ sub-agents và việc sử dụng chúng thực sự giúp tăng tốc hoặc nâng cao chất lượng, có thể phân chia công việc độc lập cho:

- UI/UX audit.
- Design system analysis.
- Page and workflow review.
- Accessibility and responsive review.
- Regression testing.
- Independent visual quality review.

Chỉ chạy song song những nhiệm vụ có ranh giới rõ ràng.

Tránh nhiều agents cùng sửa shared CSS, shared components hoặc cùng một file dẫn đến xung đột.

Phải có một primary agent chịu trách nhiệm về:

- Design direction.
- Architecture consistency.
- Scope control.
- Integration.
- Final review.
- Verification.
- Final deliverables.

Không sử dụng nhiều agents chỉ vì có thể sử dụng.

Không tiết kiệm tài nguyên quá mức nếu việc sử dụng thêm mang lại lợi ích thực tế.

Không lãng phí tài nguyên cho những tác vụ trùng lặp.

## 17. Git, Documentation & Workspace Hygiene

Trước khi thay đổi:

- Kiểm tra git status.
- Xác minh current branch và HEAD.
- Xác định uncommitted changes hiện có.
- Bảo vệ công việc chưa commit của tôi.
- Tuân thủ workflow và ownership conventions của repository.

Không overwrite hoặc discard công việc hiện có.

Không sử dụng destructive Git commands.

Ưu tiên thực hiện thay đổi trên branch phù hợp và có khả năng review độc lập.

Không merge vào main hoặc push lên GitHub khi chưa được tôi cho phép hoặc chưa có authorization rõ ràng từ workflow hiện hành.

Không thay đổi immutable historical tags và release artifacts.

Sau khi hoàn thành:

- Đồng bộ các tài liệu Markdown hiện hành thực sự bị ảnh hưởng.
- Cập nhật các hướng dẫn hoặc design contracts nếu cần.
- Cập nhật AI workflow evidence theo yêu cầu PA#6.
- Ghi lại các thay đổi thực tế và lý do.
- Ghi lại các đề xuất AI đã bị sửa hoặc từ chối, nếu có.
- Không bịa AI logs hoặc human review evidence.
- Không ghi nhận human approval nếu chưa có approval thực tế.
- Đánh giá các self-assessment rows có bị ảnh hưởng hay không.
- Chuẩn bị thông tin để xác minh lại exact demo SHA và CI trước submission.
- Rebuild production artifacts nếu repository yêu cầu.
- Xóa các temporary files, caches và experimental artifacts do nhiệm vụ này tạo ra nếu không cần giữ.
- Không xóa historical evidence hoặc tài liệu cần cho rubric.
- Không commit secrets, credentials, local databases hoặc unnecessary generated files.

Tránh tạo tài liệu dư thừa hoặc lặp lại thông tin đã có.

## 18. Definition of Done

Nhiệm vụ chỉ được xem là hoàn thành khi:

- Toàn bộ màn hình thuộc phạm vi sản phẩm đã được rà soát.
- Toàn bộ vai trò người dùng đã được kiểm tra.
- UI/UX được cải thiện rõ ràng so với baseline.
- Giao diện có design direction thống nhất.
- Visual design có mức độ hoàn thiện chuyên nghiệp.
- Components và interaction states nhất quán.
- Các quy trình nghiệp vụ quan trọng dễ hiểu và dễ sử dụng.
- Responsive layouts hoạt động đúng.
- Các accessibility issues đáng kể đã được xử lý trong phạm vi.
- Không còn visual defects nghiêm trọng đã biết.
- Không còn frontend defects nghiêm trọng đã biết do thay đổi gây ra.
- Không làm hỏng business logic.
- Không làm suy yếu security.
- Không làm mất dữ liệu.
- Không làm hỏng API contract.
- Không làm hỏng PA#6 demo flow.
- Các verification gates liên quan đã được thực thi.
- Production build thành công.
- Các screenshots phục vụ presentation đã được chuẩn bị.
- Documentation cần thiết đã được đồng bộ.
- Workspace đã được dọn dẹp hợp lý.
- Remaining limitations được báo cáo trung thực.

Không tuyên bố sản phẩm hoàn hảo tuyệt đối hoặc không còn bất kỳ lỗi nào.

Mục tiêu là đạt mức chất lượng thực tế cao nhất có thể, với các kết quả được kiểm chứng và trade-offs hợp lý.

## 19. Final Deliverables

Khi hoàn thành, cung cấp cho tôi:

### A. Executive Summary

- Những gì đã cải thiện.
- Mức độ thay đổi so với giao diện cũ.
- Design direction cuối cùng.
- Những lợi ích thực tế đối với người dùng.

### B. Before & After

- Before screenshots.
- After screenshots.
- Các thay đổi quan trọng giữa hai phiên bản.
- Contact sheet hoặc visual overview nếu phù hợp.

### C. Implementation Summary

- Các modules đã thay đổi.
- Components đã thay đổi.
- Design system improvements.
- Các quyết định kỹ thuật đáng chú ý.
- Trade-offs quan trọng.

### D. Quality & Verification

- Các checks đã thực thi.
- Kết quả thực tế.
- Passed/Failed/Skipped nếu có.
- Responsive verification.
- Accessibility verification.
- End-to-end verification.
- Regression verification.
- Production build result.
- Các checks chưa thể thực thi và nguyên nhân.

### E. PA#6 Impact

- Rubric rows có thể bị ảnh hưởng.
- Product Owner Decisions có được bảo toàn hay không.
- Demo flow có được bảo toàn hay không.
- Các việc cần xác minh trước submission.
- Những evidence đã được cập nhật.

### F. Presentation Assets

- Đường dẫn đến bộ screenshots thực tế.
- Các screenshots đẹp nhất nên sử dụng trong Slide.
- Các màn hình tốt nhất để trình diễn trong video.
- Những visual assets có thể sử dụng cho Final Project Presentation.

### G. Remaining Issues & Git State

- Known limitations.
- Unresolved issues.
- Blockers.
- Những gì chưa được xác minh.
- Current branch.
- Current commit.
- Git status.
- Hướng dẫn review giao diện mới bằng ứng dụng đang chạy.

## 20. Execution Instruction

Bắt đầu thực hiện ngay trên repository ClubFlow.

Không chỉ đưa ra:

- Kế hoạch.
- Danh sách đề xuất.
- Wireframes.
- Mockups.
- Design recommendations.
- Một vài CSS snippets.
- Báo cáo phân tích lý thuyết.

Tất cả các đề xuất đã được lựa chọn phải được triển khai thực tế trong source code, kiểm tra bằng ứng dụng thực tế và xác minh bằng bằng chứng phù hợp.

Chủ động phân tích, thiết kế, triển khai, kiểm thử, review, cải thiện và hoàn thiện.

Đừng tự giới hạn ở những hạng mục được liệt kê trong prompt nếu phát hiện các vấn đề UI/UX liên quan trực tiếp đến chất lượng sản phẩm.

Tuy nhiên, không được mở rộng functional scope, thay đổi yêu cầu nghiệp vụ hoặc phá vỡ các ràng buộc đã xác định.

Ưu tiên chất lượng thực chất thay vì số lượng thay đổi.

Hãy đối xử với ClubFlow như một sản phẩm mà tôi sẽ tự tin đưa vào portfolio Software Engineering của mình và trình diễn trước những người đánh giá khó tính.

# ADDENDUM — REPOSITORY RESTRUCTURING, FILE ORGANIZATION & WORKSPACE CLEANUP

Bổ sung yêu cầu này vào nhiệm vụ Comprehensive UI/UX Redesign & Product Polish trước đó.

Tất cả các constraints, acceptance criteria và yêu cầu kiểm chứng trong prompt trước vẫn tiếp tục có hiệu lực.

## 21. Repository Organization & Maintainability

Ngoài việc cải thiện toàn diện UI/UX, tôi muốn bạn rà soát, tổ chức, sắp xếp và chuẩn hóa lại toàn bộ cấu trúc file/folder của ClubFlow một cách khoa học, hợp lý, chuyên nghiệp và dễ bảo trì.

Mục tiêu là khi một developer mới hoặc giảng viên mở repository, họ có thể nhanh chóng hiểu được:

- Dự án này làm gì.
- Cấu trúc tổng thể của hệ thống.
- Source code frontend nằm ở đâu.
- Source code backend nằm ở đâu.
- Các tài liệu hiện hành nằm ở đâu.
- Các tài liệu lịch sử nằm ở đâu.
- API contracts nằm ở đâu.
- Tests và verification scripts nằm ở đâu.
- Cách cài đặt, chạy, build và kiểm thử dự án.
- Các submission artifacts và evidence được quản lý như thế nào.

Repository phải có cấu trúc rõ ràng, trực quan, nhất quán và phù hợp với một dự án Software Engineering chuyên nghiệp.

Không chỉ sắp xếp cho đẹp mắt mà phải thực sự cải thiện discoverability, maintainability và developer experience.

## 22. Comprehensive Repository Audit

Rà soát toàn bộ repository và local project workspace, bao gồm:

- Root directory.
- Frontend source code.
- Backend source code.
- Shared components.
- Stylesheets.
- Static assets.
- Database schema and seed files.
- Configuration files.
- Environment templates.
- Dependencies and lockfiles.
- API documentation.
- Project documentation.
- Requirements and specifications.
- Historical assignment documentation.
- AI instructions.
- AI prompts and logs.
- Test files.
- Verification scripts.
- QA evidence.
- Screenshots.
- Presentation assets.
- Submission artifacts.
- Build artifacts.
- Temporary files.
- Cache directories.
- GitHub workflows.
- Git configuration and ignore rules.

Phân loại các file theo:

1. Mục đích.
2. Trách nhiệm.
3. Phạm vi sử dụng.
4. Vòng đời.
5. Mức độ quan trọng.
6. Trạng thái hiện hành hay lịch sử.
7. Các dependencies và references liên quan.
8. Có cần version control hay không.
9. Có cần giữ lại hay không.

Không đánh giá file là dư thừa chỉ dựa trên tên, kích thước, ngày chỉnh sửa hoặc việc chưa tìm thấy import trực tiếp.

Đặc biệt lưu ý các file được tham chiếu bởi rubric, GitHub Issues, Pull Requests, AI logs, self-assessment, CI workflows hoặc submission instructions.

## 23. Rational Repository Restructuring

Chủ động đề xuất và trực tiếp triển khai cấu trúc file/folder phù hợp với quy mô, kiến trúc và nhu cầu thực tế của ClubFlow.

Áp dụng các nguyên tắc:

- KISS.
- YAGNI.
- Separation of Concerns.
- Single Responsibility.
- High Cohesion.
- Low Coupling.
- Information Hiding.
- Single Source of Truth.
- Discoverability.
- Maintainability.
- Principle of Least Astonishment.
- Convention over Configuration where appropriate.

Ưu tiên tổ chức theo feature, domain hoặc responsibility khi phù hợp với kiến trúc hiện tại.

Không áp đặt một architecture pattern hoặc folder structure chỉ vì nó phổ biến.

Không thực hiện wholesale restructuring nếu cấu trúc hiện tại đã hợp lý.

Có thể cân nhắc cách tổ chức như sau, nhưng đây chỉ là định hướng tham khảo, không phải cấu trúc bắt buộc:

clubflow/
├── .github/
├── client/
│   ├── src/
│   │   ├── features/
│   │   ├── components/
│   │   ├── styles/
│   │   └── ...
│   ├── public/
│   └── ...
├── server/
│   ├── src/
│   ├── test/
│   └── ...
├── docs/
│   ├── architecture/
│   ├── requirements/
│   ├── development/
│   ├── api/
│   ├── assignments/
│   └── ...
├── mock/
├── checks/
├── screenshots/
├── README.md
├── AGENTS.md
├── .gitignore
└── ...

Hãy tự đánh giá cấu trúc phù hợp nhất sau khi kiểm tra các dependencies, conventions, grading requirements và implementation thực tế.

Không tạo folder rỗng, folder chỉ có tính trang trí hoặc nhiều tầng thư mục không cần thiết.

Không tách file nhỏ một cách máy móc.

Không gom các file không liên quan vào những thư mục chung chung như:

- misc/
- others/
- stuff/
- old/
- new/
- temp/
- final-final/
- backup-backup/

## 24. File & Folder Naming Standardization

Rà soát và chuẩn hóa tên file/folder khi việc đổi tên mang lại lợi ích thực tế.

Tên phải:

- Rõ ràng.
- Chính xác.
- Dễ hiểu.
- Có ý nghĩa.
- Phản ánh đúng trách nhiệm.
- Nhất quán với conventions của project.
- Dễ tìm kiếm.
- Dễ tham chiếu.
- Phù hợp với hệ điều hành và tooling hiện tại.

Loại bỏ hoặc cải thiện các tên mơ hồ, khó hiểu hoặc không còn phản ánh đúng nội dung.

Tránh:

- Tên file quá dài không cần thiết.
- Tên viết tắt khó hiểu.
- Tên chứa version tùy tiện.
- Tên như final, final2, final-new, final-fixed.
- Tên không nhất quán giữa các modules tương đương.

Tuy nhiên, không đổi tên các file/folder có tên bắt buộc theo:

- Framework conventions.
- GitHub conventions.
- Tooling conventions.
- Official course submission requirements.
- Rubric requirements.
- Agent instruction discovery conventions.
- Existing external references that must remain valid.

Không đổi tên chỉ để đạt sự nhất quán hình thức nếu chi phí migration lớn hơn lợi ích.

## 25. Documentation Organization

Hiện tại repository có nhiều tài liệu Markdown phục vụ các giai đoạn PA#2–PA#6.

Hãy tổ chức chúng sao cho có thể phân biệt rõ:

- Current project documentation.
- Current requirements.
- Architecture documentation.
- Development instructions.
- API contracts.
- Testing and verification documentation.
- Historical assignment documentation.
- AI workflow documentation.
- Historical evidence.
- Submission documentation.
- Presentation and demo materials.

Ưu tiên giữ root directory gọn gàng.

Tuy nhiên, không tự ý di chuyển các tài liệu bắt buộc phải nằm ở root hoặc được tham chiếu bởi hệ thống chấm điểm.

Đặc biệt rà soát các file:

- AGENTS.md
- AI-LOG.md
- brief.md
- HARNESS.md
- FRONTEND.md
- BACKEND.md
- SELF_ASSESSMENT_REPORT.md
- PA2_CLUBFLOW_SOURCE_OF_TRUTH.md
- PA3_PLAN.md
- PA4_Todo.md
- PA5_Todo.md
- PA6_Todo.md
- PROTOTYPE.md

Không mặc định rằng tất cả các file trên đều có thể di chuyển.

Nếu một tài liệu chứa cả nội dung hiện hành và historical evidence, chỉ tách hoặc tổ chức lại khi có thể bảo toàn đầy đủ nội dung, chronology, references và yêu cầu chấm điểm.

Không hợp nhất, viết lại hoặc xóa historical records chỉ nhằm giảm số lượng file.

Không tạo nhiều bản sao của cùng một nguồn thông tin.

Áp dụng Single Source of Truth cho tài liệu hiện hành.

## 26. Professional README

Rà soát README.md hiện tại.

Nếu chưa có README.md phù hợp ở root, hãy tạo mới.

README phải đóng vai trò là entry point chính của repository, cung cấp thông tin cần thiết như:

- Project overview.
- Project purpose.
- Core features.
- User roles.
- Technology stack.
- High-level architecture.
- Repository structure.
- Prerequisites.
- Installation instructions.
- Database setup.
- Development instructions.
- Production build instructions.
- Testing instructions.
- Demo instructions.
- Documentation navigation.
- Team members.
- Known limitations when relevant.

Có thể bổ sung screenshots thực tế sau khi UI/UX đã được nâng cấp nếu chúng giúp người đọc hiểu sản phẩm nhanh hơn.

README phải ngắn gọn, chuyên nghiệp, chính xác và dễ sử dụng.

Không biến README thành bản sao của toàn bộ project documentation.

Sử dụng links đến các tài liệu chuyên biệt khi cần.

Không công khai secrets, credentials thật hoặc thông tin cá nhân không cần thiết.

## 27. Redundant Files & Workspace Cleanup

Rà soát và xác định:

- Temporary files.
- Unused experimental files.
- Abandoned prototypes.
- Duplicate assets.
- Obsolete generated files.
- Unnecessary caches.
- Redundant documentation.
- Outdated build outputs.
- Debug artifacts.
- Unnecessary local backups.
- Dependencies thực sự không còn được sử dụng.
- Files được tạo ra trong quá trình AI Agent làm việc nhưng không còn giá trị.

Chỉ xóa khi đã xác minh rằng file:

- Không còn được sử dụng.
- Không thuộc submission requirements.
- Không được yêu cầu bởi rubric.
- Không phải historical evidence.
- Không được CI, build scripts hoặc verification scripts sử dụng.
- Không cần thiết cho reproducibility.
- Không chứa công việc chưa commit của tôi.
- Không cần thiết cho việc tiếp tục dự án.

Không xóa một file chỉ vì nó là file cũ.

File thuộc PA#2–PA#5 có thể là bằng chứng quan trọng ngay cả khi không còn được runtime sử dụng.

Không xóa các submission ZIP, historical screenshots, AI logs, verification evidence hoặc immutable release artifacts được yêu cầu giữ lại.

Không xóa database, environment configuration, credentials hoặc dữ liệu local của tôi.

Không sử dụng các lệnh cleanup mang tính phá hủy hàng loạt như `git clean -fdx`, `git reset --hard` hoặc các lệnh tương đương.

Nếu không thể xác minh một file có an toàn để xóa hay không, giữ nguyên file và báo cáo lý do.

## 28. Reference & Dependency Integrity

Đây là yêu cầu bắt buộc.

Sau mỗi lần di chuyển, đổi tên hoặc xóa file/folder, phải rà soát và cập nhật tất cả references liên quan, bao gồm:

- JavaScript imports.
- CSS imports.
- Asset references.
- HTML references.
- Relative paths.
- Absolute paths.
- Module resolution.
- Route definitions.
- Vite configuration.
- Node.js scripts.
- Package scripts.
- Database initialization.
- Test discovery.
- Test fixtures.
- Verification scripts.
- CI/CD workflows.
- Docker configurations if present.
- Environment configurations.
- Markdown links.
- Documentation references.
- GitHub links.
- Agent instructions.
- Packaging scripts.
- Submission instructions.
- AI workflow evidence references.
- .gitignore.
- .gitattributes.

Đặc biệt kiểm tra:

- Case-sensitive file paths trên Linux CI.
- Windows path compatibility.
- Relative path resolution khi chạy từ working directories khác nhau.
- Clean clone reproducibility.
- Các file được tooling tìm kiếm tại fixed paths.
- Các references dạng file:line trong evidence.

Không được làm hỏng các external references hoặc historical references không thể cập nhật.

Nếu một đường dẫn cũ cần được bảo toàn vì rubric hoặc evidence, ưu tiên giữ nguyên file thay vì thực hiện một migration không cần thiết.

Không sửa historical evidence để làm như thể cấu trúc mới đã tồn tại từ trước.

## 29. Git History & Safe Migration

Thực hiện restructuring theo hướng có thể review và rollback.

Khi phù hợp:

- Sử dụng `git mv` để ghi nhận việc di chuyển hoặc đổi tên file.
- Tách structural changes khỏi functional changes.
- Tách repository cleanup khỏi UI/UX changes khi việc đó giúp review dễ dàng hơn.
- Tránh trộn unrelated changes vào cùng một commit.
- Giữ nguyên historical commit history.
- Không rewrite history.
- Không force push.
- Không thay đổi immutable Git tag `final`.
- Không tự ý merge vào main.

Tuân thủ ownership boundaries và workflow hiện hành.

Nếu việc di chuyển ảnh hưởng đến modules hoặc tài liệu thuộc trách nhiệm của thành viên khác, không vượt quyền đã được cấp.

Không thay đổi các historical artifacts đã được đánh dấu immutable.

Ưu tiên thực hiện restructuring cần thiết trước hoặc trong giai đoạn nền tảng của UI/UX redesign để tránh phải sửa cùng một hệ thống đường dẫn nhiều lần.

Tuy nhiên, nếu quá trình UI/UX redesign đã tiến triển, hãy chọn thời điểm restructuring ít gây xung đột và rework nhất.

## 30. Verification After Restructuring

Sau khi sắp xếp lại repository, không chỉ kiểm tra việc các file đã nằm đúng thư mục.

Phải xác minh cấu trúc mới hoạt động thực tế.

Thực hiện các checks phù hợp:

- Broken import detection.
- Broken Markdown link detection.
- Broken asset reference detection.
- Configuration validation.
- Package script validation.
- Frontend production build.
- Backend startup.
- Database setup and seed in an isolated test environment.
- Existing frontend tests.
- Existing backend tests.
- API contract verification.
- Existing rubric verification.
- CI workflow path verification.
- Full recruitment main-flow smoke test.
- Git diff and rename review.
- Secret and sensitive-file review.
- Submission artifact compatibility.
- Clean-clone or isolated clean-workspace reproducibility where practical.

Đối chiếu trạng thái trước và sau restructuring.

Giải thích mọi thay đổi đáng kể về:

- Test counts.
- Build outputs.
- Dependency changes.
- File paths.
- Verification paths.
- Submission packaging.

Không giảm hoặc làm suy yếu verification gates chỉ để cấu trúc mới hoạt động.

Không tuyên bố CI đã pass trên GitHub nếu mới chỉ chạy kiểm tra tương đương ở local.

## 31. Final Repository Quality Review

Đánh giá cấu trúc cuối cùng bằng góc nhìn của:

- Senior Software Engineer.
- Software Architect.
- Maintainer.
- Developer mới tham gia dự án.
- Giảng viên đang đánh giá repository.
- AI Agent tiếp tục phát triển dự án trong tương lai.

Repository cuối cùng phải:

- Có root directory gọn gàng hợp lý.
- Có cấu trúc dễ hiểu.
- Có naming conventions nhất quán.
- Có documentation dễ tìm.
- Có source code được tổ chức hợp lý.
- Không chứa các file dư thừa đã được xác minh.
- Không có references bị hỏng do restructuring.
- Không có duplicate sources of truth không cần thiết.
- Không có unnecessary architectural complexity.
- Có khả năng build, run, test và demo ổn định.
- Bảo toàn toàn bộ lịch sử, evidence và yêu cầu PA#6.

Không chạy theo mục tiêu giảm số lượng file, giảm số lượng folder hoặc làm cây thư mục trông đẹp một cách máy móc.

Chỉ thực hiện những thay đổi có giá trị thực tế.

## 32. Additional Final Deliverables

Bổ sung các nội dung sau vào final report của nhiệm vụ UI/UX:

### H. Repository Structure

- Cấu trúc repository trước khi thay đổi.
- Cấu trúc repository sau khi thay đổi.
- Các thay đổi đáng kể.
- Lý do lựa chọn cấu trúc cuối cùng.

### I. File Migration & Cleanup Summary

- Các file/folder đã di chuyển.
- Các file/folder đã đổi tên.
- Các file/folder đã xóa.
- Các file/folder được giữ lại vì historical evidence hoặc grading requirements.
- Các dependencies đã loại bỏ nếu có.
- Các references quan trọng đã cập nhật.
- Những trường hợp không thể restructuring an toàn và lý do.

### J. Repository Integrity Verification

- Build results.
- Test results.
- Reference integrity.
- CI compatibility.
- Runtime verification.
- Reproducibility verification.
- Rubric compatibility.
- Git status.
- Remaining issues.

## 33. Execution

Tích hợp toàn bộ yêu cầu bổ sung này vào kế hoạch và quá trình thực thi hiện tại.

Nếu đã bắt đầu làm UI/UX, không được vứt bỏ những công việc hợp lệ đã hoàn thành.

Điều chỉnh kế hoạch dựa trên trạng thái thực tế của workspace.

Thực hiện trực tiếp các thay đổi an toàn, có giá trị và nằm trong phạm vi được phép.

Không chỉ gửi tôi một cây thư mục đề xuất.

Mục tiêu cuối cùng là ClubFlow không chỉ đẹp và chuyên nghiệp ở giao diện người dùng, mà còn có chất lượng tương xứng ở source code organization, repository structure, documentation, developer experience và maintainability.

Không làm đẹp bên ngoài bằng cách hy sinh tính đúng đắn hoặc chất lượng kỹ thuật bên trong.
~~~~

</details>


<a id="pa6-huy-ui-independent-review-2026-12-18"></a>
<details>
<summary>18 December 2026 · Huy’s request for independent UI/UX, source code, repository organization, legacy-check and final quality gate review on feat/ui-ux-redesign</summary>

~~~~text
# CLUBFLOW — INDEPENDENT REVIEW & FINAL QUALITY GATE

## 1. Mission

Hãy thực hiện một đợt independent review đối với phiên bản ClubFlow vừa được nâng cấp UI/UX và tổ chức lại repository.

Đóng vai trò Senior Product Designer, Senior Frontend Engineer, Software Architect và QA Reviewer độc lập.

Không mặc định rằng kết quả triển khai trước đó đã chính xác hoặc đạt chất lượng cao chỉ vì các báo cáo và tests có kết quả tích cực.

Đánh giá bằng source code, Git diff, ứng dụng thực tế và bằng chứng kiểm thử.

## 2. Project State

Repository:

https://github.com/ThaiQuangHuy2906/clubflow

Local workspace:

D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow

Trạng thái được agent trước báo cáo:

- Baseline: a5204f55df578639bad95d007873e90370914979
- Review branch: feat/ui-ux-redesign
- Review HEAD: dee9ba3deaf35d1c6e3f6a26d4983870e427c860
- 7 commits trên baseline
- Working tree sạch
- origin/main: a5204f55
- Local main: 0db4695f
- Immutable tag final: 576fe5a6

Xác minh lại toàn bộ thông tin với trạng thái thực tế.

Đọc AGENTS.md và các tài liệu hiện hành trước khi thực hiện.

## 3. Scope & Constraints

Giữ nguyên toàn bộ các constraints của nhiệm vụ redesign và repository restructuring trước đó.

Đặc biệt bảo toàn:

- F1–F11.
- R1–R8.
- S1–S5.
- Product Owner Decisions.
- API contracts.
- Database schema và dữ liệu.
- Security và authorization.
- PA#6 rubric và demo flow.
- Historical evidence.
- Immutable Git tag final.
- Công việc và ownership của các thành viên.

Không thực hiện lại toàn bộ redesign.

Không thêm tính năng nghiệp vụ.

Không refactor những phần đang hoạt động tốt.

Không tạo thêm tài liệu hoặc evidence dư thừa.

Tập trung vào các vấn đề có giá trị thực tế.

## 4. Independent Visual & UX Review

Khởi chạy ứng dụng thực tế với Express, PostgreSQL và frontend production build.

Sử dụng database kiểm thử độc lập.

Không chạy seed/reset trên database chứa dữ liệu cần bảo toàn.

Trực tiếp trải nghiệm và kiểm tra tất cả các màn hình của Visitor, Applicant, Executive và Interviewer.

Đánh giá nghiêm khắc:

- Visual hierarchy.
- Layout and composition.
- Typography.
- Color harmony.
- Alignment.
- Spacing.
- Visual rhythm.
- Information density.
- Brand identity.
- Component consistency.
- Navigation.
- Discoverability.
- Interaction feedback.
- Error prevention and recovery.
- Empty/loading/error states.
- Accessibility.
- Responsiveness.
- Perceived product quality.
- Professional appearance.
- Portfolio readiness.
- Presentation readiness.

Đặc biệt rà soát:

- Generic AI-generated UI patterns.
- Các khu vực thiếu điểm nhấn thị giác.
- Giao diện quá phẳng hoặc đơn điệu.
- Các bố cục có nhiều khoảng trắng không cần thiết.
- Các màn hình quá dày đặc thông tin.
- Các thành phần thiếu tính nhất quán.
- Typography hierarchy chưa rõ.
- Các actions cạnh tranh thị giác.
- Các interaction states bị bỏ sót.
- Các vấn đề chỉ xuất hiện với dữ liệu dài.
- Các vấn đề khi chia sẻ màn hình qua Google Meet.

Không tự đặt thêm yêu cầu thẩm mỹ tùy tiện.

Giữ lại những quyết định thiết kế tốt của phiên bản hiện tại.

Chỉ thực hiện cải tiến khi có lý do và lợi ích rõ ràng.

## 5. Independent Source Code Review

Review toàn bộ diff từ baseline a5204f55 đến HEAD hiện tại.

Tập trung vào:

- Correctness.
- Maintainability.
- Code organization.
- Component responsibilities.
- Shared CSS architecture.
- Design token consistency.
- Duplicate code.
- CSS specificity conflicts.
- Unused code and assets.
- Unnecessary complexity.
- Frontend performance.
- State synchronization.
- Stale state.
- Race conditions.
- Request handling.
- Error handling.
- Accessibility semantics.
- Authorization-sensitive UI.
- Data privacy.

Đặc biệt review kỹ:

- Custom PDF dropzone:
  keyboard, native file picker, drag-and-drop,
  cancellation, invalid file, selected file,
  duplicate submission và error recovery.

- StatusBadge và semantic status mapping.

- Campaign status synchronization.

- campaignDraft.reload() sau schedule confirmation:
  request failures, stale responses và trạng thái UI.

- Review drawer:
  keyboard focus, scrolling, close behavior,
  filter/pagination preservation và private notes.

- Schedule conflict resolution và confirmation.

- Long forms, responsive tables và read-only states.

Không làm suy yếu validation hoặc security để đơn giản hóa UI.

## 6. Repository Organization Review

Đánh giá kết quả restructuring trước đó.

Xác minh:

- README.md chính xác và có thể sử dụng.
- Design system documentation đồng bộ implementation.
- Naming conventions hợp lý.
- File/folder responsibilities rõ ràng.
- Không có redundant files hoặc unused assets đáng kể.
- Không có broken references.
- Không có duplicate sources of truth.
- Không có dependency không cần thiết.
- Không có local paths hoặc secrets trong tracked files.

Đánh giá kích thước và giá trị thực tế của 23 PNG trong docs/presentation-assets/.

Giữ các ảnh có giá trị cho presentation hoặc README.

Không xóa historical screenshots và evidence.

Chỉ tổ chức lại các file nếu có thể thực hiện an toàn và thực sự cải thiện maintainability.

Không di chuyển tài liệu root chỉ để làm cây thư mục đẹp hơn nếu chúng còn liên quan đến rubric, CI hoặc historical evidence.

## 7. Resolve Verification Gaps

### 7.1. Legacy Playwright Failures

Hai scripts được báo cáo FAILED:

- client/src/features/campaign/checks/verify_role_navigation.py
- client/src/features/campaign/checks/verify_campaign_editor.py

Xác minh bằng isolated Git worktree hoặc môi trường độc lập:

1. Chạy trên baseline a5204f55.
2. Chạy trên HEAD hiện tại.
3. So sánh failure messages và failure conditions.
4. Xác định root cause.
5. Phân biệt pre-existing failure, obsolete test
   expectation và redesign regression.

Nếu là regression thực sự, sửa root cause và kiểm thử lại.

Nếu là historical test không còn phản ánh
requirements hiện hành, giữ nguyên historical
evidence và cung cấp verification thay thế phù hợp
khi cần.

Không sửa test chỉ để làm cho nó PASS.

Không bỏ qua một failure khi chưa xác minh.

### 7.2. Current Verification

Chạy các checks cần thiết theo repository:

- Frontend production build.
- Client and mock tests.
- Server tests.
- Format and lint.
- API contract verification.
- R1–R8 và S1–S5.
- Relevant responsive checks.
- Relevant accessibility checks.
- Complete real-backend main flow.
- Relevant negative paths.
- Reference integrity.
- Sensitive data checks.

Không cần lặp lại các tác vụ tốn tài nguyên không
mang lại thêm giá trị.

Không tuyên bố đạt WCAG AA hoàn toàn nếu chưa có
đầy đủ bằng chứng.

### 7.3. CI & Docker

Kiểm tra khả năng chạy Docker marking tại local.

Có thể sử dụng Docker hoặc thiết lập công cụ cần thiết
nếu môi trường cho phép, việc cài đặt thực sự cần thiết
và không gây ảnh hưởng ngoài phạm vi.

Nếu GitHub Actions có thể chạy đầy đủ Linux marking,
không bắt buộc cài Docker Desktop chỉ vì mục tiêu này.

Phân biệt rõ local verification và actual GitHub CI.

Không tuyên bố CI đã pass khi chưa chạy trên GitHub.

## 8. Git Integrity

Kiểm tra:

- git status.
- Current HEAD.
- Remote branches.
- Local main ancestry.
- origin/main.
- Immutable tag final.
- Uncommitted changes.
- Diff scope.
- Commit history.

Local main được báo cáo đang lệch origin/main.

Xác minh nguyên nhân.

Chỉ fast-forward local main nếu xác minh không có
divergence, không mất commits hoặc dữ liệu và
không ảnh hưởng công việc đang triển khai.

Nếu không thể fast-forward an toàn, giữ nguyên và
báo cáo.

Không sử dụng reset --hard, force push, rewrite
history hoặc destructive cleanup.

Không merge vào main.

Không tự ý thay đổi immutable tag final.

## 9. Presentation Asset Finalization

Sau khi hoàn thành các cải tiến có căn cứ:

- Rebuild production artifacts.
- Chụp lại các màn hình đã thay đổi.
- Kiểm tra toàn bộ screenshots có phản ánh đúng
  phiên bản cuối cùng.
- Cập nhật contact sheets khi cần.
- Đảm bảo dữ liệu minh họa không chứa thông tin
  cá nhân thật hoặc secrets.
- Không sử dụng fabricated screenshots.

Cung cấp trực tiếp trong final report hoặc dưới
dạng attachment có thể xem được:

1. before-after-overview.png.
2. visual-overview-contact-sheet.png.
3. Public campaign desktop và mobile.
4. Executive campaign editor.
5. Application review và review drawer.
6. Schedule conflict.
7. Confirmed schedule.
8. Interviewer assessment.
9. Applicant results and notifications.

Không chỉ báo cáo rằng ảnh đã được tạo.

Tôi cần trực tiếp xem được kết quả thiết kế để
nghiệm thu UI/UX.

Chưa thực hiện thiết kế Final Project Slides.

## 10. Review & Remediation Policy

Phân loại findings:

- P0: Critical.
- P1: High.
- P2: Medium.
- P3: Low.
- Suggestion: Optional improvement.

Mỗi finding cần có:

- Evidence.
- Root cause.
- Impact.
- Recommended fix.
- Actual remediation nếu đã sửa.
- Verification result.

Sửa các findings thực sự cần thiết trong phạm vi.

Không tạo findings giả hoặc ép buộc phải tìm ra
một số lượng lỗi nhất định.

Không tiếp tục redesign vô hạn.

Dừng khi các vấn đề đáng kể đã được xử lý và
lợi ích của việc cải tiến tiếp không còn tương xứng.

Nếu phát hiện vấn đề ngoài phạm vi, báo cáo riêng.

## 11. Documentation & Cleanup

Đồng bộ các tài liệu thực sự bị ảnh hưởng.

Ghi lại AI workflow evidence trung thực theo
quy định của repository.

Không bịa human approval.

Không làm thay đổi historical records.

Dọn các temporary files, experimental artifacts
và scratch resources không cần thiết do nhiệm vụ
này tạo ra.

Không xóa evidence hoặc dữ liệu có giá trị.

Giữ working tree sạch sau khi hoàn thành các
commits hợp lệ.

## 12. Final Report

Cung cấp:

A. Independent review verdict.

B. Findings và mức độ nghiêm trọng.

C. Các cải tiến thực tế đã thực hiện.

D. Before/After screenshots và contact sheets
   có thể xem trực tiếp.

E. Kết quả kiểm thử thực tế.

F. Kết quả đối chiếu hai legacy Playwright failures.

G. Repository integrity.

H. Remaining limitations và blockers.

I. PA#6 impact.

J. Current branch, HEAD, commit history và Git status.

K. Merge readiness.

L. Đề xuất bước tiếp theo, chỉ những việc thực sự
   cần thiết.

Không tự ý push hoặc merge trước khi tôi phê duyệt.

Không bắt đầu làm Slide.

Bắt đầu thực hiện trực tiếp, không chỉ lập kế hoạch.
~~~~

</details>


<a id="pa6-huy-ui-prepush-draft-pr-2026-12-18"></a>
<details>
<summary>18 December 2026 · Huy’s authorization for pre-push privacy/security gate, pushing feat/ui-ux-redesign, opening Draft PR into main, and monitoring GitHub Actions CI</summary>

~~~~text
# CLUBFLOW — PRE-PUSH QUALITY GATE & DRAFT PR

## 1. Objective

Tôi cho phép thực hiện pre-push verification, push nhánh feat/ui-ux-redesign lên GitHub và mở Draft Pull Request vào main sau khi các điều kiện an toàn bên dưới được đáp ứng.

Mục tiêu là đưa phiên bản ClubFlow đã nâng cấp UI/UX và hoàn thành independent review vào quy trình tích hợp chính thức, chạy GitHub Actions CI và chuẩn bị cho cross-owner review.

Đây không phải một đợt redesign hoặc hardening mới.

Không tự ý merge vào main.

## 2. Current Project State

Repository:

https://github.com/ThaiQuangHuy2906/clubflow

Expected state:

- Branch: feat/ui-ux-redesign
- Review HEAD: df46e6f1f32ebccb81f0fab9d4e9bcda4c776fab
- Baseline: a5204f55df578639bad95d007873e90370914979
- Immutable tag final: 576fe5a61d5df8f41153e597cebecbce79ad5ce0
- 11 commits trên baseline.
- Working tree sạch.
- Independent review đã xử lý 10/10 findings.

Xác minh lại trạng thái thực tế trước khi thao tác.

Đọc AGENTS.md và các quy định PA#6 hiện hành.

## 3. Scope Control

Không thực hiện thêm redesign, refactoring hoặc repository restructuring nếu không phát hiện blocker thực sự.

Không thay đổi:

- Business logic.
- Backend.
- Database schema.
- API contract.
- Test assertions.
- Product Owner Decisions.
- Historical evidence.
- Immutable tag final.
- Historical submission artifacts.

Không tạo thêm tài liệu không cần thiết.

## 4. Pre-push Privacy & Security Review

Repository ClubFlow là public.

Trước khi push, kiểm tra toàn bộ diff và các commit mới từ baseline đến HEAD, bao gồm nội dung đã xuất hiện trong lịch sử commit chứ không chỉ working tree hiện tại.

Đặc biệt rà soát:

- brief.md.
- AI-LOG.md.
- docs/ai-prompts/.
- docs/ai-logs/.
- README.md.
- docs/presentation-assets/.
- Generated artifacts.
- Các file mới hoặc đã thay đổi.

Kiểm tra việc vô tình đưa vào repository:

- Credentials.
- API keys.
- JWT secrets.
- Environment secrets.
- Private database configuration.
- Real personal data.
- Windows usernames.
- Absolute local filesystem paths.
- Private directory names.
- AI Agent scratch paths.
- Unnecessary machine-specific information.

Phân biệt thông tin thực sự nhạy cảm với synthetic demo data và thông tin được yêu cầu bởi rubric.

Đối với prompt logs có chứa đường dẫn local, xác minh quy định chính thức về verbatim prompt logging trước khi đề xuất cách xử lý.

Không bịa, xóa hoặc sửa historical AI workflow evidence theo cách làm sai lệch lịch sử.

Không tự ý rewrite Git history.

Nếu phát hiện dữ liệu không phù hợp để công khai và việc xử lý yêu cầu rewrite local commits hoặc thay đổi evidence, báo cáo blocker cùng phương án xử lý an toàn trước khi push.

Không push dữ liệu nhạy cảm rồi mới xử lý sau.

## 5. Final Pre-push Verification

Xác minh:

- Working tree sạch.
- HEAD và baseline đúng.
- Commit ancestry đúng.
- origin/main hiện tại.
- Local main hiện tại.
- Immutable tag final tại local và remote.
- Không có unrelated changes.
- Production artifacts đồng bộ source code.
- Không có regression chưa xử lý đã biết.
- Hai legacy Playwright failures đã được phân loại và có verification thay thế phù hợp.
- Presentation assets phản ánh đúng production build cuối cùng.

Tận dụng các verification results vừa hoàn thành nếu chúng vẫn còn hợp lệ.

Không chạy lại toàn bộ local verification chỉ để lặp lại công việc đã có bằng chứng.

Nếu source code hoặc production artifacts thay đổi, chạy lại các checks bị ảnh hưởng.

## 6. Push & Draft Pull Request

Khi các pre-push gates được đáp ứng:

- Ghi nhận authorization này theo quy định AI workflow hiện hành.
- Push nhánh feat/ui-ux-redesign lên origin.
- Không force push.
- Không push trực tiếp vào main.
- Không thay đổi hoặc push lại tag final.
- Tạo Draft PR từ feat/ui-ux-redesign vào main.

PR description phải chuyên nghiệp, ngắn gọn nhưng đủ thông tin để Học và Phúc review.

Bao gồm:

- Objective.
- UI/UX improvements.
- Repository organization improvements.
- Independent review findings and remediations.
- Verification results.
- Before/After screenshots hoặc links phù hợp.
- Known limitations.
- PA#6 impact.
- Cross-owner changes.
- Remaining merge requirements.

Nêu rõ các frontend files thuộc ownership của Học và Phúc đã được thay đổi.

Không dùng các từ khóa auto-close GitHub issues.

Kiểm tra closingIssuesReferences rỗng.

Không tự ý đánh dấu Ready for Review hoặc merge.

## 7. GitHub Actions CI

Theo dõi GitHub Actions CI trên exact pushed PR head.

Xác minh đầy đủ:

- verify job.
- marking job.
- Linux Docker marking.
- Actual run status.
- Exact tested commit.
- GitHub Actions run URL.

Nếu CI thất bại:

- Phân tích root cause.
- Phân biệt infrastructure failure, pre-existing failure và redesign regression.
- Sửa các regression thực sự nằm trong phạm vi và quyền hạn hiện tại.
- Không sửa test expectations hoặc official marking scripts chỉ để CI pass.
- Không làm suy yếu verification gates.
- Xác minh lại trên exact new HEAD sau khi sửa.

Nếu vấn đề yêu cầu quyết định ngoài phạm vi, báo cáo blocker.

Không tuyên bố W2.1 đã hoàn tất cho phiên bản demo chỉ vì CI của Draft PR đã xanh.

W2.1 phải được xác minh lại trên đúng commit main thực tế được sử dụng cho submission/demo.

## 8. PA#6 Deliverable Readiness

Chuẩn bị checklist để nhóm có thể đồng bộ các deliverables sau khi PR được review và merge:

- Exact demo SHA.
- Post-merge main CI.
- SELF_ASSESSMENT_REPORT.pdf.
- Main-flow video.
- Final Project Slides.
- Team Google Form.
- Classroom submission.
- Demo rehearsal.
- Backup demo environment.

Đặc biệt, main-flow video và presentation screenshots phải phản ánh đúng phiên bản UI mới nếu nhóm quyết định sử dụng redesign cho PA#6.

Chưa thực hiện Final Project Slides trong nhiệm vụ này.

Không tự ý upload hoặc submit Classroom/Google Form.

Không ghi nhận sự đồng thuận của Học và Phúc nếu chưa có xác nhận thực tế.

## 9. Final Report

Báo cáo ngắn gọn, tập trung vào:

1. Pre-push privacy and security review result.
2. Final pushed branch and HEAD.
3. Draft PR number and URL.
4. GitHub Actions run URL.
5. verify job result.
6. marking job result.
7. Remaining blockers.
8. Cross-owner review requirements.
9. PA#6 deliverables cần cập nhật.
10. Xác nhận main và immutable tag final không bị thay đổi.
11. Git status.
12. Presentation asset paths.

Nếu cần thiết, đính kèm trực tiếp hai ảnh:

- before-after-overview.png.
- visual-overview-contact-sheet.png.

Không chỉ cung cấp Markdown trỏ tới absolute paths trên máy local.

Kết thúc nhiệm vụ khi Draft PR và các CI results đã sẵn sàng cho human review.

Không tự ý merge.

Không thực hiện thêm các vòng redesign hoặc hardening không cần thiết.

Bắt đầu thực hiện ngay.
~~~~

</details>


<a id="pa6-huy-pr55-merge-49"></a>
<details>
<summary>14 December 2026 · Huy’s Ready and merge approval for PR #55 (#49, appended at end to preserve earlier line anchors)</summary>

Recorded here so earlier line numbers stay untouched; sent on 14 December 2026 after PR #55 (`ca51c29`) passed GitHub Actions CI (`49279744122` / `49279783491`), producing merge commit `a5204f55df578639bad95d007873e90370914979`:

~~~~text
duyệt Ready và merge #55
~~~~

</details>


<a id="pa6-huy-pr56-merge-approval-2026-12-21"></a>
<details>
<summary>21 December 2026 · Huy’s status inquiry, confirmation of Học and Phúc’s group-message agreement on PR #56, and authorization to merge PR #56, re-export SELF_ASSESSMENT_REPORT.pdf, and finalize the 3-slide presentation (#49)</summary>

~~~~text
Giờ tôi cần làm gì? Trạng thái repo hiện tại, các issue, các PR,....?
~~~~

Sent after the assistant reported the repository, Milestone `#3`, Issue `#49` and Draft PR `#56` status and recommended confirming cross-owner agreement on PR `#56`:

~~~~text
Không cần review từ Học và Phúc đâu, Học và Phúc đã đồng ý ở trên message rồi.
~~~~

The final authorization message below was drafted by the assistant in its previous reply and pasted by Huy unchanged:

~~~~text
Tại repository `D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow`, Học và Phúc đã xác nhận đồng ý qua tin nhắn nhóm đối với toàn bộ thay đổi giao diện cross-owner trên PR #56 (`9 file` của Học trong `client/src/features/applications/` và `14 file` của Phúc trong `InterviewSetup*` + `client/src/features/scheduling/`). Tôi phê duyệt hoàn tất việc ghi log, chuyển PR #56 sang Ready for Review, merge exact-head vào `main`, xuất lại `SELF_ASSESSMENT_REPORT.pdf` và gỡ nhãn `Candidate` trên bộ slide 3 trang.

Ràng buộc bắt buộc:
- Tuyệt đối không dịch chuyển hay ghi đè `git tag final` (`576fe5a61d5df8f41153e597cebecbce79ad5ce0`), `.pa4-validation/`, `.pa5-validation/`, các tiền tố PA2–PA5 trong `AI-LOG.md` (dòng 1–611) và `brief.md` (dòng 1–3984), các phần PA3–PA5 trong `SELF_ASSESSMENT_REPORT.md`, hoặc file cá nhân của Học và Phúc (`docs/ai-{prompts,logs}/{hoc,phuc}.md`).
- Đảm bảo `closingIssuesReferences` của PR #56 rỗng để không tự đóng Issue `#49`.

Các bước cần thực hiện và kiểm chứng:
1. Trên nhánh `feat/ui-ux-redesign`, ghi nhận trung thực việc Học và Phúc đã đồng thuận qua tin nhắn nhóm (ghi rõ dựa trên thông báo của Huy, không mạo nhận là GitHub PR review), prompt `"duyệt Ready và merge #55"` ngày 14/12/2026 (nếu chưa có trong `brief.md`) và prompt phê duyệt hiện tại vào `brief.md`, `docs/ai-prompts/huy.md`, `docs/ai-logs/huy.md` (một commit) và `AI-LOG.md` (một commit tách riêng theo `AGENTS.md`). Push lên `origin/feat/ui-ux-redesign` và đợi GitHub Actions CI (`verify` + Ubuntu Docker `marking`) trên PR #56 chạy `SUCCESS`.
2. Cập nhật checklist mô tả PR #56 cho khớp thực tế (ghi nhận Học & Phúc đã đồng ý qua tin nhắn nhóm), chuyển PR #56 sang `Ready for Review`, kiểm tra lại `closingIssuesReferences` rỗng, rồi merge vào `main` bằng `--match-head-commit` đúng SHA vừa pass CI. Đồng bộ nhánh `main` ở local và theo dõi đến khi GitHub Actions run trên sự kiện `push` của `main` hoàn tất `SUCCESS` ở cả `verify` và `marking`.
3. Từ `SELF_ASSESSMENT_REPORT.md` trên `main` mới, xuất lại `.pa6-validation/huy/SELF_ASSESSMENT_REPORT.pdf` (chỉ phần PA#6 tiếng Anh, kèm dòng metadata ở trang 1 nêu chính xác SHA mới của `main` và URL GitHub Actions run xanh trên `main` cho mục `W2.1`), kiểm tra bảng biểu không lỗi bố cục, không chứa thông tin cá nhân ngoài MSSV/họ tên nhóm và báo cáo SHA-256 của file PDF mới.
4. Trong `.pa6-validation/huy/clubflow-presentation/` và trên nhánh độc lập `feat/pa6-presentation` (không merge vào `main`), cập nhật nhãn `Live UI Candidate` trên Slide 1 và dòng `Candidate: feat/ui-ux-redesign (9b67b7a, Draft PR #56 open; main a5204f5)` trên Slide 3 sang trạng thái bản chính thức gắn với SHA `main` mới, build lại bản web/offline HTML và xuất lại `24127044-24127177-24127505_slides.pdf` (3 trang 16:9), chạy `export-and-verify.py` đảm bảo 0 lỗi và 0 rò rỉ metadata, sau đó commit kèm AI log và push lên `origin/feat/pa6-presentation`, kiểm tra CI trên `feat/pa6-presentation` xanh và giữ workspace cuối cùng sạch ở nhánh `main`.
~~~~

</details>


<a id="pa6-hoc-pr57-review-fixes-2026-12-24"></a>
<details>
<summary>24 December 2026 · Học’s prompts for recovering five C7/C11 client fixes onto main in PR #57 (consolidated from docs/ai-prompts/hoc.md, #49)</summary>

Consolidated verbatim from [docs/ai-prompts/hoc.md](docs/ai-prompts/hoc.md#unmerged-review-fixes--24-december-2026) (`fix/hoc-applications-review`, PR `#57` merged into `main` at `a69a9a6b` on 25 December 2026).

Claude Code. The first message opened the review in the `pa3/hoc-applications` checkout. The second authorized moving the fixes to `fix/hoc-applications-review`, created from `main@f232c4e`:

~~~~text
Chào bạn, pull mới nhất từ repo này. Xem việc của Học còn sót gì không
~~~~

~~~~text
Chuyển sửa lỗi sang
~~~~

Approval to commit, push and open a Draft PR:

~~~~text
Mở Draft PR
~~~~

The fixes were first written with Codex on 26 November 2026, starting at `ecb1040838385de90c01818cef00abb1be536dae`, and were never committed. Request recorded in that working tree:

~~~~text
okay thực hiện chỉnh sửa đi
~~~~

</details>


<a id="pa6-huy-pr57-dist-rebuild-2026-12-26"></a>
<details>
<summary>26 December 2026 · Huy’s repo status & video checks and authorization to rebuild client/dist/, consolidate PR #57 logs, merge to main, and re-export both PA#6 PDFs (#49)</summary>

~~~~text
Cập nhật lại trạng thái trên repo đi. Học mới push lên gì ấy. Bạn xem thử đi.
~~~~

~~~~text
Ủa Học bảo tôi có link video trong đó rồi mà? Bạn xem lại thử đi.
~~~~

~~~~text
Ủa Học bảo có push video gì ấy
~~~~

~~~~text
Ủa mà bạn cập nhật bản main mới nhất cho tôi chưa
~~~~

~~~~text
https://drive.google.com/file/d/1Bl3zRX8iZfF4Ku_dFGmJ7rlqMbPYAfsl/view?fbclid=IwY2xjawWclItleHRuA2FlbQIxMABwZG9mBWJyaWQRMUxhQ2EyMzJub25IU2NXY2NzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEf24cSJyjjLaoA_RkK5O-0HyfGPqYxrBLAaIeLRz9pc1iep_jXzacscTzzFuQ_aem_KY0ylzKRnq_klrr9ahcKcg

Nè, link video nè
~~~~

The final authorization message below was drafted by the assistant in its previous reply and pasted by Huy unchanged:

~~~~text
Tại repository `D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow` (hiện `main` và `origin/main` ở `a69a9a6b245d16cc87a12fb028b76d1d9a7a21fe` sau PR #57 của Học; video chính thức `24127044-24127177-24127505_main-flow.mp4` dài 03:00 trên giao diện mới đã hoàn tất tại `https://drive.google.com/file/d/1Bl3zRX8iZfF4Ku_dFGmJ7rlqMbPYAfsl/view`, SHA-256 `883fd913934386b6be7ea10163d0c1e79d7e4d113e05984d83e084a5e6dc2a71`), tôi phê duyệt hoàn tất đợt rebuild `client/dist/`, tổng hợp log PR #57 vào `main` và đồng bộ lại 2 file PDF nộp bài PA#6.

Ràng buộc bắt buộc:
- Giữ nguyên tuyệt đối `git tag final` (`576fe5a61d5df8f41153e597cebecbce79ad5ce0`), `.pa4-validation/`, `.pa5-validation/`, tiền tố PA2–PA5 trong `AI-LOG.md` (dòng 1–611) và `brief.md` (dòng 1–3984), các phần PA3–PA5 trong `SELF_ASSESSMENT_REPORT.md`, toàn bộ `server/`, `docs/api/`, `mock/`, `checks/`, và file cá nhân của Học/Phúc (`docs/ai-{prompts,logs}/{hoc,phuc}.md`).
- PR mới dùng `Refs #49` và bắt buộc `closingIssuesReferences: []` để không tự đóng Issue `#49`.

Các bước cần thực hiện và kiểm chứng:
1. Chạy `git fetch origin --prune` xác nhận không có push mới nào ngoài `a69a9a6b`; từ `main@a69a9a6b`, tạo hoặc fast-forward nhánh `feat/pa6-huy`, chạy `(cd client && npm run build)` 2 lần xác nhận `client/dist/` tái lập byte-for-byte và đã chứa 5 bản sửa PR #57, rồi chạy `node checks/pa4-foundation.mjs`, `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs`, `(cd server && npm run format:check && npm run lint)`.
2. Tạo các commit tách biệt đúng quy ước `AGENTS.md`: (a) commit rebuild `client/dist/`; (b) commit tổng hợp mục PR #57 của Học (từ `docs/ai-{prompts,logs}/hoc.md`) và các prompt/log hiện tại của Huy vào `brief.md`, `docs/ai-prompts/huy.md`, `docs/ai-logs/huy.md`; (c) commit tách riêng cho `AI-LOG.md`.
3. Push lên `origin`, mở PR vào `main` (`Refs #49`, `closingIssuesReferences: []`), đợi GitHub Actions CI (`verify` + Ubuntu Docker `marking`) xanh, merge exact-head (`--match-head-commit`) vào `main`, đồng bộ local `main` và đợi CI `push` trên `main` xanh (`W2.1`).
4. Xuất lại `.pa6-validation/huy/SELF_ASSESSMENT_REPORT.pdf` với SHA `main` mới và URL CI xanh mới ở trang 1; cập nhật nhánh độc lập `feat/pa6-presentation` (không merge vào `main`) và `.pa6-validation/huy/clubflow-presentation/exports/24127044-24127177-24127505_slides.pdf` theo SHA `main` mới, chạy `export-and-verify.py` (`0` lỗi, `0` rò rỉ metadata), push `feat/pa6-presentation` chờ CI xanh, trả workspace sạch về `main`, và báo cáo SHA-256 của cả hai file PDF mới.
~~~~

</details>


<a id="pa6-huy-final-audit-remediation-2026-12-26"></a>
<details>
<summary>26 December 2026 · Huy’s submission link verification, strict deliverable audit, and authorization for final E2E, SELF_ASSESSMENT_REPORT.md / PA6_Todo.md sync, and stale-PDF cleanup (#49)</summary>

The first message below was pasted by Huy from the assistant's prepared pre-submission link-check prompt:

~~~~text
Kiểm tra read-only các liên kết nộp bài PA#6 của dự án ClubFlow trước khi bấm nộp chính thức để đảm bảo mọi tài liệu mở được ẩn danh không cần đăng nhập và khớp đúng tệp đã khóa.

Bối cảnh đã xác minh:
- Thư mục repository: D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow
- Nhánh main đã khóa tại SHA: f2622a4dbdade504c2735b9952d0b71b0cd91440
- GitHub Actions CI chính thức (W2.1): https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/51950447891
- SHA-256 chuẩn của SELF_ASSESSMENT_REPORT.pdf (.pa6-validation/huy/SELF_ASSESSMENT_REPORT.pdf): 477b3486025c2d11b42298da1463e9916ae389b7bbdeed676a3321006668f93b
- SHA-256 chuẩn của 24127044-24127177-24127505_slides.pdf (.pa6-validation/huy/clubflow-presentation/exports/24127044-24127177-24127505_slides.pdf): f4dd5d0c86270cd0608e9ae325f32e6996b2a9cd9a306bb25948b077417ecdb5
- SHA-256 chuẩn của video luồng chính 24127044-24127177-24127505_main-flow.mp4: 883fd913934386b6be7ea10163d0c1e79d7e4d113e05984d83e084a5e6dc2a71

Các liên kết cần kiểm tra (điền trước khi chạy):
- Link Google Drive SELF_ASSESSMENT_REPORT.pdf: <DAN_LINK_DRIVE_PDF_MOI>
- Link video nộp (Google Drive hoặc YouTube Unlisted): <DAN_LINK_VIDEO_NOP>

Yêu cầu và ràng buộc:
- Chỉ chạy kiểm tra đọc (read-only), tuyệt đối không sửa file, không tạo commit mới, không push và không thay đổi nhánh hay tag trong repository.
- Xác nhận repository vẫn sạch trên main tại f2622a4dbdade504c2735b9952d0b71b0cd91440 và tag final vẫn tại 576fe5a61d5df8f41153e597cebecbce79ad5ce0.
- Tải ẩn danh (không dùng cookie/token đăng nhập) từng link Google Drive vào thư mục tạm, đối chiếu SHA-256 với bảng chuẩn ở trên rồi xóa ngay tệp tạm; nếu có link YouTube Unlisted, kiểm tra khả năng truy cập công khai và thời lượng xấp xỉ 03:00.
- Báo cáo gọn bảng đạt/không đạt cho từng liên kết và nêu rõ điểm cần sửa nếu có.
~~~~

~~~~text
Bạn cập nhật cho tôi đi
~~~~

~~~~text
@[SELF_ASSESSMENT_REPORT.pdf](https://drive.google.com/file/d/1tCJoQUM9q2OxBC68EJ2rmxLDxjungWKn/view?usp=drivesdk)
~~~~

~~~~text
Cập nhật mới nhất các file cần thiết chưa? Rà soát kĩ càng, khắc khe, kĩ tính, khó tính vào nhé.
~~~~

The final authorization message below was drafted by the assistant in its strict-audit reply and pasted by Huy unchanged:

~~~~text
Tại repository D:\TAI_LIEU_HCMUS_K24\Năm 3 - Kì 1\Phát triển ứng dụng web\TeamWork\PA2-PA6\clubflow (hiện main ở f2622a4dbdade504c2735b9952d0b71b0cd91440), tôi phê duyệt thực hiện 1 đợt hoàn thiện cuối duy nhất trước khi nộp bài PA#6 để xử lý toàn bộ 4 phát hiện rà soát khắt khe.

Ràng buộc bắt buộc:
- Giữ nguyên tuyệt đối git tag final (576fe5a61d5df8f41153e597cebecbce79ad5ce0), .pa4-validation/, .pa5-validation/, tiền tố PA2–PA5 trong AI-LOG.md (dòng 1–611) và brief.md (dòng 1–3984), các phần PA3–PA5 trong SELF_ASSESSMENT_REPORT.md, toàn bộ server/, client/src/, client/dist/, docs/api/, mock/, checks/pa4-*, và file cá nhân của Học/Phúc (docs/ai-{prompts,logs}/{hoc,phuc}.md).
- Giữ nguyên điểm tự đánh giá 100 / 100 và tỷ lệ chia 33.33 / 33.34 / 33.33 do 3 thành viên đã thống nhất (chỉ cập nhật phần văn bản bằng chứng, trạng thái và liên kết).
- PR cuối dùng Refs #49 và bắt buộc closingIssuesReferences: [] để không tự đóng Issue #49.

Các bước cần thực hiện và kiểm chứng:
1. Chạy kiểm thử trình duyệt thật (Playwright/Chrome) trên bản build thực tế hiện tại (server Express :3001 + PostgreSQL 17 sạch + client/dist/ qua vite preview :4173) đi trọn luồng chính C1–C11 và xác nhận trực tiếp 5 điểm sửa của PR #57 trên ReviewPage/ReviewDetail/ResultsPage không phát sinh lỗi console/page error, rồi dọn sạch database/thư mục tạm sau khi ghi nhận kết quả.
2. Trên nhánh feat/pa6-huy từ main@f2622a4d, cập nhật phần PA#6 của SELF_ASSESSMENT_REPORT.md và PA6_Todo.md (và checks/pa6-huy-campaign-and-workflow.md nếu ghi thêm mục smoke E2E trên f2622a4d):
   - Gỡ chữ "Pending" ở tiêu đề cột bảng F1–F11; cập nhật Mục 1 và bảng F1–F11 phản ánh trung thực PR #56 (UI redesign), PR #57 (5 bản sửa C7/C11 của Học), PR #58 (rebuild client/dist/) và lượt kiểm thử trình duyệt thật vừa chạy (thay cho câu cũ "product code identical to a8185ed").
   - Cập nhật dòng W2.1 bỏ dẫn chiếu cũ 036c521 (ghi mốc CI xanh gần nhất trước commit hiện tại là f2622a4d / run 51950447891 và giữ nguyên nguyên tắc P16: SHA nộp bài cuối + URL CI xanh của nó được chèn ở trang 1 PDF sau khi push).
   - Sửa Mục 4 (What does not work yet) bỏ các câu cũ "PA6 integrated verification (#49) in progress ... remain before finalizing any claimed points" và danh sách "Pending #46–#49" đã hoàn thành, chỉ giữ lại đúng các giới hạn sản phẩm/kỹ thuật còn tồn tại và duy nhất hoạt động chưa diễn ra là tổng duyệt Meet / vấn đáp trước 29/12.
   - Đổi 7 liên kết ghim SHA cũ be291947 tới checks/pa6-phuc-demo-and-ci.md sang đường dẫn tương đối để khi xuất PDF toàn bộ 82 liên kết đều thống nhất SHA cuối.
3. Tạo các commit tách biệt đúng AGENTS.md (commit tài liệu/bằng chứng; commit prompt/log vào brief.md, docs/ai-prompts/huy.md, docs/ai-logs/huy.md; commit tách riêng AI-LOG.md), push feat/pa6-huy, mở PR vào main (Refs #49, closingIssuesReferences: []), đợi CI (verify + marking) xanh, merge exact-head vào main, đồng bộ local main và đợi CI push trên main xanh (W2.1).
4. Xuất lại .pa6-validation/huy/SELF_ASSESSMENT_REPORT.pdf (và sao chép vào .pa6-validation/final/) khớp SHA main mới + URL CI mới; đồng bộ dòng SHA trên Slide 3 trong .pa6-validation/huy/clubflow-presentation/ và nhánh độc lập feat/pa6-presentation (không merge vào main), chạy export-and-verify.py (0 lỗi, 0 rò rỉ), push feat/pa6-presentation chờ CI xanh, sao chép bản 24127044-24127177-24127505_slides.pdf chuẩn vào .pa6-validation/final/ và xóa 2 bản slide PDF cũ gây nhầm lẫn (.pa6-validation/huy/24127044-24127177-24127505_slides.pdf và .pa6-validation/huy/presentation/24127044-24127177-24127505_slides.pdf). Trả workspace sạch về main và báo cáo SHA cuối, URL CI mới và SHA-256 của 2 tệp PDF cuối.
~~~~

</details>
