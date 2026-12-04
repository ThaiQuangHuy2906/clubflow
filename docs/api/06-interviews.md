# Assigned interviews and assessments · C10

## GET /api/interviews

Interviewer, no parameters or body. Return `{items,total,confirmed,serverTime}` for the caller only, sorted by date, start then ID. Before C9 there are no interviews (see the [seed read](README.md#reproducing-the-two-stories)). Each row contains `id,applicationId,applicantName,positionId,positionName,date,start,end,roomId,roomName,interviewerId,canAssess,assessment`. After confirmation, authorization follows the assigned interviewer ID for that application, including on direct detail and CV URLs. `canAssess` becomes true when server time reaches that interview's end and no assessment exists, the case is not marked Absent, and final results are unpublished. `assessment` is null until the caller submits, then contains `feedback,submittedAt`. Use `applicationId` for the authenticated [CV download](04-applications.md). Private screening notes, unassigned CVs, Executive decisions and other assessments are outside this projection.

## GET /api/interviews/:id

Interviewer assigned to the specified interview ID, no query/body. Return the same single row as the list. 404 NOT_FOUND for an unknown ID or before the appointment is created. 403 FORBIDDEN for another interviewer's appointment. Neither response discloses applicant details.

## POST /api/interviews/:id/assessment

Assigned Interviewer, no query. For one completed confirmed interview send `{feedback}`, a nonblank written assessment up to 2,000 characters. Written feedback satisfies C10. A score or a Pass/Fail recommendation is optional in the product-owner ruling; this contract uses the text-only form. Only the Executive decides the final outcome. The response is the updated interview.

400 VALIDATION for missing, blank, overlong, or additional fields. 403 FORBIDDEN for a different assignee, 404 NOT_FOUND before C9 or for unknown ID. 409 INTERVIEW_NOT_ENDED before the individual end instant, 409 ALREADY_ASSESSED after a successful submission. For an unassessed interview, return 409 CASE_ABSENT if marked absent or 409 RESULTS_PUBLISHED if the campaign's final results have been released. A successful assessment records an attended, handled case for the Executive. Concurrent submissions can create only one assessment. The author and time come from the session and server clock. A success returns 201 and `canAssess:false`. Executive C11 subsequently reads this assessment through `/results`.

For the confirmed S4 fixture, I01 is assigned A01 and I02 is assigned A02. Both qualify for both positions. Only the assignee for that application can open its interview, fetch its CV or submit its assessment once eligible. Neither can see the seeded private note.

## Fresh-seed examples

Before confirmation, even a qualified interviewer has an empty list, no appointment detail and no CV access. See [the full sequence](10-walkthrough.md#assigned-interviews-and-assessment) for the ordered actions and responses.

```http
GET /api/interviews
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0,"confirmed":false,"serverTime":"2026-11-16T08:00:00+07:00"}
```

```http
GET /api/interviews/IV-A01
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"Interview not found.","fields":{}}}
```

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Confirmed the written-only assessment and exercised a second ended interview with missing feedback.

2026-12-04 — Moved the eleven confirmed-interview examples to the transcript. Added fresh-seed checks for an empty list, missing appointment and denied CV. The S4 fixture distinguishes qualification from assignment.
