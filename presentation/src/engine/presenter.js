/* Presenter Console (?presenter=1)
 * Displays live Current Slide preview, Next Slide preview, English speaker notes,
 * elapsed timer, and a 30-second rehearsal pacing bar synced across windows.
 */

import { SLIDES_DATA, DECK_META } from '../content/slides-data.js';

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function mountPresenterConsole({ renderSlideByIndex, getState, onNavigate, onTimerAction }) {
  const shell = document.getElementById('presenter-shell');
  if (!shell) return null;

  shell.innerHTML = `
    <header class="presenter-topbar">
      <div class="presenter-brand">
        <span class="presenter-pill">ClubFlow Presenter</span>
        <span class="presenter-slide-label" id="p-slide-label">Slide 01 / 04</span>
      </div>

      <div class="presenter-clocks">
        <div class="clock-box" id="p-elapsed-box" title="Elapsed time against 40-second rehearsal budget">
          <span>40s Rehearsal:</span>
          <span id="p-elapsed-text">00:00 / 00:40</span>
        </div>
        <button type="button" class="p-btn p-btn--primary" id="p-timer-toggle">Start 40s Timer (T)</button>
        <button type="button" class="p-btn" id="p-timer-reset">Reset</button>
        <button type="button" class="p-btn" id="p-prev">Prev</button>
        <button type="button" class="p-btn p-btn--primary" id="p-next">Next</button>
      </div>
    </header>

    <main class="presenter-main">
      <div class="presenter-left">
        <div class="preview-card">
          <span class="preview-label">Current Audience Slide</span>
          <div class="preview-viewport" id="p-curr-viewport">
            <div class="preview-scaled-host" id="p-curr-host"></div>
          </div>
        </div>

        <div class="presenter-subrow">
          <div class="presenter-next-box">
            <span class="preview-label" id="p-next-label">Next Slide</span>
            <div class="preview-viewport" id="p-next-viewport">
              <div class="preview-scaled-host" id="p-next-host"></div>
            </div>
          </div>

          <div class="presenter-jump-box">
            <div>
              <span class="preview-label">40-Second Pacing (10s per slide)</span>
              <div class="rehearsal-bar-track" style="margin-top:10px;">
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-0"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-1"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-2"></div></div>
                <div class="rehearsal-seg"><div class="rehearsal-seg-fill" id="p-seg-3"></div></div>
              </div>
              <p id="p-pacing-hint" style="margin:8px 0 0 0;font-size:13px;color:#cbd5e1;">
                Target budget: 00:00 to 00:10 on Slide 01.
              </p>
            </div>

            <div class="jump-pills" id="p-jump-pills">
              ${SLIDES_DATA.map(
                (s, i) => `<button type="button" class="jump-pill" data-p-jump="${i}">${s.index} ${s.shortLabel}</button>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>

      <aside class="presenter-right">
        <section class="notes-card">
          <h3 id="p-script-heading">Official English Script (~10 seconds)</h3>
          <p class="notes-script" id="p-script-body"></p>
        </section>

        <div class="notes-takeaway" id="p-key-msg"></div>

        <section class="notes-card">
          <h3>Delivery &amp; Visual Cues</h3>
          <ul class="notes-cues" id="p-cues-list"></ul>
        </section>
      </aside>
    </main>

    <footer class="presenter-footer">
      <span>Official build: ${DECK_META.demoBranch} (${DECK_META.demoShortSha}, ${DECK_META.ciStatus})</span>
      <span>Shortcuts: Left/Right/Space navigate, 1 to 4 jump, T timer, Shift+T reset</span>
    </footer>
  `;

  const currViewport = shell.querySelector('#p-curr-viewport');
  const currHost = shell.querySelector('#p-curr-host');
  const nextViewport = shell.querySelector('#p-next-viewport');
  const nextHost = shell.querySelector('#p-next-host');
  const labelEl = shell.querySelector('#p-slide-label');
  const nextLabelEl = shell.querySelector('#p-next-label');
  const scriptHead = shell.querySelector('#p-script-heading');
  const scriptBody = shell.querySelector('#p-script-body');
  const keyMsg = shell.querySelector('#p-key-msg');
  const cuesList = shell.querySelector('#p-cues-list');
  const elapsedBox = shell.querySelector('#p-elapsed-box');
  const elapsedText = shell.querySelector('#p-elapsed-text');
  const timerToggle = shell.querySelector('#p-timer-toggle');
  const pacingHint = shell.querySelector('#p-pacing-hint');

  function scaleHost(viewport, host) {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const s = Math.max(0.08, Math.min(rect.width / 1920, rect.height / 1080));
    host.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function updateScales() {
    scaleHost(currViewport, currHost);
    scaleHost(nextViewport, nextHost);
  }

  function syncView() {
    const state = getState();
    const idx = state.slideIndex;
    const slide = SLIDES_DATA[idx];
    const nextIdx = idx + 1 < SLIDES_DATA.length ? idx + 1 : -1;

    labelEl.textContent = `Slide ${slide.index} / 0${SLIDES_DATA.length}: ${slide.shortLabel}`;
    scriptHead.textContent = `Official English Script (Slide ${slide.index}, ~${slide.targetSeconds}s)`;
    scriptBody.textContent = slide.speakerScript;
    keyMsg.innerHTML = `<strong>Key Takeaway:</strong> ${slide.keyMessage}`;
    cuesList.innerHTML = slide.cues.map((c) => `<li>${c}</li>`).join('');

    currHost.innerHTML = renderSlideByIndex(idx, 'p-curr');
    if (nextIdx >= 0) {
      nextLabelEl.textContent = `Next: Slide ${SLIDES_DATA[nextIdx].index} (${SLIDES_DATA[nextIdx].shortLabel})`;
      nextHost.innerHTML = renderSlideByIndex(nextIdx, 'p-next');
    } else {
      nextLabelEl.textContent = 'End of 4-Slide Deck (Proceed to Live Demo)';
      nextHost.innerHTML = `<div style="width:1920px;height:1080px;display:flex;align-items:center;justify-content:center;background:#0f172a;color:#94a3b8;font-size:48px;font-weight:700;">End of Slides: Switch to Live Demo</div>`;
    }

    shell.querySelectorAll('[data-p-jump]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.pJump) === idx);
    });

    const prevBtn = shell.querySelector('#p-prev');
    const nextBtn = shell.querySelector('#p-next');
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === SLIDES_DATA.length - 1;

    updateScales();
    updateClock();
  }

  function updateClock() {
    const state = getState();
    const totalSec = DECK_META.totalTargetSeconds || 40;
    const elapsedMs = state.timerElapsedMs + (state.timerRunning && state.timerStartedAt ? Date.now() - state.timerStartedAt : 0);
    const sec = elapsedMs / 1000;
    elapsedText.textContent = `${formatClock(sec)} / ${formatClock(totalSec)}`;
    timerToggle.textContent = state.timerRunning ? 'Pause Timer (T)' : sec > 0 ? 'Resume Timer (T)' : 'Start 40s Timer (T)';

    elapsedBox.classList.toggle('is-warn', sec >= totalSec - 6 && sec <= totalSec);
    elapsedBox.classList.toggle('is-over', sec > totalSec);

    for (let i = 0; i < SLIDES_DATA.length; i++) {
      const segEl = shell.querySelector(`#p-seg-${i}`);
      if (!segEl) continue;
      const segStart = i * 10;
      const pct = Math.max(0, Math.min(100, ((sec - segStart) / 10) * 100));
      segEl.style.width = `${pct.toFixed(1)}%`;
      segEl.style.background = sec > totalSec ? '#f43f5e' : i === state.slideIndex ? '#3b82f6' : '#10b981';
    }

    if (sec === 0) {
      pacingHint.textContent = 'Press T or Start 40s Timer to rehearse (~10 seconds per slide).';
    } else if (sec <= 10) {
      pacingHint.textContent = 'Window 00:00 to 00:10 -> Slide 01 (Scope F1-F11 & PO Decisions).';
    } else if (sec <= 20) {
      pacingHint.textContent = 'Window 00:10 to 00:20 -> Slide 02 (System Architecture).';
    } else if (sec <= 30) {
      pacingHint.textContent = 'Window 00:20 to 00:30 -> Slide 03 (What Does Not Work Yet).';
    } else if (sec <= 40) {
      pacingHint.textContent = 'Window 00:30 to 00:40 -> Slide 04 (LLM Workflow W1-W4).';
    } else {
      pacingHint.textContent = `Over 40-second budget by ${Math.ceil(sec - totalSec)}s. Tighten phrasing for live demo.`;
    }
  }

  shell.querySelector('#p-prev').addEventListener('click', () => onNavigate('prev'));
  shell.querySelector('#p-next').addEventListener('click', () => onNavigate('next'));
  shell.querySelector('#p-timer-toggle').addEventListener('click', () => onTimerAction('toggle'));
  shell.querySelector('#p-timer-reset').addEventListener('click', () => onTimerAction('reset'));
  shell.querySelectorAll('[data-p-jump]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate('goto', Number(btn.dataset.pJump)));
  });

  window.addEventListener('resize', updateScales);
  const timerPoll = window.setInterval(updateClock, 100);
  syncView();

  return {
    syncView,
    destroy: () => {
      window.removeEventListener('resize', updateScales);
      window.clearInterval(timerPoll);
    },
  };
}
