# ClubFlow PA5 self-assessment

**Current milestone:** PA5 harness dossier and final build. **Total I claim:** pending verification. Huy will complete the six evidence-backed rows and calculate the total after the member handoffs and release checks. [PA5 criteria and acceptance](PA5_Todo.md#rubric-audit-at-the-pa4-handoff)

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
