/* Verified ClubFlow Presentation Content & Metadata
 * Source candidate: feat/ui-ux-redesign @ 9b67b7a8826d5ff78be806cd7b7b55a70edb8dc8 (Draft PR #56 open)
 * Reference main: a5204f55df578639bad95d007873e90370914979 | Immutable tag final: 576fe5a61d5df8f41153e597cebecbce79ad5ce0
 * Strictly English on all slides, zero Em Dashes (U+2014) and zero Middle Dots (U+00B7).
 */

export const DECK_META = {
  project: 'ClubFlow',
  course: 'CSC13008 Web Application Development, HCMUS',
  teamIds: '24127044-24127177-24127505',
  pdfFilename: '24127044-24127177-24127505_slides.pdf',
  releaseStatus: 'Candidate',
  candidateBranch: 'feat/ui-ux-redesign',
  candidateSha: '9b67b7a8826d5ff78be806cd7b7b55a70edb8dc8',
  candidateShortSha: '9b67b7a',
  prStatus: 'Draft PR #56 open',
  mainSha: 'a5204f55df578639bad95d007873e90370914979',
  finalTagSha: '576fe5a61d5df8f41153e597cebecbce79ad5ce0',
  totalTargetSeconds: 30,
};

export const SLIDES_DATA = [
  {
    id: 'slide-1',
    index: '01',
    shortLabel: 'Scope & PO Decisions',
    eyebrow: 'SCOPE AND PRODUCT-OWNER DECISIONS',
    title: 'ClubFlow connects every stage of student club recruitment.',
    subtitle: 'One club, one active campaign, one interview day, from public discovery to owner-only final notices.',
    takeaway: 'All six stages run live on the Express API and PostgreSQL database across public and role-scoped views.',
    targetSeconds: 10,
    speakerScript:
      'ClubFlow runs student club recruitment from publishing to final results across public visitors, three roles, and two Product Owner decisions.',
    keyMessage: 'Complete six-stage recruitment lifecycle, clear Public Visitor vs 3-role model, and both verified Product Owner decisions.',
    cues: [
      'Open with the hero headline while the six-stage recruitment journey traces cleanly left to right.',
      'Point to the real Applicant Portal screenshot showing independent A01 Pass and A02 Fail tracking.',
      'Reference Product Owner Decisions 1 and 2 on the left, then advance cleanly near 00:10.',
    ],
  },
  {
    id: 'slide-2',
    index: '02',
    shortLabel: 'System Architecture',
    eyebrow: 'ONE ARCHITECTURE DIAGRAM',
    title: 'System Architecture and Security Boundaries',
    subtitle: 'Same-origin React client, Express 5 REST API, PostgreSQL 17 persistence, and isolated private CV storage',
    takeaway: 'Browser stays same-origin on relative /api without permissive CORS; Express enforces live DB auth and private CV streaming.',
    targetSeconds: 10,
    speakerScript:
      'React calls our Express API through same-origin routes, backed by JWT and database authorization, PostgreSQL, and private PDF storage.',
    keyMessage: 'Strict boundary separation: Browser -> Same-Origin /api (no open CORS) -> Express 5 (27 ops) -> PostgreSQL 17 (23 tables) & Private CV Storage.',
    cues: [
      'Let the request packet travel along the corridors from React through Same-Origin /api, Express Auth & Modules, to PostgreSQL and back.',
      'Private CV Storage stays outside standard SQL requests and activates only on authorized CV upload or download.',
      'Do not click trace buttons during the 30-second pass; advance cleanly to Slide 3 near 00:20.',
    ],
  },
  {
    id: 'slide-3',
    index: '03',
    shortLabel: 'What Does Not Work Yet',
    eyebrow: 'KNOWN LIMITATIONS AND BOUNDARIES',
    title: 'What Does Not Work Yet',
    subtitle: 'Core recruitment flows work end to end. Two product gaps and two intentional boundaries remain.',
    takeaway: 'Core recruitment flows work end to end; remaining gaps and scope boundaries are explicit, visible, and documented.',
    targetSeconds: 10,
    speakerScript:
      'Core flows work. Remaining gaps are unsaved preview exit prompts and undecided screening notices, plus out-of-scope withdrawal and server-only linting.',
    keyMessage: 'Clear priority separation: 2 direct product gaps (top) above 2 intentional scope and workflow boundaries (bottom).',
    cues: [
      'Deliver calmly: open with "Core flows work", then name the two direct product gaps first.',
      'Reference the annotated live /executive/schedule capture showing the active inline warning without a leave-page modal.',
      'Finish cleanly under 30 seconds and transition directly into the live demo.',
    ],
  },
];
