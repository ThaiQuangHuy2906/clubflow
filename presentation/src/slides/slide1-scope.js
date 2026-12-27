/* Slide 01: Product Scope (F1-F11) & Product-Owner Decisions
 * Solutions Architect Product Storyboard:
 *  - Clean header & 4-role framing bar
 *  - Connected 4-stage milestone rail + 4 crisp architectural columns naming ALL F1-F11
 *    features with concrete business rules (zero duplication, zero tiny screenshot)
 *  - Dedicated 2-column Product Owner Decision spec strip at bottom
 * Every text node >= 18px raw (>= 12px effective at 720p).
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderLifecycleDiagram } from '../diagrams/lifecycle-diagram.js';

const STAGE_COLUMNS = [
  {
    tone: 'blue',
    title: 'Publish & Setup',
    role: 'Visitor & Executive',
    items: [
      { code: 'F1', name: 'Public campaign:', desc: 'UTC+7 dates, quotas & open roles' },
      { code: 'F2', name: 'Sign-in & roles:', desc: 'Role-guarded portals & routes' },
      { code: 'F3', name: 'Campaign publish:', desc: 'Atomic draft validation & launch' },
      { code: 'F4', name: 'Interview setup:', desc: 'Rooms, 15/20/30m slots & freeze' },
    ],
  },
  {
    tone: 'emerald',
    title: 'Apply & Screen',
    role: 'Applicant & Executive',
    items: [
      { code: 'F5', name: 'Apply online:', desc: '<= 5 MiB PDF CV, 3+ slots, 1/role' },
      { code: 'F6', name: 'My applications:', desc: 'Owner status, slots & results' },
      { code: 'F7', name: 'CV screening:', desc: 'Executive review, private notes, CSV' },
    ],
  },
  {
    tone: 'blue',
    title: 'Schedule & Lock',
    role: 'Executive',
    items: [
      { code: 'F8', name: 'Draft schedule:', desc: 'First-fit assignment & conflict flags' },
      { code: 'F8', name: 'Manual edits:', desc: 'Slot override & CSV schedule export' },
      { code: 'F9', name: 'Confirm & lock:', desc: '4-gate check then read-only lock' },
    ],
  },
  {
    tone: 'violet',
    title: 'Interview & Results',
    role: 'Interviewer & Applicant',
    items: [
      { code: 'F10', name: 'Interviewer desk:', desc: 'Assigned slots & private CV view' },
      { code: 'F10', name: 'Assessment:', desc: 'One written review post-interview' },
      { code: 'F11', name: 'Final results:', desc: 'Campaign Pass/Fail & owner alerts' },
    ],
  },
];

export function renderSlide1(slide, _assets, prefix = 's1') {
  const columnsHtml = STAGE_COLUMNS.map(
    (col) => `
      <article class="s1-stage-col s1-stage-col--${col.tone}">
        <div class="s1-stage-col-head">
          <h2 class="s1-stage-title">${col.title}</h2>
          <span class="s1-stage-role s1-stage-role--${col.tone}">${col.role}</span>
        </div>
        <ul class="s1-feature-list">
          ${col.items
            .map(
              (item) => `
              <li>
                <span class="f-pill f-pill--${col.tone} mono">${item.code}</span>
                <span><strong>${item.name}</strong> ${item.desc}</span>
              </li>`,
            )
            .join('')}
        </ul>
      </article>
    `,
  ).join('');

  return `
    <section class="slide-frame slide-frame--hero" data-slide-id="${slide.id}" aria-label="Slide 01: Product Scope and Product-Owner Decisions">
      <div class="slide-body s1-layout">
        <!-- Top Framing Bar + 4-Actor Legend -->
        <div class="s1-top-band" data-anim="fade-up">
          <div class="s1-eyebrow-bar">
            <div class="brand-lockup">
              <span class="brand-mark" aria-hidden="true">CF</span>
              <span class="brand-name">ClubFlow</span>
              <span class="brand-course">CSC13008 PA6</span>
            </div>
            <span class="slide-eyebrow">${slide.eyebrow}</span>
          </div>

          <div class="s1-title-strip">
            <h1 class="s1-hero-title">
              <span class="hero-brand-accent">ClubFlow</span>: End-to-End Student Club Recruitment
            </h1>
            <div class="s1-sub-and-roles">
              <p class="s1-hero-sub">${slide.subtitle}</p>
              <div class="s1-actors-strip">
                <span class="role-chip role-chip--visitor"><span class="role-dot role-dot--slate"></span>Visitor</span>
                <span class="role-chip role-chip--exec"><span class="role-dot role-dot--blue"></span>Executive</span>
                <span class="role-chip role-chip--app"><span class="role-dot role-dot--emerald"></span>Applicant</span>
                <span class="role-chip role-chip--int"><span class="role-dot role-dot--violet"></span>Interviewer</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Middle Centerpiece: Connected 4-Stage Rail + Complete F1-F11 Scope Matrix -->
        <div class="s1-storyboard" data-anim="fade-up">
          <div class="s1-rail-wrap">
            ${renderLifecycleDiagram(prefix)}
          </div>
          <div class="s1-stage-grid">
            ${columnsHtml}
          </div>
        </div>

        <!-- Bottom Spec Strip: Two Concrete Product Owner Decisions -->
        <div class="s1-po-band" data-anim="fade-up">
          <article class="po-panel po-panel--blue">
            <h2 class="po-title">PO Decision 1: Deadlines, Scheduling &amp; Feedback</h2>
            <ul class="po-list">
              <li><strong>UTC+7 &amp; freeze:</strong> Deadlines use UTC+7; interview date and windows lock on first application.</li>
              <li><strong>First-fit &amp; feedback:</strong> Draft schedules by submission order; interviewers write one text evaluation only.</li>
            </ul>
          </article>

          <article class="po-panel po-panel--emerald">
            <h2 class="po-title">PO Decision 2: Application Intake &amp; Result Release</h2>
            <ul class="po-list">
              <li><strong>Prefilled intake:</strong> 5 profile fields prefill (editable email/phone); applicants pick 3+ offered slots.</li>
              <li><strong>Staged publication:</strong> Screening publishes per application (Attended/Absent); Pass/Fail releases once with alerts.</li>
            </ul>
          </article>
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
