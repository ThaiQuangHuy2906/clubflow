/* Slide 02: System Architecture & Security Boundaries
 * Solutions Architect C4 / AWS / ByteByteGo Blueprint with explicit Trust Zones,
 * numbered flows (1 -> 2 -> 3 -> 4), offline SVG tech logos, and interactive traces.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderArchitectureDiagram } from '../diagrams/architecture-diagram.js';

export function renderSlide2(slide, _assets, prefix = 's2') {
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
