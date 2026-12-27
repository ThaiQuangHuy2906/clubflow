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

export function renderLifecycleDiagram(prefix = 's1') {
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
