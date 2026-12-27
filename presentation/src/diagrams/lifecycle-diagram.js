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

export function renderLifecycleDiagram(prefix = 's1') {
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
