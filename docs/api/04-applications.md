# Applications · C5–C7 and personal C9/C11 reads

## POST /api/applications

Applicant, no parameters. Send `multipart/form-data`. The browser sets the boundary. Every part in the table is required. C5 obtains the five prefilled student values from the Applicant projection of `GET /api/campaign`. Render full name, student number and faculty as read-only. The server copies these three values from the authenticated account into the application at acceptance. Omit them from the upload; supplying `studentName`, `studentNumber` or `faculty` returns a field-specific 400. The two editable contacts are stored only on the new application. Neither an override nor a retry updates the account or another application. The server derives the applicant ID from the token and the campaign from the published snapshot. It assigns each successful new submission its own sequential ID (`A01`, `A02`, …) and server timestamp.

| Part | Type and limit |
|---|---|
| positionId | One currently published position ID. |
| phone | Contact phone as a string of 7–15 digits with an optional leading `+`. Prefill from the Applicant account. |
| email | Valid contact email up to 254 characters. Ownership stays with the signed-in account. |
| motivation | Nonblank text, at most 300 words. Split trimmed input at runs of Unicode whitespace. |
| availabilityWindowIds | Repeat once per choice. Require at least three different IDs from the offered windows on the current Applicant campaign projection. Reject unknown IDs and duplicates with a field error. Persist the selected intervals with the application. |
| cv | One file with first bytes `%PDF-` and a size from 1 through 5,242,880 bytes. Treat the multipart filename and MIME type as untrusted metadata. Accept valid PDF bytes under any filename or declared media type. Store under a server-generated name inside private `UPLOAD_DIR`. A rejected request leaves no file or application. |

400 VALIDATION addresses the part (including `cv`, `availabilityWindowIds`, `motivation`). 409 LOCKED after confirmation, 409 APPLICATIONS_CLOSED if unpublished, early or at/after close. The server checks time on receipt even if the form opened earlier. Failures keep input on the client and consume no ID. Within an open window, enforce uniqueness atomically on (campaign ID, authenticated applicant ID, position ID). An existing pair returns 409 DUPLICATE_APPLICATION with `error.fields.applicationId` equal to the existing ID owned by this caller. C5 opens that record. A concurrent duplicate has the same response and leaves the original contacts, CV and review intact. A new application returns 201, `created:true`, and starts at Submitted. The first successful creation freezes the C4 date and offered windows in the same write. Failed and duplicate submissions preserve record counts and lock state.

## GET /api/applications

Applicant or Executive. No body or path parameter. The Applicant receives only owned applications (all rows, ascending ID), as `{items,total}`, with no query parameters. Each row has `id,campaignId,positionId,positionName,submittedAt,status,applicantReason,interview,result`. Before a screening outcome is published, `status` is Submitted and `applicantReason` is null. Thereafter both reflect the published screening snapshot. For Rejected, show “Rejected at CV screening” on that application and display its applicant-facing reason if present. `interview` is null until C9 and then contains the owner's interview ID, date, start, end, room ID and room name. `result` is null until campaign-wide final publication and then `Pass` or `Fail`. Neither projection contains another application's result. An empty collection is a 200.

The Executive receives `{items,total,page,pageSize,statistics,locked}`. Executive rows contain `id,campaignId,positionId,positionName,submittedAt,status,interview,result,applicantId,studentName,studentNumber`. Here `status` is the current internal screening decision, including changes awaiting release. Statistics count **all campaign** applications and distinct applicant IDs before search/filter, split by the three screening statuses. `total` counts filtered applications before paging. C7 enables scheduling when `statistics.shortlisted > 0`. Client keeps filters/page when closing the drawer. No list includes private notes or assessments.

| Executive query | Accepted values and default |
|---|---|
| q | Trimmed text, 0–120 characters. Case-insensitive substring in application ID, student name/number or position name. Default empty. |
| status, positionId | Optional exact screening status and/or current position ID, combined with q by AND. |
| sort, order | `id` (default), `submittedAt`, `studentName` or `positionName`. `asc` (default) or `desc`. Compare text by Unicode code point, timestamps chronologically, break ties by ascending application ID. |
| page, pageSize | Positive decimal integers, defaults 1 and 20, maximum pageSize 100. Out-of-range page returns empty items and the real total. |

400 VALIDATION for unsupported filters, sort, bounds or Applicant query parameters.

## GET /api/applications/export

Executive. No body. Same `q,status,positionId,sort,order` as the list, same 400s. Pagination parameters are invalid. Return all matching rows in list order as UTF-8 CSV, one header row even if empty. Columns in order are `applicationId,applicantId,studentName,studentNumber,positionId,positionName,submittedAt,status`. Use CRLF records, double embedded quotes and quote fields containing a comma, quote or newline. Spreadsheet formula-leading user text is escaped with a leading apostrophe. Keep notes and CV contents private.

## GET /api/applications/:id

Applicant owner or Executive, no query/body. `id` is an application ID. The detail extends the row with `studentName,studentNumber,faculty,email,phone,motivation,availabilityWindowIds,cvFileName`. The Executive detail also contains `revision,applicantId,privateNote,locked`, the editable `applicantReason` and `publishedScreening` (null or the last released status/reason snapshot). Returned availability IDs identify the original offered windows. Contact fields are the values saved for that application. The Applicant projection excludes all note and assessment fields, including after publication. Interviewers use their own [interview detail](06-interviews.md). 403 for another owner's known ID or a disallowed role, 404 for a missing ID.

## GET /api/applications/:id/cv

No query/body. Executive or Applicant owner may download this CV. An Interviewer needs a confirmed interview for this exact application assigned to their own ID. Two applications from the same student are independent grants. 403 for unassigned, pre-confirmation or other-owner access, 404 if the application is missing. Return the exact stored bytes as `application/pdf` with `Content-Disposition: attachment; filename="cv.pdf"`. The display name in `cvFileName` is `cv.pdf` for the documented fixtures, including misleading names. It discloses no private storage path. The direct seed supplies readable CVs. The historical mock may substitute its sample PDF for a generated checker file.

## PATCH /api/applications/:id/screening

Executive, no query. Send at least one of `status` (Shortlisted or Rejected), `privateNote` (0–2,000 characters, empty clears) and `applicantReason` (null or 1–2,000 characters for a Rejected outcome). Unspecified fields retain their values. Switching to Shortlisted clears the applicant reason. Private notes are independent and can never supply a default reason. Validate and update the internal review for this ID only. A status change updates scheduling eligibility immediately. Only the separate publication action makes the new status and reason visible to the Applicant. Return the authoritative Executive detail. 400 VALIDATION for an empty/invalid patch or reason on a non-rejected screening, 404 NOT_FOUND for unknown ID and 409 LOCKED after C9.

## POST /api/applications/:id/screening/publication

Executive. Application ID in path, no query, required JSON body with the nonnegative safe integer `revision` from the reviewed Executive detail or screening PATCH response. The revision starts at zero per application and increases once when its internal status or applicant-facing reason changes. Private-note edits, unchanged saves, publication and edits to siblings preserve it. Validate the body before acting. A missing, invalid or extra field returns 400 VALIDATION. Atomically compare the supplied revision before copying. A mismatch returns 409 STALE_REVISION and preserves the previous owner-visible snapshot. Reload the detail and require the Executive to review and publish again. Copy the internal Shortlisted or Rejected status and its optional applicant-facing reason into the public-to-owner screening snapshot. Retrying the same revision preserves the published status and reason. The response contains the current Executive detail, including private-note edits made after publication. The internal note is never copied. Before publication the owner continues to see Submitted or the previous released snapshot. Return 404 NOT_FOUND for a missing ID, 409 SCREENING_PENDING if still Submitted. Publishing a completed review may occur after C9: it changes visibility only. The separate question of a notification for CV rejection remains open. This draft requires the on-screen status and optional reason; the two public replies give no additional screening notification rule.

### S5 upload and retrieval on an independent seed

On a separately seeded instance, retry Content as Student A with a valid multipart request. Expect 409 DUPLICATE_APPLICATION with A01. Verify A01 and A03 keep their original owners and values and `demo.canBegin` remains true. For the S5 check, start with Student A already owning A01 and A02. Submit for Events with the three offered morning windows, valid contact fields and the bytes of `mock/data/sample-cv.pdf`. In multipart set the filename to `../../index.js` and declare `application/octet-stream`. Expect 201 with `{"id":"A04","created":true}`. Download A04 as Student A and as Executive, check the PDF type and byte-for-byte equality with the sent buffer. Check a generated storage key inside the private directory. Student B and both unassigned interviewers receive 403. Refusing HTML advertised as a PDF or 5,242,881 bytes must leave storage, application count and next ID intact. The checker compares JSON and status. Issue #11 checks the bytes, headers, containment and cleanup independently.

## Fresh-seed examples

Check the upper size boundary and disguised HTML. Student B can read the earlier Content application A03. Only the Executive detail contains the seeded private note. The owner can read the application and Student B cannot download its CV. See [the full sequence](10-walkthrough.md#intake-and-screening) for the ordered actions and responses.

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@{{file:cv.pdf:5242881B}};type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"cv":"Upload a PDF no larger than 5 MB."}
  }
}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=events -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@index.html;filename=cv.pdf;type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"cv":"Upload a PDF no larger than 5 MB."}
  }
}
```

```http
GET /api/applications/A03
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"id":"A03","campaignId":"CF-2026-01","positionId":"content","positionName":"Content","submittedAt":"2026-11-16T07:50:00+07:00","status":"Submitted","interview":null,"result":null,"applicantReason":null,"studentName":"Student B","studentNumber":"ST02","faculty":"Information Technology","email":"studentb@clubflow.test","phone":"0900000002","motivation":"I enjoy working with the club.","availabilityWindowIds":["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],"cvFileName":"cv.pdf"}
```

```http
GET /api/applications/A01
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A01",
  "campaignId": "CF-2026-01",
  "positionId": "content",
  "positionName": "Content",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Submitted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000001",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf",
  "applicantId": "U-A",
  "privateNote": "PA4 internal: verify the Content writing sample.",
  "revision": 0,
  "publishedScreening": null,
  "locked": false
}
```

```http
GET /api/applications/A01
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A01",
  "campaignId": "CF-2026-01",
  "positionId": "content",
  "positionName": "Content",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Submitted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000001",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf"
}
```

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Added account-derived identity, per-application contacts, three-window validation and separate release of applicant-facing screening outcomes. The examples exercise both sides of the intake lock and the private-note boundary.

2026-11-25 — Added per-application revision checks to screening publication after the PR #4 review.

2026-11-25 — Clarified which screening fields remain stable when retrying after a private-note edit.

2026-12-04 — Moved the thirty intake and screening examples to the transcript. Duplicate submissions return the owned ID in a 409 error. CV validation uses bytes and size, uploads use generated private storage names and downloads return stored bytes. Added fresh-seed ownership, note and upload checks.
