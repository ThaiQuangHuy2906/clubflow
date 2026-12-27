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

export function renderWorkflowDiagram(prefix = 's4') {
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
