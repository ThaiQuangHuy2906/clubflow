/* Slide 02: One Architecture Diagram (Porcelain Daylight Engineering Blueprint)
 * Unified Light Theme architectural showcase giving >72% of slide area to ONE
 * crisp, immediately readable system architecture diagram with three interactive
 * request-flow modes (hidden cleanly in static PDF export).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderArchitectureDiagram } from '../diagrams/architecture-diagram.js';

export function renderSlide2(slide, _assets, prefix = 's2') {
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
        <div class="slide-header-right">
          <div class="brand-lockup">
            <span class="brand-mark" aria-hidden="true">CF</span>
            <span class="brand-name">ClubFlow</span>
            <span class="brand-course">CSC13008 PA6</span>
          </div>
          <p class="slide-eyebrow">${slide.eyebrow}</p>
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
