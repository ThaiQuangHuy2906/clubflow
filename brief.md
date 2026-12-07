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
