/* Slide 03: What Does Not Work Yet
 * Solutions Architect Risk & Scope Boundary Register:
 *  - Left Zone (Amber dashed perimeter): 2 visible UX gaps in current product
 *  - Right Zone (Slate dashed perimeter): 2 intentional scope & workflow boundaries
 * Zero repo hashes/PRs, concrete plain English, every text >= 18px raw.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';

export function renderSlide3(slide, _assets, _prefix = 's3') {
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
