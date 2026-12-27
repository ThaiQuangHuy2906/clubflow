(function () {
  'use strict';

  // === content/slides-data.js ===
/* ClubFlow PA#6 Presentation Content & Metadata (Solutions Architect Blueprint Edition)
 * Plain English technical precision, zero internal repo hashes/PRs/log line numbers,
 * zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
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
  ciStatus: 'CI green',
  totalTargetSeconds: 40,
};
const SLIDES_DATA = [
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


  // === diagrams/lifecycle-diagram.js ===
/* Connected 4-Stage Architectural Milestone Rail SVG (Slide 01)
 * Pairs directly above the 4 detailed F1-F11 feature columns, preserving smooth
 * progressive wave + traveling packet motion (every SVG text >= 18.5px raw).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

const RAIL_STAGES = [
  { num: '01', code: 'F1-F4', accent: '#1d4ed8', soft: '#eff6ff' },
  { num: '02', code: 'F5-F7', accent: '#047857', soft: '#ecfdf5' },
  { num: '03', code: 'F8-F9', accent: '#1d4ed8', soft: '#eff6ff' },
  { num: '04', code: 'F10-F11', accent: '#6d28d9', soft: '#f5f3ff' },
];
function renderLifecycleDiagram(prefix = 's1') {
  const railY = 30;
  // Aligned to exact centers of a 4-column grid (1776px wide, 3x24px gaps -> colW = 426px)
  const centers = [213, 663, 1113, 1563];
  const pillHalf = 82;

  const baseSegments = [];
  const animatedWires = [];
  for (let i = 0; i < centers.length - 1; i += 1) {
    const x1 = centers[i] + pillHalf + 12;
    const x2 = centers[i + 1] - pillHalf - 12;
    const midX = (x1 + x2) / 2;
    baseSegments.push(`
      <line x1="${x1}" y1="${railY}" x2="${x2}" y2="${railY}" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round" />
      <path d="M ${midX - 6} ${railY - 7} L ${midX + 5} ${railY} L ${midX - 6} ${railY + 7}" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    `);
    animatedWires.push(`
      <path class="lc-wire-path" data-wire-idx="${i}"
        d="M ${x1} ${railY} L ${x2} ${railY}"
        fill="none" stroke="url(#${prefix}-rail-grad)" stroke-width="4.8" stroke-linecap="round" opacity="0" />
    `);
  }

  const nodes = RAIL_STAGES.map((st, idx) => {
    const cx = centers[idx];
    return `
      <g class="lc-stage-node" data-stage="${idx}">
        <rect class="lc-node-halo" x="${cx - pillHalf - 6}" y="${railY - 26}" width="${(pillHalf + 6) * 2}" height="52" rx="26" fill="${st.soft}" stroke="${st.accent}" stroke-width="2" opacity="0" />
        <rect x="${cx - pillHalf}" y="${railY - 21}" width="${pillHalf * 2}" height="42" rx="21" fill="#ffffff" stroke="${st.accent}" stroke-width="2.2" />
        <circle cx="${cx - pillHalf + 23}" cy="${railY}" r="16" fill="${st.accent}" />
        <text x="${cx - pillHalf + 23}" y="${railY + 6.5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18.5" font-weight="700" fill="#ffffff">${st.num}</text>
        <text x="${cx + 16}" y="${railY + 6.5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" font-weight="700" fill="${st.accent}">${st.code}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="lifecycle-svg" viewBox="0 0 1776 60" width="100%" height="100%" role="img" aria-label="Four connected recruitment stages from F1-F4 through F5-F7, F8-F9, to F10-F11">
      <defs>
        <linearGradient id="${prefix}-rail-grad" x1="${centers[0]}" y1="0" x2="${centers[3]}" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="35%" stop-color="#047857" />
          <stop offset="70%" stop-color="#1d4ed8" />
          <stop offset="100%" stop-color="#6d28d9" />
        </linearGradient>
      </defs>

      ${baseSegments.join('')}
      ${animatedWires.join('')}
      ${nodes}

      <g class="lc-packet" opacity="0">
        <circle r="14" fill="#1d4ed8" opacity="0.22" />
        <circle r="7" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.4" />
      </g>
    </svg>
  `;
}


  // === diagrams/architecture-diagram.js ===
/* Solutions Architect Blueprint System Architecture Diagram (Slide 02)
 * Styled after AWS Architecture / ByteByteGo / C4 Level-2 Container Blueprints:
 *  - Explicit shaded architectural Trust Zones (Client Zone, Application Server Zone,
 *    Data & Isolated Storage Plane)
 *  - Prominent dashed Crimson-Amber Trust Boundary wall (Same-Origin /api, No Open CORS)
 *  - Numbered sequential flow badges (1 -> 2 -> 3 -> 4) directly on orthogonal channels
 *  - True architectural Database Cylinder shape for PostgreSQL 17 + dashed Isolated Vault
 *    for Private PDF Storage (OUTSIDE WEB ROOT)
 *  - 100% offline pure-vector SVG tech-stack logos (React 19, Vite 8, Node.js 22, Express 5,
 *    scrypt, JWT, PostgreSQL 17, Private PDF Vault)
 *  - Every SVG text >= 18px raw (>= 12px effective at 720p), zero internal repo jargon.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderArchitectureDiagram(prefix = 's2') {
  return `
    <svg class="arch-svg" viewBox="0 0 1776 742" width="100%" height="100%" preserveAspectRatio="xMidYMin meet" role="img" aria-label="ClubFlow Solutions Architect system blueprint showing Client Zone, Same-Origin Trust Boundary, Express 5 Application Server with Auth Guard and 4 domain services, PostgreSQL 17 database cylinder, and isolated Private PDF Vault">
      <defs>
        <pattern id="${prefix}-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1" fill="#94a3b8" opacity="0.28" />
        </pattern>

        <linearGradient id="${prefix}-api-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e3a8a" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>

        <linearGradient id="${prefix}-vite-v" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>

        <linearGradient id="${prefix}-vite-bolt" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>

        <filter id="${prefix}-shadow-sm" x="-6%" y="-6%" width="112%" height="118%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.065" />
        </filter>
        <filter id="${prefix}-shadow-pkt" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.24" />
        </filter>

        <marker id="${prefix}-arr-blue" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-emerald" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#047857" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-violet" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
        <marker id="${prefix}-arr-amber" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </marker>
      </defs>

      <!-- Architectural Drafting Sheet Background -->
      <rect x="0.75" y="0.75" width="1774.5" height="740.5" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <rect x="0.75" y="0.75" width="1774.5" height="740.5" rx="18" fill="url(#${prefix}-grid)" />

      <!-- Top Sequence Flow Key (Numbered SA Convention) -->
      <g transform="translate(24, 18)">
        <circle cx="14" cy="16" r="13" fill="#1d4ed8" />
        <text x="14" y="22.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">1</text>
        <text x="36" y="23" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#1e293b">Same-Origin API</text>

        <circle cx="232" cy="16" r="13" fill="#6d28d9" />
        <text x="232" y="22.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">2</text>
        <text x="254" y="23" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#1e293b">Auth &amp; Live RBAC</text>

        <circle cx="458" cy="16" r="13" fill="#047857" />
        <text x="458" y="22.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">3</text>
        <text x="480" y="23" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#1e293b">SQL &amp; ACID Tx</text>

        <circle cx="654" cy="16" r="13" fill="#d97706" />
        <text x="654" y="22.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">4</text>
        <text x="676" y="23" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#1e293b">Private PDF Stream</text>

        <line x1="894" y1="16" x2="928" y2="16" stroke="#047857" stroke-width="3.2" stroke-dasharray="6 5" stroke-linecap="round" />
        <text x="938" y="23" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#1e293b">Response</text>
      </g>

      <!-- ================================================================== -->
      <!-- ZONE 1: CLIENT ZONE (x = 20..404, y = 68..646)                     -->
      <!-- ================================================================== -->
      <rect x="20" y="68" width="384" height="578" rx="16" fill="#eef2f7" fill-opacity="0.72" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="7 5" />
      <rect x="34" y="55" width="210" height="28" rx="7" fill="#334155" />
      <text x="139" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff" letter-spacing="0.04em">CLIENT ZONE</text>

      <!-- 4 User Personas Strip -->
      <g class="arch-node" data-node="spa">
        <rect x="36" y="98" width="352" height="92" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" filter="url(#${prefix}-shadow-sm)" />
        <rect x="48" y="109" width="158" height="31" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="127" y="131" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="600" fill="#334155">Visitor (Public)</text>

        <rect x="216" y="109" width="160" height="31" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3" />
        <text x="296" y="131" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#1d4ed8">Executive</text>

        <rect x="48" y="148" width="158" height="31" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3" />
        <text x="127" y="170" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#047857">Applicant</text>

        <rect x="216" y="148" width="160" height="31" rx="8" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.3" />
        <text x="296" y="170" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#6d28d9">Interviewer</text>

        <!-- React 19 + Vite 8 SPA Container -->
        <rect x="36" y="206" width="352" height="232" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2" filter="url(#${prefix}-shadow-sm)" />
        <path d="M 50 206 H 374 A 14 14 0 0 1 388 220 V 214 H 36 V 220 A 14 14 0 0 1 50 206 Z" fill="#1d4ed8" />

        <!-- React Atom & Vite Bolt Vector Logos -->
        <g transform="translate(52, 228)" aria-hidden="true">
          <rect x="0" y="0" width="42" height="42" rx="10" fill="#eff6ff" stroke="#38bdf8" stroke-width="1.5" />
          <g transform="translate(21, 21)">
            <ellipse rx="14.5" ry="5.6" fill="none" stroke="#0284c7" stroke-width="1.9" />
            <ellipse rx="14.5" ry="5.6" fill="none" stroke="#0284c7" stroke-width="1.9" transform="rotate(60)" />
            <ellipse rx="14.5" ry="5.6" fill="none" stroke="#0284c7" stroke-width="1.9" transform="rotate(-60)" />
            <circle r="3" fill="#0ea5e9" />
          </g>
        </g>
        <g transform="translate(102, 228)" aria-hidden="true">
          <rect x="0" y="0" width="42" height="42" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5" />
          <path d="M 34.5 8.8 L 21.7 33.8 C 21.4 34.5 20.3 34.5 20 33.8 L 7.5 8.8 C 7.2 8.1 7.8 7.3 8.6 7.4 L 21 9.7 L 33.4 7.4 C 34.2 7.3 34.8 8.1 34.5 8.8 Z" fill="url(#${prefix}-vite-v)" />
          <path d="M 25.8 6.5 L 16.6 8.3 L 16 18.4 L 20 17.5 L 18.6 26.6 L 27.8 14.2 L 23.3 15.1 L 25.8 6.5 Z" fill="url(#${prefix}-vite-bolt)" stroke="#b45309" stroke-width="0.8" stroke-linejoin="round" />
        </g>

        <text x="52" y="302" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="800" fill="#0f172a">React 19 + Vite 8 SPA</text>
        <line x1="52" y1="318" x2="372" y2="318" stroke="#e2e8f0" stroke-width="1.4" />

        <circle cx="60" cy="346" r="4.5" fill="#1d4ed8" />
        <text x="75" y="353" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="500" fill="#1e293b">Role-guarded routes &amp; forms</text>

        <circle cx="60" cy="382" r="4.5" fill="#1d4ed8" />
        <text x="75" y="389" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="500" fill="#1e293b">Calls relative /api/* only</text>

        <rect x="52" y="402" width="320" height="28" rx="7" fill="#eff6ff" />
        <text x="212" y="422" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#1d4ed8">Zero direct DB or CV access</text>
      </g>

      <!-- Connector: SPA <-> sessionStorage -->
      <g class="arch-conn-group" data-conn-modes="auth">
        <line x1="212" y1="438" x2="212" y2="496" stroke="#6d28d9" stroke-width="2.8" stroke-dasharray="5 4" />
        <rect x="130" y="451" width="164" height="30" rx="15" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5" />
        <text x="212" y="472.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#5b21b6">Bearer JWT</text>
      </g>

      <!-- Browser sessionStorage Node -->
      <g class="arch-node" data-node="session">
        <rect x="36" y="498" width="352" height="132" rx="14" fill="#ffffff" stroke="#8b5cf6" stroke-width="2" filter="url(#${prefix}-shadow-sm)" />
        <g transform="translate(52, 518)" aria-hidden="true">
          <rect x="0" y="0" width="42" height="42" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5" />
          <g transform="translate(21, 21)" stroke-width="2.8" stroke-linecap="round">
            <line x1="0" y1="-13" x2="0" y2="-4.6" stroke="#ec4899" />
            <line x1="0" y1="4.6" x2="0" y2="13" stroke="#ec4899" />
            <line x1="7.7" y1="-10.5" x2="2.7" y2="-3.7" stroke="#0ea5e9" />
            <line x1="-2.7" y1="3.7" x2="-7.7" y2="10.5" stroke="#0ea5e9" />
            <line x1="12.4" y1="-4" x2="4.4" y2="-1.4" stroke="#8b5cf6" />
            <line x1="-4.4" y1="1.4" x2="-12.4" y2="4" stroke="#8b5cf6" />
            <line x1="12.4" y1="4" x2="4.4" y2="1.4" stroke="#2563eb" />
            <line x1="-4.4" y1="-1.4" x2="-12.4" y2="-4" stroke="#2563eb" />
            <line x1="7.7" y1="10.5" x2="2.7" y2="3.7" stroke="#14b8a6" />
            <line x1="-2.7" y1="-3.7" x2="-7.7" y2="-10.5" stroke="#14b8a6" />
          </g>
        </g>
        <text x="106" y="547" font-family="Be Vietnam Pro, sans-serif" font-size="22.5" font-weight="800" fill="#0f172a">sessionStorage</text>
        <text x="52" y="588" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="500" fill="#1e293b">Tab-scoped HS256 JWT</text>
        <text x="52" y="616" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">Cleared on sign-out or 401</text>
      </g>

      <!-- ================================================================== -->
      <!-- EXPLICIT TRUST BOUNDARY (x = 404..566)                             -->
      <!-- ================================================================== -->
      <g class="arch-node" data-node="proxy">
        <!-- Dashed Crimson-Amber Trust Wall -->
        <line x1="485" y1="84" x2="485" y2="646" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="9 7" opacity="0.65" />
        <rect x="408" y="55" width="154" height="28" rx="7" fill="#dc2626" />
        <text x="485" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">TRUST GATE</text>

        <!-- Flow 1: HTTP Request -> Server -->
        <line x1="404" y1="258" x2="554" y2="258" stroke="#f8fafc" stroke-width="10" />
        <line class="arch-conn" data-conn="api-req" x1="404" y1="258" x2="554" y2="258" stroke="#1d4ed8" stroke-width="3.8" marker-end="url(#${prefix}-arr-blue)" />
        <circle cx="485" cy="222" r="14" fill="#1d4ed8" />
        <text x="485" y="228.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">1</text>
        <rect x="424" y="176" width="122" height="28" rx="6" fill="#f8fafc" opacity="0.95" />
        <text x="485" y="197" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#1d4ed8">HTTP + JWT</text>

        <!-- Same-Origin Proxy Shield Box -->
        <rect x="410" y="294" width="150" height="114" rx="14" fill="#ffffff" stroke="#dc2626" stroke-width="2" filter="url(#${prefix}-shadow-sm)" />
        <text x="485" y="328" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="800" fill="#0f172a">Same-Origin</text>
        <rect x="427" y="340" width="116" height="28" rx="7" fill="#eff6ff" />
        <text x="485" y="360" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#1d4ed8">/api proxy</text>
        <text x="485" y="394" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#b91c1c">No open CORS</text>

        <!-- Return Response Arrow -->
        <line x1="566" y1="446" x2="416" y2="446" stroke="#f8fafc" stroke-width="10" />
        <line class="arch-conn" data-conn="api-res" x1="566" y1="446" x2="416" y2="446" stroke="#047857" stroke-width="3.6" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
        <rect x="427" y="458" width="116" height="28" rx="6" fill="#f8fafc" opacity="0.95" />
        <text x="485" y="479" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="700" fill="#047857">JSON / PDF</text>
      </g>

      <!-- ================================================================== -->
      <!-- ZONE 2: APPLICATION SERVER ZONE (x = 566..1246, y = 68..646)       -->
      <!-- ================================================================== -->
      <rect x="566" y="68" width="680" height="578" rx="18" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.4" filter="url(#${prefix}-shadow-sm)" />
      <path d="M 584 68 H 1228 A 18 18 0 0 1 1246 86 V 136 H 566 V 86 A 18 18 0 0 1 584 68 Z" fill="url(#${prefix}-api-head)" />

      <!-- Node.js 22 + Express 5 Logos in Dark-Blue Architectural Header -->
      <g transform="translate(588, 81)" aria-hidden="true">
        <rect x="0" y="0" width="42" height="42" rx="10" fill="#ecfdf5" stroke="#4ade80" stroke-width="1.5" />
        <polygon points="21,6 34.4,13.5 34.4,28.5 21,36 7.6,28.5 7.6,13.5" fill="#22c55e" stroke="#15803d" stroke-width="1.4" stroke-linejoin="round" />
        <path d="M 15 26 V 16 L 27 26 V 16" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g transform="translate(638, 81)" aria-hidden="true">
        <rect x="0" y="0" width="42" height="42" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />
        <path d="M 19.2 25.2 C 17.8 26.8 15.8 27.6 13.4 27.6 C 9.8 27.6 7.6 24.9 7.6 21.2 C 7.6 17.5 10 14.8 13.5 14.8 C 17 14.8 19.3 17.2 19.3 20.8 H 8" fill="none" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 23.6 15.2 L 33.8 27.2 M 33.8 15.2 L 23.6 27.2" fill="none" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round" />
      </g>
      <text x="692" y="111" font-family="Be Vietnam Pro, sans-serif" font-size="23.5" font-weight="800" fill="#ffffff">Node.js 22 + Express 5 API</text>
      <rect x="1096" y="85" width="130" height="34" rx="17" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" />
      <text x="1161" y="109" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">27 Routes</text>

      <!-- LAYER A: Auth & Authorization Middleware Gate -->
      <g class="arch-node" data-node="auth">
        <rect x="590" y="158" width="632" height="150" rx="14" fill="#f7f4ff" stroke="#8b5cf6" stroke-width="1.8" />
        <circle cx="614" cy="184" r="13.5" fill="#6d28d9" />
        <text x="614" y="190.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">2</text>
        <text x="638" y="191" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#5b21b6" letter-spacing="0.04em">AUTH &amp; AUTHORIZATION MIDDLEWARE</text>

        <line x1="606" y1="206" x2="1206" y2="206" stroke="#ddd6fe" stroke-width="1.4" />
        <line x1="906" y1="216" x2="906" y2="296" stroke="#ddd6fe" stroke-width="1.5" />

        <!-- Left: scrypt Sign-In -->
        <g transform="translate(608, 218)" aria-hidden="true">
          <rect x="0" y="0" width="32" height="32" rx="8" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4" />
          <path d="M 16 5 L 25 8.6 V 15.6 C 25 21.1 21.2 25 16 26.8 C 10.8 25 7 21.1 7 15.6 V 8.6 Z" fill="#ffffff" stroke="#5b21b6" stroke-width="1.8" stroke-linejoin="round" />
          <circle cx="16" cy="15" r="2.4" fill="#6d28d9" />
          <path d="M 16 17.4 V 20.8" stroke="#6d28d9" stroke-width="2" stroke-linecap="round" />
        </g>
        <text x="650" y="242" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Sign-In (scrypt)</text>
        <text x="608" y="274" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#1e293b">Salted scrypt hash verify</text>
        <text x="608" y="298" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">Signs HS256 JWT (&lt;= 24h)</text>

        <!-- Right: Request Guard -->
        <g transform="translate(924, 218)" aria-hidden="true">
          <rect x="0" y="0" width="32" height="32" rx="8" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4" />
          <g transform="translate(16, 16)" stroke-width="2.2" stroke-linecap="round">
            <line x1="0" y1="-9.5" x2="0" y2="-3.4" stroke="#ec4899" />
            <line x1="0" y1="3.4" x2="0" y2="9.5" stroke="#ec4899" />
            <line x1="5.6" y1="-7.7" x2="2" y2="-2.7" stroke="#0ea5e9" />
            <line x1="-2" y1="2.7" x2="-5.6" y2="7.7" stroke="#0ea5e9" />
            <line x1="9" y1="-2.9" x2="3.2" y2="-1" stroke="#7c3aed" />
            <line x1="-3.2" y1="1" x2="-9" y2="2.9" stroke="#7c3aed" />
            <line x1="9" y1="2.9" x2="3.2" y2="1" stroke="#2563eb" />
            <line x1="-3.2" y1="-1" x2="-9" y2="-2.9" stroke="#2563eb" />
            <line x1="5.6" y1="7.7" x2="2" y2="2.7" stroke="#14b8a6" />
            <line x1="-2" y1="-2.7" x2="-5.6" y2="-7.7" stroke="#14b8a6" />
          </g>
        </g>
        <text x="966" y="242" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Request Guard</text>
        <text x="924" y="274" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#1e293b">Verifies JWT &amp; live DB role</text>
        <text x="924" y="298" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">Checks owner &amp; assignee</text>
      </g>

      <!-- Pipeline Arrow: Auth Gate -> Domain Services -->
      <line x1="906" y1="308" x2="906" y2="342" stroke="#6d28d9" stroke-width="3.4" marker-end="url(#${prefix}-arr-violet)" />

      <!-- LAYER B: 4 Concrete Domain Services -->
      <g class="arch-node" data-node="modules">
        <rect x="590" y="348" width="632" height="278" rx="14" fill="#f8fbff" stroke="#cbd5e1" stroke-width="1.6" />
        <text x="612" y="380" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#1d4ed8" letter-spacing="0.04em">4 DOMAIN BUSINESS SERVICES</text>
        <line x1="608" y1="396" x2="1204" y2="396" stroke="#dbe6f5" stroke-width="1.4" />
        <line x1="906" y1="408" x2="906" y2="612" stroke="#dbe6f5" stroke-width="1.4" />
        <line x1="608" y1="510" x2="1204" y2="510" stroke="#dbe6f5" stroke-width="1.4" />

        <!-- Service 1 -->
        <rect x="610" y="422" width="5" height="68" rx="2.5" fill="#1d4ed8" />
        <text x="628" y="447" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Campaign &amp; Setup</text>
        <text x="628" y="479" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">Atomic publish, rooms &amp; slots</text>

        <!-- Service 2 -->
        <rect x="924" y="422" width="5" height="68" rx="2.5" fill="#047857" />
        <text x="942" y="447" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Intake &amp; Screening</text>
        <text x="942" y="479" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">PDF CV, private notes &amp; CSV</text>

        <!-- Service 3 -->
        <rect x="610" y="528" width="5" height="68" rx="2.5" fill="#6d28d9" />
        <text x="628" y="553" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Scheduling &amp; Lock</text>
        <text x="628" y="585" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="500" fill="#475569">First-fit, overlaps &amp; lock</text>

        <!-- Service 4 -->
        <rect x="924" y="528" width="5" height="68" rx="2.5" fill="#d97706" />
        <text x="942" y="553" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#0f172a">Interviews &amp; Results</text>
        <text x="942" y="585" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#475569">Feedback, Pass/Fail &amp; alerts</text>
      </g>

      <!-- ================================================================== -->
      <!-- CORRIDOR 2: NUMBERED DATA & FILE CHANNELS (x = 1246..1394)         -->
      <!-- ================================================================== -->
      <!-- Channel 2: Live Role Lookup SQL -->
      <g class="arch-conn-group" data-conn-modes="api auth cv">
        <line x1="1246" y1="224" x2="1382" y2="224" stroke="#6d28d9" stroke-width="3.4" marker-end="url(#${prefix}-arr-violet)" />
        <circle cx="1278" cy="194" r="13" fill="#6d28d9" />
        <text x="1278" y="200.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">2</text>
        <text x="1340" y="201" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#5b21b6">Role SQL</text>
        <line x1="1394" y1="258" x2="1258" y2="258" stroke="#047857" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#${prefix}-arr-emerald)" />
      </g>

      <!-- Channel 3: Parameterized SQL & ACID Transactions -->
      <g class="arch-conn-group" data-conn-modes="api">
        <line x1="1246" y1="364" x2="1382" y2="364" stroke="#1d4ed8" stroke-width="3.8" marker-end="url(#${prefix}-arr-blue)" />
        <circle cx="1278" cy="334" r="13" fill="#047857" />
        <text x="1278" y="340.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">3</text>
        <text x="1340" y="341" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#1d4ed8">SQL Tx</text>
        <line x1="1394" y1="400" x2="1258" y2="400" stroke="#047857" stroke-width="3.4" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
      </g>

      <!-- Channel 4: Isolated Private PDF Stream -->
      <g class="arch-conn-group" data-conn-modes="cv">
        <line x1="1246" y1="536" x2="1382" y2="536" stroke="#d97706" stroke-width="3.8" marker-end="url(#${prefix}-arr-amber)" />
        <circle cx="1278" cy="506" r="13" fill="#d97706" />
        <text x="1278" y="512.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">4</text>
        <text x="1340" y="513" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#9a3412">PDF I/O</text>
        <line x1="1394" y1="574" x2="1258" y2="574" stroke="#047857" stroke-width="3.4" stroke-dasharray="7 5" marker-end="url(#${prefix}-arr-emerald)" />
        <text x="1320" y="604" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="700" fill="#047857">no-store</text>
      </g>

      <!-- ================================================================== -->
      <!-- ZONE 3: DATA & ISOLATED STORAGE PLANE (x = 1394..1756)             -->
      <!-- ================================================================== -->
      <!-- PostgreSQL 17 Architectural Cylinder Container -->
      <g class="arch-node" data-node="postgres">
        <!-- True Database Cylinder Top Cap + Body -->
        <path d="M 1394 102 V 426 C 1394 440 1756 440 1756 426 V 102 Z" fill="#ffffff" stroke="#059669" stroke-width="2.2" filter="url(#${prefix}-shadow-sm)" />
        <ellipse cx="1575" cy="102" rx="181" ry="20" fill="#d1fae5" stroke="#059669" stroke-width="2.2" />
        <path d="M 1394 102 V 178 C 1394 190 1756 190 1756 178 V 102" fill="#ecfdf5" fill-opacity="0.7" stroke="#059669" stroke-width="1.6" />

        <!-- PostgreSQL Slonik Elephant Logo -->
        <g transform="translate(1414, 128)" aria-hidden="true">
          <rect x="0" y="0" width="42" height="42" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5" />
          <path d="M 21.3 8.4 C 16.8 8.4 12.6 10.2 10.2 13.6 C 8.2 16.4 8.3 20.8 10.2 24.1 C 11.7 26.9 14.4 27.8 16.5 26.1 C 17 28.1 17.7 30.5 19.3 32.5 C 21.3 34.6 24.7 34.6 25.9 32.7 C 26.5 31.7 26.1 30.2 24.9 30.2 C 23.6 30.2 23.4 31.5 22.3 31.3 C 21.1 31.1 20.7 28.9 20.9 26.3 C 23 27.2 26.3 26.9 28.9 25 C 32.2 22.7 34 18.2 32.5 14.2 C 31 10.2 26.3 8.4 21.3 8.4 Z" fill="#336791" />
          <path d="M 15.7 13.9 C 13 15.1 11.9 19.1 13.7 22.4 C 14.8 24.5 16.9 24.1 17.3 21.8" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" />
          <path d="M 26.8 13.5 C 29.8 14.6 30.8 18.5 28.9 21.6" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="23.7" cy="16.1" r="1.5" fill="#ffffff" />
          <path d="M 21.7 23.9 C 23.7 24.5 25.7 23.8 26.5 22.1" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
        </g>

        <text x="1466" y="157" font-family="Be Vietnam Pro, sans-serif" font-size="23.5" font-weight="800" fill="#0f172a">PostgreSQL 17</text>

        <!-- 4 Structured Data Domains -->
        <circle cx="1422" cy="222" r="4.5" fill="#047857" />
        <text x="1438" y="229" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="700" fill="#0f172a">Identity:</text>
        <text x="1532" y="229" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="500" fill="#475569">Accounts &amp; roles</text>

        <circle cx="1422" cy="272" r="4.5" fill="#047857" />
        <text x="1438" y="279" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="700" fill="#0f172a">Setup:</text>
        <text x="1510" y="279" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="500" fill="#475569">Campaigns &amp; slots</text>

        <circle cx="1422" cy="322" r="4.5" fill="#047857" />
        <text x="1438" y="329" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="700" fill="#0f172a">Intake:</text>
        <text x="1516" y="329" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="500" fill="#475569">CVs &amp; private notes</text>

        <circle cx="1422" cy="372" r="4.5" fill="#047857" />
        <text x="1438" y="379" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="700" fill="#0f172a">Outcomes:</text>
        <text x="1552" y="379" font-family="Be Vietnam Pro, sans-serif" font-size="19" font-weight="500" fill="#475569">Schedules &amp; alerts</text>

        <rect x="1414" y="396" width="322" height="28" rx="7" fill="#ecfdf5" />
        <text x="1575" y="416" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#047857">23 Tables, Parameterized SQL</text>
      </g>

      <!-- Private PDF File Vault (Explicit Dashed Isolation Perimeter) -->
      <g class="arch-node" data-node="cvstore">
        <rect x="1394" y="468" width="362" height="178" rx="16" fill="#fffbeb" fill-opacity="0.72" stroke="#d97706" stroke-width="2.2" stroke-dasharray="8 5" filter="url(#${prefix}-shadow-sm)" />
        <rect x="1522" y="455" width="218" height="26" rx="7" fill="#b45309" />
        <text x="1631" y="474" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">OUTSIDE WEB ROOT</text>

        <!-- Private PDF + Padlock Logo (pure vector) -->
        <g transform="translate(1414, 496)" aria-hidden="true">
          <rect x="0" y="0" width="44" height="44" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="1.5" />
          <path d="M 7.5 5 H 22 L 29.5 12.5 V 35.5 H 7.5 Z" fill="#ffffff" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M 22 5 V 12.5 H 29.5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6" stroke-linejoin="round" />
          <rect x="4.5" y="16.8" width="21.5" height="9" rx="2.4" fill="#dc2626" />
          <path d="M 8.2 23.3 V 19.2 H 10.2 C 11.4 19.2 11.4 21.3 10.2 21.3 H 8.2 M 13.5 23.3 V 19.2 H 15.2 C 17 19.2 17 23.3 15.2 23.3 Z M 19.2 23.3 V 19.2 H 22.3 M 19.2 21.3 H 21.6" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="32.6" cy="31.4" r="9.4" fill="#ffffff" />
          <path d="M 29.1 29 V 26.6 A 3.5 3.5 0 0 1 36.1 26.6 V 29" fill="none" stroke="#b45309" stroke-width="2.1" stroke-linecap="round" />
          <rect x="26.4" y="28.8" width="12.4" height="10" rx="2.4" fill="#f59e0b" stroke="#b45309" stroke-width="1.3" />
          <circle cx="32.6" cy="33.8" r="1.4" fill="#ffffff" />
        </g>

        <text x="1470" y="526" font-family="Be Vietnam Pro, sans-serif" font-size="22.5" font-weight="800" fill="#0f172a">Private PDF Vault</text>

        <circle cx="1422" cy="574" r="4.5" fill="#d97706" />
        <text x="1438" y="581" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="500" fill="#1e293b">UUID .pdf keys, &lt;= 5 MiB %PDF-</text>

        <circle cx="1422" cy="614" r="4.5" fill="#d97706" />
        <text x="1438" y="621" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="600" fill="#9a3412">Role-gated, no-store stream</text>
      </g>

      <!-- ================================================================== -->
      <!-- BOTTOM ARCHITECTURAL INVARIANTS CALLOUT BAR (y = 666..724)         -->
      <!-- ================================================================== -->
      <rect x="20" y="666" width="564" height="56" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
      <rect x="20" y="666" width="7" height="56" rx="3.5" fill="#dc2626" />
      <text x="42" y="701" font-family="Be Vietnam Pro, sans-serif" font-size="18.5">
        <tspan font-weight="700" fill="#0f172a">Same-Origin Only: </tspan>
        <tspan font-weight="500" fill="#475569">Relative /api, zero open CORS</tspan>
      </text>

      <rect x="604" y="666" width="584" height="56" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
      <rect x="604" y="666" width="7" height="56" rx="3.5" fill="#6d28d9" />
      <text x="626" y="701" font-family="Be Vietnam Pro, sans-serif" font-size="18.5">
        <tspan font-weight="700" fill="#0f172a">Defense-in-Depth: </tspan>
        <tspan font-weight="500" fill="#475569">scrypt + JWT + live DB RBAC</tspan>
      </text>

      <rect x="1208" y="666" width="548" height="56" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
      <rect x="1208" y="666" width="7" height="56" rx="3.5" fill="#d97706" />
      <text x="1230" y="701" font-family="Be Vietnam Pro, sans-serif" font-size="18.5">
        <tspan font-weight="700" fill="#0f172a">Isolated CV Vault: </tspan>
        <tspan font-weight="500" fill="#475569">Private UUID PDFs, no-store</tspan>
      </text>

      <!-- ================================================================== -->
      <!-- CORRIDOR-ROUTED ANIMATION TRACKS (CLEAN EMPTY GUTTERS ONLY!)       -->
      <!-- Left Express gutter: x=578 | Right Express gutter: x=1234          -->
      <!-- Upper gutter: y=148 | Mid gutter: y=328 | Lower gutter: y=636      -->
      <!-- ================================================================== -->
      <path id="${prefix}-track-api-req" d="M 404 258 L 578 258 L 578 328 L 1234 328 L 1234 364 L 1394 364" fill="none" stroke="none" />
      <path id="${prefix}-track-api-res" d="M 1394 400 L 1234 400 L 1234 636 L 578 636 L 578 446 L 404 446" fill="none" stroke="none" />

      <path id="${prefix}-track-auth-req" d="M 404 258 L 578 258 L 578 148 L 1234 148 L 1234 224 L 1394 224" fill="none" stroke="none" />
      <path id="${prefix}-track-auth-res" d="M 1394 258 L 1234 258 L 1234 328 L 578 328 L 578 446 L 410 446 L 410 466 L 212 466 L 212 498" fill="none" stroke="none" />

      <path id="${prefix}-track-cv-req" d="M 404 258 L 578 258 L 578 148 L 1234 148 L 1234 224 L 1394 224 L 1394 258 L 1234 258 L 1234 536 L 1394 536" fill="none" stroke="none" />
      <path id="${prefix}-track-cv-res" d="M 1394 574 L 1234 574 L 1234 636 L 578 636 L 578 446 L 404 446" fill="none" stroke="none" />

      <g class="arch-packet arch-packet--req" opacity="0" filter="url(#${prefix}-shadow-pkt)">
        <circle r="15" fill="#1d4ed8" opacity="0.22" />
        <circle r="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.6" />
      </g>
      <g class="arch-packet arch-packet--res" opacity="0" filter="url(#${prefix}-shadow-pkt)">
        <circle r="15" fill="#047857" opacity="0.22" />
        <circle r="8" fill="#047857" stroke="#ffffff" stroke-width="2.6" />
      </g>
    </svg>
  `;
}


  // === diagrams/workflow-diagram.js ===
/* Solutions Architect 5-Step AI Engineering Pipeline SVG (Slide 04)
 * Matches Slide 2 numbered blueprint language (1 -> 2 -> 3 -> 4 -> 5), zero repo SHAs,
 * concrete engineering phrasing, every SVG text >= 18.5px raw (>= 12.3px at 720p).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

const WF_STEPS = [
  {
    num: '1',
    title: 'Scoped Brief',
    line1: 'Goal, allowed files',
    line2: '& locked tests',
    accent: '#1d4ed8',
    soft: '#eff6ff',
    icon: '<path d="M-9 -11H3L10 -4V11H-9V-11Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M3 -11V-4H10M-4.5 0H5.5M-4.5 5H3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  },
  {
    num: '2',
    title: 'Clean Base Diff',
    line1: 'Pre-handoff commit',
    line2: 'isolates AI edits',
    accent: '#6d28d9',
    soft: '#f5f3ff',
    icon: '<circle cx="-6.5" cy="-6.5" r="3.4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="6.5" cy="6.5" r="3.4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="-6.5" cy="6.5" r="3.4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M-6.5 -3V3M-3 -6.5H2C4.5 -6.5 6.5 -4.5 6.5 -2V3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  },
  {
    num: '3',
    title: 'Automated Gates',
    line1: 'Lint, real DB tests',
    line2: '& Linux Docker CI',
    accent: '#047857',
    soft: '#ecfdf5',
    icon: '<path d="M0 -11L10 -6.5V1C10 7 5.2 10.6 0 12C-5.2 10.6 -10 7 -10 1V-6.5L0 -11Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4.5 0.5L-1 4L5.5 -2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    num: '4',
    title: 'Human Review',
    line1: 'Reject defects,',
    line2: 'keep tests strict',
    accent: '#d97706',
    soft: '#fffbeb',
    icon: '<circle cx="0" cy="-3.5" r="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M-9 10C-9 5.2 -5 2.5 0 2.5C5 2.5 9 5.2 9 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  },
  {
    num: '5',
    title: 'Audit Trail',
    line1: 'Log kept, changed',
    line2: '& rejected work',
    accent: '#1d4ed8',
    soft: '#eff6ff',
    icon: '<rect x="-10" y="-10" width="20" height="20" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M-5.5 -4H5.5M-5.5 1H5.5M-5.5 6H2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  },
];
function renderWorkflowDiagram(prefix = 's4') {
  const railY = 56;
  const startX = 178;
  const stepX = 355;
  const circleR = 34;
  const lastX = startX + (WF_STEPS.length - 1) * stepX;

  const baseSegments = [];
  const animatedWires = [];
  for (let i = 0; i < WF_STEPS.length - 1; i += 1) {
    const x1 = startX + i * stepX + circleR + 16;
    const x2 = startX + (i + 1) * stepX - circleR - 16;
    const midX = (x1 + x2) / 2;
    baseSegments.push(`
      <line x1="${x1}" y1="${railY}" x2="${x2}" y2="${railY}" stroke="#cbd5e1" stroke-width="3.6" stroke-linecap="round" />
      <path d="M ${midX - 6.5} ${railY - 7.5} L ${midX + 5.5} ${railY} L ${midX - 6.5} ${railY + 7.5}" fill="none" stroke="#64748b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    `);
    animatedWires.push(`
      <path class="wf-wire-path" data-wf-wire="${i}"
        d="M ${x1} ${railY} L ${x2} ${railY}"
        fill="none" stroke="url(#${prefix}-wf-grad)" stroke-width="5" stroke-linecap="round" opacity="0" />
    `);
  }

  const nodes = WF_STEPS.map((st, idx) => {
    const cx = startX + idx * stepX;
    return `
      <g class="wf-stage-node" data-wf-stage="${idx}">
        <circle class="wf-node-halo" cx="${cx}" cy="${railY}" r="${circleR + 12}" fill="${st.soft}" stroke="${st.accent}" stroke-width="2.2" opacity="0" />

        <circle cx="${cx}" cy="${railY}" r="${circleR}" fill="#ffffff" stroke="${st.accent}" stroke-width="2.8" filter="url(#${prefix}-wf-shadow)" />
        <g transform="translate(${cx}, ${railY}) scale(1.12)" style="color:${st.accent}">
          ${st.icon}
        </g>

        <circle cx="${cx + 28}" cy="${railY - 27}" r="16.5" fill="${st.accent}" stroke="#ffffff" stroke-width="2.6" />
        <text x="${cx + 28}" y="${railY - 20.5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" font-weight="700" fill="#ffffff">${st.num}</text>

        <text x="${cx}" y="130" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24.5" font-weight="800" fill="#0f172a" letter-spacing="-0.02em">${st.title}</text>
        <text x="${cx}" y="164" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="500" fill="#334155">${st.line1}</text>
        <text x="${cx}" y="191" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="19.5" font-weight="500" fill="#334155">${st.line2}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="workflow-svg" viewBox="0 0 1776 208" width="100%" height="100%" role="img" aria-label="Five-step AI-assisted engineering pipeline from Scoped Brief through Clean Base Diff, Automated Gates, Human Review, to Audit Trail">
      <defs>
        <linearGradient id="${prefix}-wf-grad" x1="${startX}" y1="0" x2="${lastX}" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="30%" stop-color="#6d28d9" />
          <stop offset="55%" stop-color="#047857" />
          <stop offset="80%" stop-color="#d97706" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
        <filter id="${prefix}-wf-shadow" x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.09" />
        </filter>
      </defs>

      ${baseSegments.join('')}
      ${animatedWires.join('')}
      ${nodes}

      <g class="wf-packet" opacity="0">
        <circle r="15" fill="#6d28d9" opacity="0.22" />
        <circle r="7.5" fill="#6d28d9" stroke="#ffffff" stroke-width="2.5" />
      </g>
    </svg>
  `;
}


  // === slides/slide1-scope.js ===
/* Slide 01: Product Scope (F1-F11) & Product-Owner Decisions
 * Solutions Architect Product Storyboard:
 *  - Clean header & 4-role framing bar
 *  - Connected 4-stage milestone rail + 4 crisp architectural columns naming ALL F1-F11
 *    features with concrete business rules (zero duplication, zero tiny screenshot)
 *  - Dedicated 2-column Product Owner Decision spec strip at bottom
 * Every text node >= 18px raw (>= 12px effective at 720p).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */


const STAGE_COLUMNS = [
  {
    tone: 'blue',
    title: 'Publish & Setup',
    role: 'Visitor & Executive',
    items: [
      { code: 'F1', name: 'Public campaign:', desc: 'UTC+7 dates, quotas & open roles' },
      { code: 'F2', name: 'Sign-in & roles:', desc: 'Role-guarded portals & routes' },
      { code: 'F3', name: 'Campaign publish:', desc: 'Atomic draft validation & launch' },
      { code: 'F4', name: 'Interview setup:', desc: 'Rooms, 15/20/30m slots & freeze' },
    ],
  },
  {
    tone: 'emerald',
    title: 'Apply & Screen',
    role: 'Applicant & Executive',
    items: [
      { code: 'F5', name: 'Apply online:', desc: '<= 5 MiB PDF CV, 3+ slots, 1/role' },
      { code: 'F6', name: 'My applications:', desc: 'Owner status, slots & results' },
      { code: 'F7', name: 'CV screening:', desc: 'Executive review, private notes, CSV' },
    ],
  },
  {
    tone: 'blue',
    title: 'Schedule & Lock',
    role: 'Executive',
    items: [
      { code: 'F8', name: 'Draft schedule:', desc: 'First-fit assignment & conflict flags' },
      { code: 'F8', name: 'Manual edits:', desc: 'Slot override & CSV schedule export' },
      { code: 'F9', name: 'Confirm & lock:', desc: '4-gate check then read-only lock' },
    ],
  },
  {
    tone: 'violet',
    title: 'Interview & Results',
    role: 'Interviewer & Applicant',
    items: [
      { code: 'F10', name: 'Interviewer desk:', desc: 'Assigned slots & private CV view' },
      { code: 'F10', name: 'Assessment:', desc: 'One written review post-interview' },
      { code: 'F11', name: 'Final results:', desc: 'Campaign Pass/Fail & owner alerts' },
    ],
  },
];
function renderSlide1(slide, _assets, prefix = 's1') {
  const columnsHtml = STAGE_COLUMNS.map(
    (col) => `
      <article class="s1-stage-col s1-stage-col--${col.tone}">
        <div class="s1-stage-col-head">
          <h2 class="s1-stage-title">${col.title}</h2>
          <span class="s1-stage-role s1-stage-role--${col.tone}">${col.role}</span>
        </div>
        <ul class="s1-feature-list">
          ${col.items
            .map(
              (item) => `
              <li>
                <span class="f-pill f-pill--${col.tone} mono">${item.code}</span>
                <span><strong>${item.name}</strong> ${item.desc}</span>
              </li>`,
            )
            .join('')}
        </ul>
      </article>
    `,
  ).join('');

  return `
    <section class="slide-frame slide-frame--hero" data-slide-id="${slide.id}" aria-label="Slide 01: Product Scope and Product-Owner Decisions">
      <div class="slide-body s1-layout">
        <!-- Top Framing Bar + 4-Actor Legend -->
        <div class="s1-top-band" data-anim="fade-up">
          <div class="s1-eyebrow-bar">
            <div class="brand-lockup">
              <span class="brand-mark" aria-hidden="true">CF</span>
              <span class="brand-name">ClubFlow</span>
              <span class="brand-course">CSC13008 PA6</span>
            </div>
            <span class="slide-eyebrow">${slide.eyebrow}</span>
          </div>

          <div class="s1-title-strip">
            <h1 class="s1-hero-title">
              <span class="hero-brand-accent">ClubFlow</span>: End-to-End Student Club Recruitment
            </h1>
            <div class="s1-sub-and-roles">
              <p class="s1-hero-sub">${slide.subtitle}</p>
              <div class="s1-actors-strip">
                <span class="role-chip role-chip--visitor"><span class="role-dot role-dot--slate"></span>Visitor</span>
                <span class="role-chip role-chip--exec"><span class="role-dot role-dot--blue"></span>Executive</span>
                <span class="role-chip role-chip--app"><span class="role-dot role-dot--emerald"></span>Applicant</span>
                <span class="role-chip role-chip--int"><span class="role-dot role-dot--violet"></span>Interviewer</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Middle Centerpiece: Connected 4-Stage Rail + Complete F1-F11 Scope Matrix -->
        <div class="s1-storyboard" data-anim="fade-up">
          <div class="s1-rail-wrap">
            ${renderLifecycleDiagram(prefix)}
          </div>
          <div class="s1-stage-grid">
            ${columnsHtml}
          </div>
        </div>

        <!-- Bottom Spec Strip: Two Concrete Product Owner Decisions -->
        <div class="s1-po-band" data-anim="fade-up">
          <article class="po-panel po-panel--blue">
            <h2 class="po-title">PO Decision 1: Deadlines, Scheduling &amp; Feedback</h2>
            <ul class="po-list">
              <li><strong>UTC+7 &amp; freeze:</strong> Deadlines use UTC+7; interview date and windows lock on first application.</li>
              <li><strong>First-fit &amp; feedback:</strong> Draft schedules by submission order; interviewers write one text evaluation only.</li>
            </ul>
          </article>

          <article class="po-panel po-panel--emerald">
            <h2 class="po-title">PO Decision 2: Application Intake &amp; Result Release</h2>
            <ul class="po-list">
              <li><strong>Prefilled intake:</strong> 5 profile fields prefill (editable email/phone); applicants pick 3+ offered slots.</li>
              <li><strong>Staged publication:</strong> Screening publishes per application (Attended/Absent); Pass/Fail releases once with alerts.</li>
            </ul>
          </article>
        </div>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 04</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === slides/slide2-architecture.js ===
/* Slide 02: System Architecture & Security Boundaries
 * Solutions Architect C4 / AWS / ByteByteGo Blueprint with explicit Trust Zones,
 * numbered flows (1 -> 2 -> 3 -> 4), offline SVG tech logos, and interactive traces.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderSlide2(slide, _assets, prefix = 's2') {
  return `
    <section class="slide-frame" data-slide-id="${slide.id}" aria-label="Slide 02: System Architecture and Security Boundaries">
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
        <div class="s2-blueprint-stage" data-anim="fade-up">
          <div class="arch-mode-bar arch-mode-bar--floating" role="group" aria-label="Trace request flow">
            <span class="arch-mode-label">Trace:</span>
            <button type="button" class="arch-mode-btn" data-arch-flow="api" aria-pressed="true">API</button>
            <button type="button" class="arch-mode-btn" data-arch-flow="auth" aria-pressed="false">Login</button>
            <button type="button" class="arch-mode-btn" data-arch-flow="cv" aria-pressed="false">PDF</button>
          </div>
          ${renderArchitectureDiagram(prefix)}
        </div>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 04</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === slides/slide3-limitations.js ===
/* Slide 03: What Does Not Work Yet
 * Solutions Architect Risk & Scope Boundary Register:
 *  - Left Zone (Amber dashed perimeter): 2 visible UX gaps in current product
 *  - Right Zone (Slate dashed perimeter): 2 intentional scope & workflow boundaries
 * Zero repo hashes/PRs, concrete plain English, every text >= 18px raw.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderSlide3(slide, _assets, _prefix = 's3') {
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
        <!-- LEFT ARCHITECTURAL ZONE: Known Product UX Gaps -->
        <section class="s3-zone s3-zone--amber" aria-label="Known product UX gaps">
          <div class="s3-zone-header">
            <span class="s3-zone-pill s3-zone-pill--amber mono">KNOWN UX GAPS</span>
            <span class="s3-zone-note">Visible limitations in current UI</span>
          </div>

          <article class="s3-card s3-card--amber" data-anim="limit-row">
            <div class="s3-card-top">
              <span class="s3-icon-tile s3-icon-tile--amber" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="26" height="26">
                  <path d="M14 4 L25 23 H3 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
                  <line x1="14" y1="11" x2="14" y2="16.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
                  <circle cx="14" cy="20" r="1.4" fill="currentColor"/>
                </svg>
              </span>
              <h2 class="s3-card-title">No leave-page confirmation on unsaved drafts</h2>
            </div>
            <p class="s3-card-desc">
              An inline amber warning plus Save and Discard buttons guard schedule previews, but leaving the route discards unsaved edits without a confirmation dialog.
            </p>
          </article>

          <article class="s3-card s3-card--blue" data-anim="limit-row">
            <div class="s3-card-top">
              <span class="s3-icon-tile s3-icon-tile--blue" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="26" height="26">
                  <path d="M14 4 C9.2 4 7 7.4 7 12 V17 L4.5 20 H23.5 L21 17 V12 C21 7.4 18.8 4 14 4 Z" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
                  <path d="M11.2 22.5 C12.2 24.2 15.8 24.2 16.8 22.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
                </svg>
              </span>
              <h2 class="s3-card-title">No separate notification for CV rejection</h2>
            </div>
            <p class="s3-card-desc">
              Rejected applicants see published screening status and optional reasons on their portal; dedicated alerts currently cover final Pass/Fail results only.
            </p>
          </article>
        </section>

        <!-- RIGHT ARCHITECTURAL ZONE: Intentional Scope Boundaries -->
        <section class="s3-zone s3-zone--slate" aria-label="Intentional scope boundaries">
          <div class="s3-zone-header">
            <span class="s3-zone-pill s3-zone-pill--slate mono">INTENTIONAL BOUNDARIES</span>
            <span class="s3-zone-note">Explicitly outside agreed scope</span>
          </div>

          <article class="s3-card s3-card--slate" data-anim="limit-row">
            <div class="s3-card-top">
              <span class="s3-icon-tile s3-icon-tile--slate" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="26" height="26">
                  <circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="2.3"/>
                  <line x1="7" y1="21" x2="21" y2="7" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
                </svg>
              </span>
              <h2 class="s3-card-title">No applicant self-withdrawal</h2>
            </div>
            <p class="s3-card-desc">
              Excluded from the agreed F1-F11 feature scope; duplicate enforcement restricts each applicant to one submission per open position.
            </p>
          </article>

          <article class="s3-card s3-card--violet" data-anim="limit-row">
            <div class="s3-card-top">
              <span class="s3-icon-tile s3-icon-tile--violet" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="26" height="26">
                  <path d="M14 4 L23 8 V14 C23 19.6 19.1 23.3 14 25 C8.9 23.3 5 19.6 5 14 V8 Z" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
                  <path d="M10 14.2 L12.8 17 L18.5 11.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <h2 class="s3-card-title">Backend-only lint &amp; manual merge review</h2>
            </div>
            <p class="s3-card-desc">
              Automated formatting and lint checks run on the backend server; frontend builds and main-branch merges rely on human peer review instead of automated branch rules.
            </p>
          </article>
        </section>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 04</span>
          <p class="footer-takeaway">${slide.takeaway}</p>
        </div>
        <span class="footer-right-slot">Team ${DECK_META.teamIds}</span>
      </footer>
    </section>
  `;
}


  // === slides/slide4-workflow.js ===
/* Slide 04: Our LLM Workflow & Quality Gates
 * Solutions Architect Engineering Governance Blueprint:
 *  - Upper shaded pipeline zone: 5 numbered AI-assisted change steps (1 -> 5)
 *  - Lower 3 concrete governance pillars (Automated Guardrails, Living Rules, Human Gates)
 * Zero repo SHAs/PRs/log line numbers, rich real engineering substance, >= 18px raw.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */
function renderSlide4(slide, _assets, prefix = 's4') {
  return `
    <section class="slide-frame" data-slide-id="${slide.id}" aria-label="Slide 04: Our LLM Workflow and Quality Gates">
      <header class="slide-header">
        <div class="slide-header-left">
          <div class="slide-title-row">
            <span class="slide-index-badge slide-index-badge--violet">${slide.index}</span>
            <h1 class="slide-title">${slide.title}</h1>
          </div>
          <p class="slide-subtitle">${slide.subtitle}</p>
        </div>
      </header>

      <div class="slide-body s4-layout">
        <!-- Upper Architectural Zone: 5-Step Change Pipeline -->
        <section class="s4-pipeline-zone" data-anim="fade-up" aria-label="Five-step AI-assisted engineering pipeline">
          <div class="s4-zone-head">
            <span class="s4-zone-pill mono">AI-ASSISTED CHANGE PIPELINE</span>
            <span class="s4-zone-note">Applied consistently from brief to logged review</span>
          </div>
          <div class="s4-flow-svg-wrap">
            ${renderWorkflowDiagram(prefix)}
          </div>
        </section>

        <!-- Lower Band: 3 Concrete Governance Pillars -->
        <div class="s4-pillars-grid">
          <article class="s4-pillar s4-pillar--blue" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--blue mono">AUTOMATED GUARDRAILS</span>
            <h2 class="s4-pillar-title">Checks Catch AI Mistakes</h2>
            <p class="s4-pillar-desc">
              Real PostgreSQL integration tests and isolated Linux Docker CI caught broken container and lint edits; automated checks block skipped or empty tests.
            </p>
          </article>

          <article class="s4-pillar s4-pillar--violet" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--violet mono">LIVING PLAYBOOK</span>
            <h2 class="s4-pillar-title">Project Rules That Evolve</h2>
            <p class="s4-pillar-desc">
              Shared instructions pin stack, security invariants, and per-member file ownership, and are updated right after real mistakes to prevent repeats.
            </p>
          </article>

          <article class="s4-pillar s4-pillar--emerald" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--emerald mono">HUMAN GATES</span>
            <h2 class="s4-pillar-title">Non-Delegable Decisions</h2>
            <p class="s4-pillar-desc">
              Database schema design, secrets, exact-commit merges, and equal team contribution shares (Tool: none) remain strictly human decisions.
            </p>
          </article>
        </div>
      </div>

      <footer class="slide-footer">
        <div class="footer-left">
          <span class="footer-counter">${slide.index} / 04</span>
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
    root.querySelectorAll('.lc-node-halo, .wf-node-halo').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-wire-path, .wf-wire-path').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-packet, .wf-packet, .arch-packet').forEach((el) => el.setAttribute('opacity', '0'));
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

  function playSlide4(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    const fadeItems = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    fadeItems.forEach((el) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const pillars = Array.from(root.querySelectorAll('[data-anim="wf-pillar"]'));
    pillars.forEach((el, idx) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.4, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 380, delay: 120 + idx * 95, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const nodes = Array.from(root.querySelectorAll('.wf-stage-node'));
    const wires = Array.from(root.querySelectorAll('.wf-wire-path'));
    const packet = root.querySelector('.wf-packet');

    nodes.forEach((node, idx) => {
      const halo = node.querySelector('.wf-node-halo');
      const delay = 180 + idx * 320;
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
          animatePacketAlongPath(wire, packet, 280, delay + 115);
        }
      }
    });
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
    playSlide4,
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
        <span class="presenter-slide-label" id="p-slide-label">Slide 01 / 04</span>
      </div>

      <div class="presenter-clocks">
        <div class="clock-box" id="p-elapsed-box" title="Elapsed time against 40-second rehearsal budget">
          <span>40s Rehearsal:</span>
          <span id="p-elapsed-text">00:00 / 00:40</span>
        </div>
        <button type="button" class="p-btn p-btn--primary" id="p-timer-toggle">Start 40s Timer (T)</button>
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
              <span class="preview-label">40-Second Pacing (10s per slide)</span>
              <div class="rehearsal-bar-track" style="margin-top:10px;">
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-0"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-1"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-2"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-3"></div></div>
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
      <span>Shortcuts: Left/Right/Space navigate, 1 to 4 jump, T timer, Shift+T reset</span>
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
      nextLabelEl.textContent = 'End of 4-Slide Deck (Proceed to Live Demo)';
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
    const totalSec = DECK_META.totalTargetSeconds || 40;
    const elapsedMs = state.timerElapsedMs + (state.timerRunning && state.timerStartedAt ? Date.now() - state.timerStartedAt : 0);
    const sec = elapsedMs / 1000;
    elapsedText.textContent = `${formatClock(sec)} / ${formatClock(totalSec)}`;
    timerToggle.textContent = state.timerRunning ? 'Pause Timer (T)' : sec > 0 ? 'Resume Timer (T)' : 'Start 40s Timer (T)';

    elapsedBox.classList.toggle('is-warn', sec >= totalSec - 6 && sec <= totalSec);
    elapsedBox.classList.toggle('is-over', sec > totalSec);

    for (let i = 0; i < SLIDES_DATA.length; i++) {
      const segEl = shell.querySelector(`#p-seg-${i}`);
      if (!segEl) continue;
      const segStart = i * 10;
      const pct = Math.max(0, Math.min(100, ((sec - segStart) / 10) * 100));
      segEl.style.width = `${pct.toFixed(1)}%`;
      segEl.style.background = sec > totalSec ? '#f43f5e' : i === state.slideIndex ? '#3b82f6' : '#10b981';
    }

    if (sec === 0) {
      pacingHint.textContent = 'Press T or Start 40s Timer to rehearse (~10 seconds per slide).';
    } else if (sec <= 10) {
      pacingHint.textContent = 'Window 00:00 to 00:10 -> Slide 01 (Scope F1-F11 & PO Decisions).';
    } else if (sec <= 20) {
      pacingHint.textContent = 'Window 00:10 to 00:20 -> Slide 02 (System Architecture).';
    } else if (sec <= 30) {
      pacingHint.textContent = 'Window 00:20 to 00:30 -> Slide 03 (What Does Not Work Yet).';
    } else if (sec <= 40) {
      pacingHint.textContent = 'Window 00:30 to 00:40 -> Slide 04 (LLM Workflow W1-W4).';
    } else {
      pacingHint.textContent = `Over 40-second budget by ${Math.ceil(sec - totalSec)}s. Tighten phrasing for live demo.`;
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
  const timerPoll = window.setInterval(updateClock, 100);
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







const STORAGE_KEY = 'clubflow.pa6.presentation.v4.state';
const CHANNEL_NAME = 'clubflow-pa6-presentation-v4-sync';

const ASSETS = {};

const RENDERERS = [renderSlide1, renderSlide2, renderSlide3, renderSlide4];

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
      } else if (e.key >= '1' && e.key <= String(SLIDES_DATA.length)) {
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
    else if (state.slideIndex === 3) motion.playSlide4(slideLayer, shouldBeInstant);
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
    } else if (e.key >= '1' && e.key <= String(SLIDES_DATA.length)) {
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
