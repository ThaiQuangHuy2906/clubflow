(function () {
  'use strict';

  // === content/slides-data.js ===
/* Verified ClubFlow Presentation Content & Metadata
 * Official demo build: main @ f647ccdce022ec47012e785c648fa6427903a1bf (PR #59 merged, CI #51956712600 green)
 * Immutable PA5 tag final: 576fe5a61d5df8f41153e597cebecbce79ad5ce0
 * Strictly English on all slides, zero Em Dashes (U+2014) and zero Middle Dots (U+00B7).
 */
const DECK_META = {
  project: 'ClubFlow',
  course: 'CSC13008 Web Application Development, HCMUS',
  teamIds: '24127044-24127177-24127505',
  pdfFilename: '24127044-24127177-24127505_slides.pdf',
  releaseStatus: 'Official',
  demoBranch: 'main',
  demoSha: 'f647ccdce022ec47012e785c648fa6427903a1bf',
  demoShortSha: 'f647ccd',
  ciStatus: 'PR #59 merged, CI green',
  mainSha: 'f647ccdce022ec47012e785c648fa6427903a1bf',
  finalTagSha: '576fe5a61d5df8f41153e597cebecbce79ad5ce0',
  totalTargetSeconds: 30,
};
const SLIDES_DATA = [
  {
    id: 'slide-1',
    index: '01',
    shortLabel: 'Scope F1-F11 & PO',
    eyebrow: 'SCOPE F1-F11 AND PRODUCT-OWNER DECISIONS',
    title: 'ClubFlow connects every stage of student club recruitment.',
    subtitle: 'One club, one active campaign, one interview day, from public discovery to owner-only notices.',
    takeaway: 'All 11 features (F1-F11) run live on the Express API and PostgreSQL database across public and role-scoped views.',
    targetSeconds: 10,
    speakerScript:
      'ClubFlow runs student club recruitment from publishing to final results across public visitors, three roles, and two Product Owner decisions.',
    keyMessage: 'Complete F1-F11 recruitment scope across six lifecycle stages, clear Public Visitor vs 3-role model, and compact Product Owner Decisions 1 and 2.',
    cues: [
      'Open with the hero headline and Scope F1-F11 matrix while the six-stage recruitment journey traces cleanly left to right.',
      'Point to the real Applicant Portal screenshot showing independent A01 Pass and A02 Fail tracking.',
      'Briefly cite Product Owner Decisions 1 and 2 below the F1-F11 grid, then advance cleanly near 00:10.',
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


  // === diagrams/lifecycle-diagram.js ===
/* Editorial 6-Stage Connected Recruitment Journey SVG (Slide 1)
 * Replaces boxed dashboard cards with a clean horizontal vector journey track,
 * custom minimal icons, semantic role tags, and progressive traveling pulse animation.
 * Sized for crisp 720p readability (every SVG text >= 15px raw / >= 10px at 720p).
 * Strictly zero Em Dashes (U+2014) and zero Middle Dots (U+00B7).
 */

const STAGES = [
  {
    code: 'F1-F4',
    title: 'Campaign & Setup',
    line1: 'Atomic UTC+7 publish,',
    line2: 'rooms & 15/20/30m slots',
    role: 'Executive / Visitor',
    accent: '#1e4fd6',
    soft: '#eef4ff',
    border: '#bfdbfe',
    ink: '#183eb0',
    icon: '<path d="M-9 5V-5L5 -10V10L-9 5Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M5 -4C8.5 -3 8.5 3 5 4M-5 6.5L-3 11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
  },
  {
    code: 'F5-F6',
    title: 'Application',
    line1: 'PDF CV, 3+ windows,',
    line2: 'one per position',
    role: 'Applicant',
    accent: '#059669',
    soft: '#ecfdf5',
    border: '#86efac',
    ink: '#046c4e',
    icon: '<path d="M-7 -10H2L8 -4V10H-7V-10Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M2 -10V-4H8M-3 1H4M-3 5.5H2" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
  },
  {
    code: 'F7',
    title: 'CV Screening',
    line1: 'Private notes, CSV,',
    line2: 'separate publish',
    role: 'Executive',
    accent: '#1e4fd6',
    soft: '#eef4ff',
    border: '#bfdbfe',
    ink: '#183eb0',
    icon: '<circle cx="-2" cy="-2" r="7.5" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M3.5 3.5L9.5 9.5M-5 -2L-2.5 0.5L2 -4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    code: 'F8-F9',
    title: 'Scheduling',
    line1: 'First-fit draft, overlap',
    line2: 'checks & 4-gate lock',
    role: 'Executive',
    accent: '#1e4fd6',
    soft: '#eef4ff',
    border: '#bfdbfe',
    ink: '#183eb0',
    icon: '<rect x="-10" y="-8" width="20" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M-10 -2H10M-5 -11V-6M5 -11V-6M-4 3.5L-1 6L5 0.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    code: 'F10',
    title: 'Interview',
    line1: 'Assigned slots & CVs,',
    line2: 'written assessment',
    role: 'Interviewer',
    accent: '#6d28d9',
    soft: '#f5f3ff',
    border: '#c4b5fd',
    ink: '#5b21b6',
    icon: '<path d="M-10 -8H10V4H1L-5 9V4H-10V-8Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M-5 -2H5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
  },
  {
    code: 'F11',
    title: 'Final Results',
    line1: 'Campaign Pass/Fail',
    line2: '& owner notices',
    role: 'Executive / Applicant',
    accent: '#059669',
    soft: '#ecfdf5',
    border: '#86efac',
    ink: '#046c4e',
    icon: '<path d="M0 -10C-5 -10 -7.5 -6.5 -7.5 -1.5V3.5L-10 6.5H10L7.5 3.5V-1.5C7.5 -6.5 5 -10 0 -10Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M-3 9.5C-2 11 2 11 3 9.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
  },
];
function renderLifecycleDiagram(prefix = 's1') {
  const railY = 50;
  const startX = 148;
  const stepX = 296;
  const circleR = 30;
  const lastX = startX + (STAGES.length - 1) * stepX;

  const baseSegments = [];
  const animatedWires = [];
  for (let i = 0; i < STAGES.length - 1; i += 1) {
    const x1 = startX + i * stepX + circleR + 10;
    const x2 = startX + (i + 1) * stepX - circleR - 10;
    const midX = (x1 + x2) / 2;
    baseSegments.push(`
      <line x1="${x1}" y1="${railY}" x2="${x2}" y2="${railY}" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round" />
      <path d="M ${midX - 5.5} ${railY - 6} L ${midX + 4.5} ${railY} L ${midX - 5.5} ${railY + 6}" fill="none" stroke="#64748b" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    `);
    animatedWires.push(`
      <path class="lc-wire-path" data-wire-idx="${i}"
        d="M ${x1} ${railY} L ${x2} ${railY}"
        fill="none" stroke="url(#${prefix}-rail-grad)" stroke-width="4.8" stroke-linecap="round" opacity="0" />
    `);
  }

  const nodes = STAGES.map((st, idx) => {
    const cx = startX + idx * stepX;
    const pillW = st.role.length > 16 ? 204 : st.role.length > 10 ? 142 : 128;
    const pillX = cx - pillW / 2;
    const codeW = st.code.length >= 5 ? 72 : st.code.length === 3 ? 54 : 44;
    const codeCenterX = cx + 38;
    const codeCenterY = railY - 25;

    return `
      <g class="lc-stage-node" data-stage="${idx}">
        <!-- Animated halo pulse -->
        <circle class="lc-node-halo" cx="${cx}" cy="${railY}" r="${circleR + 11}" fill="${st.soft}" stroke="${st.accent}" stroke-width="2.2" opacity="0" />

        <!-- Milestone circle emblem -->
        <circle cx="${cx}" cy="${railY}" r="${circleR}" fill="#ffffff" stroke="${st.accent}" stroke-width="2.6" filter="url(#${prefix}-node-shadow)" />
        <g transform="translate(${cx}, ${railY}) scale(1.06)" style="color:${st.accent}">
          ${st.icon}
        </g>

        <!-- Crisp PA6 rubric feature-code pill (>= 15.5px raw for 720p clarity) -->
        <rect x="${codeCenterX - codeW / 2}" y="${codeCenterY - 14}" width="${codeW}" height="28" rx="14" fill="${st.accent}" stroke="#ffffff" stroke-width="2.4" />
        <text x="${codeCenterX}" y="${codeCenterY + 5.5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#ffffff">${st.code}</text>

        <!-- Open editorial stage title & concise description directly on stage -->
        <text x="${cx}" y="116" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22.5" font-weight="800" fill="#0b1526" letter-spacing="-0.02em">${st.title}</text>
        <text x="${cx}" y="146" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#33455e">${st.line1}</text>
        <text x="${cx}" y="170" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#33455e">${st.line2}</text>

        <!-- Role ownership pill -->
        <rect x="${pillX}" y="188" width="${pillW}" height="34" rx="17" fill="${st.soft}" stroke="${st.border}" stroke-width="1.4" />
        <text x="${cx}" y="210.5" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="${st.ink}">${st.role}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="lifecycle-svg" viewBox="0 0 1776 234" width="100%" height="100%" role="img" aria-label="ClubFlow six-stage recruitment journey from Campaign and Setup through Application, CV Screening, Scheduling, Interview, to Final Results">
      <defs>
        <linearGradient id="${prefix}-rail-grad" x1="${startX}" y1="0" x2="${lastX}" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1e4fd6" />
          <stop offset="35%" stop-color="#059669" />
          <stop offset="72%" stop-color="#6d28d9" />
          <stop offset="100%" stop-color="#059669" />
        </linearGradient>
        <filter id="${prefix}-node-shadow" x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0b1526" flood-opacity="0.1" />
        </filter>
      </defs>

      <!-- Subtle base track segments + chevrons -->
      ${baseSegments.join('')}

      <!-- Animated progressive highlight segments -->
      ${animatedWires.join('')}

      <!-- Six stage milestones -->
      ${nodes}

      <!-- Traveling luminous progress packet (animated via motion.js) -->
      <g class="lc-packet" opacity="0">
        <circle r="15" fill="#2563eb" opacity="0.22" />
        <circle r="7.5" fill="#1e4fd6" stroke="#ffffff" stroke-width="2.5" />
      </g>
    </svg>
  `;
}


  // === diagrams/architecture-diagram.js ===
/* Porcelain Daylight Precision Engineering Blueprint Diagram (Slide 2)
 * Purpose-built for Light Theme: airy porcelain canvas, delicate dot grid,
 * crisp tonal surface hierarchy, white-knockout crossing connectors, high-contrast
 * 720p-legible typography (every SVG text >= 15.5px raw / >= 10px at 720p),
 * and three accurate corridor-routed request flows (zero packet-over-text overlap).
 *
 * Verified strictly against server/src/ and client/src/:
 *  - React 19 + Vite SPA calls relative /api/* only (same-origin proxy, no permissive CORS)
 *  - Browser sessionStorage holds tab-scoped HS256 JWT (no direct DB or CV file access)
 *  - Node.js + Express 5 REST API (27 mounted routes across 5 routers)
 *  - Auth Gate: salted scrypt at login -> HS256 JWT (<= 24h); live DB role/owner/assignee checks
 *  - PostgreSQL 17 (23 tables in schema.sql, parameterized SQL, ACID campaign locks)
 *  - Private CV Storage outside served roots (UUID .pdf keys, 5 MiB %PDF-, no-store application/pdf)
 */
function renderArchitectureDiagram(prefix = 's2') {
  return `
    <svg class="arch-svg" viewBox="0 0 1776 742" width="100%" height="100%" preserveAspectRatio="xMidYMin meet" role="img" aria-label="ClubFlow system architecture from Browser and React Frontend through Same-Origin API boundary to Express 5 REST API, PostgreSQL 17 database, and isolated Private CV Storage">
      <defs>
        <!-- Crisp Porcelain Blueprint Canvas & Dot Grid -->
        <linearGradient id="${prefix}-canvas-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fcfdff" />
          <stop offset="55%" stop-color="#f7faff" />
          <stop offset="100%" stop-color="#f0f5fc" />
        </linearGradient>

        <pattern id="${prefix}-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1.15" fill="#94a3b8" opacity="0.26" />
        </pattern>

        <linearGradient id="${prefix}-api-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#183eb0" />
          <stop offset="55%" stop-color="#1e4fd6" />
          <stop offset="100%" stop-color="#3b82f6" />
        </linearGradient>

        <linearGradient id="${prefix}-spa-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e4fd6" />
          <stop offset="100%" stop-color="#60a5fa" />
        </linearGradient>

        <linearGradient id="${prefix}-auth-wash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#faf8ff" />
          <stop offset="100%" stop-color="#f2ecff" />
        </linearGradient>

        <linearGradient id="${prefix}-pg-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ecfdf5" />
          <stop offset="100%" stop-color="#f4fdf9" />
        </linearGradient>

        <linearGradient id="${prefix}-cv-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fffbeb" />
          <stop offset="100%" stop-color="#fffdf4" />
        </linearGradient>

        <!-- Tech-Stack Logo Gradients (100% inline offline, unique per prefix) -->
        <linearGradient id="${prefix}-vite-v" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient id="${prefix}-vite-bolt" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>

        <!-- Refined Daylight Elevation Shadows -->
        <filter id="${prefix}-shadow-core" x="-8%" y="-8%" width="116%" height="122%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#1e4fd6" flood-opacity="0.11" />
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#101828" flood-opacity="0.06" />
        </filter>
        <filter id="${prefix}-shadow-node" x="-8%" y="-8%" width="116%" height="122%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#101828" flood-opacity="0.075" />
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#101828" flood-opacity="0.04" />
        </filter>
        <filter id="${prefix}-shadow-pkt" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#101828" flood-opacity="0.22" />
        </filter>

        <!-- Crisp High-Contrast Arrowhead Markers for Light Theme -->
        <marker id="${prefix}-arr-blue" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#1e4fd6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-emerald" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#059669" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-violet" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#6d28d9" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-amber" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#d97706" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
      </defs>

      <!-- Porcelain Architectural Blueprint Canvas -->
      <rect x="0.75" y="0.75" width="1774.5" height="740.5" rx="22" fill="url(#${prefix}-canvas-bg)" stroke="#d5e0ef" stroke-width="1.5" />
      <rect x="0.75" y="0.75" width="1774.5" height="740.5" rx="22" fill="url(#${prefix}-dots)" />

      <!-- Top Semantic Legend Row (crisp dark ink on porcelain) -->
      <g transform="translate(26, 22)">
        <line x1="0" y1="13" x2="30" y2="13" stroke="#1e4fd6" stroke-width="3.4" stroke-linecap="round" />
        <text x="40" y="19" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="600" fill="#1e2d44">Request / SQL</text>

        <line x1="194" y1="13" x2="224" y2="13" stroke="#059669" stroke-width="3.4" stroke-dasharray="6 4.5" stroke-linecap="round" />
        <text x="234" y="19" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="600" fill="#1e2d44">Response</text>

        <line x1="354" y1="13" x2="384" y2="13" stroke="#6d28d9" stroke-width="3.4" stroke-linecap="round" />
        <text x="394" y="19" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="600" fill="#1e2d44">Auth &amp; Role Gate</text>

        <line x1="576" y1="13" x2="606" y2="13" stroke="#d97706" stroke-width="3.4" stroke-linecap="round" />
        <text x="616" y="19" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="600" fill="#1e2d44">Private CV Stream</text>
      </g>

      <!-- Quiet Stratum Column Headers -->
      <text x="26" y="79" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#33455e" letter-spacing="0.075em">1. BROWSER &amp; CLIENT</text>
      <text x="456" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#183eb0" letter-spacing="0.075em">API BOUNDARY</text>
      <text x="548" y="79" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#183eb0" letter-spacing="0.075em">2. EXPRESS REST API &amp; SECURITY CORE</text>
      <text x="1404" y="79" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#046c4e" letter-spacing="0.075em">3. DATA &amp; PRIVATE FILES</text>

      <!-- ================================================================ -->
      <!-- COLUMN 1: BROWSER & CLIENT (x = 24..364)                         -->
      <!-- ================================================================ -->
      <g class="arch-node" data-node="spa">
        <!-- Users & Role Access Summary (unified role palette with Slide 1) -->
        <rect x="24" y="96" width="340" height="112" rx="16" fill="#ffffff" stroke="#d5e0ef" stroke-width="1.5" filter="url(#${prefix}-shadow-node)" />
        <text x="42" y="124" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#475569" letter-spacing="0.05em">PUBLIC ACCESS &amp; 3 ROLES</text>

        <rect x="42" y="136" width="150" height="29" rx="14.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="117" y="156" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="600" fill="#334155">Visitor (public)</text>

        <rect x="200" y="136" width="146" height="29" rx="14.5" fill="#eef4ff" stroke="#93c5fd" stroke-width="1.3" />
        <text x="273" y="156" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="700" fill="#183eb0">Executive</text>

        <rect x="42" y="171" width="150" height="29" rx="14.5" fill="#ecfdf5" stroke="#86efac" stroke-width="1.3" />
        <text x="117" y="191" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="700" fill="#046c4e">Applicant</text>

        <rect x="200" y="171" width="146" height="29" rx="14.5" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.3" />
        <text x="273" y="191" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="700" fill="#5b21b6">Interviewer</text>

        <!-- Primary Node: React Frontend -->
        <rect x="24" y="224" width="340" height="252" rx="18" fill="#ffffff" stroke="#93c5fd" stroke-width="2" filter="url(#${prefix}-shadow-node)" />
        <path d="M 42 224 H 346 A 18 18 0 0 1 364 242 V 230 H 24 V 242 A 18 18 0 0 1 42 224 Z" fill="url(#${prefix}-spa-top)" />

        <!-- React 19 Atom Emblem -->
        <g transform="translate(40, 248)" aria-hidden="true">
          <rect x="0" y="0" width="38" height="38" rx="9" fill="#eef9ff" stroke="#38bdf8" stroke-width="1.5" />
          <g transform="translate(19, 19)">
            <ellipse rx="13" ry="5.1" fill="none" stroke="#0284c7" stroke-width="1.8" />
            <ellipse rx="13" ry="5.1" fill="none" stroke="#0284c7" stroke-width="1.8" transform="rotate(60)" />
            <ellipse rx="13" ry="5.1" fill="none" stroke="#0284c7" stroke-width="1.8" transform="rotate(-60)" />
            <circle r="2.7" fill="#0ea5e9" />
          </g>
        </g>
        <text x="88" y="269" font-family="Be Vietnam Pro, sans-serif" font-size="22.5" font-weight="800" fill="#101828">React Frontend</text>
        <text x="88" y="294" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="600" fill="#183eb0">React 19 + Vite 8 SPA</text>
        <!-- Vite 8 Shield & Lightning Bolt Emblem -->
        <g transform="translate(310, 249)" aria-hidden="true">
          <rect x="0" y="0" width="36" height="36" rx="9" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5" />
          <path d="M 30 7.5 L 18.6 29.2 C 18.3 29.8 17.4 29.8 17.1 29.2 L 6 7.5 C 5.7 6.9 6.2 6.2 6.9 6.3 L 18 8.3 L 29.1 6.3 C 29.8 6.2 30.3 6.9 30 7.5 Z" fill="url(#${prefix}-vite-v)" />
          <path d="M 22.4 5.5 L 14.3 7.1 L 13.7 15.8 L 17.1 15 L 15.9 22.8 L 24 12.1 L 20.1 12.9 L 22.4 5.5 Z" fill="url(#${prefix}-vite-bolt)" stroke="#b45309" stroke-width="0.7" stroke-linejoin="round" />
        </g>

        <line x1="42" y1="314" x2="346" y2="314" stroke="#e2e8f0" stroke-width="1.2" />

        <circle cx="50" cy="342" r="4" fill="#1e4fd6" />
        <text x="64" y="348" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#1e2d44">Role-guarded routes &amp; forms</text>

        <circle cx="50" cy="378" r="4" fill="#1e4fd6" />
        <text x="64" y="384" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#1e2d44">Relative /api/* requests only</text>

        <circle cx="50" cy="414" r="4" fill="#1e4fd6" />
        <text x="64" y="420" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#1e2d44">JSON, multipart CV &amp; PDFs</text>

        <rect x="42" y="436" width="304" height="30" rx="8" fill="#eef4ff" />
        <text x="194" y="456" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#183eb0">No direct DB or CV access</text>
      </g>

      <!-- Vertical connector: React Frontend <-> sessionStorage -->
      <g class="arch-conn-group" data-conn-modes="auth">
        <line x1="194" y1="476" x2="194" y2="532" stroke="#6d28d9" stroke-width="2.5" stroke-dasharray="5 4" />
        <rect x="120" y="489" width="148" height="28" rx="14" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.4" />
        <text x="194" y="508.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#5b21b6">Bearer JWT</text>
      </g>

      <!-- Browser Session State -->
      <g class="arch-node" data-node="session">
        <rect x="24" y="534" width="340" height="178" rx="18" fill="#ffffff" stroke="#c4b5fd" stroke-width="2" filter="url(#${prefix}-shadow-node)" />
        <!-- JWT Geometric Starburst Emblem -->
        <g transform="translate(42, 557)" aria-hidden="true">
          <rect x="0" y="0" width="38" height="38" rx="9" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5" />
          <g transform="translate(19, 19)" stroke-width="2.6" stroke-linecap="round">
            <line x1="0" y1="-12" x2="0" y2="-4.2" stroke="#ec4899" />
            <line x1="0" y1="4.2" x2="0" y2="12" stroke="#ec4899" />
            <line x1="7.1" y1="-9.7" x2="2.5" y2="-3.4" stroke="#0ea5e9" />
            <line x1="-2.5" y1="3.4" x2="-7.1" y2="9.7" stroke="#0ea5e9" />
            <line x1="11.4" y1="-3.7" x2="4" y2="-1.3" stroke="#8b5cf6" />
            <line x1="-4" y1="1.3" x2="-11.4" y2="3.7" stroke="#8b5cf6" />
            <line x1="11.4" y1="3.7" x2="4" y2="1.3" stroke="#2563eb" />
            <line x1="-4" y1="-1.3" x2="-11.4" y2="-3.7" stroke="#2563eb" />
            <line x1="7.1" y1="9.7" x2="2.5" y2="3.4" stroke="#14b8a6" />
            <line x1="-2.5" y1="-3.4" x2="-7.1" y2="-9.7" stroke="#14b8a6" />
          </g>
        </g>
        <text x="92" y="578" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#101828">sessionStorage</text>
        <text x="92" y="601" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="600" fill="#6d28d9">Tab-scoped HS256 JWT</text>

        <text x="44" y="642" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#1e2d44">Stores HS256 JWT &amp; user info</text>
        <text x="44" y="676" font-family="Be Vietnam Pro, sans-serif" font-size="17.5" font-weight="500" fill="#33455e">Cleared on sign-out or 401</text>
      </g>

      <!-- ================================================================ -->
      <!-- CORRIDOR 1: SAME-ORIGIN TRUST BOUNDARY (x = 364..548)            -->
      <!-- ================================================================ -->
      <g class="arch-node" data-node="proxy">
        <!-- Vertical Trust Boundary Line -->
        <line x1="456" y1="96" x2="456" y2="712" stroke="#2563eb" stroke-width="2" stroke-dasharray="8 7" opacity="0.34" />

        <!-- Top Request Wire (white knockout casing prevents visual tangling at boundary) -->
        <rect x="372" y="192" width="168" height="46" rx="10" fill="#f7faff" opacity="0.94" />
        <text x="456" y="212" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#183eb0">HTTP Request</text>
        <text x="456" y="233" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="600" fill="#5b21b6">+ JWT (protected)</text>

        <line x1="364" y1="250" x2="538" y2="250" stroke="#f7faff" stroke-width="10" />
        <line class="arch-conn" data-conn="api-req" x1="364" y1="250" x2="538" y2="250" stroke="#1e4fd6" stroke-width="3.6" marker-end="url(#${prefix}-arr-blue)" />

        <!-- Centered Gateway Emblem (crisp daylight floating pill) -->
        <rect x="376" y="286" width="160" height="114" rx="16" fill="#ffffff" stroke="#1e4fd6" stroke-width="2" filter="url(#${prefix}-shadow-node)" />
        <text x="456" y="317" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="800" fill="#101828">Same-Origin</text>
        <rect x="394" y="329" width="124" height="28" rx="8" fill="#eef4ff" />
        <text x="456" y="348.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#1e4fd6">/api proxy</text>
        <text x="456" y="382" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="15.5" font-weight="700" fill="#33455e">No open CORS</text>

        <!-- Bottom Response Wire -->
        <line x1="548" y1="436" x2="374" y2="436" stroke="#f7faff" stroke-width="10" />
        <line class="arch-conn" data-conn="api-res" x1="548" y1="436" x2="374" y2="436" stroke="#059669" stroke-width="3.4" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
        <rect x="392" y="448" width="128" height="28" rx="8" fill="#f7faff" opacity="0.94" />
        <text x="456" y="468" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#046c4e">JSON / PDF</text>
      </g>

      <!-- ================================================================ -->
      <!-- COLUMN 2: EXPRESS REST API & SECURITY CORE (x = 548..1224)       -->
      <!-- ================================================================ -->
      <rect x="548" y="96" width="676" height="616" rx="22" fill="#ffffff" stroke="#1e4fd6" stroke-width="2.4" filter="url(#${prefix}-shadow-core)" />
      <path d="M 570 96 H 1202 A 22 22 0 0 1 1224 118 V 104 H 548 V 118 A 22 22 0 0 1 570 96 Z" fill="url(#${prefix}-api-top)" />

      <!-- Express Core Header with Node.js 22 & Express 5 Logos -->
      <g transform="translate(568, 111)" aria-hidden="true">
        <rect x="0" y="0" width="38" height="38" rx="9" fill="#ecfdf5" stroke="#4ade80" stroke-width="1.5" />
        <polygon points="19,5 31.2,12 31.2,26 19,33 6.8,26 6.8,12" fill="#22c55e" stroke="#15803d" stroke-width="1.4" stroke-linejoin="round" />
        <path d="M 13.5 23.5 V 14.5 L 24.5 23.5 V 14.5" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g transform="translate(613, 111)" aria-hidden="true">
        <rect x="0" y="0" width="38" height="38" rx="9" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" />
        <!-- Crisp Express 'ex' vector monogram (pure paths, zero <text>) -->
        <path d="M 17.2 22.8 C 16 24.3 14.2 25 12.1 25 C 8.8 25 6.8 22.5 6.8 19.2 C 6.8 15.8 9 13.4 12.2 13.4 C 15.4 13.4 17.5 15.6 17.5 18.8 H 7.1" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 21.4 13.8 L 30.8 24.6 M 30.8 13.8 L 21.4 24.6" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
      </g>
      <text x="660" y="138" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#101828">Node.js 22 + Express 5 REST API</text>
      <rect x="1040" y="112" width="160" height="36" rx="18" fill="#eef4ff" stroke="#93c5fd" stroke-width="1.5" />
      <text x="1120" y="135.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#183eb0">27 Operations</text>

      <!-- TIER A: AUTH & AUTHORIZATION GATE (delicate tonal Violet surface) -->
      <g class="arch-node" data-node="auth">
        <rect x="572" y="169" width="628" height="159" rx="16" fill="url(#${prefix}-auth-wash)" stroke="#c4b5fd" stroke-width="1.8" />
        <text x="594" y="197" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#5b21b6" letter-spacing="0.04em">AUTH &amp; AUTHORIZATION GATE</text>
        <text x="1180" y="197" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#6d28d9">JWT_SECRET required</text>

        <line x1="592" y1="210" x2="1180" y2="210" stroke="#ddd6fe" stroke-width="1.3" />
        <line x1="882" y1="221" x2="882" y2="314" stroke="#ddd6fe" stroke-width="1.5" />

        <!-- Left: Sign-In (scrypt) + Crypto Hash-Shield Emblem -->
        <g transform="translate(592, 221)" aria-hidden="true">
          <rect x="0" y="0" width="28" height="28" rx="7" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4" />
          <path d="M 14 4.5 L 22 7.5 V 13.8 C 22 18.6 18.6 22 14 23.6 C 9.4 22 6 18.6 6 13.8 V 7.5 Z" fill="#ffffff" stroke="#5b21b6" stroke-width="1.7" stroke-linejoin="round" />
          <circle cx="14" cy="13.2" r="2.2" fill="#6d28d9" />
          <path d="M 14 15.4 V 18.4" stroke="#6d28d9" stroke-width="1.8" stroke-linecap="round" />
        </g>
        <text x="629" y="242" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="800" fill="#101828">Sign-In (scrypt)</text>
        <text x="592" y="272" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#1e2d44">Salted scrypt password verify</text>
        <text x="592" y="301" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Signs HS256 JWT (&lt;= 24h)</text>

        <!-- Right: Request Guard (JWT + DB) + Mini JWT Starburst Emblem -->
        <g transform="translate(898, 221)" aria-hidden="true">
          <rect x="0" y="0" width="28" height="28" rx="7" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4" />
          <g transform="translate(14, 14)" stroke-width="2.1" stroke-linecap="round">
            <line x1="0" y1="-8.5" x2="0" y2="-3" stroke="#ec4899" />
            <line x1="0" y1="3" x2="0" y2="8.5" stroke="#ec4899" />
            <line x1="5" y1="-6.9" x2="1.8" y2="-2.4" stroke="#0ea5e9" />
            <line x1="-1.8" y1="2.4" x2="-5" y2="6.9" stroke="#0ea5e9" />
            <line x1="8.1" y1="-2.6" x2="2.8" y2="-0.9" stroke="#7c3aed" />
            <line x1="-2.8" y1="0.9" x2="-8.1" y2="2.6" stroke="#7c3aed" />
            <line x1="8.1" y1="2.6" x2="2.8" y2="0.9" stroke="#2563eb" />
            <line x1="-2.8" y1="-0.9" x2="-8.1" y2="-2.6" stroke="#2563eb" />
            <line x1="5" y1="6.9" x2="1.8" y2="2.4" stroke="#14b8a6" />
            <line x1="-1.8" y1="-2.4" x2="-5" y2="-6.9" stroke="#14b8a6" />
          </g>
        </g>
        <text x="934" y="242" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="800" fill="#101828">Request Guard (JWT + DB)</text>
        <text x="900" y="272" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#1e2d44">Verifies HS256 signature &amp; exp</text>
        <text x="900" y="301" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Live DB role, owner &amp; assignee</text>
      </g>

      <!-- Vertical Gate -> Business Logic Arrow (sits in clean y=328..364 corridor) -->
      <line x1="882" y1="328" x2="882" y2="358" stroke="#6d28d9" stroke-width="3.2" marker-end="url(#${prefix}-arr-violet)" />

      <!-- TIER B: DOMAIN BUSINESS LOGIC (open 2x2 editorial crosshairs, zero nested cards) -->
      <g class="arch-node" data-node="modules">
        <rect x="572" y="366" width="628" height="252" rx="16" fill="#f8fbff" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="592" y="396" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#183eb0" letter-spacing="0.05em">BACKEND BUSINESS LOGIC MODULES</text>

        <!-- Clean open hairlines -->
        <line x1="592" y1="410" x2="1180" y2="410" stroke="#dce5f2" stroke-width="1.3" />
        <line x1="882" y1="422" x2="882" y2="604" stroke="#dce5f2" stroke-width="1.3" />
        <line x1="592" y1="513" x2="1180" y2="513" stroke="#dce5f2" stroke-width="1.3" />

        <!-- Quadrant 1: Campaign -->
        <rect x="592" y="429" width="4.5" height="64" rx="2.25" fill="#1e4fd6" />
        <text x="609" y="451" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="800" fill="#101828">Campaign</text>
        <text x="609" y="482" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Atomic publish, UTC+7 dates</text>

        <!-- Quadrant 2: Applications & Screening -->
        <rect x="900" y="429" width="4.5" height="64" rx="2.25" fill="#059669" />
        <text x="916" y="451" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="800" fill="#101828">Applications &amp; Screening</text>
        <text x="916" y="482" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">PDF intake, isolated screening</text>

        <!-- Quadrant 3: Scheduling & Interviews -->
        <rect x="592" y="532" width="4.5" height="64" rx="2.25" fill="#6d28d9" />
        <text x="609" y="554" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="800" fill="#101828">Scheduling &amp; Interviews</text>
        <text x="609" y="585" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">First-fit, 4-gate lock, feedback</text>

        <!-- Quadrant 4: Results & Notifications -->
        <rect x="900" y="532" width="4.5" height="64" rx="2.25" fill="#d97706" />
        <text x="916" y="554" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="800" fill="#101828">Results &amp; Notifications</text>
        <text x="916" y="585" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Pass/Fail release, owner notices</text>
      </g>

      <!-- TIER C: DATA & UPLOAD INTEGRITY STRIP -->
      <rect x="572" y="638" width="628" height="54" rx="13" fill="#f1f5f9" stroke="#d5e0ef" stroke-width="1.3" />
      <circle cx="596" cy="665" r="4.5" fill="#1e4fd6" />
      <text x="609" y="671" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="#1e2d44">Parameterized SQL</text>

      <circle cx="792" cy="665" r="4.5" fill="#059669" />
      <text x="805" y="671" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="#1e2d44">ACID Campaign Locks</text>

      <circle cx="1014" cy="665" r="4.5" fill="#d97706" />
      <text x="1027" y="671" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="#1e2d44">5 MiB %PDF- Check</text>

      <!-- ================================================================ -->
      <!-- CORRIDOR 2: DISTINCT STORAGE CHANNELS (x = 1224..1404)           -->
      <!-- ================================================================ -->

      <!-- Channel 1: Auth Gate <-> PostgreSQL (account lookup & live role check) -->
      <g class="arch-conn-group" data-conn-modes="api auth cv">
        <line x1="1224" y1="224" x2="1394" y2="224" stroke="#6d28d9" stroke-width="3.2" marker-end="url(#${prefix}-arr-violet)" />
        <text x="1314" y="206" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="#5b21b6">Account / Role SQL</text>
        <line x1="1404" y1="258" x2="1234" y2="258" stroke="#059669" stroke-width="2.8" stroke-dasharray="6 5" marker-end="url(#${prefix}-arr-emerald)" />
      </g>

      <!-- Channel 2: Business Logic <-> PostgreSQL (SQL & ACID Transactions) -->
      <g class="arch-conn-group" data-conn-modes="api">
        <line x1="1224" y1="376" x2="1394" y2="376" stroke="#1e4fd6" stroke-width="3.6" marker-end="url(#${prefix}-arr-blue)" />
        <text x="1314" y="357" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#183eb0">SQL &amp; ACID Tx</text>
        <line x1="1404" y1="412" x2="1234" y2="412" stroke="#059669" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
        <text x="1314" y="441" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#046c4e">Query Rows</text>
      </g>

      <!-- Channel 3: CV Stream <-> Private CV Storage (ONLY on CV upload/download) -->
      <g class="arch-conn-group" data-conn-modes="cv">
        <line x1="1224" y1="576" x2="1394" y2="576" stroke="#d97706" stroke-width="3.6" marker-end="url(#${prefix}-arr-amber)" />
        <text x="1314" y="557" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#9a3412">Validated PDF I/O</text>
        <line x1="1404" y1="616" x2="1234" y2="616" stroke="#059669" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
        <text x="1314" y="645" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="700" fill="#046c4e">PDF Stream</text>
      </g>

      <!-- ================================================================ -->
      <!-- COLUMN 3: PERSISTENCE & PRIVATE STORAGE (x = 1404..1752)         -->
      <!-- ================================================================ -->

      <!-- PostgreSQL 17 Node -->
      <g class="arch-node" data-node="postgres">
        <rect x="1404" y="96" width="348" height="370" rx="18" fill="#ffffff" stroke="#10b981" stroke-width="2.1" filter="url(#${prefix}-shadow-node)" />
        <path d="M 1422 96 H 1734 A 18 18 0 0 1 1752 114 V 170 H 1404 V 114 A 18 18 0 0 1 1422 96 Z" fill="url(#${prefix}-pg-head)" />

        <!-- PostgreSQL 17 Slonik Elephant Emblem -->
        <g transform="translate(1420, 114)" aria-hidden="true">
          <rect x="0" y="0" width="38" height="38" rx="9" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5" />
          <!-- Stylized PostgreSQL Elephant Head Silhouette (classic #336791 blue) -->
          <path d="M 19.2 7.5 C 15.2 7.5 11.4 9.2 9.2 12.3 C 7.4 14.8 7.5 18.8 9.2 21.8 C 10.6 24.3 13 25.1 14.9 23.6 C 15.4 25.4 16 27.6 17.5 29.4 C 19.2 31.3 22.3 31.3 23.4 29.6 C 24 28.7 23.6 27.3 22.5 27.3 C 21.3 27.3 21.1 28.5 20.1 28.4 C 19.1 28.2 18.7 26.2 18.9 23.8 C 20.8 24.6 23.8 24.3 26.1 22.6 C 29.1 20.5 30.8 16.4 29.4 12.8 C 28 9.2 23.8 7.5 19.2 7.5 Z" fill="#336791" />
          <!-- Left ear contour & right ear fold -->
          <path d="M 14.2 12.6 C 11.7 13.6 10.8 17.3 12.4 20.3 C 13.4 22.2 15.3 21.8 15.6 19.7" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
          <path d="M 24.2 12.2 C 26.9 13.2 27.9 16.7 26.1 19.5" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" />
          <!-- Eye & curved tusk -->
          <circle cx="21.4" cy="14.6" r="1.35" fill="#ffffff" />
          <path d="M 19.6 21.6 C 21.4 22.2 23.2 21.5 24 20" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" />
        </g>

        <text x="1464" y="141" font-family="Be Vietnam Pro, sans-serif" font-size="20.5" font-weight="800" fill="#101828">PostgreSQL 17</text>

        <rect x="1638" y="117" width="102" height="32" rx="16" fill="#d1fae5" stroke="#6ee7b7" stroke-width="1.4" />
        <text x="1689" y="138.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#046c4e">23 Tables</text>

        <line x1="1404" y1="170" x2="1752" y2="170" stroke="#a7f3d0" stroke-width="1.3" />

        <!-- 4 Clean Domain Data Groups -->
        <circle cx="1432" cy="204" r="4.5" fill="#059669" />
        <text x="1448" y="209" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#101828">Identity &amp; Profiles</text>
        <text x="1448" y="233" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Accounts, roles, student info</text>

        <circle cx="1432" cy="272" r="4.5" fill="#059669" />
        <text x="1448" y="277" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#101828">Campaign &amp; Setup</text>
        <text x="1448" y="301" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Snapshots, rooms, windows</text>

        <circle cx="1432" cy="340" r="4.5" fill="#059669" />
        <text x="1448" y="345" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#101828">Applications &amp; Screening</text>
        <text x="1448" y="369" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Submissions, private notes</text>

        <circle cx="1432" cy="408" r="4.5" fill="#059669" />
        <text x="1448" y="413" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#101828">Schedule &amp; Outcomes</text>
        <text x="1448" y="437" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="500" fill="#33455e">Interviews, feedback, notices</text>
      </g>

      <!-- Private CV Storage Node -->
      <g class="arch-node" data-node="cvstore">
        <rect x="1404" y="492" width="348" height="220" rx="18" fill="#ffffff" stroke="#f59e0b" stroke-width="2.1" filter="url(#${prefix}-shadow-node)" />
        <path d="M 1422 492 H 1734 A 18 18 0 0 1 1752 510 V 584 H 1404 V 510 A 18 18 0 0 1 1422 492 Z" fill="url(#${prefix}-cv-head)" />

        <!-- Private PDF Document + Padlock Emblem (pure vector, zero <text>) -->
        <g transform="translate(1420, 510)" aria-hidden="true">
          <rect x="0" y="0" width="38" height="38" rx="9" fill="#fff7ed" stroke="#fb923c" stroke-width="1.5" />
          <!-- Folded PDF sheet -->
          <path d="M 6.5 4.5 H 19 L 25.5 11 V 30.5 H 6.5 Z" fill="#ffffff" stroke="#dc2626" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M 19 4.5 V 11 H 25.5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-linejoin="round" />
          <!-- Iconic red PDF ribbon stripe + crisp vector letterforms -->
          <rect x="4" y="14.5" width="18.5" height="7.8" rx="2.2" fill="#dc2626" />
          <path d="M 7.1 20.1 V 16.6 H 8.8 C 9.8 16.6 9.8 18.4 8.8 18.4 H 7.1 M 11.7 20.1 V 16.6 H 13.1 C 14.6 16.6 14.6 20.1 13.1 20.1 Z M 16.6 20.1 V 16.6 H 19.3 M 16.6 18.4 H 18.7" fill="none" stroke="#ffffff" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Private Vault Padlock overlay with crisp white knockout halo -->
          <circle cx="28.2" cy="27.2" r="8.2" fill="#fff7ed" />
          <path d="M 25.2 25.2 V 23.1 A 3 3 0 0 1 31.2 23.1 V 25.2" fill="none" stroke="#b45309" stroke-width="1.9" stroke-linecap="round" />
          <rect x="22.8" y="25" width="10.8" height="8.6" rx="2.2" fill="#f59e0b" stroke="#b45309" stroke-width="1.1" />
          <circle cx="28.2" cy="29.3" r="1.2" fill="#ffffff" />
        </g>

        <text x="1468" y="537" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#101828">Private PDF Storage</text>
        <text x="1426" y="568" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#9a3412">Outside served web roots</text>

        <line x1="1404" y1="584" x2="1752" y2="584" stroke="#fde68a" stroke-width="1.3" />

        <circle cx="1432" cy="613" r="4" fill="#d97706" />
        <text x="1448" y="619" font-family="Be Vietnam Pro, sans-serif" font-size="17" font-weight="500" fill="#1e2d44">Generated UUID .pdf keys</text>

        <circle cx="1432" cy="648" r="4" fill="#d97706" />
        <text x="1448" y="654" font-family="Be Vietnam Pro, sans-serif" font-size="17" font-weight="500" fill="#1e2d44">Role, owner &amp; assignee gated</text>

        <circle cx="1432" cy="683" r="4" fill="#d97706" />
        <text x="1448" y="689" font-family="Be Vietnam Pro, sans-serif" font-size="17" font-weight="600" fill="#9a3412">application/pdf (no-store)</text>
      </g>

      <!-- ================================================================ -->
      <!-- CORRIDOR-ROUTED MOTION PATHS (ZERO TEXT OVERLAP!)                -->
      <!-- Routed exclusively along drawn arrows & clean interior gutters:  -->
      <!--  - Left Express gutter:  x = 559 (between border 548 & box 572)  -->
      <!--  - Right Express gutter: x = 1212 (between box 1200 & border 1224)-->
      <!--  - Upper Express channel: y = 156 (between header & Auth Gate)   -->
      <!--  - Mid Express channel:   y = 347 (between Auth Gate & Modules)  -->
      <!--  - Lower Express channel: y = 628 (between Modules & Strip)      -->
      <!-- ================================================================ -->
      <!-- 1. Standard Protected API Request: React -> /api -> Auth/Modules corridor -> SQL & ACID Tx -> PostgreSQL -> Query Rows -> JSON back -->
      <path id="${prefix}-track-api-req" d="M 364 250 L 559 250 L 559 347 L 1212 347 L 1212 376 L 1404 376" fill="none" stroke="none" />
      <path id="${prefix}-track-api-res" d="M 1404 412 L 1212 412 L 1212 628 L 559 628 L 559 436 L 364 436" fill="none" stroke="none" />

      <!-- 2. Login & JWT: React -> /api -> Sign-In upper corridor -> Account SQL -> PostgreSQL -> JWT back -> sessionStorage -->
      <path id="${prefix}-track-auth-req" d="M 364 250 L 559 250 L 559 158 L 1212 158 L 1212 224 L 1404 224" fill="none" stroke="none" />
      <path id="${prefix}-track-auth-res" d="M 1404 258 L 1212 258 L 1212 347 L 559 347 L 559 436 L 372 436 L 372 503 L 194 503 L 194 534" fill="none" stroke="none" />

      <!-- 3. Private CV Download: React -> /api -> Request Guard -> PostgreSQL permission check -> Private CV Storage -> no-store PDF stream back -->
      <path id="${prefix}-track-cv-req" d="M 364 250 L 559 250 L 559 158 L 1212 158 L 1212 224 L 1404 224 L 1404 258 L 1212 258 L 1212 576 L 1404 576" fill="none" stroke="none" />
      <path id="${prefix}-track-cv-res" d="M 1404 616 L 1212 616 L 1212 628 L 559 628 L 559 436 L 364 436" fill="none" stroke="none" />

      <!-- Crisp Light-Stage Animated Packets (sharp white ring + drop shadow, zero neon haze) -->
      <g class="arch-packet arch-packet--req" opacity="0" filter="url(#${prefix}-shadow-pkt)">
        <circle r="15" fill="#1e4fd6" opacity="0.22" />
        <circle r="8" fill="#1e4fd6" stroke="#ffffff" stroke-width="2.6" />
      </g>
      <g class="arch-packet arch-packet--res" opacity="0" filter="url(#${prefix}-shadow-pkt)">
        <circle r="15" fill="#059669" opacity="0.22" />
        <circle r="8" fill="#059669" stroke="#ffffff" stroke-width="2.6" />
      </g>
    </svg>
  `;
}


  // === slides/slide1-scope.js ===
/* Slide 01: Scope (F1-F11) & Compact Product-Owner Decisions
 * Editorial Product-Launch Composition:
 *  - Upper asymmetric split: Hero ClubFlow value statement + Visitor/3-role key +
 *    prominent Scope F1-F11 rubric grid + compact PO Decision 1 & 2 summary (left)
 *    paired with ONE commanding, 720p-legible real Applicant Portal screenshot (right).
 *  - Lower full-width band: Bespoke 6-stage connected recruitment journey SVG
 *    mapped directly to F1-F11.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */


const SCOPE_FEATURES = [
  { code: 'F1', tone: 'slate', title: 'Published campaign', detail: 'public UTC+7 info' },
  { code: 'F2', tone: 'blue', title: 'Sign-in & roles', detail: 'scrypt, JWT, RBAC' },
  { code: 'F3', tone: 'blue', title: 'Create & publish', detail: 'atomic UTC+7 publish' },
  { code: 'F4', tone: 'blue', title: 'Interview setup', detail: 'rooms, slots, freeze' },
  { code: 'F5', tone: 'emerald', title: 'Apply', detail: '5 MiB PDF CV, 3+ slots' },
  { code: 'F6', tone: 'emerald', title: 'My applications', detail: 'owner status & slots' },
  { code: 'F7', tone: 'blue', title: 'Application review', detail: 'screening, notes, CSV' },
  { code: 'F8', tone: 'blue', title: 'Draft schedule', detail: 'first-fit & overlaps' },
  { code: 'F9', tone: 'blue', title: 'Confirm schedule', detail: '4-gate check & lock' },
  { code: 'F10', tone: 'violet', title: 'Interviews & feedback', detail: 'assigned CVs' },
  { code: 'F11', tone: 'emerald', title: 'Results', detail: 'Pass/Fail & notices' },
];
function renderSlide1(slide, assets, prefix = 's1') {
  const scopeRows = SCOPE_FEATURES.map(
    (item) => `
      <div class="scope-item">
        <span class="scope-code scope-code--${item.tone} mono">${item.code}</span>
        <span class="scope-text"><strong>${item.title}</strong> (${item.detail})</span>
      </div>
    `,
  ).join('');

  return `
    <section class="slide-frame slide-frame--hero" data-slide-id="${slide.id}" aria-label="Slide 01: Scope F1 to F11 and Product-Owner Decisions">
      <div class="slide-body s1-layout">
        <!-- Upper Asymmetric Product Hero, Scope F1-F11 & Compact PO Decisions + Real UI Showcase -->
        <div class="s1-upper-grid">
          <div class="s1-hero-left">
            <div class="s1-eyebrow-bar" data-anim="fade-up">
              <div class="brand-lockup">
                <span class="brand-mark" aria-hidden="true">CF</span>
                <span class="brand-name">ClubFlow</span>
                <span class="brand-course">CSC13008 PA6</span>
              </div>
              <span class="slide-eyebrow">${slide.eyebrow}</span>
            </div>

            <div class="s1-headline-block" data-anim="fade-up">
              <h1 class="s1-hero-title">
                <span class="hero-brand-accent">ClubFlow</span> connects every stage<br />of student club recruitment.
              </h1>
              <p class="s1-hero-sub">
                ${slide.subtitle}
              </p>
            </div>

            <!-- Public Visitor vs 3 Authenticated Roles -->
            <div class="s1-actors-strip" data-anim="fade-up">
              <div class="actor-group">
                <span class="actor-group-label">Public</span>
                <span class="role-chip role-chip--visitor">
                  <span class="role-dot role-dot--slate"></span>Visitor (public)
                </span>
              </div>
              <span class="actor-sep" aria-hidden="true"></span>
              <div class="actor-group">
                <span class="actor-group-label">3 Authenticated Roles</span>
                <span class="role-chip role-chip--exec">
                  <span class="role-dot role-dot--blue"></span>Executive
                </span>
                <span class="role-chip role-chip--app">
                  <span class="role-dot role-dot--emerald"></span>Applicant
                </span>
                <span class="role-chip role-chip--int">
                  <span class="role-dot role-dot--violet"></span>Interviewer
                </span>
              </div>
            </div>

            <!-- Built Scope F1-F11 Matrix (Focal Content) -->
            <div class="s1-scope-section" data-anim="fade-up">
              <div class="s1-scope-head">
                <span class="section-kicker">BUILT SCOPE: F1-F11</span>
                <span class="s1-scope-count mono">11 PA6 Rubric Features</span>
              </div>
              <div class="s1-scope-grid">
                ${scopeRows}
                <div class="scope-summary-cell">
                  <span class="scope-check-dot" aria-hidden="true"></span>
                  <span class="scope-summary-text"><strong>All F1-F11 verified live</strong> end to end</span>
                </div>
              </div>
            </div>

            <!-- Compact Verified Product Owner Decisions (Rubric Mandatory Summary) -->
            <div class="s1-po-compact" data-anim="fade-up">
              <span class="section-kicker section-kicker--slate">PRODUCT OWNER DECISIONS</span>
              <div class="s1-po-compact-cols">
                <div class="po-compact-item po-compact-item--blue">
                  <p><strong>PO Decision 1 (Deadlines &amp; Scheduling):</strong> UTC+7 dates, first-fit order (time, ID), window freeze on 1st application, written assessment only.</p>
                </div>
                <div class="po-compact-item po-compact-item--emerald">
                  <p><strong>PO Decision 2 (Intake &amp; Release):</strong> 5 prefilled fields, 3+ club windows, separate screening &amp; Attended/Absent, campaign Pass/Fail notices.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: ONE Commanding Real Product UI Showcase -->
          <div class="s1-hero-right" data-anim="fade-up">
            <div class="hero-aura" aria-hidden="true"></div>
            <figure class="hero-browser-frame">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="browser-route mono">/me/applications</span>
                <span class="browser-chrome-spacer" aria-hidden="true"></span>
              </div>
              <div class="hero-shot-viewport">
                <img src="${assets.applicantResults}" alt="ClubFlow Applicant Portal showing independent A01 Pass and A02 Fail applications, confirmed UTC+7 interview slots, and owner-only notifications" />
              </div>
              <figcaption class="hero-shot-caption">
                <strong>Real Applicant Portal:</strong> Independent A01 Pass and A02 Fail tracking, confirmed UTC+7 slots, and owner-only notices.
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- Lower Full-Width Connected 6-Stage Journey Band -->
        <div class="s1-journey-band" data-anim="fade-up">
          <div class="s1-journey-head">
            <span class="section-kicker">SIX-STAGE RECRUITMENT LIFECYCLE</span>
            <span class="s1-journey-scope">Scope F1-F11 across 6 connected stages</span>
          </div>
          <div class="s1-journey-svg-wrap">
            ${renderLifecycleDiagram(prefix)}
          </div>
        </div>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 03</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === slides/slide2-architecture.js ===
/* Slide 02: One Architecture Diagram (Porcelain Daylight Engineering Blueprint)
 * Unified Light Theme architectural showcase giving >72% of slide area to ONE
 * crisp, immediately readable system architecture diagram with three interactive
 * request-flow modes (hidden cleanly in static PDF export).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderSlide2(slide, _assets, prefix = 's2') {
  return `
    <section class="slide-frame" data-slide-id="${slide.id}" aria-label="Slide 02: One Architecture Diagram">
      <header class="slide-header">
        <div class="slide-header-left">
          <div class="slide-title-row">
            <span class="slide-index-badge">${slide.index}</span>
            <h1 class="slide-title">${slide.title}</h1>
          </div>
          <p class="slide-subtitle">${slide.subtitle}</p>
        </div>
      </header>

      <div class="slide-body s2-layout">
        <!-- Full-Stage Unified Light Engineering Blueprint SVG -->
        <div class="s2-blueprint-stage" data-anim="fade-up">
          <!-- Interactive Request Flow Selector (inside top-right blueprint header; auto-hidden in PDF) -->
          <div class="arch-mode-bar arch-mode-bar--floating" role="group" aria-label="Trace request flow">
            <span class="arch-mode-label">Trace flow:</span>
            <button type="button" class="arch-mode-btn" data-arch-flow="api" aria-pressed="true">API Request</button>
            <button type="button" class="arch-mode-btn" data-arch-flow="auth" aria-pressed="false">Login &amp; JWT</button>
            <button type="button" class="arch-mode-btn" data-arch-flow="cv" aria-pressed="false">Private CV</button>
          </div>
          ${renderArchitectureDiagram(prefix)}
        </div>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 03</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === slides/slide3-limitations.js ===
/* Slide 03: What Does Not Work Yet
 * Honest Editorial Prioritization:
 *  - Left column: Visually prioritizes the 2 direct product/UX limitations (Tier 1)
 *    above a crisp hairline divider separating the 2 intentional scope and
 *    engineering workflow boundaries (Tier 2). Zero Jira/QA card clutter.
 *  - Right column: ONE large, annotated live UI evidence capture of /executive/schedule
 *    explaining the unsaved schedule preview limitation at a single glance.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderSlide3(slide, assets, _prefix = 's3') {
  return `
    <section class="slide-frame" data-slide-id="${slide.id}" aria-label="Slide 03: What Does Not Work Yet">
      <header class="slide-header">
        <div class="slide-header-left">
          <div class="slide-title-row">
            <span class="slide-index-badge slide-index-badge--amber">${slide.index}</span>
            <h1 class="slide-title">${slide.title}</h1>
          </div>
          <p class="slide-subtitle">${slide.subtitle}</p>
        </div>
      </header>

      <div class="slide-body s3-layout">
        <!-- LEFT COLUMN: Prioritized Two-Tier Open Editorial Limitations -->
        <div class="s3-editorial-col">
          <!-- Tier 1: Direct Product Experience Limitations -->
          <div class="s3-tier-block">
            <span class="section-kicker section-kicker--amber">DIRECT PRODUCT LIMITATIONS</span>

            <article class="s3-primary-item s3-primary-item--amber" data-anim="limit-row">
              <div class="s3-item-meta-row">
                <span class="s3-tag s3-tag--amber">UX Guard Gap</span>
                <span class="s3-item-num mono">01</span>
              </div>
              <h2 class="s3-primary-title">No leave-page dialog on unsaved schedule edits</h2>
              <p class="s3-primary-desc">
                An inline amber warning and Save/Discard controls guard unsaved previews, but leaving the route discards edits without a browser confirmation dialog.
              </p>
            </article>

            <article class="s3-primary-item s3-primary-item--blue" data-anim="limit-row">
              <div class="s3-item-meta-row">
                <span class="s3-tag s3-tag--blue">Open Product Owner Decision</span>
                <span class="s3-item-num mono">02</span>
              </div>
              <h2 class="s3-primary-title">No separate notification for CV screening rejection</h2>
              <p class="s3-primary-desc">
                Applicants see published screening status and optional reason on their portal. Final Pass/Fail notices work; a separate screening-rejection notice remains an open PO decision.
              </p>
            </article>
          </div>

          <hr class="s3-tier-rule" />

          <!-- Tier 2: Explicit Out-of-Scope & Engineering Boundaries -->
          <div class="s3-tier-block">
            <span class="section-kicker section-kicker--slate">INTENTIONAL SCOPE &amp; ENGINEERING BOUNDARIES</span>

            <div class="s3-secondary-grid">
              <article class="s3-secondary-item s3-secondary-item--slate" data-anim="limit-row">
                <span class="s3-tag s3-tag--slate">Out of Agreed Scope</span>
                <h3 class="s3-secondary-title">Applicant self-withdrawal</h3>
                <p class="s3-secondary-desc">
                  Outside agreed scope; duplicate check limits each applicant to one application per position.
                </p>
              </article>

              <article class="s3-secondary-item s3-secondary-item--violet" data-anim="limit-row">
                <span class="s3-tag s3-tag--violet">Engineering Workflow</span>
                <h3 class="s3-secondary-title">Server-only lint &amp; manual merge</h3>
                <p class="s3-secondary-desc">
                  Server runs Prettier, ESLint, and lock audit; main uses exact-head PR review, not a ruleset.
                </p>
              </article>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: Large Annotated Visual Evidence of Unsaved Preview -->
        <aside class="s3-evidence-col" data-anim="fade-up">
          <figure class="s3-evidence-frame">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="browser-route mono">/executive/schedule</span>
                <span class="browser-chrome-spacer" aria-hidden="true"></span>
              </div>

            <div class="s3-shot-stage">
              <img src="${assets.scheduleUnsaved}" alt="ClubFlow executive schedule page displaying an unsaved preview inline amber warning banner with Save Changes and Discard changes buttons" />
              <!-- Exact pixel-aligned SVG callout highlighting the live warning banner (viewBox matches 1440x908 crop) -->
              <svg class="s3-shot-overlay" viewBox="0 0 1440 908" preserveAspectRatio="none" aria-hidden="true">
                <rect class="s3-highlight-box" x="36" y="174" width="1368" height="90" rx="14"
                      fill="rgba(217, 119, 6, 0.08)" stroke="#d97706" stroke-width="5.5" stroke-dasharray="16 10" />
                <g transform="translate(38, 118)">
                  <g class="s3-callout-tag">
                    <rect x="0" y="0" width="462" height="44" rx="22" fill="#9a3412" />
                    <path d="M 38 44 L 48 54 L 58 44 Z" fill="#9a3412" />
                    <text x="231" y="29" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22.5" font-weight="700" fill="#ffffff">Inline warning live (no leave modal)</text>
                  </g>
                </g>
              </svg>
            </div>
          </figure>

          <!-- Clean Open Two-Point Caption Below Screenshot -->
          <div class="s3-evidence-legend">
            <div class="s3-legend-row">
              <span class="s3-legend-dot s3-legend-dot--emerald" aria-hidden="true"></span>
              <p><strong>Implemented safeguard:</strong> Inline amber warning plus Save Changes and Discard.</p>
            </div>
            <div class="s3-legend-row">
              <span class="s3-legend-dot s3-legend-dot--amber" aria-hidden="true"></span>
              <p><strong>Missing browser guard:</strong> No beforeunload or router leave-page confirmation.</p>
            </div>
          </div>

          <!-- Quiet Honest Official Demo Build Reference -->
          <p class="s3-candidate-meta mono">
            Official build: ${DECK_META.demoBranch} (${DECK_META.demoShortSha}, ${DECK_META.ciStatus}; tag final ${DECK_META.finalTagSha.slice(0, 7)})
          </p>
        </aside>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 03</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === engine/motion.js ===
/* Purposeful Motion Choreography for ClubFlow PA#6 Presentation
 * Uses Web Animations API + requestAnimationFrame SVG path tracing.
 * Strictly non-blocking, instantly cancellable on slide switch, replayable via 'R',
 * high inactive-context readability on Light Theme, zero packet-over-text overlap,
 * and cleanly settled in reduced-motion, static, and print/PDF modes.
 */
function createMotionController() {
  let activeCancels = [];

  function stopAll() {
    for (const cancel of activeCancels) {
      try {
        cancel();
      } catch {
        // Ignore already-finished animations
      }
    }
    activeCancels = [];
  }

  function trackAnim(anim) {
    activeCancels.push(() => anim.cancel());
    return anim;
  }

  function animatePacketAlongPath(pathEl, packetEl, durationMs, delayMs = 0, onDone = null) {
    if (!pathEl || !packetEl || typeof pathEl.getTotalLength !== 'function') return;
    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    let rafId = 0;
    let cancelled = false;
    let startTime = null;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      packetEl.setAttribute('opacity', '1');

      function tick(now) {
        if (cancelled) return;
        if (startTime === null) startTime = now;
        const rawT = Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-in-out cubic pacing
        const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
        const pt = pathEl.getPointAtLength(totalLen * t);
        packetEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

        const alpha = rawT < 0.07 ? rawT / 0.07 : rawT > 0.91 ? (1 - rawT) / 0.09 : 1;
        packetEl.setAttribute('opacity', alpha.toFixed(3));

        if (rawT < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          packetEl.setAttribute('opacity', '0');
          if (onDone) onDone();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    activeCancels.push(() => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
      packetEl.setAttribute('opacity', '0');
    });
  }

  function settleAll(root) {
    stopAll();
    if (!root) return;
    root.querySelectorAll('[data-anim]').forEach((el) => {
      el.style.opacity = '';
      el.style.transform = '';
    });
    root.querySelectorAll('.lc-node-halo').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-wire-path').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-packet, .arch-packet').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.arch-node, .arch-conn-group').forEach((el) => {
      el.style.opacity = '';
      el.style.filter = '';
    });
  }

  function playSlide1(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    // 1. Editorial stagger (starts legible at opacity 0.45 so primary message is immediate)
    const items = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    items.forEach((el, idx) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 360, delay: idx * 60, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    // 2. Sequential 6-stage recruitment journey light wave (~2.2s, non-blocking)
    const nodes = Array.from(root.querySelectorAll('.lc-stage-node'));
    const wires = Array.from(root.querySelectorAll('.lc-wire-path'));
    const packet = root.querySelector('.lc-packet');

    nodes.forEach((node, idx) => {
      const halo = node.querySelector('.lc-node-halo');
      const delay = 200 + idx * 305;
      if (halo) {
        trackAnim(
          halo.animate(
            [{ opacity: 0 }, { opacity: 0.9, offset: 0.35 }, { opacity: 0 }],
            { duration: 640, delay, easing: 'ease-out', fill: 'none' }
          )
        );
      }
      if (idx < wires.length) {
        const wire = wires[idx];
        trackAnim(
          wire.animate(
            [{ opacity: 0 }, { opacity: 0.96, offset: 0.42 }, { opacity: 0 }],
            { duration: 480, delay: delay + 125, easing: 'ease-in-out', fill: 'none' }
          )
        );
        if (packet) {
          animatePacketAlongPath(wire, packet, 270, delay + 115);
        }
      }
    });
  }

  function playSlide2(root, instant, flowMode = 'api') {
    settleAll(root);
    if (!root) return;

    root.querySelectorAll('[data-arch-flow]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.archFlow === flowMode));
    });

    if (instant) return;

    const reqTrack = root.querySelector(`svg [id$="-track-${flowMode}-req"]`);
    const resTrack = root.querySelector(`svg [id$="-track-${flowMode}-res"]`);
    const reqPacket = root.querySelector('.arch-packet--req');
    const resPacket = root.querySelector('.arch-packet--res');

    // Crisp Light-Stage semantic packet colors (high contrast on porcelain white)
    if (reqPacket) {
      const colorMap = {
        api: { halo: '#1e4fd6', core: '#1e4fd6' },
        auth: { halo: '#6d28d9', core: '#6d28d9' },
        cv: { halo: '#d97706', core: '#d97706' },
      };
      const palette = colorMap[flowMode] || colorMap.api;
      const circles = reqPacket.querySelectorAll('circle');
      if (circles[0]) circles[0].setAttribute('fill', palette.halo);
      if (circles[1]) circles[1].setAttribute('fill', palette.core);
    }

    // Keep full diagram clearly legible while gently softening non-participating nodes
    // (0.74 opacity + 0.72 saturate preserves crisp 720p readability on porcelain canvas)
    const focusMap = {
      api: ['spa', 'proxy', 'auth', 'modules', 'postgres'],
      auth: ['spa', 'proxy', 'auth', 'postgres', 'session'],
      cv: ['spa', 'proxy', 'auth', 'modules', 'postgres', 'cvstore'],
    };
    const activeNodes = new Set(focusMap[flowMode] || focusMap.api);
    const totalCycleMs = flowMode === 'cv' ? 3500 : 3150;

    root.querySelectorAll('.arch-node').forEach((nodeEl) => {
      const key = nodeEl.getAttribute('data-node');
      if (!activeNodes.has(key)) {
        trackAnim(
          nodeEl.animate(
            [
              { opacity: 1, filter: 'saturate(1)' },
              { opacity: 0.74, filter: 'saturate(0.72)', offset: 0.08 },
              { opacity: 0.74, filter: 'saturate(0.72)', offset: 0.92 },
              { opacity: 1, filter: 'saturate(1)' },
            ],
            { duration: totalCycleMs, easing: 'ease-in-out', fill: 'none' }
          )
        );
      }
    });

    // Keep inactive channel labels readable (0.56 opacity) instead of washed out
    root.querySelectorAll('.arch-conn-group').forEach((connEl) => {
      const modes = (connEl.getAttribute('data-conn-modes') || '').split(/\s+/);
      if (!modes.includes(flowMode)) {
        trackAnim(
          connEl.animate(
            [
              { opacity: 1, filter: 'saturate(1)' },
              { opacity: 0.56, filter: 'saturate(0.62)', offset: 0.08 },
              { opacity: 0.56, filter: 'saturate(0.62)', offset: 0.92 },
              { opacity: 1, filter: 'saturate(1)' },
            ],
            { duration: totalCycleMs, easing: 'ease-in-out', fill: 'none' }
          )
        );
      }
    });

    // Trace exact corridor-routed request forward, then response back
    const reqDur = flowMode === 'cv' ? 1900 : 1500;
    const resDur = 1250;
    animatePacketAlongPath(reqTrack, reqPacket, reqDur, 160, () => {
      animatePacketAlongPath(resTrack, resPacket, resDur, 90);
    });
  }

  function playSlide3(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    // Tier 1 direct limitations enter first; Tier 2 intentional boundaries settle smoothly after
    const rows = Array.from(root.querySelectorAll('[data-anim="limit-row"]'));
    rows.forEach((el, idx) => {
      const delay = idx < 2 ? 60 + idx * 125 : 340 + (idx - 2) * 85;
      trackAnim(
        el.animate(
          [
            { opacity: 0.35, transform: 'translateX(-10px)' },
            { opacity: 1, transform: 'translateX(0)' },
          ],
          { duration: 360, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const evidence = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    evidence.forEach((el) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 400, delay: 160, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const box = root.querySelector('.s3-highlight-box');
    const tag = root.querySelector('.s3-callout-tag');
    if (box) {
      trackAnim(
        box.animate(
          [{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 0.68, offset: 0.72 }, { opacity: 0.96 }],
          { duration: 880, delay: 340, easing: 'ease-out', fill: 'backwards' }
        )
      );
    }
    if (tag) {
      trackAnim(
        tag.animate(
          [
            { opacity: 0, transform: 'translateY(-8px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 340, delay: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    }
  }

  function playSlideTransition(layerEl, direction, instant) {
    if (instant || !layerEl) return;
    const dx = direction === 'backward' ? -20 : 20;
    trackAnim(
      layerEl.animate(
        [
          { opacity: 0.82, transform: `translateX(${dx}px) scale(0.995)` },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
      )
    );
  }

  return {
    stopAll,
    settleAll,
    playSlide1,
    playSlide2,
    playSlide3,
    playSlideTransition,
  };
}


  // === engine/presenter.js ===
/* Presenter Console (?presenter=1)
 * Displays live Current Slide preview, Next Slide preview, English speaker notes,
 * elapsed timer, and a 30-second rehearsal pacing bar synced across windows.
 */

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}
function mountPresenterConsole({ renderSlideByIndex, getState, onNavigate, onTimerAction }) {
  const shell = document.getElementById('presenter-shell');
  if (!shell) return null;

  shell.innerHTML = `
    <header class="presenter-topbar">
      <div class="presenter-brand">
        <span class="presenter-pill">ClubFlow Presenter</span>
        <span class="presenter-slide-label" id="p-slide-label">Slide 01 / 03</span>
      </div>

      <div class="presenter-clocks">
        <div class="clock-box" id="p-elapsed-box" title="Elapsed time against 30-second official budget">
          <span>30s Rehearsal:</span>
          <span id="p-elapsed-text">00:00 / 00:30</span>
        </div>
        <button type="button" class="p-btn p-btn--primary" id="p-timer-toggle">Start 30s Timer (T)</button>
        <button type="button" class="p-btn" id="p-timer-reset">Reset</button>
        <button type="button" class="p-btn" id="p-prev">Prev</button>
        <button type="button" class="p-btn p-btn--primary" id="p-next">Next</button>
      </div>
    </header>

    <main class="presenter-main">
      <div class="presenter-left">
        <div class="preview-card">
          <span class="preview-label">Current Audience Slide</span>
          <div class="preview-viewport" id="p-curr-viewport">
            <div class="preview-scaled-host" id="p-curr-host"></div>
          </div>
        </div>

        <div class="presenter-subrow">
          <div class="presenter-next-box">
            <span class="preview-label" id="p-next-label">Next Slide</span>
            <div class="preview-viewport" id="p-next-viewport">
              <div class="preview-scaled-host" id="p-next-host"></div>
            </div>
          </div>

          <div class="presenter-jump-box">
            <div>
              <span class="preview-label">30-Second Pacing (10s per slide)</span>
              <div class="rehearsal-bar-track" style="margin-top:10px;">
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-0"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-1"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-2"></div></div>
              </div>
              <p id="p-pacing-hint" style="margin:8px 0 0 0;font-size:13px;color:#cbd5e1;">
                Target budget: 00:00 to 00:10 on Slide 01.
              </p>
            </div>

            <div class="jump-pills" id="p-jump-pills">
              ${SLIDES_DATA.map(
                (s, i) => `<button type="button" class="jump-pill" data-p-jump="${i}">${s.index} ${s.shortLabel}</button>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>

      <aside class="presenter-right">
        <section class="notes-card">
          <h3 id="p-script-heading">Official English Script (~10 seconds)</h3>
          <p class="notes-script" id="p-script-body"></p>
        </section>

        <div class="notes-takeaway" id="p-key-msg"></div>

        <section class="notes-card">
          <h3>Delivery &amp; Visual Cues</h3>
          <ul class="notes-cues" id="p-cues-list"></ul>
        </section>
      </aside>
    </main>

    <footer class="presenter-footer">
      <span>Official build: ${DECK_META.demoBranch} (${DECK_META.demoShortSha}, ${DECK_META.ciStatus})</span>
      <span>Shortcuts: Left/Right/Space navigate, 1 to 3 jump, T timer, Shift+T reset</span>
    </footer>
  `;

  const currViewport = shell.querySelector('#p-curr-viewport');
  const currHost = shell.querySelector('#p-curr-host');
  const nextViewport = shell.querySelector('#p-next-viewport');
  const nextHost = shell.querySelector('#p-next-host');
  const labelEl = shell.querySelector('#p-slide-label');
  const nextLabelEl = shell.querySelector('#p-next-label');
  const scriptHead = shell.querySelector('#p-script-heading');
  const scriptBody = shell.querySelector('#p-script-body');
  const keyMsg = shell.querySelector('#p-key-msg');
  const cuesList = shell.querySelector('#p-cues-list');
  const elapsedBox = shell.querySelector('#p-elapsed-box');
  const elapsedText = shell.querySelector('#p-elapsed-text');
  const timerToggle = shell.querySelector('#p-timer-toggle');
  const pacingHint = shell.querySelector('#p-pacing-hint');

  function scaleHost(viewport, host) {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const s = Math.max(0.08, Math.min(rect.width / 1920, rect.height / 1080));
    host.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function updateScales() {
    scaleHost(currViewport, currHost);
    scaleHost(nextViewport, nextHost);
  }

  function syncView() {
    const state = getState();
    const idx = state.slideIndex;
    const slide = SLIDES_DATA[idx];
    const nextIdx = idx + 1 < SLIDES_DATA.length ? idx + 1 : -1;

    labelEl.textContent = `Slide ${slide.index} / 0${SLIDES_DATA.length}: ${slide.shortLabel}`;
    scriptHead.textContent = `Official English Script (Slide ${slide.index}, ~${slide.targetSeconds}s)`;
    scriptBody.textContent = slide.speakerScript;
    keyMsg.innerHTML = `<strong>Key Takeaway:</strong> ${slide.keyMessage}`;
    cuesList.innerHTML = slide.cues.map((c) => `<li>${c}</li>`).join('');

    currHost.innerHTML = renderSlideByIndex(idx, 'p-curr');
    if (nextIdx >= 0) {
      nextLabelEl.textContent = `Next: Slide ${SLIDES_DATA[nextIdx].index} (${SLIDES_DATA[nextIdx].shortLabel})`;
      nextHost.innerHTML = renderSlideByIndex(nextIdx, 'p-next');
    } else {
      nextLabelEl.textContent = 'End of 3-Slide Deck (Proceed to Live Demo)';
      nextHost.innerHTML = `<div style="width:1920px;height:1080px;display:flex;align-items:center;justify-content:center;background:#0f172a;color:#94a3b8;font-size:48px;font-weight:700;">End of Slides: Switch to Live Demo</div>`;
    }

    shell.querySelectorAll('[data-p-jump]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.pJump) === idx);
    });

    const prevBtn = shell.querySelector('#p-prev');
    const nextBtn = shell.querySelector('#p-next');
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === SLIDES_DATA.length - 1;

    updateScales();
    updateClock();
  }

  function updateClock() {
    const state = getState();
    const elapsedMs = state.timerElapsedMs + (state.timerRunning && state.timerStartedAt ? Date.now() - state.timerStartedAt : 0);
    const sec = elapsedMs / 1000;
    elapsedText.textContent = `${formatClock(sec)} / 00:30`;
    timerToggle.textContent = state.timerRunning ? 'Pause Timer (T)' : sec > 0 ? 'Resume Timer (T)' : 'Start 30s Timer (T)';

    elapsedBox.classList.toggle('is-warn', sec >= 24 && sec <= 30);
    elapsedBox.classList.toggle('is-over', sec > 30);

    for (let i = 0; i < 3; i++) {
      const segEl = shell.querySelector(`#p-seg-${i}`);
      const segStart = i * 10;
      const pct = Math.max(0, Math.min(100, ((sec - segStart) / 10) * 100));
      segEl.style.width = `${pct.toFixed(1)}%`;
      segEl.style.background = sec > 30 ? '#f43f5e' : i === state.slideIndex ? '#3b82f6' : '#10b981';
    }

    if (sec === 0) {
      pacingHint.textContent = 'Press T or Start 30s Timer to rehearse (~10 seconds per slide).';
    } else if (sec <= 10) {
      pacingHint.textContent = 'Window 00:00 to 00:10 -> Slide 01 (Scope & PO Decisions).';
    } else if (sec <= 20) {
      pacingHint.textContent = 'Window 00:10 to 00:20 -> Slide 02 (System Architecture).';
    } else if (sec <= 30) {
      pacingHint.textContent = 'Window 00:20 to 00:30 -> Slide 03 (What Does Not Work Yet).';
    } else {
      pacingHint.textContent = `Over 30-second budget by ${Math.ceil(sec - 30)}s. Tighten phrasing for live demo.`;
    }
  }

  shell.querySelector('#p-prev').addEventListener('click', () => onNavigate('prev'));
  shell.querySelector('#p-next').addEventListener('click', () => onNavigate('next'));
  shell.querySelector('#p-timer-toggle').addEventListener('click', () => onTimerAction('toggle'));
  shell.querySelector('#p-timer-reset').addEventListener('click', () => onTimerAction('reset'));
  shell.querySelectorAll('[data-p-jump]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate('goto', Number(btn.dataset.pJump)));
  });

  window.addEventListener('resize', updateScales);
  const timerPoll = window.setInterval(updateClock, 200);
  syncView();

  return {
    syncView,
    destroy: () => {
      window.removeEventListener('resize', updateScales);
      window.clearInterval(timerPoll);
    },
  };
}


  // === engine/deck.js ===
/* ClubFlow Web Presentation Engine
 * Handles 1920x1080 responsive viewport fit, keyboard/HUD controls, fullscreen,
 * replay, reduced-motion, static presentation mode, Presenter Console sync,
 * print/PDF 3-page static export (?print=1), and automated QA API hooks.
 */






const STORAGE_KEY = 'clubflow.pa6.presentation.v3.state';
const CHANNEL_NAME = 'clubflow-pa6-presentation-v3-sync';

const ASSETS = {
  applicantResults: './assets/screenshots/applicant-results-crop.png',
  scheduleUnsaved: './assets/screenshots/schedule-unsaved-preview-crop.png',
};

const RENDERERS = [renderSlide1, renderSlide2, renderSlide3];

function renderSlideByIndex(idx, prefix = `live-${idx}`) {
  const safeIdx = Math.max(0, Math.min(SLIDES_DATA.length - 1, idx));
  return RENDERERS[safeIdx](SLIDES_DATA[safeIdx], ASSETS, prefix);
}

function parseQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    print: params.get('print') === '1',
    presenter: params.get('presenter') === '1',
    staticMode: params.get('static') === '1',
    capture: params.get('capture') === '1',
  };
}

function parseHashSlide() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return null;
  const params = new URLSearchParams(raw);
  const slideParam = params.get('slide');
  if (slideParam) {
    const idx = SLIDES_DATA.findIndex((s) => s.id === slideParam || s.index === slideParam);
    if (idx >= 0) return idx;
    const num = Number(slideParam);
    if (Number.isInteger(num) && num >= 1 && num <= SLIDES_DATA.length) return num - 1;
  }
  const simple = Number(raw);
  if (Number.isInteger(simple) && simple >= 1 && simple <= SLIDES_DATA.length) return simple - 1;
  return null;
}

function mountPrintView() {
  document.documentElement.classList.add('is-print-mode', 'is-static-mode');
  const printHost = document.getElementById('print-deck');
  if (!printHost) return;
  printHost.innerHTML = SLIDES_DATA.map(
    (_slide, idx) => `<div class="print-page" data-print-page="${idx + 1}">${renderSlideByIndex(idx, `print-p${idx + 1}`)}</div>`
  ).join('');
}

function initDeck() {
  const query = parseQuery();
  if (query.print) {
    mountPrintView();
    window.__CLUBFLOW_DECK__ = { mode: 'print', slideCount: SLIDES_DATA.length };
    return;
  }

  // Always pre-populate hidden print-deck so Ctrl+P from normal mode ALSO prints all 3 clean 16:9 pages!
  const printHost = document.getElementById('print-deck');
  if (printHost) {
    printHost.innerHTML = SLIDES_DATA.map(
      (_slide, idx) => `<div class="print-page" data-print-page="${idx + 1}">${renderSlideByIndex(idx, `print-p${idx + 1}`)}</div>`
    ).join('');
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = createMotionController();

  let state = {
    slideIndex: parseHashSlide() ?? 0,
    archFlow: 'api',
    reducedMotion: prefersReduced,
    staticMode: query.staticMode,
    timerRunning: false,
    timerElapsedMs: 0,
    timerStartedAt: null,
    updatedAt: Date.now(),
  };

  // Restore saved state if available (hash takes precedence for slide index)
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved.slideIndex === 'number') {
      state = {
        ...state,
        ...saved,
        slideIndex: parseHashSlide() ?? Math.max(0, Math.min(SLIDES_DATA.length - 1, saved.slideIndex)),
        staticMode: query.staticMode || Boolean(saved.staticMode),
      };
    }
  } catch {
    // Storage unavailable under strict file:// policies
  }

  let channel = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(CHANNEL_NAME);
    }
  } catch {
    channel = null;
  }

  function applyRootFlags() {
    document.documentElement.classList.toggle('is-reduced-motion', state.reducedMotion);
    document.documentElement.classList.toggle('allow-motion', !state.reducedMotion && !state.staticMode);
    document.documentElement.classList.toggle('is-static-mode', state.staticMode);
  }

  function persistAndBroadcast() {
    state.updatedAt = Math.max(state.updatedAt + 1, Date.now());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode
    }
    try {
      channel?.postMessage({ type: 'SYNC_STATE', state });
    } catch {
      // Ignore cross-context broadcast errors
    }
  }

  function updateHash() {
    if (query.presenter) return;
    const target = `#slide=${SLIDES_DATA[state.slideIndex].id}`;
    if (window.location.hash !== target) {
      try {
        window.history.replaceState(null, '', target);
      } catch {
        window.location.hash = target;
      }
    }
  }

  // Presenter Console mode
  if (query.presenter) {
    document.documentElement.classList.add('is-presenter-mode');
    applyRootFlags();
    const consoleApi = mountPresenterConsole({
      renderSlideByIndex,
      getState: () => state,
      onNavigate: (action, idx) => {
        if (action === 'prev') goTo(state.slideIndex - 1);
        else if (action === 'next') goTo(state.slideIndex + 1);
        else if (action === 'goto') goTo(idx);
      },
      onTimerAction: (action) => handleTimer(action),
    });

    function goTo(targetIdx) {
      const clamped = Math.max(0, Math.min(SLIDES_DATA.length - 1, targetIdx));
      if (clamped === state.slideIndex) return;
      state.slideIndex = clamped;
      persistAndBroadcast();
      consoleApi?.syncView();
    }

    function handleTimer(action) {
      if (action === 'toggle') {
        if (state.timerRunning) {
          state.timerElapsedMs += Date.now() - (state.timerStartedAt || Date.now());
          state.timerRunning = false;
          state.timerStartedAt = null;
        } else {
          state.timerRunning = true;
          state.timerStartedAt = Date.now();
        }
      } else if (action === 'reset') {
        state.timerRunning = false;
        state.timerElapsedMs = 0;
        state.timerStartedAt = null;
      }
      persistAndBroadcast();
      consoleApi?.syncView();
    }

    channel?.addEventListener('message', (ev) => {
      if (ev.data?.type === 'SYNC_STATE' && ev.data.state?.updatedAt > state.updatedAt) {
        state = { ...state, ...ev.data.state };
        consoleApi?.syncView();
      }
    });

    window.addEventListener('storage', (ev) => {
      if (ev.key === STORAGE_KEY && ev.newValue) {
        try {
          const next = JSON.parse(ev.newValue);
          if (next.updatedAt > state.updatedAt) {
            state = { ...state, ...next };
            consoleApi?.syncView();
          }
        } catch {
          // Ignore malformed payload
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(state.slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(state.slideIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SLIDES_DATA.length - 1);
      } else if (e.key >= '1' && e.key <= '3') {
        goTo(Number(e.key) - 1);
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        handleTimer(e.shiftKey ? 'reset' : 'toggle');
      }
    });

    window.__CLUBFLOW_DECK__ = { mode: 'presenter', getState: () => ({ ...state }), goTo };
    return;
  }

  // Standard Audience Presentation Mode
  const slideLayer = document.getElementById('slide-layer');
  if (query.capture) {
    document.documentElement.classList.add('is-capture-mode');
  }
  const progressFill = document.getElementById('stage-progress-fill');
  const stageDots = document.getElementById('stage-dots');
  const hudStatus = document.getElementById('hud-status');
  const btnPrev = document.getElementById('hud-prev');
  const btnNext = document.getElementById('hud-next');
  const btnReplay = document.getElementById('hud-replay');
  const btnStatic = document.getElementById('hud-static');
  const btnMotion = document.getElementById('hud-motion');
  const btnFullscreen = document.getElementById('hud-fullscreen');
  const btnPresenter = document.getElementById('hud-presenter');
  const btnHelp = document.getElementById('hud-help');
  const helpOverlay = document.getElementById('help-overlay');
  const helpClose = document.getElementById('help-close');

  function updateStageScale() {
    const isFs = Boolean(document.fullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFs);
    const pad = isFs || query.capture ? 0 : 14;
    const availW = Math.max(320, window.innerWidth - 2 * pad);
    const availH = Math.max(180, window.innerHeight - 2 * pad);
    const scale = Math.max(0.2, Math.min(availW / 1920, availH / 1080));
    document.documentElement.style.setProperty('--stage-scale', String(scale));
  }

  function playCurrentSlideMotion(instant) {
    const shouldBeInstant = instant || state.reducedMotion || state.staticMode;
    if (state.slideIndex === 0) motion.playSlide1(slideLayer, shouldBeInstant);
    else if (state.slideIndex === 1) motion.playSlide2(slideLayer, shouldBeInstant, state.archFlow);
    else if (state.slideIndex === 2) motion.playSlide3(slideLayer, shouldBeInstant);
  }

  function updateChrome() {
    const idx = state.slideIndex;
    const pct = ((idx + 1) / SLIDES_DATA.length) * 100;
    if (progressFill) progressFill.style.width = `${pct.toFixed(3)}%`;
    if (hudStatus) hudStatus.textContent = `${SLIDES_DATA[idx].index} / 0${SLIDES_DATA.length}`;
    if (btnPrev) btnPrev.disabled = idx === 0;
    if (btnNext) btnNext.disabled = idx === SLIDES_DATA.length - 1;
    if (btnStatic) btnStatic.setAttribute('aria-pressed', String(state.staticMode));
    if (btnMotion) btnMotion.setAttribute('aria-pressed', String(state.reducedMotion));

    if (stageDots) {
      stageDots.innerHTML = SLIDES_DATA.map(
        (s, i) => `
        <button type="button"
                class="stage-dot-btn ${i === idx ? 'is-active' : i < idx ? 'is-done' : ''}"
                data-dot-idx="${i}"
                aria-label="Go to slide ${s.index}: ${s.shortLabel}"
                aria-current="${i === idx ? 'step' : 'false'}">
          <span class="stage-dot-mark"></span>
        </button>`
      ).join('');
      stageDots.querySelectorAll('[data-dot-idx]').forEach((btn) => {
        btn.addEventListener('click', () => goToSlide(Number(btn.dataset.dotIdx)));
      });
    }
  }

  function mountCurrentSlide({ direction = 'forward', instant = false, broadcast = true } = {}) {
    applyRootFlags();
    motion.stopAll();
    slideLayer.innerHTML = renderSlideByIndex(state.slideIndex, `live-s${state.slideIndex + 1}`);

    // Bind interactive architecture trace buttons on Slide 2
    slideLayer.querySelectorAll('[data-arch-flow]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        state.archFlow = btn.dataset.archFlow;
        playCurrentSlideMotion(false);
        if (ev.detail > 0) btn.blur();
      });
    });

    updateChrome();
    updateHash();
    motion.playSlideTransition(slideLayer, direction, instant || state.reducedMotion || state.staticMode);
    playCurrentSlideMotion(instant);
    if (broadcast) persistAndBroadcast();
  }

  function goToSlide(targetIdx, options = {}) {
    const clamped = Math.max(0, Math.min(SLIDES_DATA.length - 1, targetIdx));
    if (clamped === state.slideIndex && !options.force) return;
    const direction = clamped < state.slideIndex ? 'backward' : 'forward';
    state.slideIndex = clamped;
    mountCurrentSlide({ direction, instant: Boolean(options.instant), broadcast: options.broadcast !== false });
  }

  function replayAnimation() {
    if (state.staticMode || state.reducedMotion) {
      state.staticMode = false;
      state.reducedMotion = false;
      applyRootFlags();
      updateChrome();
    }
    playCurrentSlideMotion(false);
  }

  function toggleStaticMode() {
    state.staticMode = !state.staticMode;
    applyRootFlags();
    updateChrome();
    if (state.staticMode) motion.settleAll(slideLayer);
    else playCurrentSlideMotion(false);
    persistAndBroadcast();
  }

  function toggleReducedMotion() {
    state.reducedMotion = !state.reducedMotion;
    applyRootFlags();
    updateChrome();
    if (state.reducedMotion) motion.settleAll(slideLayer);
    else playCurrentSlideMotion(false);
    persistAndBroadcast();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function openPresenter() {
    const url = new URL(window.location.href);
    url.searchParams.set('presenter', '1');
    url.hash = '';
    window.open(url.toString(), 'clubflow-presenter-console', 'width=1360,height=820,noopener');
  }

  function toggleHelp(forceState) {
    if (!helpOverlay) return;
    const willShow = typeof forceState === 'boolean' ? forceState : helpOverlay.hidden;
    helpOverlay.hidden = !willShow;
    if (willShow) helpClose?.focus();
    else btnHelp?.focus();
  }

  // Bind HUD controls (blur after pointer click so Space always advances slides)
  const bindHud = (el, fn) => {
    el?.addEventListener('click', (ev) => {
      fn();
      if (ev.detail > 0) el.blur();
    });
  };
  bindHud(btnPrev, () => goToSlide(state.slideIndex - 1));
  bindHud(btnNext, () => goToSlide(state.slideIndex + 1));
  bindHud(btnReplay, replayAnimation);
  bindHud(btnStatic, toggleStaticMode);
  bindHud(btnMotion, toggleReducedMotion);
  bindHud(btnFullscreen, toggleFullscreen);
  bindHud(btnPresenter, openPresenter);
  btnHelp?.addEventListener('click', () => toggleHelp(true));
  helpClose?.addEventListener('click', () => toggleHelp(false));
  helpOverlay?.addEventListener('click', (e) => {
    if (e.target === helpOverlay) toggleHelp(false);
  });

  // Sync across Audience <-> Presenter Console
  channel?.addEventListener('message', (ev) => {
    if (ev.data?.type === 'SYNC_STATE' && ev.data.state?.updatedAt > state.updatedAt) {
      const prevIdx = state.slideIndex;
      state = { ...state, ...ev.data.state };
      if (state.slideIndex !== prevIdx) {
        mountCurrentSlide({ direction: state.slideIndex < prevIdx ? 'backward' : 'forward', broadcast: false });
      }
    }
  });

  window.addEventListener('storage', (ev) => {
    if (ev.key === STORAGE_KEY && ev.newValue) {
      try {
        const next = JSON.parse(ev.newValue);
        if (next.updatedAt > state.updatedAt) {
          const prevIdx = state.slideIndex;
          state = { ...state, ...next };
          if (state.slideIndex !== prevIdx) {
            mountCurrentSlide({ direction: state.slideIndex < prevIdx ? 'backward' : 'forward', broadcast: false });
          }
        }
      } catch {
        // Ignore malformed payload
      }
    }
  });

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (helpOverlay && !helpOverlay.hidden) {
        e.preventDefault();
        toggleHelp(false);
      }
      return;
    }

    if (helpOverlay && !helpOverlay.hidden) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'button')) {
      e.preventDefault();
      goToSlide(state.slideIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(state.slideIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(SLIDES_DATA.length - 1);
    } else if (e.key >= '1' && e.key <= '3') {
      goToSlide(Number(e.key) - 1);
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      replayAnimation();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleReducedMotion();
    } else if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      toggleStaticMode();
    } else if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      openPresenter();
    } else if (e.key === 'u' || e.key === 'U') {
      e.preventDefault();
      document.body.classList.toggle('hud-pinned');
    } else if (e.key === '?') {
      e.preventDefault();
      toggleHelp();
    }
  });

  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', updateStageScale);
  window.addEventListener('hashchange', () => {
    const hashIdx = parseHashSlide();
    if (hashIdx !== null && hashIdx !== state.slideIndex) {
      goToSlide(hashIdx, { broadcast: true });
    }
  });

  updateStageScale();
  mountCurrentSlide({ instant: false, broadcast: false });

  // Stable inspection API for automated verification
  window.__CLUBFLOW_DECK__ = {
    mode: 'audience',
    meta: DECK_META,
    slideCount: SLIDES_DATA.length,
    getState: () => ({ ...state }),
    goTo: (idx, instant = false) => goToSlide(idx, { instant, force: true }),
    replay: replayAnimation,
    setStaticMode: (val) => {
      state.staticMode = Boolean(val);
      applyRootFlags();
      updateChrome();
      if (state.staticMode) motion.settleAll(slideLayer);
    },
    setReducedMotion: (val) => {
      state.reducedMotion = Boolean(val);
      applyRootFlags();
      updateChrome();
      if (state.reducedMotion) motion.settleAll(slideLayer);
    },
    setArchFlow: (flow) => {
      state.archFlow = flow;
      if (state.slideIndex === 1) playCurrentSlideMotion(false);
    },
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDeck, { once: true });
} else {
  initDeck();
}

})();
