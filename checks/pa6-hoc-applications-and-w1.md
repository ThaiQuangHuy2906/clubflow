# Application lifecycle, W1 evidence and rehearsal

Lê Nguyễn Quốc Học · 24127044 · @KoKoNutKing · 13–14 December 2026 · [Issue #47](https://github.com/ThaiQuangHuy2906/clubflow/issues/47) · Checkpoints A–C

## What was tested

The application flow passed on the integrated setup. The rehearsal starts with an empty campaign and uses two live submissions. A separate seeded run covers rejection, private notes, the stale release and the missing-assessment branches. The team selected the PR #4 repair for W1. The final recording belongs to #49 on the integrated build.

**Baseline.** [#45](https://github.com/ThaiQuangHuy2906/clubflow/issues/45) closed. Fetch and `git pull --ff-only origin main` in a clean linked checkout gave `0db4695f022c7a79010bc6e972da049347657f89` for HEAD and origin/main before creating `feat/pa6-hoc`. [Run 74](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49009010128) passed verify and marking there. `git merge-base --is-ancestor final HEAD` succeeded. The PA5 tag remains `576fe5a61d5df8f41153e597cebecbce79ad5ce0`. The PA3 checkout stayed on its original branch.

**Local environment.** Windows, Node 22.23.5, npm 10.9.9, Express 5.3.0 and a fresh PostgreSQL 17.12 cluster on loopback port 55447. Checked database name `clubflow_pa6_hoc`, owner, port, server version and data directory before seeding. Set PORT=3001, DEMO_ENABLED=true, APP_TODAY=2026-11-16T08:00:00+07:00, an ephemeral JWT_SECRET and a private UPLOAD_DIR. Node, the cluster, browser tools and local evidence stayed under ignored `.pa6-validation/hoc/` (called V below). Credentials are omitted.

| Directory | Command | Observed result |
| --- | --- | --- |
| server, then client (independent locks) | `npm ci --ignore-scripts` with audit and funding output disabled | 179 and 22 packages installed respectively |
| root | `node checks/pa4-foundation.mjs` | Exit 0, 179 server lock entries verified |
| server | `npm run format:check`, `npm run lint` | Prettier matched all files. ESLint exited 0 with zero warnings allowed. |
| server | `npm test` | 72/72 passed. Failed, skipped, todo, cancelled all 0. V/tests.log |
| root | `node --test "client/src/features/**/*.test.js" mock/publication-revision.test.mjs` | 14/14 passed. Failed, skipped, todo, cancelled all 0. |
| client | `npm run build -- --outDir ../.pa6-validation/hoc/client-dist --emptyOutDir` | Vite 8.3.8 built 65 modules. Two React Router “use client” bundler warnings. |
| client | `npm run preview -- --outDir ../.pa6-validation/hoc/client-dist --host 127.0.0.1 --port 4173 --strictPort` | Chromium reached the real API through the unchanged proxy. |
| server and root | For each ID stop the preceding Express tree, verify DB, run `npm run seed` then `npm start` in server, wait for GET /api/campaign, then `node checks/pa4-rules.mjs ID http://localhost:3001` at root | R2 PASS, R3 PASS, R4 PASS, R8 PASS, S1 PASS, S4 PASS, S5 PASS. Seven distinct checker invocations. V/rules.log |

The 72 and 14 counts match PA5. `git diff final..0db4695f -- server client mock` was empty. The seven assigned rules are a subset of the thirteen-rule team inventory. Server tests used their own fixture schemas, independent of the rule seed. No reproducible product defect required a RED or GREEN commit.

## Browser acceptance matrix

Chromium 156.0.8078.4 via Playwright on the built preview. Independent contexts for Executive, a second Executive, Student A, Student B and Content Interviewer. Reload after successful persistent writes, including opening the accepted detail after submission. Generation and preview are transient until Save Changes. The stale tab and the open intake form deliberately stayed open while another session wrote. All data is synthetic. Evidence below refers to the first browser log V/audit.log, the source checks and the timed rehearsal. Only the evidence summary belongs in Git.

| Criterion | Action and expected control | What happened and where to check |
| --- | --- | --- |
| F5 · prefill and R2 | Open Content as A. Expect fixed name, number and faculty, editable contacts. Try two windows, 301 words and 5,242,881 bytes, then HTML named PDF. | All three identity controls were populated and read-only. Chromium displayed all three field errors and then rejected the invalid signature. Log lines 35–83. R2 and submission.test.js verify server refusal. |
| F5 · upper bounds and S5 | Select three offered windows and submit 300 words with a 5,242,880-byte PDF. Send a valid PDF with multipart filename `../../index.js` separately via authenticated browser fetch. | Events returned 201 A04 and 201 A05 in the supplemental run. Reload showed A04's statement. Upload inspection found generated UUID PDFs of 5,242,880 and 2,243 bytes. No supplied path was used. Log 1140 onwards, storage.test.js, cv.test.js and S5. |
| F5 · R3 | Create Content and Communications on a newly published campaign. Separately repeat Content on seed. Expect two separate records and reuse of the original on repeat. | Two 201 responses, A01 and A02. A valid duplicate returned 409 DUPLICATE_APPLICATION with A01 and opened /me/applications/A01. Log 84 and rehearsal. |
| F5 · late submission | Keep B's Events form open. Edit email and phone, fill motivation, attach a PDF, choose three windows. Advance past close as Executive, then submit as B. Expect an alert and unchanged form. | 409 APPLICATIONS_CLOSED, “Applications are closed.” Deep equality of all input and textarea values, checked states, filename and 2,243-byte file size before and after. Log 372–373. |
| F6 · S4 | Reload A and B lists after publication. Try A01 URL, detail and CV as B. Expect owner-only snapshots. | B's direct navigation was refused. Detail and CV returned 403. B saw only rejected A03 and “Writing sample required”. A saw Submitted twice, then A01 Shortlisted while A02 remained Submitted, later both Shortlisted, time/room and finally Pass/Fail. Log 85–99, 181–194 and 1071 onwards. |
| F7 · statistics, search and sort | Compare totals with rows, search apostrophe and percent separately after debounce. Select Submitted, Content, submission time descending. | Three applications, two people, three Submitted. Both literal searches yielded zero matches. Filter showed A01 at 08:00 before A03 at 07:50. Closing details preserved the query. Log 99–176 and V/drawer.jpg. |
| F7 · pagination | With two Submitted rows per page, reject the sole row A03 on page 2 and reload. | Page 2 of 2 became page 1 of 1. URL kept status=Submitted and pageSize=2. Log 176. |
| F7 · drawer and CV | Inspect at 1280 CSS px and compare downloaded bytes to sample. Check overflow at 360/768/1280. | List x=352 and drawer x=792, both 424 px wide. Statement, inline CV and download readable. Download matched sample bytes. Document widths equalled viewport widths. V/drawer.jpg and V/cv.jpg. |
| F7 · R4 and S4 | Save A01 Shortlisted with the seeded private-note marker, inspect pending state, then publish separately. Check sibling and other audiences. | Save and publication each returned 200. Drawer showed pending publication. After release A02 was still Submitted. A's detail and assigned interviewer detail omitted privateNote. Direct application detail as Interviewer returned 403. See screening.test.js, reads.test.js and S4. |
| F7 · CSV and S1 | Download all and filtered CSV after saving the note. Only filtered public review columns should survive. | Three rows in full export. Shortlisted + Content returned only A01. Neither exported the marker. V/audit.log lines 336–339 and filtered download. Eight isolated checks on the unchanged csvCell source covered formula prefixes, tab, CR, quoting and plain text. These supplement the real downloads. |
| F11 · missing assessments | After confirmation and advancing beyond interviews, leave both unassessed. Set A01 Attended/Pass, A02 Absent/Pass, then change A02 to Fail in a second Executive window. | All three saves returned 200. The first window's release returned 409 STALE_REVISION. A still had zero notices. Log 934–1007. Rehearsal separately shows submitted feedback on A01 and explicit Absent on A02. |
| F11 · R8 | Review the fresh board and click Publish again. Verify both inboxes and retry behavior. | Campaign release returned 200. After reload A had Pass (09:00 Room A) and Fail (09:20 Room B), N-A01 and N-A02 of kind resultPublished. B had zero notices. Log 1071–1139. R8 and results.test.js cover repeat release. |

## One change across all five W1 rows

**Primary W1 case A — Học's PR #4 repair of the reviewed application UI.** One repair instruction, one owner and one repair commit cover three explicitly enumerated findings. The surrounding API implementation belongs to PR #5 and is excluded. This case has a named human rejection and a subsequent approval on the precise heads. B has better CI coverage but a weaker prompt boundary and mixed authorship. C is a narrower integration change by another author. Phúc confirmed W1.5 in [his review](https://github.com/ThaiQuangHuy2906/clubflow/pull/52#pullrequestreview-6320943022). Huy [confirmed W1.2](https://github.com/ThaiQuangHuy2906/clubflow/pull/52#issuecomment-7684910085).

| Row | Evidence for the same PR #4 repair |
| --- | --- |
| W1.1 · Instruction and limits | [Học's exact request](../docs/ai-prompts/hoc.md#L328) appears below. Update from main, repair pagination first, retest both releases with two tabs and return to the same PR. [A3/A4](../brief.md#L832-L850) and [invocations](../brief.md#L1153-L1183) restrict writes to Applications and Học's registers. [Historical rules](https://github.com/ThaiQuangHuy2906/clubflow/blob/521f3a9/AGENTS.md) reserve shared contracts and mock for Huy. These are inherited constraints. The short repair message itself contains no explicit test-edit prohibition. The approved release contract supersedes the early per-item A4 wording. |
| W1.2 · Before handoff | [Review 6044796865](https://github.com/ThaiQuangHuy2906/clubflow/pull/4#pullrequestreview-6044796865) identifies `aea32f5e` (24 Nov 11:02 ICT) before the request referring to those findings. It is first parent of `80db1d0d`, which imports main as instructed on 26 Nov at 22:13:37. The merge is already work after handoff. Use `git diff 80db1d0d..ecb10408` to isolate the repair at 22:26:36. Three JSX files and two registers, +217/−42. No test, contract or mock changes. Commit timestamps establish order with the review and recorded instruction, not a chat send time. |
| W1.3 · Check after change | [Học's contemporary checks](../docs/ai-logs/hoc.md#L601-L616) record a successful Vite build and 14 Node passes. Chrome restored page 1 with the query, then an empty list. A stale C7 status or reason returned 409 and preserved the owner snapshot. A stale Pass tab after a Fail save returned 409 with null publication time and zero notices. A fresh click released Fail and retry preserved the timestamp and two notices. [Approval 6091596055](https://github.com/ThaiQuangHuy2906/clubflow/pull/4#pullrequestreview-6091596055) points to `ecb10408`. Historical mock checks predate the workflow added in `7a3a08e`. |
| W1.4 · Human decision | Huy requested changes because the list could show page 2 of 1 and stale Executive tabs could publish the opposite of the displayed screening or result. Học ordered repair. [KoKoNut's commit](https://github.com/ThaiQuangHuy2906/clubflow/commit/ecb1040838385de90c01818cef00abb1be536dae) clamps the filtered page in ReviewPage, binds publication to the displayed application revision in ReviewDetail and refreshes the entire board after save in ResultsPage. Conflict recovery requires another deliberate publish. The log attributes assistance to Codex. Git identifies the committer, without distinguishing manual keystrokes. |
| W1.5 · Matching record | [AI-LOG lines 243–250](../AI-LOG.md#L243-L250) records the initial review under “Rejected and checks”. [Lines 285–293](../AI-LOG.md#L285-L293) name Học, the repair, “Rejected and corrected” and the checks. No PA4 CI or other author's repair is needed to complete this row. |

> Cập nhật nhánh pa3/hoc-applications từ main rồi sửa cả 3 lỗi Huy yêu cầu trên PR #4, làm phân trang trước. Test lại 2 ca công bố trên hai tab, nếu ổn thì commit, push lên PR cũ và nhờ Huy review lại.

### Independently checked alternatives

| Row | B · PR #33 screening writes only | C · PR #32 interview detail scope only |
| --- | --- | --- |
| Instruction | [#11 scope and unchanged expectations](../brief.md#L1401-L1417), [member record](../docs/ai-prompts/hoc.md#L333-L372), [continuation](../docs/ai-prompts/hoc.md#L416-L424) and [Huy's review mandate](../brief.md#L2588-L2597). Continuation covered multiple slices. | [Huy's actual integration request and approval](../brief.md#L2588-L2597) requires separate RED and fixes. The scope was broader than this one repair. |
| Boundary | `git diff 54f9bfd b49ffa9d -- docs/ai-prompts/hoc.md` adds the continuation and local approval. [Log line 729](../docs/ai-logs/hoc.md#L729) makes `b49ffa9d` the coding start, with no proof it predates sending. `19a0ae06..66c6b2aa` is the later RED/GREEN pair. Use `73730841` for Huy's review phase ([#26](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47376960856)). | Phúc's `fe2ab65d` at 21:39 ICT on 4 Dec precedes Huy's recorded 5 Dec review work. It directly parents RED `d24301c6`, which parents `395e516a`. The RED is after handoff. Exact chat time is unavailable. |
| Check | [Acceptance line 11](pa4-acceptance.md#L11) records the reset incorrectly succeeding (200) and valid padded text rejected (400). Nine application tests passed after fixes. [#34](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47396728953) at `e2e82a35` and [#35](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47397089317) at `e424e99` succeeded. | [Acceptance line 10](pa4-acceptance.md#L10) records 400 before repair, then unassigned 403 and authorized malformed-query 400, 26 scheduling passes. [#30](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47396225364) and [#31](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47396234843) passed on the fix, [#32](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/47396697154) on `29c5cd9`. |
| Decision | Huy authored REDs `93f476ba`, `4a6f89bd` and repairs `e9ece55d`, `e2e82a35`. Consume creation eligibility to prevent a destructive demo reset and trim before checking Unicode length. `4a6f89bd..e2e82a35` touches only screening.js (+13/−9). Exclude storage `ba1b588`, reads `a1f0bde4` and CSV. | Huy authored both commits at 01:16 and 01:17 ICT to check assignment before validating the query. `git diff --stat d24301c6 395e516a` shows only scheduling/router.js (+10/−3), unchanged RED. |
| Record | [AI-LOG 451–458](../AI-LOG.md#L451-L458) says **Changed** for this repair. “Rejected” concerns historical evidence attribution. | Same [integration entry](../AI-LOG.md#L455) discloses a helper import correction before meaningful RED. Neither integration PR returned a formal review submission in this inspection. These are authorized integration fixes, with weaker evidence of explicit human rejection. |

## Oral A · trace one action at a time

Paths below are relative to [client/src/features/applications](../client/src/features/applications), [server/src/applications](../server/src/applications) and [server/test/applications](../server/test/applications) at the pinned base. Start with the browser action, identify the authenticated operation, explain the stored state and finish with a counterexample. The [PO decisions](../BACKEND.md#product-owner-decisions) govern time, the three windows and missing assessments.

### F5 · What stops a second submission?

**VI.** Form lấy hồ sơ từ phiên đăng nhập. Email và điện thoại chỉ đổi trên đơn này. Chọn ba khoảng giờ khác nhau trong danh sách đã mở. Khi hai lần nộp cùng vị trí, server trả ID cũ để mở đúng hồ sơ. Nếu đợt tuyển vừa đóng, giữ nguyên form và tệp để người dùng biết nội dung nào chưa gửi được.

**EN.** The applicant can change contact details for one submission. The server checks the campaign clock and offered windows under the campaign lock. The uniqueness key includes the position, so the same student can apply twice for different roles. A private generated filename separates storage from the supplied name.

[ApplyPage.jsx:36–130](../client/src/features/applications/ApplyPage.jsx#L36-L130) → [POST /api/applications](../docs/api/04-applications.md#L3) → [submission-form.js:54–84](../server/src/applications/submission-form.js#L54-L84), [router.js:41–99,136–169](../server/src/applications/router.js#L41-L169) → `applications` and `application_windows`. Show `submission.test.js:10` (300/301), `storage.test.js:11` (recovery) and `cv.test.js:6` (bytes and access). Explain why checking the extension alone misses disguised HTML.

### F6 · Why can two people see different status?

**VI.** Trạng thái nội bộ có thể khác bản đã công bố. API lọc theo chủ hồ sơ, trả giờ và phòng khi đã xác nhận và chỉ hiện quyết định cuối sau khi công bố. Đổi ID trên URL không cấp quyền đọc CV của người khác.

**EN.** The list query uses the authenticated applicant ID. Detail and CV reads enforce record scope. A published screening snapshot, confirmed appointment and released decision have separate visibility conditions. Compare A01 and A02, then request A01 as B.

[MyApplications.jsx:57–92](../client/src/features/applications/MyApplications.jsx#L57-L92) → [GET list, detail and CV](../docs/api/04-applications.md#L18-L44) → [reads.js:157–225](../server/src/applications/reads.js#L157-L225), [cv-download.js:18](../server/src/applications/cv-download.js#L18) → `applications`, `screening_publications`, `interviews`, `rooms`, `decisions`. Show `reads.test.js:32` and `read-scope.test.js:5`. An unauthorized request with a malformed query still gets 403.

### F7 · Why are Save and Publish separate?

**VI.** Lưu chỉ thay đổi hồ sơ được chọn. Công bố kiểm tra phiên bản rồi chép trạng thái và lý do cho ứng viên. Ghi chú riêng chỉ dành cho Executive. Sau khi lọc, nếu trang cuối hết dòng thì giao diện tính lại trang hợp lệ.

**EN.** Search waits 300 ms. The server binds search values, restricts ordering and counts distinct applicants independently of the current page. CSV uses the filtered set without pagination. A saved private note stays out of the published snapshot. A stale revision forces a fresh review.

[ReviewPage.jsx:157–194](../client/src/features/applications/ReviewPage.jsx#L157-L194), [ReviewDetail.jsx:101–157](../client/src/features/applications/ReviewDetail.jsx#L101-L157) → [export, PATCH screening and POST publication](../docs/api/04-applications.md#L33-L55) → [reads.js:94–145](../server/src/applications/reads.js#L94-L145), [CSV:228–249](../server/src/applications/reads.js#L228-L249), [screening.js:50–115](../server/src/applications/screening.js#L50-L115) → `applications` and `screening_publications`. Demonstrate `screening.test.js:5` and `screening-text.test.js:5` with the untouched sibling and padded text.

### F11 · What happens if another Executive changes a decision?

**VI.** Khi thiếu nhận xét, Executive phải ghi rõ có mặt hoặc vắng mặt. Lưu Pass/Fail chưa phát thông báo. Công bố kiểm tra phiên bản của cả bảng trong giao dịch. Nếu lỗi thời, tải lại và yêu cầu người dùng xem lại trước khi bấm lần nữa. Mỗi hồ sơ vào vòng phỏng vấn có một thông báo.

**EN.** The server locks the campaign, checks the whole board revision and checks each eligible interview. It stamps the release and inserts owner notices in one transaction. A retry of the published revision returns the board without another insert. Show the empty inbox immediately after a stale attempt.

[ResultsPage.jsx:136–190](../client/src/features/applications/ResultsPage.jsx#L136-L190) → [PUT result and POST release](../docs/api/07-results.md#L16-L31) → [results.js:72–190](../server/src/applications/results.js#L72-L190) → `decisions`, `campaigns`, `notifications` → [GET /api/notifications](../docs/api/08-notifications.md#L3). Show `results.test.js:5` and `publication-validation.test.js:5`.

**Team handoffs / Điểm nối.** Huy owns the [campaign editor](../client/src/features/campaign/CampaignEditorPage.jsx). Phúc owns [interview setup](../client/src/features/campaign/InterviewSetupPage.jsx#L115), which supplies the offered times. His [confirmation UI](../client/src/features/scheduling/ConfirmPanel.jsx#L80-L95) presents the summary. On the server, [readBlockers](../server/src/scheduling/confirmation.js#L10) checks the deadline, screening and saved assignments. [confirmSchedule](../server/src/scheduling/confirmation.js#L59) creates the interviews and locks the schedule in the transaction. Phúc's [assessment](../client/src/features/scheduling/AssessmentSection.jsx#L44) supplies feedback. Khi demo, giữ hai phòng và hai người phỏng vấn khác nhau để chứng minh lỗi trùng do chính ứng viên. Explain why changing only A02's time removes the conflict. Close the assistant for the actual oral.

## Candidate recording and spoken cues

Local only · `.pa6-validation/hoc/24127044-24127177-24127505_main-flow.mp4` · **03:26** (206.000 seconds, 34 seconds spare). H.264, 1280 × 900, 5 fps, silent. SHA-256 `9b6f0d681fe28c34f50a67411df3b3ff812a8cac722e6a72a29675a45c3c0ca8`.

The first rehearsal left a clock control near the bottom edge. Repeated the whole journey with the controls scrolled into view. The second run captured 650 consecutive browser images over 138.368 seconds across the active role windows. Encoding preserves their order and adds two-second reading holds at 38 scene markers. FFprobe measured 1,030 frames. FFmpeg decoded the complete file with error checking. Reviewed the entire timeline using one frame per second in six contact sheets, then checked the refusal, clock control and notifications at native size. Labels and both application IDs were readable. This is an automated browser rehearsal with pauses. For #49, record again on the verified integrated build and obtain approval before any external upload.

| Time | Action and commentary |
| --- | --- |
| 00:00–00:27 | Executive starts **Begin creation walkthrough**. Show the empty editor, enter Media Lab recruitment with two positions and publish. Show the open public listing. |
| 00:27–00:42 | Set 24 November, 20-minute slots, three offered windows, two rooms and qualified interviewers. Save and show the setup after reload. |
| 00:42–01:09 | Student A submits Content and Communications live with synthetic PDFs. Point to A01, A02 and both Submitted rows. |
| 01:09–01:51 | Executive opens each drawer, saves and publishes separately. Pause at 01:32 to compare A01 Shortlisted with A02 Submitted before reviewing A02. |
| 01:51–02:11 | Advance past close and generate a draft. Move A02 to 09:00 with a different room and interviewer. Save the overlap. Only the applicant is shared. |
| 02:11–02:29 | Confirm and show 409 CONFIRMATION_BLOCKED for both IDs. Move A02 to 09:20, save and confirm again (200). Show two Confirmed rows with editing disabled. |
| 02:29–02:45 | Applicant sees Room A and Room B. Content Interviewer sees only A01. Executive advances past interviews. |
| 02:45–03:08 | Interviewer submits A01 feedback (201). Executive saves Pass for A01 and Fail with Absent for unassessed A02. |
| 03:08–03:26 | Publish once. Show the release timestamp, then the owner's two decisions and two corresponding notices. |

V/take2/audit.log records responses. V/scenes.json maps screen frames to video times. No Direct Seed shortcut replaced publication or either application. No upload, database, recording or built assets belong in the PR.

## Checkpoint B · cross-review alignment · 14 December 2026

Phúc's [review 6320943022](https://github.com/ThaiQuangHuy2906/clubflow/pull/52#pullrequestreview-6320943022) independently maps A, B and C to the root log and commits and agrees with selecting A. Recomputed the three diffs and checked the cited log entries. For A, the human rejection is the original review at lines 243–250. The later “Rejected and corrected” bullet describes repair and checks. For B and C, line 455 describes Huy's integration repairs. The dossier already preserves these distinctions.

Accepted the C4 ownership correction and linked the server confirmation checks in the oral guide. For the final #49 video, use a real screen recording at normal speed of a person operating the verified integrated build. The screenshot-based candidate above remains a disclosed rehearsal.

Huy confirmed that the merge left the Applications folder unchanged. His [#51 dossier](https://github.com/ThaiQuangHuy2906/clubflow/blob/4a0891ceb05d02208ae1ea1bbd202340d46ad897/checks/pa6-huy-campaign-and-workflow.md#L81-L89) agrees on A's pre-handoff head and the post-merge repair boundary. The B1 continuation already appears in b49ffa9d, so that commit remains the coding-start marker without a claimed message-send time. The team will use case A across W1.1–W1.5 and retain B and C as verified alternatives.

Posted [cross-review 6321008742](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#pullrequestreview-6321008742) on Phúc's head b18cfa719d969d1ed213145760805b8614fc1f2a. Standards had zero findings. Spec had two P2 findings: add Check and apply after Resolve in the runbook (line 122), and record the Unassigned/+ Assign Slot browser path missing from the live evidence (lines 68–69). Both head CI runs, 49136312651 and 49136316301, passed verify and marking. The review inspected source, tests, history and CI without replaying Phúc's local browser or cold-start timer.

## Checkpoint C · review follow-up · 14 December 2026

[Follow-up review 6325042585](https://github.com/ThaiQuangHuy2906/clubflow/pull/53#pullrequestreview-6325042585) verified both fixes in [Phúc's evidence at be29194](https://github.com/ThaiQuangHuy2906/clubflow/blob/be291947db033b1d278a11740c08de8301fe56c6/checks/pa6-phuc-demo-and-ci.md). Section 7 applies the edit after Resolve and before Save Changes. Section 3a records the generated A02 Unassigned reason, moving A01 to free the slot, assigning A02 via + Assign Slot, applying and saving the changes, and both assignments surviving reload at revision 1. I compared the record with the scheduling source and checked [push CI](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49191779031) and [PR CI](https://github.com/ThaiQuangHuy2906/clubflow/actions/runs/49191780595). Both passed verify and marking. The browser observations are Phúc's.
