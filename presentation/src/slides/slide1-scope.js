/* Slide 01: Scope & Product-Owner Decisions
 * Editorial Product-Launch Composition:
 *  - Upper asymmetric split: Hero ClubFlow value statement + Visitor/3-role key +
 *    two open-column Product Owner Decisions (left) paired with ONE commanding,
 *    720p-legible real Applicant Portal screenshot (right).
 *  - Lower full-width band: Bespoke 6-stage connected recruitment journey SVG.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderLifecycleDiagram } from '../diagrams/lifecycle-diagram.js';

export function renderSlide1(slide, assets, prefix = 's1') {
  return `
    <section class="slide-frame slide-frame--hero" data-slide-id="${slide.id}" aria-label="Slide 01: Scope and Product-Owner Decisions">
      <div class="slide-body s1-layout">
        <!-- Upper Asymmetric Product Hero & PO Decisions + Large Live UI Showcase -->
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

            <!-- Two Verified Product Owner Decisions (Open Editorial Columns, Zero Card Clutter) -->
            <div class="s1-po-section" data-anim="fade-up">
              <div class="s1-po-eyebrow-row">
                <span class="section-kicker">VERIFIED PRODUCT OWNER DECISIONS</span>
              </div>
              <div class="s1-po-columns">
                <article class="po-open-col po-open-col--blue">
                  <h2 class="po-open-title">PO Decision 1: Deadlines &amp; Scheduling</h2>
                  <ul class="po-open-list">
                    <li><strong>UTC+7 deadlines</strong> govern intake &amp; interview day.</li>
                    <li><strong>First-fit scheduling</strong> by submission time, then ID.</li>
                    <li><strong>Date &amp; windows freeze</strong> on first valid application.</li>
                    <li><strong>Written assessment only</strong> (one per ended interview).</li>
                  </ul>
                </article>

                <article class="po-open-col po-open-col--emerald">
                  <h2 class="po-open-title">PO Decision 2: Intake &amp; Release</h2>
                  <ul class="po-open-list">
                    <li><strong>5 prefilled fields</strong>; editable email &amp; phone per&nbsp;application.</li>
                    <li><strong>3+ distinct windows</strong> from club-offered slots.</li>
                    <li><strong>Per-application screening</strong> published separately; Attended/Absent.</li>
                    <li><strong>Campaign-wide Pass/Fail</strong> release &amp; owner notices.</li>
                  </ul>
                </article>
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
                <span class="browser-tag browser-tag--blue">Live UI Candidate</span>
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
            <span class="s1-journey-scope">11 core recruitment features verified live</span>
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
