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

export function renderArchitectureDiagram(prefix = 's2') {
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
