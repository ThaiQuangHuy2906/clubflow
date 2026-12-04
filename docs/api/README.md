# ClubFlow API contract

This contract covers C1–C11 for one club, one active campaign and one interview date. All client paths are relative to `/api`. The index defines 27 operations. Files 01–09 specify the PA4 wire contract. File 10 exercises those operations in a single lifecycle. The historical PA3 behavior is preserved at `23882cc`.

## Endpoint index

| Method | Path | Allowed caller | Resource |
|---|---|---|---|
| POST | `/api/auth/login` | Public | [01-auth](01-auth.md) |
| GET | `/api/campaign` | Public (Applicant projection with token) | [02-campaign](02-campaign.md) |
| GET | `/api/campaign/draft` | Executive | [02-campaign](02-campaign.md) |
| PUT | `/api/campaign/draft` | Executive | [02-campaign](02-campaign.md) |
| POST | `/api/campaign/publication` | Executive | [02-campaign](02-campaign.md) |
| GET | `/api/campaign/setup` | Executive | [03-setup](03-setup.md) |
| PUT | `/api/campaign/setup` | Executive | [03-setup](03-setup.md) |
| POST | `/api/applications` | Applicant | [04-applications](04-applications.md) |
| GET | `/api/applications` | Applicant, Executive | [04-applications](04-applications.md) |
| GET | `/api/applications/export` | Executive | [04-applications](04-applications.md) |
| GET | `/api/applications/:id` | Applicant (owner), Executive | [04-applications](04-applications.md) |
| GET | `/api/applications/:id/cv` | Applicant (owner), Interviewer (assigned after confirmation), Executive | [04-applications](04-applications.md) |
| PATCH | `/api/applications/:id/screening` | Executive | [04-applications](04-applications.md) |
| POST | `/api/applications/:id/screening/publication` | Executive | [04-applications](04-applications.md) |
| GET | `/api/schedule` | Executive | [05-schedule](05-schedule.md) |
| POST | `/api/schedule/draft` | Executive | [05-schedule](05-schedule.md) |
| PUT | `/api/schedule` | Executive | [05-schedule](05-schedule.md) |
| GET | `/api/schedule/export` | Executive | [05-schedule](05-schedule.md) |
| POST | `/api/schedule/confirmation` | Executive | [05-schedule](05-schedule.md) |
| GET | `/api/interviews` | Interviewer | [06-interviews](06-interviews.md) |
| GET | `/api/interviews/:id` | Interviewer (assigned) | [06-interviews](06-interviews.md) |
| POST | `/api/interviews/:id/assessment` | Interviewer (assigned) | [06-interviews](06-interviews.md) |
| GET | `/api/results` | Executive | [07-results](07-results.md) |
| PUT | `/api/applications/:id/result` | Executive | [07-results](07-results.md) |
| POST | `/api/results/publication` | Executive | [07-results](07-results.md) |
| GET | `/api/notifications` | Applicant | [08-notifications](08-notifications.md) |
| POST | `/api/demo/steps` | Executive (demo profile) | [09-demo](09-demo.md) |

## Requests and errors

Send `Authorization: Bearer <token>` on authenticated requests, including file downloads. The session establishes identity and role. Never accept either from a submitted form. On the public campaign read, omitting the header selects the public projection. Supplying an invalid token returns 401. Scope every lookup and export on the server.

Bodies and replies are UTF-8 JSON unless marked multipart, PDF or CSV. GET has no body. An action marked empty accepts `{}` or no body. Only documented path/query/body fields are accepted. A write validates the whole request before it changes anything. Trim human-entered text except passwords. String limits count Unicode code points after trimming. IDs are case-sensitive strings. Campaign row IDs are client-chosen, stable slugs matching `[a-z][a-z0-9-]{0,39}`. Other resource IDs are opaque values returned by the API. Dates use `YYYY-MM-DD`, times `HH:mm`, and instants include seconds and UTC offset. The demo uses UTC+07:00. All interviews occupy half-open intervals: ending at 09:20 permits another to start at 09:20.

Every error uses `{"error":{"code":"…","message":"…","fields":{}}}`. All three keys are required. `fields` maps a string to one human-readable message per invalid field or affected record. For arrays, address a row by its stable ID, e.g. `departments.media.positions.content.quota` or `assignments.A01.roomId`. A malformed or duplicate row ID uses the submitted zero-based index. Use `body` for malformed JSON or a non-object, the parameter name for a query error. A business conflict may carry record-specific details. For 409 DUPLICATE_APPLICATION, `fields.applicationId` is the owned ID that the Applicant can open. Validation and state errors preserve all prior state.

| Status | Meaning and scope |
|---|---|
| 200 / 201 | Successful read/action or application/assessment creation as shown in the resource. |
| 400 VALIDATION | Malformed input, unexpected field or invalid value. Return all independently detectable field errors. |
| 401 UNAUTHENTICATED | Credentials rejected at login, or required token missing, invalid or expired. |
| 403 FORBIDDEN | Invalid role or a known ID outside the caller's permitted records. Return the same generic message and no private fields. |
| 404 NOT_FOUND | Unknown route or ID, including an interview that has not been created by confirmation. Singleton empty states are specified per resource. |
| 409 | Valid request conflicts with current state. Resource sections name the codes. LOCKED covers writes to confirmed configuration, applications and schedule. |
| 500 INTERNAL_ERROR | Unexpected PA4 server failure. Return `The server could not complete the request.` and empty fields. Exclude stack traces, SQL, storage paths and secrets. The historical PA3 error mode uses `MOCK_ERROR`. |

The shared 400/401/403/404/500 rules apply to every operation for which that condition is possible, including binary endpoints (errors are JSON). Check authentication and role before returning resource data. Enforce scope before validation or mutation of an existing record. No private screening notes in Applicant/Interviewer projections, exports for those audiences, or error messages. Confirmed interviews, pending decisions and publication are distinct states.

## Reproducing the two stories

**Direct routes.** On the fresh marking seed the business clock reads 2026-11-16 08:00 +07:00. The campaign below is published, with Content, Communications and Events. Applications open Nov 15 08:00, close Nov 20 23:59, review is planned for Nov 21–22, and interviews run Nov 24 09:00–12:00. Review may start during intake. Student A (`U-A`) owns submitted A01 Content and A02 Communications. A second student (`U-B`) owns submitted A03 Content. All three selected the first three advertised windows, covering 09:00–10:00. The intake date and window catalogue are already frozen. On this seed A03 was submitted at 07:50 and A01/A02 at 08:00 on Nov 16. With all three shortlisted, first-fit processes A03, A01, A02. The creation walkthrough starts with no applications. Both interviewers are qualified for Content and Communications and available throughout the window. Rooms A/B/C are selected. The catalogue IDs appear in [setup](03-setup.md). The next direct-seed application is A04. The Executive detail of seeded A01 contains the synthetic private note `PA4 internal: verify the Content writing sample.`. No Applicant or Interviewer projection, export, download or error exposes it. A01 created during the walkthrough starts with an empty private note. The direct seed includes readable private CVs. No saved schedule, interviews, assessments, final decisions or notifications exist. Direct routes may show the appropriate prerequisite until their stage.

**Ordered and isolated replay.** The checker loads the named-login template from 01 even when selecting another file. In a full run it sends README first, then 01–10. Files README and 01–09 contain direct-seed reads, logins and refusals that preserve eligibility. The [creation walkthrough](10-walkthrough.md) begins with the Executive creation action and carries its own state from an empty campaign through publication, assessment, results and notifications. IDs in its requests are deterministic. The [inventory](../../PA4_Todo.md#historical-example-inventory) maps all original pairs to their destinations.

For PA4 marking, explicitly seed the designated database before a full run, or separately before **each** `--only <filename.md>` run, and start Express in the demo profile. Use `node tools/contract-check.mjs --base http://localhost:3001` from the repository root, adding `--only 10-walkthrough.md` for the isolated lifecycle. An ordinary server restart retains business time, state, locks, release and creation eligibility. Only an explicit seed restores the direct story. Check response values as well as pass counts. The checker does not compare response headers or prove binary equality, absence of a private file, or durable restart behavior. Verify those properties in the real HTTP tests and integration checks.

For historical comparison, a fresh `node mock/server.mjs` in normal mode restores the PA3 in-memory seed. Its opaque tokens, injected errors, empty A01 note, filename/MIME gate, sample fallback for generated PDF bytes and duplicate 200 differ from PA4. PDF and CSV checker examples specify headers and omit a body. Inspect their four expected binary/text notes and check actual headers, file bytes and CSV rows independently.

The Executive first checks that the demo control is available on the direct seed.

```http
GET /api/campaign/draft
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": "CF-2026-01",
  "draft": {
    "name": "Creative Club Recruitment 2026",
    "hostClub": "Student Creative Club",
    "description": "Join the club for the autumn term.",
    "opensAt": "2026-11-15T08:00:00+07:00",
    "closesAt": "2026-11-20T23:59:00+07:00",
    "instructions": "Choose a position and attach a PDF CV.",
    "departments": [
      {
        "id": "media",
        "name": "Media",
        "positions": [
          {
            "id": "content",
            "name": "Content",
            "quota": 3,
            "description": "Write club stories.",
            "requirements": "Writing sample"
          },
          {
            "id": "comms",
            "name": "Communications",
            "quota": 2,
            "description": "Plan club outreach.",
            "requirements": "Teamwork"
          }
        ]
      },
      {
        "id": "operations",
        "name": "Operations",
        "positions": [
          {
            "id": "events",
            "name": "Events",
            "quota": 2,
            "description": "Coordinate club events.",
            "requirements": "Planning"
          }
        ]
      }
    ]
  },
  "published": true,
  "locked": false,
  "serverTime": "2026-11-16T08:00:00+07:00",
  "demo": {"enabled":true,"canBegin":true}
}
```

Student A opens an existing application belonging to someone else.

```http
GET /api/applications/A03
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

The Interviewer home is reachable before confirmation.

```http
GET /api/interviews
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0,"confirmed":false,"serverTime":"2026-11-16T08:00:00+07:00"}
```

## Review and change control

Huy reviews and integrates the PA4 contract in a separate commit before foundation or feature work. For each later approved change to `docs/api/` or `mock/`, record the date, what changed and why under the affected resource's final `Changes` heading. Use this index for shared or mock-only changes and name the mock path. Commit contract amendments before changing the mock or consumers. The public rulings govern intake locks, first-fit, screening visibility, written assessments and campaign-wide final publication. Whether CV rejection needs its own notification is still open. [Scheduling and assessment ruling](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28728568636841935&reply_comment_id=28731471893218276) · [Intake, screening and final-results ruling](https://www.facebook.com/groups/wad.fit.hcmus/posts/28572271735804960/?comment_id=28742432092122256&reply_comment_id=28745446111820854)

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Revised the endpoint index, direct fixtures and ordered walkthrough to match the two public product-owner replies.

2026-11-25 — The screening and final-results publication endpoints require the reviewed revision. The shared mock implements both checks in `mock/server.mjs`. Run `node --test mock/publication-revision.test.mjs` for stale-tab, sibling isolation and concurrent retry coverage.

2026-12-04 — Retained the 27 index rows and three direct reads. Defined PA4 error, privacy and durable seed behavior, plus the two marking replay modes. Moved the stateful examples to 10. The PA3 mock remains the historical comparison.
