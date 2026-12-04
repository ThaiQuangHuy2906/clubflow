# Demo lifecycle · reproducible time and creation

## POST /api/demo/steps

Executive only in the demo profile. The Executive campaign read advertises the capability, server time and whether creation is available. No query/path parameters. Send one required string `action`. No caller-provided clock or campaign ID. Invalid actions or fields return 400 VALIDATION. Wrong role gives 403 FORBIDDEN. When the profile is disabled the operation returns 404 NOT_FOUND. A success returns `{action,serverTime,canBegin}`. All time checks for deadlines and interview completion use this same clock.

| Action | Preconditions and effect |
|---|---|
| beginCreation | Once per explicit seed, before any successful business write or time advance. Atomically clear the seed campaign, configuration, applications, stored CV associations, schedule, assessments, decisions and notifications. Clear intake-window locks, published screening snapshots, interview handling and campaign release state. Keep all accounts and their five-field profiles, tokens and base room/interviewer catalogues. Reset ID counters, clock stays at its initial instant. Next campaign is CF-2026-01, first applications A01/A02. A second attempt or an attempt after a business write returns 409 CREATION_UNAVAILABLE. |
| pastClose | With a published campaign, target exactly one minute after its configured closing instant. In the demo timeline this is Nov 21 at 00:00 +07:00. |
| pastInterviews | With interview setup, target exactly one minute after the end of its configured window on the interview date. In the demo timeline this is Nov 24 at 12:01 +07:00. |

An advance changes only the clock and closes the one-shot creation option. Preserve all records, statuses and access restrictions. An equal target returns the same successful state (safe retry), an earlier one returns 409 CLOCK_BACKWARD, a missing prerequisite returns 409 CAMPAIGN_REQUIRED or SETUP_REQUIRED respectively. Check and update atomically. Reads, logins, previews, failed requests and ordinary business actions never advance time. A successful business write consumes creation eligibility. The marking seed initializes the clock from `APP_TODAY` and restores creation eligibility. Persist the current clock, locks, records, release and consumed eligibility across ordinary restarts. A new process starts from committed database state. JWT expiry follows actual elapsed time. Automatic sign-ins for checker tokens do not consume it.

## Fresh-seed examples

An Applicant cannot begin creation. An invalid Executive step leaves the original clock and creation eligibility visible in the draft read. See [the full sequence](10-walkthrough.md#forward-only-clock) for the ordered actions and responses.

```http
POST /api/demo/steps
Authorization: Bearer {{token:studentA}}
Content-Type: application/json

{"action":"beginCreation"}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

```http
POST /api/demo/steps
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"action":"unsupported"}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"error":{"code":"VALIDATION","message":"Check the highlighted fields.","fields":{"action":"Choose a supported demo step."}}}
```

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

## Changes

Initial T1 proposal for team review, 2026-11-23.

2026-11-23 — Specified the new per-campaign state reset by the pristine creation walkthrough.

2026-12-04 — Moved the backward-clock refusal to the end of the transcript. Added fresh-seed role, validation and eligibility checks. PA4 persists the business clock and one-shot creation eligibility across restarts.
