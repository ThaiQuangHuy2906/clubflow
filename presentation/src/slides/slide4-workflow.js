/* Slide 04: Our LLM Workflow & Quality Gates
 * Solutions Architect Engineering Governance Blueprint:
 *  - Upper shaded pipeline zone: 5 numbered AI-assisted change steps (1 -> 5)
 *  - Lower 3 concrete governance pillars (Automated Guardrails, Living Rules, Human Gates)
 * Zero repo SHAs/PRs/log line numbers, rich real engineering substance, >= 18px raw.
 * Strictly English, zero Em Dashes (U+2014), zero Middle Dots (U+00B7).
 */

import { DECK_META } from '../content/slides-data.js';
import { renderWorkflowDiagram } from '../diagrams/workflow-diagram.js';

export function renderSlide4(slide, _assets, prefix = 's4') {
  return `
    <section class="slide-frame" data-slide-id="${slide.id}" aria-label="Slide 04: Our LLM Workflow and Quality Gates">
      <header class="slide-header">
        <div class="slide-header-left">
          <div class="slide-title-row">
            <span class="slide-index-badge slide-index-badge--violet">${slide.index}</span>
            <h1 class="slide-title">${slide.title}</h1>
          </div>
          <p class="slide-subtitle">${slide.subtitle}</p>
        </div>
      </header>

      <div class="slide-body s4-layout">
        <!-- Upper Architectural Zone: 5-Step Change Pipeline -->
        <section class="s4-pipeline-zone" data-anim="fade-up" aria-label="Five-step AI-assisted engineering pipeline">
          <div class="s4-zone-head">
            <span class="s4-zone-pill mono">AI-ASSISTED CHANGE PIPELINE</span>
            <span class="s4-zone-note">Applied consistently from brief to logged review</span>
          </div>
          <div class="s4-flow-svg-wrap">
            ${renderWorkflowDiagram(prefix)}
          </div>
        </section>

        <!-- Lower Band: 3 Concrete Governance Pillars -->
        <div class="s4-pillars-grid">
          <article class="s4-pillar s4-pillar--blue" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--blue mono">AUTOMATED GUARDRAILS</span>
            <h2 class="s4-pillar-title">Checks Catch AI Mistakes</h2>
            <p class="s4-pillar-desc">
              Real PostgreSQL integration tests and isolated Linux Docker CI caught broken container and lint edits; automated checks block skipped or empty tests.
            </p>
          </article>

          <article class="s4-pillar s4-pillar--violet" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--violet mono">LIVING PLAYBOOK</span>
            <h2 class="s4-pillar-title">Project Rules That Evolve</h2>
            <p class="s4-pillar-desc">
              Shared instructions pin stack, security invariants, and per-member file ownership, and are updated right after real mistakes to prevent repeats.
            </p>
          </article>

          <article class="s4-pillar s4-pillar--emerald" data-anim="wf-pillar">
            <span class="s4-pillar-kicker s4-pillar-kicker--emerald mono">HUMAN GATES</span>
            <h2 class="s4-pillar-title">Non-Delegable Decisions</h2>
            <p class="s4-pillar-desc">
              Database schema design, secrets, exact-commit merges, and equal team contribution shares (Tool: none) remain strictly human decisions.
            </p>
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
