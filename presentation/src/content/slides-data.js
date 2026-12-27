/* ClubFlow PA#6 Presentation Content & Metadata (Solutions Architect Blueprint Edition)
 * Plain English technical precision, zero internal repo hashes/PRs/log line numbers,
 * zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

export const DECK_META = {
  project: 'ClubFlow',
  course: 'CSC13008 Web Application Development, HCMUS',
  teamIds: '24127044-24127177-24127505',
  pdfFilename: '24127044-24127177-24127505_slides.pdf',
  releaseStatus: 'Official',
  demoBranch: 'main',
  demoSha: 'f647ccdce022ec47012e785c648fa6427903a1bf',
  demoShortSha: 'f647ccd',
  ciStatus: 'CI green',
  totalTargetSeconds: 40,
};

export const SLIDES_DATA = [
  {
    id: 'slide-1',
    index: '01',
    shortLabel: 'Scope & PO Decisions',
    eyebrow: 'PRODUCT SCOPE & DECISIONS',
    title: 'ClubFlow: End-to-End Student Club Recruitment',
    subtitle: 'One club, one active campaign, one interview day across four role-scoped views.',
    takeaway: 'All 11 features (F1-F11) enforce real intake, scheduling, and publication rules end to end.',
    targetSeconds: 10,
    speakerScript:
      'ClubFlow runs student club recruitment from publishing to final results across public visitors, three roles, and two Product Owner decisions.',
    keyMessage: 'Complete F1-F11 recruitment scope across four connected lifecycle stages and both Product Owner decisions.',
    cues: [
      'Frame the product in one line: one club, one campaign, one interview day across four views.',
      'Sweep left to right across the four F1-F11 stage columns showing concrete rules at each stage.',
      'Cite Product Owner Decisions 1 and 2 in the spec bar below, then advance near 00:10.',
    ],
  },
  {
    id: 'slide-2',
    index: '02',
    shortLabel: 'System Architecture',
    eyebrow: 'SYSTEM ARCHITECTURE',
    title: 'System Architecture & Security Boundaries',
    subtitle: 'Client zone, same-origin trust boundary, Express 5 REST API, PostgreSQL 17, and isolated private PDF vault',
    takeaway: 'Strict trust boundaries isolate PostgreSQL and private PDFs behind live database authorization.',
    targetSeconds: 10,
    speakerScript:
      'React calls our Express API through same-origin routes, backed by JWT and database authorization, PostgreSQL, and private PDF storage.',
    keyMessage: 'Solutions Architect C4 view: Client Zone -> Same-Origin Trust Boundary -> Express 5 Auth & 4 Services -> PostgreSQL 17 & Isolated PDF Vault.',
    cues: [
      'Follow numbered flows 1 to 4 left to right across the Same-Origin Trust Boundary into Express 5.',
      'Highlight live DB RBAC checks on every request and the isolated Private PDF Vault outside the web root.',
      'Advance cleanly to Slide 3 near 00:20.',
    ],
  },
  {
    id: 'slide-3',
    index: '03',
    shortLabel: 'What Does Not Work Yet',
    eyebrow: 'KNOWN GAPS & BOUNDARIES',
    title: 'What Does Not Work Yet',
    subtitle: 'Core recruitment flows work end to end. Two UX gaps and two intentional scope limits remain.',
    takeaway: 'Remaining gaps are visible, honest, and clearly separated from agreed product scope.',
    targetSeconds: 10,
    speakerScript:
      'Core flows work. Remaining gaps are unsaved preview exit prompts and undecided screening notices, plus out-of-scope withdrawal and backend-only linting.',
    keyMessage: 'Clear architectural separation between 2 UX gaps (left) and 2 intentional scope boundaries (right).',
    cues: [
      'Open directly with "Core flows work", then explain the two UX gaps in the amber zone on the left.',
      'Contrast them with the two intentional scope and workflow boundaries on the right.',
      'Advance cleanly to Slide 4 near 00:30.',
    ],
  },
  {
    id: 'slide-4',
    index: '04',
    shortLabel: 'Our LLM Workflow',
    eyebrow: 'ENGINEERING WORKFLOW',
    title: 'Our LLM Workflow & Quality Gates',
    subtitle: 'Scoped briefs, clean base diffs, automated CI guardrails, evolving project rules, and human-owned gates',
    takeaway: 'AI accelerates implementation while automated checks and human gates enforce engineering quality.',
    targetSeconds: 10,
    speakerScript:
      'Our LLM workflow pairs scoped briefs and automated CI gates with evolving project rules, human merges, and Tool: none team decisions.',
    keyMessage: 'Repeatable five-step AI engineering pipeline reinforced by automated CI guardrails, living rules, and non-delegable human gates.',
    cues: [
      'Trace numbered steps 1 to 5 across the upper engineering pipeline from Scoped Brief to Audit Trail.',
      'Emphasize the three governance pillars below: Automated Guardrails, Living Rules, and Human Gates (including Tool: none).',
      'Finish cleanly under 40 seconds and move straight to the live demo.',
    ],
  },
];
