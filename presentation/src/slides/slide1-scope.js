/* Slide 01: Scope (F1-F11) & Compact Product-Owner Decisions
 * Editorial Product-Launch Composition:
 *  - Upper asymmetric split: Hero ClubFlow value statement + Visitor/3-role key +
 *    prominent Scope F1-F11 rubric grid + compact PO Decision 1 & 2 summary (left)
 *    paired with ONE commanding, 720p-legible real Applicant Portal screenshot (right).
 *  - Lower full-width band: Bespoke 6-stage connected recruitment journey SVG
 *    mapped directly to F1-F11.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderLifecycleDiagram } from '../diagrams/lifecycle-diagram.js';

const SCOPE_FEATURES = [
  { code: 'F1', tone: 'slate', title: 'Published campaign', detail: 'public UTC+7 info' },
  { code: 'F2', tone: 'blue', title: 'Sign-in & roles', detail: 'scrypt, JWT, RBAC' },
  { code: 'F3', tone: 'blue', title: 'Create & publish', detail: 'atomic UTC+7 publish' },
  { code: 'F4', tone: 'blue', title: 'Interview setup', detail: 'rooms, slots, freeze' },
  { code: 'F5', tone: 'emerald', title: 'Apply', detail: '5 MiB PDF CV, 3+ slots' },
  { code: 'F6', tone: 'emerald', title: 'My applications', detail: 'owner status & slots' },
  { code: 'F7', tone: 'blue', title: 'Application review', detail: 'screening, notes, CSV' },
  { code: 'F8', tone: 'blue', title: 'Draft schedule', detail: 'first-fit & overlaps' },
  { code: 'F9', tone: 'blue', title: 'Confirm schedule', detail: '4-gate check & lock' },
  { code: 'F10', tone: 'violet', title: 'Interviews & feedback', detail: 'assigned CVs' },
  { code: 'F11', tone: 'emerald', title: 'Results', detail: 'Pass/Fail & notices' },
];

export function renderSlide1(slide, assets, prefix = 's1') {
  const scopeRows = SCOPE_FEATURES.map(
    (item) => `
      <div class="scope-item">
        <span class="scope-code scope-code--${item.tone} mono">${item.code}</span>
        <span class="scope-text"><strong>${item.title}</strong> (${item.detail})</span>
      </div>
    `,
  ).join('');

  return `
    <section class="slide-frame slide-frame--hero" data-slide-id="${slide.id}" aria-label="Slide 01: Scope F1 to F11 and Product-Owner Decisions">
      <div class="slide-body s1-layout">
        <!-- Upper Asymmetric Product Hero, Scope F1-F11 & Compact PO Decisions + Real UI Showcase -->
        <div class="s1-upper-grid">
          <div class="s1-hero-left">
            <div class="s1-eyebrow-bar" data-anim="fade-up">
              <div class="brand-lockup">
                <span class="brand-mark" aria-hidden="true">CF</span>
                <span class="brand-name">ClubFlow</span>
                <span class="brand-course">CSC13008 PA6</span>
              </div>
              <span class="slide-eyebrow">${slide.eyebrow}</span>
            </div>

            <div class="s1-headline-block" data-anim="fade-up">
              <h1 class="s1-hero-title">
                <span class="hero-brand-accent">ClubFlow</span> connects every stage<br />of student club recruitment.
              </h1>
              <p class="s1-hero-sub">
                ${slide.subtitle}
              </p>
            </div>

            <!-- Public Visitor vs 3 Authenticated Roles -->
            <div class="s1-actors-strip" data-anim="fade-up">
              <div class="actor-group">
                <span class="actor-group-label">Public</span>
                <span class="role-chip role-chip--visitor">
                  <span class="role-dot role-dot--slate"></span>Visitor (public)
                </span>
              </div>
              <span class="actor-sep" aria-hidden="true"></span>
              <div class="actor-group">
                <span class="actor-group-label">3 Authenticated Roles</span>
                <span class="role-chip role-chip--exec">
                  <span class="role-dot role-dot--blue"></span>Executive
                </span>
                <span class="role-chip role-chip--app">
                  <span class="role-dot role-dot--emerald"></span>Applicant
                </span>
                <span class="role-chip role-chip--int">
                  <span class="role-dot role-dot--violet"></span>Interviewer
                </span>
              </div>
            </div>

            <!-- Built Scope F1-F11 Matrix (Focal Content) -->
            <div class="s1-scope-section" data-anim="fade-up">
              <div class="s1-scope-head">
                <span class="section-kicker">BUILT SCOPE: F1-F11</span>
                <span class="s1-scope-count mono">11 PA6 Rubric Features</span>
              </div>
              <div class="s1-scope-grid">
                ${scopeRows}
                <div class="scope-summary-cell">
                  <span class="scope-check-dot" aria-hidden="true"></span>
                  <span class="scope-summary-text"><strong>All F1-F11 verified live</strong> end to end</span>
                </div>
              </div>
            </div>

            <!-- Compact Verified Product Owner Decisions (Rubric Mandatory Summary) -->
            <div class="s1-po-compact" data-anim="fade-up">
              <span class="section-kicker section-kicker--slate">PRODUCT OWNER DECISIONS</span>
              <div class="s1-po-compact-cols">
                <div class="po-compact-item po-compact-item--blue">
                  <p><strong>PO Decision 1 (Deadlines &amp; Scheduling):</strong> UTC+7 dates, first-fit order (time, ID), window freeze on 1st application, written assessment only.</p>
                </div>
                <div class="po-compact-item po-compact-item--emerald">
                  <p><strong>PO Decision 2 (Intake &amp; Release):</strong> 5 prefilled fields, 3+ club windows, separate screening &amp; Attended/Absent, campaign Pass/Fail notices.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: ONE Commanding Real Product UI Showcase -->
          <div class="s1-hero-right" data-anim="fade-up">
            <div class="hero-aura" aria-hidden="true"></div>
            <figure class="hero-browser-frame">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="browser-route mono">/me/applications</span>
                <span class="browser-chrome-spacer" aria-hidden="true"></span>
              </div>
              <div class="hero-shot-viewport">
                <img src="${assets.applicantResults}" alt="ClubFlow Applicant Portal showing independent A01 Pass and A02 Fail applications, confirmed UTC+7 interview slots, and owner-only notifications" />
              </div>
              <figcaption class="hero-shot-caption">
                <strong>Real Applicant Portal:</strong> Independent A01 Pass and A02 Fail tracking, confirmed UTC+7 slots, and owner-only notices.
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- Lower Full-Width Connected 6-Stage Journey Band -->
        <div class="s1-journey-band" data-anim="fade-up">
          <div class="s1-journey-head">
            <span class="section-kicker">SIX-STAGE RECRUITMENT LIFECYCLE</span>
            <span class="s1-journey-scope">Scope F1-F11 across 6 connected stages</span>
          </div>
          <div class="s1-journey-svg-wrap">
            ${renderLifecycleDiagram(prefix)}
          </div>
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
