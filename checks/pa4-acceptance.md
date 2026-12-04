# ClubFlow PA4 acceptance evidence

For the ClubFlow team and CSC13008 marker. Verified on 5 December 2026, Vietnam time.

## Integrated source and corrections

| Reviewed change | Integrated commit | Evidence |
|---|---|---|
| Shared route validation and demo CV retirement ([PR #34](https://github.com/ThaiQuangHuy2906/clubflow/pull/34)) | `7b62c48` | HTTP RED `c8b2f29` received 500 for invalid path encoding. HTTP RED `4eeaded` found three retired seed PDFs after a committed reset. Repairs `ca85e14` and `4ccdc53` passed both tests and 31 server tests on Node 22.23.5 and PostgreSQL 17.12. |
| Interview setup, scheduling and assessments ([PR #32](https://github.com/ThaiQuangHuy2906/clubflow/pull/32)) | `29c5cd9` | HTTP RED `d24301c` expected assignment refusal before query validation and got 400. Repair `395e516` returned 403 for the unassigned interviewer and retained the authorized 400 control. 26 scheduling tests passed. The combined CI tree passed 57 server tests. |
| Applications, CVs, screening and results ([PR #33](https://github.com/ThaiQuangHuy2906/clubflow/pull/33)) | `e424e99` | HTTP RED `93f476b` got 200 for a reset after a successful screening write. HTTP RED `4a6f89b` got 400 for allowed text with surrounding whitespace. Repairs `e9ece55` and `e2e82a3` made both tests pass. All nine application tests passed. |

The temporary GitHub integration candidate `696e092` and the final feature merge `e424e99` have Git tree `9af3865120bbf8db7cc3b123a8eb3f9d1783bb2f`. The follow-up PR adds tests, validation infrastructure and evidence without changing the verified API, seed, browser source or contracts. [PR #35](https://github.com/ThaiQuangHuy2906/clubflow/pull/35)

## Contract checker

The supplied checker ran locally against real Express and PostgreSQL 17.12 with Node 22.23.5. Used `node <provided-checker> --repo . --base <local-api>`, then `--only <file>` for each file. Each invocation used a new PostgreSQL schema, a private upload directory, `APP_TODAY` at the documented starting instant and a new server process. No example or assertion changed. The full run answered **119 / 119** with **27 / 27** indexed operations. Every invocation exited 0, with no FAIL or NOTE lines on Express. Binary bytes and CSV contents were checked separately through the CV and export tests.

| Fresh replay | Answered | Fresh replay | Answered |
|---|---:|---|---:|
| README.md | 3 / 3 | 06-interviews.md | 3 / 3 |
| 01-auth.md | 2 / 2 | 07-results.md | 3 / 3 |
| 02-campaign.md | 3 / 3 | 08-notifications.md | 2 / 2 |
| 03-setup.md | 3 / 3 | 09-demo.md | 3 / 3 |
| 04-applications.md | 6 / 6 | 10-walkthrough.md | 89 / 89 |
| 05-schedule.md | 2 / 2 | | |

## Linux marking profile and runtime rules

The [successful Linux PR run](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47398399156) used Node 22.23.5 and PostgreSQL 17.12. `npm ci --ignore-scripts`, formatting, lint and Vite build passed. CI executed **68 / 68** server HTTP tests and **14 / 14** client and mock regressions. The separate [marking harness](pa4-marking.sh) executed the same **68 / 68** server tests with a one-CPU, 1 GiB, 256-process container limit and an internal Docker network after install. Tests finished in approximately 60 seconds. A second, independently empty database passed two seed runs. The public campaign returned HTTP 200 within 489 ms in the startup probe. The first CI attempt could not mount a writable tmpfs under the read-only server bind because the destination did not exist. `15cd992` creates the mount point and includes the full read-only source tree so the seed can read its synthetic assets. The [initial failure](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397761722) is retained.

The [integrated tests](../server/test/integration/acceptance.test.js) exercise 25 protected operations with five invalid-session controls and one role or resource refusal per operation. The real HTTP lifecycle sets up screening, confirmation, byte-exact assigned CV access, assessment and concurrent idempotent release. It verifies the exact private marker across Applicant and Interviewer GETs before confirmation, after confirmation and after assessment. Per-rule commands are in [BACKEND.md](../BACKEND.md#rules-and-checks). Individual test fixtures start isolated schemas. The merged checkout history scan examined 582 text and 28 binary Git blobs across 30 refs for committed env files, literal signing keys, recognizable service tokens, private keys and bearer tokens. It reported zero candidates in that scan. Historical synthetic example credentials remain deliberately documented.

## Rebuilt frontend and durability

On Windows, a fresh PostgreSQL schema, the real Express server and Vite preview served the exact rebuilt `client/dist`. Headless Chrome exercised C1–C11 via actual browser controls. Checks covered five role sign-ins, saved and published campaign, frozen setup and duration, duplicate routing, renamed PDF submission, ownership, screening release, generated schedule, deadline refusal and locked confirmation, assigned CV byte equality, assessment timing, separate decisions and owner-only notices. Each screen had one main heading and fit the viewport at 360, 768 and 1280 px, for 33 viewport checks. The browser observed 119 API requests, zero external network requests and zero page errors. Sign-out removed access, same-key restart retained release and schedule lock, and a signing-key restart produced a sign-in redirect with the 401 message. An explicit reseed restored the browser creation reset. The remaining creation-to-release sequence was exercised with the official API walkthrough.

The first browser harness expected a missing-record title for a known unassigned interview. The live API correctly returned `403 FORBIDDEN`. The check now asserts that response and the absence of the download control. Browser-internal PDF resources were also distinguished from network requests. These are verification harness corrections. Two existing Vite module-directive warnings were observed and the build completed.

## Test history and grading limits

Compared all 32 test source files to their first Git versions. 23 files are byte-identical. Replayed the nine earlier source versions in-memory on the final runtime while preserving the current checkout. 26 of the 27 tests in those files passed. The one current-code failure using the original R6 file at `83e23c4` expected `window: null` after setup deletion despite an existing saved draft. The [pre-existing contract](../docs/api/05-schedule.md#get-apischedule) explicitly gives the saved draft window priority. The separate `3b850f2` test correction predates the implementation and remains visible. This exception affects original-test grading. No historical test was rewritten for the final replay.

The original R3/S5 combined test at `4eee599` failed at file reconciliation. Duplicate behavior was already present when that test was added. Phúc recorded proceeding with implementation before Huy reviewed the RED test. His R5 push verified the intended RED and the later task history remains unsquashed. The team did not claim a retroactive approval. See [Phúc's handoff](../docs/ai-logs/phuc.md#pa4-handoff-for-12), [Học's handoff](../docs/ai-logs/hoc.md#issue-11--handoff-to-huy--2026-12-04), and the [self-assessment](../SELF_ASSESSMENT_REPORT.md).

The individual HTTP controls linked by the 13 BACKEND rule rows also ran independently using `node --test --test-name-pattern <rule-test> <file>`, with each test owning its fixture and server. The 13 rule invocations and the supplemental application list/export invocation produced 17 passing test executions and zero failures.
