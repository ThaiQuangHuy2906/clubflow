# Applicant notifications · C11

## GET /api/notifications

Applicant, no parameters or body. Return `{items,total}` scoped to the caller before counting. Order by `createdAt` descending then ID ascending. An owner with no announcements receives `{"items":[],"total":0}`. Each result notice has a unique string `id` (`N-` plus the application ID for these fixtures), `applicationId`, `positionId`, `kind` (`resultPublished`), `result` (Pass or Fail), and `createdAt` equal to the first publication time. Link to the owner's application detail using its ID. A saved but unpublished decision is private. One campaign release produces one notice per eligible application, including two distinct notices when the student applied to two positions. The timestamp is shared. Retrying the release adds none. Screened-out and withdrawn applications receive no final-result notice. A separate screening-rejection notification remains an open question. Wrong roles get 403. The Applicant cannot request another owner's ID via a query (400 VALIDATION).

## Fresh-seed examples

An Interviewer cannot access the Applicant inbox. Student B owns A03 on this seed and has no notices. See [the full sequence](10-walkthrough.md#owner-notifications) for the ordered actions and responses.

```http
GET /api/notifications
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

```http
GET /api/notifications
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0}
```

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Aligned notification ownership, timestamps and retry counts with campaign-wide release.

2026-12-04 — Moved the three post-publication ownership checks to the transcript. Added a fresh-seed empty owner inbox and wrong-role refusal.
