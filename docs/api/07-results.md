# Final decisions and campaign publication · C11

## GET /api/results

Executive, no parameters or body. Return `{items,total,revision,publishedAt}`. The campaign publication timestamp is null until release. Before C9 return an empty list. After C9 return one row per shortlisted application, ordered by application ID, including future, missing-assessment and absent cases. Screened-out and withdrawn applications are outside the final-decision set. This contract adds no withdrawal action.

Each row has `applicationId,positionId,positionName,applicantName,interviewId,caseStatus,assessment,decision`. Assessment is the assigned interviewer's actual `{feedback,submittedAt}` or null. Decision is null, Pass or Fail. Interpret the case independently of the decision:

| caseStatus | Executive view |
|---|---|
| Scheduled | The confirmed interview has yet to end. |
| NeedsReview | The interview has ended, no assessment exists and the Executive has not recorded how the case was handled. Flag it for review. |
| Attended | A written assessment exists, or the Executive confirmed attendance and handled the case without feedback. Show “Assessment missing” when assessment is null. |
| Absent | The Executive confirmed absence and handled the case. Show absence explicitly; the assessment stays null. |

## PUT /api/applications/:id/result

Executive. Application ID in path, no query. Send a JSON object with at least one of `decision` (Pass or Fail) and `caseStatus` (Attended or Absent). Omitted fields retain their values. A decision alone never acknowledges an unhandled interview. Sending a case status is the Executive's explicit confirmation that they processed the case. It never creates or edits interviewer feedback. Both fields may be saved together or separately. Validate and apply atomically, returning the updated row. Corrections are possible until campaign publication. Save even when assessment is null. The owner sees no final decision or notification yet.

Return 400 VALIDATION for unknown/empty/invalid fields, 404 NOT_FOUND for an unknown application, 409 RESULT_NOT_READY if the application lacks a confirmed ended eligible interview (including rejected or withdrawn records), 409 CASE_CONFLICT for Absent with an existing assessment, or 409 RESULTS_PUBLISHED after release. Check eligibility, time, assessment and publication state on the server.

## POST /api/results/publication

Executive, no path/query parameters. Send the required JSON field `revision` from the reviewed GET summary. It is a nonnegative safe integer starting at zero for the campaign. It advances once per change to the set of cases or their displayed status, assessment, handling or decision. Unchanged saves and publication preserve it. After a row PUT, re-read the complete summary and present it with its revision before release. Never attach a freshly read revision to older displayed rows. Missing, malformed and extra fields return 400 VALIDATION. Compare the revision atomically with release, including retries. A mismatch returns 409 STALE_REVISION without changing the publication timestamp or notifications. Re-read the summary and require explicit review before resubmitting. This action covers the whole active campaign. An application ID or subset in the body returns 400 VALIDATION. Return 409 NO_FINAL_RESULTS if there are no shortlisted applications. Otherwise verify the current campaign has a confirmed schedule, every shortlisted application has a final decision and every required interview has ended and is handled (Attended or Absent). A missing assessment alone is allowed. No final Pass/Fail is required for a rejected or withdrawn application. On failure return 409 PUBLICATION_BLOCKED. Put campaign-level blockers under `schedule` and record-specific blockers under `applications.<id>.decision` and `applications.<id>.caseStatus`. Return all outstanding blockers. No decision becomes visible and no notice is emitted on failure.

On success atomically freeze decisions/case handling, set one server publication time, make each decision visible only to its owner on that application, and create one in-app notice per released application. Serialize release against review/assessment writes, competing publishes and retries. A retry returns the original published summary with the same timestamp and notices. Success returns the full GET summary.

### Independent acceptance on the direct seed

Reject and release A03 at screening and shortlist A01/A02. After C9, leave an ended, attended case without feedback. Mark it Attended as Executive and save its decision. With the other case handled but its decision still null, verify the release identifies the missing decision only. Complete the second decision and publish. A03 requires no final decision and receives no final-result notice. If withdrawn records are present, apply the same exclusion. Check an unrelated Applicant cannot read these decisions or notices. Repeat with simultaneous publication requests and a retry. Each owner's visibility and all notice counts must reflect a single completed release.

## Fresh-seed examples

Before any shortlist exists, publication is refused. The Executive board is empty at revision zero. Applicants cannot open it. See [the full sequence](10-walkthrough.md#decisions-and-campaign-release) for the ordered actions and responses.

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":0}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"NO_FINAL_RESULTS","message":"No shortlisted applications have final results.","fields":{}}}
```

```http
GET /api/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0,"revision":0,"publishedAt":null}
```

```http
GET /api/results
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Replaced per-application release with an atomic campaign release and separated the decision, actual assessment and explicit interview-case handling.

2026-11-25 — Added campaign-wide publication revision checks. Retrying the successfully published revision returns the original summary.

2026-11-25 — Added the complete Executive reads used to review revisions 4, 5 and 6 before attempting publication.

2026-12-04 — Moved the sixteen decision, publication, retry and private owner-read examples to the transcript. Added the empty board, publication refusal and role boundary on the direct seed.
