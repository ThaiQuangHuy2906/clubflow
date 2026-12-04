# Creation walkthrough · C1–C11

Start with the direct marking seed, demo enabled and the initial business clock. The checker obtains sessions from the [login template](01-auth.md) and [demo accounts](../../FRONTEND.md#demo-accounts). Reads, failed requests and login leave `beginCreation` available. This file performs every business prerequisite through the API. Run the sections in order in one process, either after README and 01–09 or with `--only 10-walkthrough.md` against a separately seeded instance. The [coverage ledger](../../PA4_Todo.md#historical-example-inventory) uses one-based pair numbers within each file.

## Campaign creation and publication

The Executive consumes the pristine creation action, saves an unfinished draft, checks field errors, corrects it and publishes. The public view follows publication.

```http
POST /api/demo/steps
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"action":"beginCreation"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"action":"beginCreation","serverTime":"2026-11-16T08:00:00+07:00","canBegin":false}
```

```http
GET /api/campaign
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"campaign":null,"acceptingApplications":false}
```

```http
GET /api/campaign/draft
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": null,
  "draft": null,
  "published": false,
  "locked": false,
  "serverTime": "2026-11-16T08:00:00+07:00",
  "demo": {"enabled":true,"canBegin":false}
}
```

```http
PUT /api/campaign/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "name": "",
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
        },
        {
          "id": "temporary",
          "name": "Temporary position",
          "quota": 1,
          "description": "",
          "requirements": ""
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
    },
    {"id":"temporary-team","name":"Temporary department","positions":[]}
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": "CF-2026-01",
  "draft": {
    "name": "",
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
          },
          {
            "id": "temporary",
            "name": "Temporary position",
            "quota": 1,
            "description": "",
            "requirements": ""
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
      },
      {"id":"temporary-team","name":"Temporary department","positions":[]}
    ]
  },
  "published": false,
  "locked": false,
  "serverTime": "2026-11-16T08:00:00+07:00",
  "demo": {"enabled":true,"canBegin":false}
}
```

A zero quota fails even a draft save. The error path follows the row ID through removals and reordering. The earlier saved version is still available.

```http
PUT /api/campaign/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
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
          "quota": 0,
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
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"departments.media.positions.content.quota":"Enter a whole number from 1 to 999."}
  }
}
```

```http
POST /api/campaign/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "name": "",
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
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"name":"Enter the campaign name."}
  }
}
```

```http
POST /api/campaign/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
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
}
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
  "demo": {"enabled":true,"canBegin":false}
}
```

```http
GET /api/campaign
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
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
  "acceptingApplications": true
}
```

## Interview setup and applicant choices

The Executive configures the interview date, four offered windows, rooms and qualifications. Student A reads the published choices.

```http
GET /api/campaign/setup
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "settings": null,
  "catalog": {
    "positions": [
      {"id":"content","name":"Content"},
      {"id":"comms","name":"Communications"},
      {"id":"events","name":"Events"}
    ],
    "rooms": [{"id":"R-A","name":"Room A"},{"id":"R-B","name":"Room B"},{"id":"R-C","name":"Room C"}],
    "interviewers": [
      {"id":"I01","name":"Content Interviewer"},
      {"id":"I02","name":"Communications Interviewer"}
    ]
  },
  "slots": [],
  "locked": false,
  "availabilityWindows": [],
  "availabilityLocked": false
}
```

```http
PUT /api/campaign/setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "date": "2026-11-24",
  "start": "09:00",
  "end": "12:00",
  "durationMinutes": 20,
  "roomIds": ["R-A","R-B","R-C"],
  "interviewers": [
    {
      "id": "I01",
      "positionIds": ["content","comms"],
      "availability": [{"start":"09:00","end":"12:00"}]
    },
    {
      "id": "I02",
      "positionIds": ["comms","content"],
      "availability": [{"start":"09:00","end":"12:00"}]
    }
  ],
  "availabilityWindows": [
    {"start":"09:00","end":"09:20"},
    {"start":"09:20","end":"09:40"},
    {"start":"09:40","end":"10:00"},
    {"start":"10:00","end":"12:00"}
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "settings": {
    "date": "2026-11-24",
    "start": "09:00",
    "end": "12:00",
    "durationMinutes": 20,
    "roomIds": ["R-A","R-B","R-C"],
    "interviewers": [
      {
        "id": "I01",
        "positionIds": ["content","comms"],
        "availability": [{"start":"09:00","end":"12:00"}]
      },
      {
        "id": "I02",
        "positionIds": ["comms","content"],
        "availability": [{"start":"09:00","end":"12:00"}]
      }
    ],
    "availabilityWindows": [
      {"start":"09:00","end":"09:20"},
      {"start":"09:20","end":"09:40"},
      {"start":"09:40","end":"10:00"},
      {"start":"10:00","end":"12:00"}
    ]
  },
  "catalog": {
    "positions": [
      {"id":"content","name":"Content"},
      {"id":"comms","name":"Communications"},
      {"id":"events","name":"Events"}
    ],
    "rooms": [{"id":"R-A","name":"Room A"},{"id":"R-B","name":"Room B"},{"id":"R-C","name":"Room C"}],
    "interviewers": [
      {"id":"I01","name":"Content Interviewer"},
      {"id":"I02","name":"Communications Interviewer"}
    ]
  },
  "slots": [
    {"id":"2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"2026-11-24_1000_1020","date":"2026-11-24","start":"10:00","end":"10:20"},
    {"id":"2026-11-24_1020_1040","date":"2026-11-24","start":"10:20","end":"10:40"},
    {"id":"2026-11-24_1040_1100","date":"2026-11-24","start":"10:40","end":"11:00"},
    {"id":"2026-11-24_1100_1120","date":"2026-11-24","start":"11:00","end":"11:20"},
    {"id":"2026-11-24_1120_1140","date":"2026-11-24","start":"11:20","end":"11:40"},
    {"id":"2026-11-24_1140_1200","date":"2026-11-24","start":"11:40","end":"12:00"}
  ],
  "locked": false,
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ],
  "availabilityLocked": false
}
```

This read is the handoff from C4 to C5. The first three window IDs are submitted in [applications](04-applications.md).

```http
GET /api/campaign
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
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
  "acceptingApplications": true,
  "profile": {
    "studentName": "Student A",
    "studentNumber": "ST01",
    "faculty": "Information Technology",
    "email": "studenta@clubflow.test",
    "phone": "0900000001"
  },
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ]
}
```

## Intake and screening

Check invalid multipart requests before accepting A01. Freeze the windows, vary and restore the slot duration, return the owned ID on duplicate, then accept A02. A02 uploads the repository PDF with an untrusted path in the multipart filename. Read each projection before and after screening publication.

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
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F "cv=@{{file:cv.pdf:200KB}};type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"availabilityWindowIds":"Select at least three distinct offered windows."}
  }
}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "studentNumber=ST99" \
  -F "cv=@{{file:cv.pdf:200KB}};type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"studentNumber":"This field comes from your account."}
  }
}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F "cv=@{{file:cv.pdf:200KB}};type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION",
    "message": "Check the highlighted fields.",
    "fields": {"availabilityWindowIds":"Select at least three distinct offered windows."}
  }
}
```

```http
GET /api/campaign/setup
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "settings": {
    "date": "2026-11-24",
    "start": "09:00",
    "end": "12:00",
    "durationMinutes": 20,
    "roomIds": ["R-A","R-B","R-C"],
    "interviewers": [
      {
        "id": "I01",
        "positionIds": ["content","comms"],
        "availability": [{"start":"09:00","end":"12:00"}]
      },
      {
        "id": "I02",
        "positionIds": ["comms","content"],
        "availability": [{"start":"09:00","end":"12:00"}]
      }
    ],
    "availabilityWindows": [
      {"start":"09:00","end":"09:20"},
      {"start":"09:20","end":"09:40"},
      {"start":"09:40","end":"10:00"},
      {"start":"10:00","end":"12:00"}
    ]
  },
  "catalog": {
    "positions": [
      {"id":"content","name":"Content"},
      {"id":"comms","name":"Communications"},
      {"id":"events","name":"Events"}
    ],
    "rooms": [{"id":"R-A","name":"Room A"},{"id":"R-B","name":"Room B"},{"id":"R-C","name":"Room C"}],
    "interviewers": [
      {"id":"I01","name":"Content Interviewer"},
      {"id":"I02","name":"Communications Interviewer"}
    ]
  },
  "slots": [
    {"id":"2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"2026-11-24_1000_1020","date":"2026-11-24","start":"10:00","end":"10:20"},
    {"id":"2026-11-24_1020_1040","date":"2026-11-24","start":"10:20","end":"10:40"},
    {"id":"2026-11-24_1040_1100","date":"2026-11-24","start":"10:40","end":"11:00"},
    {"id":"2026-11-24_1100_1120","date":"2026-11-24","start":"11:00","end":"11:20"},
    {"id":"2026-11-24_1120_1140","date":"2026-11-24","start":"11:20","end":"11:40"},
    {"id":"2026-11-24_1140_1200","date":"2026-11-24","start":"11:40","end":"12:00"}
  ],
  "locked": false,
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ],
  "availabilityLocked": false
}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@{{file:cv.pdf:5MB}};type=application/pdf"
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"A01","created":true}
```

The first accepted application freezes the offered windows. The Executive can still change the interview duration, and the Applicant sees the same windows. Restore 20 minutes for the walkthrough.

```http
PUT /api/campaign/setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "date": "2026-11-24",
  "start": "09:00",
  "end": "12:00",
  "durationMinutes": 20,
  "roomIds": ["R-A","R-B","R-C"],
  "interviewers": [
    {
      "id": "I01",
      "positionIds": ["content","comms"],
      "availability": [{"start":"09:00","end":"12:00"}]
    },
    {
      "id": "I02",
      "positionIds": ["comms","content"],
      "availability": [{"start":"09:00","end":"12:00"}]
    }
  ],
  "availabilityWindows": [
    {"start":"09:00","end":"09:20"},
    {"start":"09:20","end":"09:40"},
    {"start":"09:40","end":"10:00"}
  ]
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "AVAILABILITY_LOCKED",
    "message": "Applicant availability is already in use.",
    "fields": {"availabilityWindows":"Keep the windows offered at first submission."}
  }
}
```

```http
PUT /api/campaign/setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "date": "2026-11-24",
  "start": "09:00",
  "end": "12:00",
  "durationMinutes": 30,
  "roomIds": ["R-A","R-B","R-C"],
  "interviewers": [
    {
      "id": "I01",
      "positionIds": ["content","comms"],
      "availability": [{"start":"09:00","end":"12:00"}]
    },
    {
      "id": "I02",
      "positionIds": ["comms","content"],
      "availability": [{"start":"09:00","end":"12:00"}]
    }
  ],
  "availabilityWindows": [
    {"start":"09:00","end":"09:20"},
    {"start":"09:20","end":"09:40"},
    {"start":"09:40","end":"10:00"},
    {"start":"10:00","end":"12:00"}
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "settings": {
    "date": "2026-11-24",
    "start": "09:00",
    "end": "12:00",
    "durationMinutes": 30,
    "roomIds": ["R-A","R-B","R-C"],
    "interviewers": [
      {
        "id": "I01",
        "positionIds": ["content","comms"],
        "availability": [{"start":"09:00","end":"12:00"}]
      },
      {
        "id": "I02",
        "positionIds": ["comms","content"],
        "availability": [{"start":"09:00","end":"12:00"}]
      }
    ],
    "availabilityWindows": [
      {"start":"09:00","end":"09:20"},
      {"start":"09:20","end":"09:40"},
      {"start":"09:40","end":"10:00"},
      {"start":"10:00","end":"12:00"}
    ]
  },
  "catalog": {
    "positions": [
      {"id":"content","name":"Content"},
      {"id":"comms","name":"Communications"},
      {"id":"events","name":"Events"}
    ],
    "rooms": [{"id":"R-A","name":"Room A"},{"id":"R-B","name":"Room B"},{"id":"R-C","name":"Room C"}],
    "interviewers": [
      {"id":"I01","name":"Content Interviewer"},
      {"id":"I02","name":"Communications Interviewer"}
    ]
  },
  "slots": [
    {"id":"2026-11-24_0900_0930","date":"2026-11-24","start":"09:00","end":"09:30"},
    {"id":"2026-11-24_0930_1000","date":"2026-11-24","start":"09:30","end":"10:00"},
    {"id":"2026-11-24_1000_1030","date":"2026-11-24","start":"10:00","end":"10:30"},
    {"id":"2026-11-24_1030_1100","date":"2026-11-24","start":"10:30","end":"11:00"},
    {"id":"2026-11-24_1100_1130","date":"2026-11-24","start":"11:00","end":"11:30"},
    {"id":"2026-11-24_1130_1200","date":"2026-11-24","start":"11:30","end":"12:00"}
  ],
  "locked": false,
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ],
  "availabilityLocked": true
}
```

```http
GET /api/campaign
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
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
  "acceptingApplications": true,
  "profile": {
    "studentName": "Student A",
    "studentNumber": "ST01",
    "faculty": "Information Technology",
    "email": "studenta@clubflow.test",
    "phone": "0900000001"
  },
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ]
}
```

```http
PUT /api/campaign/setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "date": "2026-11-24",
  "start": "09:00",
  "end": "12:00",
  "durationMinutes": 20,
  "roomIds": ["R-A","R-B","R-C"],
  "interviewers": [
    {
      "id": "I01",
      "positionIds": ["content","comms"],
      "availability": [{"start":"09:00","end":"12:00"}]
    },
    {
      "id": "I02",
      "positionIds": ["comms","content"],
      "availability": [{"start":"09:00","end":"12:00"}]
    }
  ],
  "availabilityWindows": [
    {"start":"09:00","end":"09:20"},
    {"start":"09:20","end":"09:40"},
    {"start":"09:40","end":"10:00"},
    {"start":"10:00","end":"12:00"}
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "settings": {
    "date": "2026-11-24",
    "start": "09:00",
    "end": "12:00",
    "durationMinutes": 20,
    "roomIds": ["R-A","R-B","R-C"],
    "interviewers": [
      {
        "id": "I01",
        "positionIds": ["content","comms"],
        "availability": [{"start":"09:00","end":"12:00"}]
      },
      {
        "id": "I02",
        "positionIds": ["comms","content"],
        "availability": [{"start":"09:00","end":"12:00"}]
      }
    ],
    "availabilityWindows": [
      {"start":"09:00","end":"09:20"},
      {"start":"09:20","end":"09:40"},
      {"start":"09:40","end":"10:00"},
      {"start":"10:00","end":"12:00"}
    ]
  },
  "catalog": {
    "positions": [
      {"id":"content","name":"Content"},
      {"id":"comms","name":"Communications"},
      {"id":"events","name":"Events"}
    ],
    "rooms": [{"id":"R-A","name":"Room A"},{"id":"R-B","name":"Room B"},{"id":"R-C","name":"Room C"}],
    "interviewers": [
      {"id":"I01","name":"Content Interviewer"},
      {"id":"I02","name":"Communications Interviewer"}
    ]
  },
  "slots": [
    {"id":"2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"2026-11-24_1000_1020","date":"2026-11-24","start":"10:00","end":"10:20"},
    {"id":"2026-11-24_1020_1040","date":"2026-11-24","start":"10:20","end":"10:40"},
    {"id":"2026-11-24_1040_1100","date":"2026-11-24","start":"10:40","end":"11:00"},
    {"id":"2026-11-24_1100_1120","date":"2026-11-24","start":"11:00","end":"11:20"},
    {"id":"2026-11-24_1120_1140","date":"2026-11-24","start":"11:20","end":"11:40"},
    {"id":"2026-11-24_1140_1200","date":"2026-11-24","start":"11:40","end":"12:00"}
  ],
  "locked": false,
  "availabilityWindows": [
    {"id":"W-2026-11-24_0900_0920","date":"2026-11-24","start":"09:00","end":"09:20"},
    {"id":"W-2026-11-24_0920_0940","date":"2026-11-24","start":"09:20","end":"09:40"},
    {"id":"W-2026-11-24_0940_1000","date":"2026-11-24","start":"09:40","end":"10:00"},
    {"id":"W-2026-11-24_1000_1200","date":"2026-11-24","start":"10:00","end":"12:00"}
  ],
  "availabilityLocked": true
}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=content -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@{{file:cv.pdf:200KB}};type=application/pdf"
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"DUPLICATE_APPLICATION","message":"You have already applied for this position.","fields":{"applicationId":"A01"}}}
```

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=comms -F email=studenta@clubflow.test -F phone=0900000099 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@mock/data/sample-cv.pdf;filename=../../portfolio/cv.pdf;type=application/pdf"
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"id":"A02","created":true}
```

```http
GET /api/applications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "A01",
      "campaignId": "CF-2026-01",
      "positionId": "content",
      "positionName": "Content",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Submitted",
      "interview": null,
      "result": null,
      "applicantReason": null
    },
    {
      "id": "A02",
      "campaignId": "CF-2026-01",
      "positionId": "comms",
      "positionName": "Communications",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Submitted",
      "interview": null,
      "result": null,
      "applicantReason": null
    }
  ],
  "total": 2
}
```

```http
GET /api/applications?q=Student&status=Submitted&positionId=content&sort=id&order=asc&page=1&pageSize=1
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "A01",
      "campaignId": "CF-2026-01",
      "positionId": "content",
      "positionName": "Content",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Submitted",
      "interview": null,
      "result": null,
      "applicantId": "U-A",
      "studentName": "Student A",
      "studentNumber": "ST01"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 1,
  "statistics": {"applications":2,"applicants":1,"submitted":2,"shortlisted":0,"rejected":0},
  "locked": false
}
```

```http
GET /api/applications/export?status=Submitted&sort=id
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: text/csv; charset=utf-8
Content-Disposition: attachment; filename="applications.csv"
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
  "privateNote": "",
  "revision": 0,
  "publishedScreening": null,
  "locked": false
}
```

```http
GET /api/applications/A99
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"Application not found.","fields":{}}}
```

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="cv.pdf"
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

```http
PATCH /api/applications/A01/screening
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"privateNote":"Writing sample reviewed.","status":"Shortlisted"}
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
  "status": "Shortlisted",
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
  "privateNote": "Writing sample reviewed.",
  "revision": 1,
  "publishedScreening": null,
  "locked": false
}
```

```http
PATCH /api/applications/A02/screening
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "Rejected",
  "applicantReason": "The outreach sample was missing.",
  "privateNote": "Internal second review requested."
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Rejected",
  "interview": null,
  "result": null,
  "applicantReason": "The outreach sample was missing.",
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf",
  "applicantId": "U-A",
  "privateNote": "Internal second review requested.",
  "revision": 1,
  "publishedScreening": null,
  "locked": false
}
```

```http
GET /api/applications/A02
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Submitted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf"
}
```

In the creation walkthrough the Executive releases both outcomes. A02’s owner sees the public reason. A second review then shortlists A02. The owner sees the revision only after it too is released.

```http
POST /api/applications/A01/screening/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":1}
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
  "status": "Shortlisted",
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
  "privateNote": "Writing sample reviewed.",
  "revision": 1,
  "publishedScreening": {"status":"Shortlisted","applicantReason":null},
  "locked": false
}
```

```http
POST /api/applications/A02/screening/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":1}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Rejected",
  "interview": null,
  "result": null,
  "applicantReason": "The outreach sample was missing.",
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf",
  "applicantId": "U-A",
  "privateNote": "Internal second review requested.",
  "revision": 1,
  "publishedScreening": {"status":"Rejected","applicantReason":"The outreach sample was missing."},
  "locked": false
}
```

```http
GET /api/applications/A02
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Rejected",
  "interview": null,
  "result": null,
  "applicantReason": "The outreach sample was missing.",
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf"
}
```

```http
PATCH /api/applications/A02/screening
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"Shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Shortlisted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf",
  "applicantId": "U-A",
  "privateNote": "Internal second review requested.",
  "revision": 2,
  "publishedScreening": {"status":"Rejected","applicantReason":"The outreach sample was missing."},
  "locked": false
}
```

A second tab still holds the previous revision. Its publication attempt preserves the owner-visible state.

```http
POST /api/applications/A02/screening/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":1}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"STALE_REVISION","message":"Reload and review the current decisions before publishing.","fields":{}}}
```

After reviewing the current values, the Executive publishes the matching revision.

```http
POST /api/applications/A02/screening/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":2}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Shortlisted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf",
  "applicantId": "U-A",
  "privateNote": "Internal second review requested.",
  "revision": 2,
  "publishedScreening": {"status":"Shortlisted","applicantReason":null},
  "locked": false
}
```

```http
GET /api/applications/A02
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Shortlisted",
  "interview": null,
  "result": null,
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf"
}
```

## Schedule editing and confirmation

Generate and save a draft. Verify the deadline, incomplete assignments and applicant overlap independently, then repair the saved revision and confirm. Check the lock and CSV export.

```http
POST /api/schedule/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "action": "generate",
  "revision": 0,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"}
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Preview",
  "revision": 0,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":2,"unassigned":0,"conflict":0,"confirmed":0}
}
```

In the first saved draft the Executive assigns A02 to its Communications interviewer. Both have valid, non-overlapping assignments.

```http
PUT /api/schedule
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "revision": 0,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 1,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":2,"unassigned":0,"conflict":0,"confirmed":0}
}
```

```http
GET /api/schedule
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 1,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":2,"unassigned":0,"conflict":0,"confirmed":0}
}
```

**Open window only.** Both applications are reviewed and the saved draft is valid.

```http
POST /api/schedule/confirmation
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":1}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "CONFIRMATION_BLOCKED",
    "message": "The schedule cannot be confirmed.",
    "fields": {"deadline":"Applications are still open."}
  }
}
```

```http
POST /api/demo/steps
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"action":"pastClose"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"action":"pastClose","serverTime":"2026-11-21T00:00:00+07:00","canBegin":false}
```

A form opened earlier may still submit. The deadline check applies to the unused Events position, leaving both previous applications intact.

```sh
curl -i http://localhost:3001/api/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F positionId=events -F email=studenta@clubflow.test -F phone=0900000001 \
  -F "motivation=I enjoy working with the club." \
  -F availabilityWindowIds=W-2026-11-24_0900_0920 \
  -F availabilityWindowIds=W-2026-11-24_0920_0940 \
  -F availabilityWindowIds=W-2026-11-24_0940_1000 \
  -F "cv=@{{file:cv.pdf:200KB}};type=application/pdf"
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"APPLICATIONS_CLOSED","message":"Applications are closed.","fields":{}}}
```

**Unassigned only.** Save a cleared row, then confirm the saved revision.

```http
PUT /api/schedule
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "revision": 1,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {"applicationId":"A02","slotId":null,"interviewerId":null,"roomId":null}
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 2,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": null,
      "interviewerId": null,
      "roomId": null,
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Unassigned",
      "issues": [{"code":"NO_ASSIGNMENT","resourceId":null,"applicationIds":["A02"]}]
    }
  ],
  "counts": {"total":2,"proposed":1,"unassigned":1,"conflict":0,"confirmed":0}
}
```

```http
POST /api/schedule/confirmation
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":2}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "CONFIRMATION_BLOCKED",
    "message": "The schedule cannot be confirmed.",
    "fields": {"assignments.A02":"A02 has no assignment."}
  }
}
```

**Applicant overlap only.** For the same student use the same time with different qualified interviewers and different rooms. Preview flags both IDs. GET immediately afterwards still returns the previously saved, unassigned A02. Only PUT changes that draft.

```http
POST /api/schedule/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "action": "preview",
  "revision": 2,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I02",
      "roomId": "R-B"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Preview",
  "revision": 2,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Conflict",
      "issues": [{"code":"APPLICANT_OVERLAP","resourceId":"U-A","applicationIds":["A01","A02"]}]
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I02",
      "roomId": "R-B",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Conflict",
      "issues": [{"code":"APPLICANT_OVERLAP","resourceId":"U-A","applicationIds":["A01","A02"]}]
    }
  ],
  "counts": {"total":2,"proposed":0,"unassigned":0,"conflict":2,"confirmed":0}
}
```

```http
GET /api/schedule
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 2,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": null,
      "interviewerId": null,
      "roomId": null,
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Unassigned",
      "issues": [{"code":"NO_ASSIGNMENT","resourceId":null,"applicationIds":["A02"]}]
    }
  ],
  "counts": {"total":2,"proposed":1,"unassigned":1,"conflict":0,"confirmed":0}
}
```

```http
PUT /api/schedule
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "revision": 2,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I02",
      "roomId": "R-B"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 3,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Conflict",
      "issues": [{"code":"APPLICANT_OVERLAP","resourceId":"U-A","applicationIds":["A01","A02"]}]
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I02",
      "roomId": "R-B",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Conflict",
      "issues": [{"code":"APPLICANT_OVERLAP","resourceId":"U-A","applicationIds":["A01","A02"]}]
    }
  ],
  "counts": {"total":2,"proposed":0,"unassigned":0,"conflict":2,"confirmed":0}
}
```

```http
POST /api/schedule/confirmation
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":3}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "CONFIRMATION_BLOCKED",
    "message": "The schedule cannot be confirmed.",
    "fields": {
      "assignments.A01": "A01 and A02 overlap for applicant U-A.",
      "assignments.A02": "A01 and A02 overlap for applicant U-A."
    }
  }
}
```

**Repair.** Move A02 to 09:20–09:40. Preview and save now agree, then confirmation can expose the two appointments.

```http
POST /api/schedule/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "action": "preview",
  "revision": 3,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Preview",
  "revision": 3,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":2,"unassigned":0,"conflict":0,"confirmed":0}
}
```

```http
PUT /api/schedule
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "revision": 3,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "assignments": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A"
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Draft",
  "revision": 4,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Proposed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":2,"unassigned":0,"conflict":0,"confirmed":0}
}
```

```http
POST /api/schedule/confirmation
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":4}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "state": "Confirmed",
  "revision": 5,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"},
  "rows": [
    {
      "applicationId": "A01",
      "slotId": "2026-11-24_0900_0920",
      "interviewerId": "I01",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Confirmed",
      "issues": []
    },
    {
      "applicationId": "A02",
      "slotId": "2026-11-24_0920_0940",
      "interviewerId": "I02",
      "roomId": "R-A",
      "applicantId": "U-A",
      "applicantName": "Student A",
      "positionId": "comms",
      "positionName": "Communications",
      "availableSlotIds": ["2026-11-24_0900_0920","2026-11-24_0920_0940","2026-11-24_0940_1000"],
      "status": "Confirmed",
      "issues": []
    }
  ],
  "counts": {"total":2,"proposed":0,"unassigned":0,"conflict":0,"confirmed":2}
}
```

```http
POST /api/schedule/draft
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "action": "generate",
  "revision": 5,
  "window": {"date":"2026-11-24","start":"09:00","end":"12:00"}
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"LOCKED","message":"The confirmed campaign is read-only.","fields":{}}}
```

```http
GET /api/schedule/export
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: text/csv; charset=utf-8
Content-Disposition: attachment; filename="schedule.csv"
```

## Assigned interviews and assessment

Compare the two interviewer grants and CV responses. Test early decisions and feedback, advance past the interviews and record only A01’s assessment.

```http
GET /api/interviews
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "IV-A01",
      "applicationId": "A01",
      "applicantName": "Student A",
      "positionId": "content",
      "positionName": "Content",
      "date": "2026-11-24",
      "start": "09:00",
      "end": "09:20",
      "roomId": "R-A",
      "roomName": "Room A",
      "interviewerId": "I01",
      "canAssess": false,
      "assessment": null
    }
  ],
  "total": 1,
  "confirmed": true,
  "serverTime": "2026-11-21T00:00:00+07:00"
}
```

```http
GET /api/interviews/IV-A01
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "IV-A01",
  "applicationId": "A01",
  "applicantName": "Student A",
  "positionId": "content",
  "positionName": "Content",
  "date": "2026-11-24",
  "start": "09:00",
  "end": "09:20",
  "roomId": "R-A",
  "roomName": "Room A",
  "interviewerId": "I01",
  "canAssess": false,
  "assessment": null
}
```

```http
GET /api/interviews/IV-A02
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="cv.pdf"
```

```http
GET /api/applications/A02/cv
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

The Executive cannot record a final decision before this interview ends. After the end, an assessment is optional.

```http
PUT /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"Pass"}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "RESULT_NOT_READY",
    "message": "Wait until the confirmed interview ends.",
    "fields": {}
  }
}
```

```http
POST /api/interviews/IV-A01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{"feedback":"Clear writing and relevant examples."}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"INTERVIEW_NOT_ENDED","message":"The interview has not ended.","fields":{}}}
```

```http
POST /api/demo/steps
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"action":"pastInterviews"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"action":"pastInterviews","serverTime":"2026-11-24T12:01:00+07:00","canBegin":false}
```

```http
POST /api/interviews/IV-A01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{"feedback":"Clear writing and relevant examples."}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": "IV-A01",
  "applicationId": "A01",
  "applicantName": "Student A",
  "positionId": "content",
  "positionName": "Content",
  "date": "2026-11-24",
  "start": "09:00",
  "end": "09:20",
  "roomId": "R-A",
  "roomName": "Room A",
  "interviewerId": "I01",
  "canAssess": false,
  "assessment": {
    "feedback": "Clear writing and relevant examples.",
    "submittedAt": "2026-11-24T12:01:00+07:00"
  }
}
```

```http
POST /api/interviews/IV-A01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{"feedback":"Clear writing and relevant examples."}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"ALREADY_ASSESSED","message":"An assessment already exists.","fields":{}}}
```

A02 deliberately remains without feedback. Its assigned Interviewer can see the ended interview, and the Executive will handle the case in C11.

```http
GET /api/interviews/IV-A02
Authorization: Bearer {{token:int-comms}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "IV-A02",
  "applicationId": "A02",
  "applicantName": "Student A",
  "positionId": "comms",
  "positionName": "Communications",
  "date": "2026-11-24",
  "start": "09:20",
  "end": "09:40",
  "roomId": "R-A",
  "roomName": "Room A",
  "interviewerId": "I02",
  "canAssess": true,
  "assessment": null
}
```

## Decisions and campaign release

Save the two decisions separately. Check missing handling and stale revisions, confirm A02 absent, publish and retry. The owner sees only released results.

On the creation run, A01 has an assessment and A02 needs review.

```http
GET /api/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": null
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "NeedsReview",
      "assessment": null,
      "decision": null
    }
  ],
  "total": 2,
  "revision": 3,
  "publishedAt": null
}
```

```http
PUT /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"Pass"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A01",
  "positionId": "content",
  "positionName": "Content",
  "applicantName": "Student A",
  "interviewId": "IV-A01",
  "caseStatus": "Attended",
  "assessment": {
    "feedback": "Clear writing and relevant examples.",
    "submittedAt": "2026-11-24T12:01:00+07:00"
  },
  "decision": "Pass"
}
```

A02 first lacks both a decision and a handled case. Saving its Fail decision without feedback is valid, but publication still awaits explicit case handling.

Read the full board after the change. The publication request below uses the revision returned by this read.

```http
GET /api/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": "Pass"
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "NeedsReview",
      "assessment": null,
      "decision": null
    }
  ],
  "total": 2,
  "revision": 4,
  "publishedAt": null
}
```

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":4}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "PUBLICATION_BLOCKED",
    "message": "Resolve the outstanding campaign results.",
    "fields": {
      "applications.A02.decision": "Record a final decision.",
      "applications.A02.caseStatus": "Confirm how this interview was handled."
    }
  }
}
```

```http
PUT /api/applications/A02/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"Fail"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A02",
  "positionId": "comms",
  "positionName": "Communications",
  "applicantName": "Student A",
  "interviewId": "IV-A02",
  "caseStatus": "NeedsReview",
  "assessment": null,
  "decision": "Fail"
}
```

Read the full board after the change. The publication request below uses the revision returned by this read.

```http
GET /api/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": "Pass"
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "NeedsReview",
      "assessment": null,
      "decision": "Fail"
    }
  ],
  "total": 2,
  "revision": 5,
  "publishedAt": null
}
```

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":5}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "PUBLICATION_BLOCKED",
    "message": "Resolve the outstanding campaign results.",
    "fields": {"applications.A02.caseStatus":"Confirm how this interview was handled."}
  }
}
```

```http
GET /api/applications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "A01",
      "campaignId": "CF-2026-01",
      "positionId": "content",
      "positionName": "Content",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Shortlisted",
      "interview": {
        "id": "IV-A01",
        "date": "2026-11-24",
        "start": "09:00",
        "end": "09:20",
        "roomId": "R-A",
        "roomName": "Room A"
      },
      "result": null,
      "applicantReason": null
    },
    {
      "id": "A02",
      "campaignId": "CF-2026-01",
      "positionId": "comms",
      "positionName": "Communications",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Shortlisted",
      "interview": {
        "id": "IV-A02",
        "date": "2026-11-24",
        "start": "09:20",
        "end": "09:40",
        "roomId": "R-A",
        "roomName": "Room A"
      },
      "result": null,
      "applicantReason": null
    }
  ],
  "total": 2
}
```

```http
GET /api/notifications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0}
```

Confirm A02 was absent. Its Fail decision remains in place, with no assessment. Release both decisions and retry the same campaign action.

```http
PUT /api/applications/A02/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"caseStatus":"Absent"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A02",
  "positionId": "comms",
  "positionName": "Communications",
  "applicantName": "Student A",
  "interviewId": "IV-A02",
  "caseStatus": "Absent",
  "assessment": null,
  "decision": "Fail"
}
```

A second tab still holds the previous revision. Its publication attempt preserves the owner-visible state.

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":5}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"STALE_REVISION","message":"Reload and review the current decisions before publishing.","fields":{}}}
```

After reviewing the current values, the Executive publishes the matching revision.

Read the full board after the change. The publication request below uses the revision returned by this read.

```http
GET /api/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": "Pass"
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "Absent",
      "assessment": null,
      "decision": "Fail"
    }
  ],
  "total": 2,
  "revision": 6,
  "publishedAt": null
}
```

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":6}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": "Pass"
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "Absent",
      "assessment": null,
      "decision": "Fail"
    }
  ],
  "total": 2,
  "revision": 6,
  "publishedAt": "2026-11-24T12:01:00+07:00"
}
```

```http
POST /api/results/publication
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"revision":6}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "applicationId": "A01",
      "positionId": "content",
      "positionName": "Content",
      "applicantName": "Student A",
      "interviewId": "IV-A01",
      "caseStatus": "Attended",
      "assessment": {
        "feedback": "Clear writing and relevant examples.",
        "submittedAt": "2026-11-24T12:01:00+07:00"
      },
      "decision": "Pass"
    },
    {
      "applicationId": "A02",
      "positionId": "comms",
      "positionName": "Communications",
      "applicantName": "Student A",
      "interviewId": "IV-A02",
      "caseStatus": "Absent",
      "assessment": null,
      "decision": "Fail"
    }
  ],
  "total": 2,
  "revision": 6,
  "publishedAt": "2026-11-24T12:01:00+07:00"
}
```

```http
GET /api/applications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "A01",
      "campaignId": "CF-2026-01",
      "positionId": "content",
      "positionName": "Content",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Shortlisted",
      "interview": {
        "id": "IV-A01",
        "date": "2026-11-24",
        "start": "09:00",
        "end": "09:20",
        "roomId": "R-A",
        "roomName": "Room A"
      },
      "result": "Pass",
      "applicantReason": null
    },
    {
      "id": "A02",
      "campaignId": "CF-2026-01",
      "positionId": "comms",
      "positionName": "Communications",
      "submittedAt": "2026-11-16T08:00:00+07:00",
      "status": "Shortlisted",
      "interview": {
        "id": "IV-A02",
        "date": "2026-11-24",
        "start": "09:20",
        "end": "09:40",
        "roomId": "R-A",
        "roomName": "Room A"
      },
      "result": "Fail",
      "applicantReason": null
    }
  ],
  "total": 2
}
```

```http
GET /api/applications/A02
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": "A02",
  "campaignId": "CF-2026-01",
  "positionId": "comms",
  "positionName": "Communications",
  "submittedAt": "2026-11-16T08:00:00+07:00",
  "status": "Shortlisted",
  "interview": {
    "id": "IV-A02",
    "date": "2026-11-24",
    "start": "09:20",
    "end": "09:40",
    "roomId": "R-A",
    "roomName": "Room A"
  },
  "result": "Fail",
  "applicantReason": null,
  "studentName": "Student A",
  "studentNumber": "ST01",
  "faculty": "Information Technology",
  "email": "studenta@clubflow.test",
  "phone": "0900000099",
  "motivation": "I enjoy working with the club.",
  "availabilityWindowIds": ["W-2026-11-24_0900_0920","W-2026-11-24_0920_0940","W-2026-11-24_0940_1000"],
  "cvFileName": "cv.pdf"
}
```

## Owner notifications

Student A receives two notices. Student B has none in this creation run and cannot open A02.

```http
GET /api/notifications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    {
      "id": "N-A01",
      "applicationId": "A01",
      "positionId": "content",
      "kind": "resultPublished",
      "result": "Pass",
      "createdAt": "2026-11-24T12:01:00+07:00"
    },
    {
      "id": "N-A02",
      "applicationId": "A02",
      "positionId": "comms",
      "kind": "resultPublished",
      "result": "Fail",
      "createdAt": "2026-11-24T12:01:00+07:00"
    }
  ],
  "total": 2
}
```

Student B owns no applications in the creation run. Releasing A01 and A02 for Student A leaves Student B's inbox empty and direct access to A02 forbidden.

```http
GET /api/notifications
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"items":[],"total":0}
```

```http
GET /api/applications/A02
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":{"code":"FORBIDDEN","message":"Access denied.","fields":{}}}
```

## Forward-only clock

At the end of the interview day an earlier target is refused. The server keeps the completed workflow.

```http
POST /api/demo/steps
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"action":"pastClose"}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {"code":"CLOCK_BACKWARD","message":"The demo clock cannot move backwards.","fields":{}}
}
```

## Changes

2026-12-04 — Consolidated all 89 historical pairs from resources 02–09 in their original order. The duplicate answer now carries the existing application ID in the 409 envelope. The second successful upload uses real PDF bytes and an untrusted multipart filename. README and the login file retain the five other historical pairs.
