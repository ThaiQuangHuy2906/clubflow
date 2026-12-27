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

export function renderArchitectureDiagram(prefix = 's2') {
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
