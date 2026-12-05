# ClubFlow PA4 acceptance evidence

For the ClubFlow team and CSC13008 marker. Verified on 5 December 2026, Vietnam time.

## Integrated source and corrections

| Reviewed change | Integrated commit | Evidence |
|---|---|---|
| Shared route validation and demo CV retirement ([PR #34](https://github.com/ThaiQuangHuy2906/clubflow/pull/34)) | `7b62c48` | HTTP RED `c8b2f29` received 500 for invalid path encoding. HTTP RED `4eeaded` found three retired seed PDFs after a committed reset. Repairs `ca85e14` and `4ccdc53` passed both tests and 31 server tests on Node 22.23.5 and PostgreSQL 17.12. |
| Interview setup, scheduling and assessments ([PR #32](https://github.com/ThaiQuangHuy2906/clubflow/pull/32)) | `29c5cd9` | HTTP RED `d24301c` expected assignment refusal before query validation and got 400. Repair `395e516` returned 403 for the unassigned interviewer and retained the authorized 400 control. 26 scheduling tests passed. The combined CI tree passed 57 server tests. |
| Applications, CVs, screening and results ([PR #33](https://github.com/ThaiQuangHuy2906/clubflow/pull/33)) | `e424e99` | HTTP RED `93f476b` got 200 for a reset after a successful screening write. HTTP RED `4a6f89b` got 400 for allowed text with surrounding whitespace. Repairs `e9ece55` and `e2e82a3` made both tests pass. All nine application tests passed. |

The temporary GitHub integration candidate `696e092` and the feature merge `e424e99` have Git tree `9af3865120bbf8db7cc3b123a8eb3f9d1783bb2f`. [PR #35](https://github.com/ThaiQuangHuy2906/clubflow/pull/35) added tests, validation infrastructure and integration evidence.

### Final field validation review

| Contract check | Failing test commit | Repair | Observed before and after |
|---|---|---|---|
| Screening and result publication revisions | `8462dc2` | `e763e15` | An empty object reported `body`. A malformed revision with an extra key reported only the extra key. Both routes now return `400 VALIDATION` on `revision` and report the extra key when present. A valid revision publishes successfully. |
| Schedule preview, generation and save | `2f4044e` | `38ee005` | Malformed objects returned prerequisite conflicts. They now return `400 VALIDATION` with `revision` and each malformed window field. Well-formed inputs still receive `409 NO_SHORTLIST` or `409 SETUP_REQUIRED` where applicable. |
| Frozen availability interval | `ac6866a` | `9c06be1` | An offered interval of zero minutes returned `409 AVAILABILITY_LOCKED`. It now returns `400 VALIDATION` on `availabilityWindows.0.end`. A valid change to a frozen interval still receives the lock conflict. |

All three HTTP tests failed as expected against the production code from `60343b6` before the first repair, then passed unchanged on the repaired sources. ESLint initially flagged a Node standard global used in the new test. The test-only config declares `structuredClone` as read-only. Server formatting and lint then passed, and `npm test` passed **71 / 71** tests with zero skips on Node 22.23.5 and PostgreSQL 17.12.

## Contract checker

The supplied checker ran locally against real Express and PostgreSQL 17.12 with Node 22.23.5. Used `node <provided-checker> --repo . --base <local-api>`, then `--only <file>` for each file. Each invocation used a new PostgreSQL schema, a private upload directory, `APP_TODAY` at the documented starting instant and a new server process. The full run answered **119 / 119** with **27 / 27** indexed operations. Every invocation exited 0 with zero FAIL lines.

The full replay and the isolated walkthrough each printed seven informational notes. Four covered response bodies omitted from the examples, two PDFs and two CSV exports. The CV and export tests verified the actual bytes and contents. The remaining three covered message strings at walkthrough requests 698, 721 and 746. Two said “Choose” where the example says “Select” for `availabilityWindowIds`. The other said “Unexpected field.” for the account-derived `studentNumber`. All three returned 400 `VALIDATION` on the expected field. The previous zero-note summary came from a local counter that skipped the lowercase `note :` lines. The raw output and the corrected counter establish these counts. [Walkthrough](../docs/api/10-walkthrough.md#intake-and-screening)

| Fresh replay | Answered | Fresh replay | Answered |
|---|---:|---|---:|
| README.md | 3 / 3 | 06-interviews.md | 3 / 3 |
| 01-auth.md | 2 / 2 | 07-results.md | 3 / 3 |
| 02-campaign.md | 3 / 3 | 08-notifications.md | 2 / 2 |
| 03-setup.md | 3 / 3 | 09-demo.md | 3 / 3 |
| 04-applications.md | 6 / 6 | 10-walkthrough.md | 89 / 89 |
| 05-schedule.md | 2 / 2 | | |

## Linux marking profile and runtime rules

The [PR #35 Linux run](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398399156) used Node 22.23.5 and PostgreSQL 17.12. `npm ci --ignore-scripts`, formatting, lint and Vite build passed. That baseline ran **68 / 68** server tests and **14 / 14** client and mock regressions. The separate [marking harness](pa4-marking.sh) passed the same 68 server tests with a one-CPU, 1 GiB, 256-process container limit and an internal Docker network after install. Tests finished in approximately 60 seconds. A second, independently empty database passed two seed runs. The public campaign returned HTTP 200 within 489 ms in the startup probe. The first CI attempt could not mount a writable tmpfs under the read-only server bind because the destination did not exist. `15cd992` creates the mount point and includes the full read-only source tree so the seed can read its synthetic assets. The [initial failure](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397761722) is retained.

The [integrated tests](../server/test/integration/acceptance.test.js) exercise 25 protected operations with five invalid-session controls and one role or resource refusal per operation. The real HTTP lifecycle sets up screening, confirmation, byte-exact assigned CV access, assessment and concurrent idempotent release. It verifies the exact private marker across Applicant and Interviewer GETs before confirmation, after confirmation and after assessment. Per-rule commands are in [BACKEND.md](../BACKEND.md#rules-and-checks). Individual test fixtures start isolated schemas. The merged checkout history scan examined 582 text and 28 binary Git blobs across 30 refs for committed env files, literal signing keys, recognizable service tokens, private keys and bearer tokens. It reported zero candidates in that scan. Historical synthetic example credentials remain deliberately documented.

All **13 / 13** `node checks/pa4-rules.mjs <rule> <local-api>` commands in [BACKEND.md](../BACKEND.md#rules-and-checks) passed. Each used a fresh seed, server process and upload directory. The runner prepared business state through HTTP. S2 separately inspected history and started the server without its signing key. The earlier `node --test --test-name-pattern <rule-test> <file>` replay of 13 rule tests plus the list/export check produced 17 passing test executions with isolated fixtures.

## Rebuilt frontend and durability

On Windows, headless Chrome and Vite preview served the exact rebuilt `client/dist` through Express and a fresh PostgreSQL schema per journey. Both the direct seed and the creation-to-release journey exercised C1–C11 through the browser. Creation mode began with **Begin creation walkthrough**, saved and reloaded a draft, published a campaign, configured rooms, interviewers and windows, and submitted two new PDF applications. A narrow generation window showed the specific Unassigned reason. An overlap at 09:00–09:20 marked both rows. Saving the overlap produced a visible confirmation refusal, then a repaired schedule confirmed successfully. Both journeys exercised five role sign-ins, duplicate routing, separate screening releases, restricted CV access, assessment, independent final decisions and owner-only notices.

| Browser journey | Viewport checks at 360, 768 and 1280 px | API requests | External network requests | Page errors |
|---|---:|---:|---:|---:|
| Creation to release | 42 | 119 | 0 | 0 |
| Direct seed | 33 | 121 | 0 | 0 |

Same-key restart kept both notices, the locked schedule, business time, consumed creation eligibility, the recorded assessment and the exact downloadable PDF bytes. Signing-key rotation produced a visible 401 message and redirected to sign-in. Sign-out also removed access. A final explicit reseed in the direct journey restored reset eligibility.

The first browser harness expected a missing-record title for a known unassigned interview. The live API correctly returned `403 FORBIDDEN`. The check now asserts that response and the absence of the download control. Browser-internal PDF resources were also distinguished from network requests. These are verification harness corrections. Two existing Vite module-directive warnings were observed and the build completed.

## R7 deadline repair and recheck

The [new HTTP test](../server/test/integration/schedule-deadline.test.js) was committed on its own at `a521de2` from `main@b952532`. The exact-deadline control passed with HTTP 200 and a confirmed schedule. With a closing instant 0.4 microseconds later than the same server clock, `GET /api/campaign` reported open intake while `POST /api/schedule/confirmation` returned 200. The test expected 409 `CONFIRMATION_BLOCKED` with `fields.deadline` and unchanged state. PostgreSQL timestamps have microsecond resolution, and casting the published closing time to `timestamptz` rounded away the difference. [PostgreSQL 17 date/time types](https://www.postgresql.org/docs/17/datatype-datetime.html)

The [repair](../server/src/scheduling/confirmation.js) compares the original published timestamp with the stored clock using the same precise comparison as public intake. It reads both values inside the existing confirmation transaction. The unchanged test now confirms at the deadline and returns 409 with unchanged data before it.

On Windows with Node 22.23.5 and PostgreSQL 17.12, server formatting and lint passed. The focused confirmation, public-campaign and deadline run passed **11 / 11**. `npm test` passed **72 / 72** with zero skips in about 24 seconds. The unmodified checker passed **119 / 119** examples over **27 / 27** operations and all **11 / 11** isolated files with zero failures and the same seven notes in the full and walkthrough runs. All **13 / 13** BACKEND checks passed in separate fresh schemas and server processes. The [Linux marking run on `b952532`](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47457388792) passed both jobs.

Both browser journeys passed again against the repaired API using the three verified build artifacts from `b952532`. Creation covered 42 viewport observations and 119 API requests. Direct seed covered 33 and 121. Both reported zero external requests and zero page errors. Restart preserved the schedule, clock, creation eligibility, assessment, results and exact PDF bytes. Signing-key rotation showed the 401 message and redirected to sign-in.

## Test history and grading limits

Read 178 accessible commits through local branches, remote-tracking refs, reflogs, locally retained commits and 43 advertised GitHub refs. Examined 65 distinct executable test and check blobs. Of 35 baseline backend test files, 26 matched their first committed blobs and nine needed the original source loaded from Git. The nine originals on `b952532` produced 26 passes and one failure. With those originals loaded, the complete suite on the repaired code produced 70 passes and one failure. The R6 assertion was the sole failure in both runs. The historical source check used the existing test and seed infrastructure with the same PostgreSQL schema and synthetic seed data.

| Rule | Historical evidence | Rubric question |
|---|---|---|
| R6 | `83e23c4` expects a null window after removing setup while a saved draft still exists. On `b952532` the original five tests produced four passes and this failure. [The original contract](../docs/api/05-schedule.md#get-apischedule), already present at `7e4570e`, gives the saved window priority. `3b850f2` adjusted that one assertion and its comment before production. At both test checkpoints, two preview tests failed because the existing route ignored submitted assignments and returned incorrect conflict statuses or eligibility reasons. The other three tests received HTTP 404. After `28d405c` they passed 5 / 5, and the corrected blob is identical at `b952532`. [Contemporaneous correction log](../docs/ai-logs/phuc.md#pa4-6--r6-preview-save-read-and-csv-export) | Whether a documented correction to the expected result before production counts under criterion 7 when the literal first blob still fails and the contract already specified the correct behavior. |
| R3 | The contract commit `2373f9b` predates Express duplicate handling in `9b3b23a`. The isolated official walkthrough ran **88 / 89** on the unchanged PA3 mock. The duplicate returned 200 against the expected 409 with A01, and the next different-position submission returned 201. The original Express test in `4eee599` passed the duplicate assertions and failed on its interrupted-CV assertion. The test passed on `ba1b588` after the recovery fix. [Walkthrough examples](../docs/api/10-walkthrough.md#intake-and-screening) | Whether the pre-implementation HTTP mismatch in the contract checker on the historical mock counts for criteria 7 or 10. The tests-first criterion describes ID-first tests in the Express suite. |
| S1 | Bound SQL login already existed at `f593dbe`. The named HTTP test at `e5f2ccd` passed on its original application sources. The earlier `999836c` test proves the C2 sign-in contract, with no assertion for the S1 behavior. [Shared security tests](../server/test/foundation/shared-security.test.js) | Whether a separately verified later regression can earn tests-first or history credit when the initial implementation was already safe. |
| S3 | The protected demo route without permissive CORS was implemented at `d2d8d30`. The named HTTP test at `e5f2ccd` passed on its original application sources, including the successful protected control. `d1b74ba` tests authorization and the demo clock. [Foundation log](../docs/ai-logs/huy.md#router-mounts-and-fixtures) | The same criteria 7 and 10 interpretation as S1. |

The [self-assessment](../SELF_ASSESSMENT_REPORT.md) retains the three-point deduction under criteria 7 and 10. The checker replay on the mock and the runs of the historical JavaScript snapshots preserve the original contracts, test assertions and commit graph.
