/* Slide 03: What Does Not Work Yet
 * Honest Editorial Prioritization:
 *  - Left column: Visually prioritizes the 2 direct product/UX limitations (Tier 1)
 *    above a crisp hairline divider separating the 2 intentional scope and
 *    engineering workflow boundaries (Tier 2). Zero Jira/QA card clutter.
 *  - Right column: ONE large, annotated live UI evidence capture of /executive/schedule
 *    explaining the unsaved schedule preview limitation at a single glance.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';

export function renderSlide3(slide, assets, _prefix = 's3') {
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
        <div class="slide-header-right">
          <div class="brand-lockup">
            <span class="brand-mark" aria-hidden="true">CF</span>
            <span class="brand-name">ClubFlow</span>
            <span class="brand-course">CSC13008 PA6</span>
          </div>
          <p class="slide-eyebrow">${slide.eyebrow}</p>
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
              <span class="browser-tag browser-tag--amber">Live UI Evidence</span>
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
