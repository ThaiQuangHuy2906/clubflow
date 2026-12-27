/* ClubFlow Web Presentation Engine
 * Handles 1920x1080 responsive viewport fit, keyboard/HUD controls, fullscreen,
 * replay, reduced-motion, static presentation mode, Presenter Console sync,
 * print/PDF 3-page static export (?print=1), and automated QA API hooks.
 */

import { SLIDES_DATA, DECK_META } from '../content/slides-data.js';
import { renderSlide1 } from '../slides/slide1-scope.js';
import { renderSlide2 } from '../slides/slide2-architecture.js';
import { renderSlide3 } from '../slides/slide3-limitations.js';
import { renderSlide4 } from '../slides/slide4-workflow.js';
import { createMotionController } from './motion.js';
import { mountPresenterConsole } from './presenter.js';

const STORAGE_KEY = 'clubflow.pa6.presentation.v4.state';
const CHANNEL_NAME = 'clubflow-pa6-presentation-v4-sync';

const ASSETS = {};

const RENDERERS = [renderSlide1, renderSlide2, renderSlide3, renderSlide4];

function renderSlideByIndex(idx, prefix = `live-${idx}`) {
  const safeIdx = Math.max(0, Math.min(SLIDES_DATA.length - 1, idx));
  return RENDERERS[safeIdx](SLIDES_DATA[safeIdx], ASSETS, prefix);
}

function parseQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    print: params.get('print') === '1',
    presenter: params.get('presenter') === '1',
    staticMode: params.get('static') === '1',
    capture: params.get('capture') === '1',
  };
}

function parseHashSlide() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return null;
  const params = new URLSearchParams(raw);
  const slideParam = params.get('slide');
  if (slideParam) {
    const idx = SLIDES_DATA.findIndex((s) => s.id === slideParam || s.index === slideParam);
    if (idx >= 0) return idx;
    const num = Number(slideParam);
    if (Number.isInteger(num) && num >= 1 && num <= SLIDES_DATA.length) return num - 1;
  }
  const simple = Number(raw);
  if (Number.isInteger(simple) && simple >= 1 && simple <= SLIDES_DATA.length) return simple - 1;
  return null;
}

function mountPrintView() {
  document.documentElement.classList.add('is-print-mode', 'is-static-mode');
  const printHost = document.getElementById('print-deck');
  if (!printHost) return;
  printHost.innerHTML = SLIDES_DATA.map(
    (_slide, idx) => `<div class="print-page" data-print-page="${idx + 1}">${renderSlideByIndex(idx, `print-p${idx + 1}`)}</div>`
  ).join('');
}

function initDeck() {
  const query = parseQuery();
  if (query.print) {
    mountPrintView();
    window.__CLUBFLOW_DECK__ = { mode: 'print', slideCount: SLIDES_DATA.length };
    return;
  }

  // Always pre-populate hidden print-deck so Ctrl+P from normal mode ALSO prints all 3 clean 16:9 pages!
  const printHost = document.getElementById('print-deck');
  if (printHost) {
    printHost.innerHTML = SLIDES_DATA.map(
      (_slide, idx) => `<div class="print-page" data-print-page="${idx + 1}">${renderSlideByIndex(idx, `print-p${idx + 1}`)}</div>`
    ).join('');
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = createMotionController();

  let state = {
    slideIndex: parseHashSlide() ?? 0,
    archFlow: 'api',
    reducedMotion: prefersReduced,
    staticMode: query.staticMode,
    timerRunning: false,
    timerElapsedMs: 0,
    timerStartedAt: null,
    updatedAt: Date.now(),
  };

  // Restore saved state if available (hash takes precedence for slide index)
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved.slideIndex === 'number') {
      state = {
        ...state,
        ...saved,
        slideIndex: parseHashSlide() ?? Math.max(0, Math.min(SLIDES_DATA.length - 1, saved.slideIndex)),
        staticMode: query.staticMode || Boolean(saved.staticMode),
      };
    }
  } catch {
    // Storage unavailable under strict file:// policies
  }

  let channel = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(CHANNEL_NAME);
    }
  } catch {
    channel = null;
  }

  function applyRootFlags() {
    document.documentElement.classList.toggle('is-reduced-motion', state.reducedMotion);
    document.documentElement.classList.toggle('allow-motion', !state.reducedMotion && !state.staticMode);
    document.documentElement.classList.toggle('is-static-mode', state.staticMode);
  }

  function persistAndBroadcast() {
    state.updatedAt = Math.max(state.updatedAt + 1, Date.now());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode
    }
    try {
      channel?.postMessage({ type: 'SYNC_STATE', state });
    } catch {
      // Ignore cross-context broadcast errors
    }
  }

  function updateHash() {
    if (query.presenter) return;
    const target = `#slide=${SLIDES_DATA[state.slideIndex].id}`;
    if (window.location.hash !== target) {
      try {
        window.history.replaceState(null, '', target);
      } catch {
        window.location.hash = target;
      }
    }
  }

  // Presenter Console mode
  if (query.presenter) {
    document.documentElement.classList.add('is-presenter-mode');
    applyRootFlags();
    const consoleApi = mountPresenterConsole({
      renderSlideByIndex,
      getState: () => state,
      onNavigate: (action, idx) => {
        if (action === 'prev') goTo(state.slideIndex - 1);
        else if (action === 'next') goTo(state.slideIndex + 1);
        else if (action === 'goto') goTo(idx);
      },
      onTimerAction: (action) => handleTimer(action),
    });

    function goTo(targetIdx) {
      const clamped = Math.max(0, Math.min(SLIDES_DATA.length - 1, targetIdx));
      if (clamped === state.slideIndex) return;
      state.slideIndex = clamped;
      persistAndBroadcast();
      consoleApi?.syncView();
    }

    function handleTimer(action) {
      if (action === 'toggle') {
        if (state.timerRunning) {
          state.timerElapsedMs += Date.now() - (state.timerStartedAt || Date.now());
          state.timerRunning = false;
          state.timerStartedAt = null;
        } else {
          state.timerRunning = true;
          state.timerStartedAt = Date.now();
        }
      } else if (action === 'reset') {
        state.timerRunning = false;
        state.timerElapsedMs = 0;
        state.timerStartedAt = null;
      }
      persistAndBroadcast();
      consoleApi?.syncView();
    }

    channel?.addEventListener('message', (ev) => {
      if (ev.data?.type === 'SYNC_STATE' && ev.data.state?.updatedAt > state.updatedAt) {
        state = { ...state, ...ev.data.state };
        consoleApi?.syncView();
      }
    });

    window.addEventListener('storage', (ev) => {
      if (ev.key === STORAGE_KEY && ev.newValue) {
        try {
          const next = JSON.parse(ev.newValue);
          if (next.updatedAt > state.updatedAt) {
            state = { ...state, ...next };
            consoleApi?.syncView();
          }
        } catch {
          // Ignore malformed payload
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(state.slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(state.slideIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SLIDES_DATA.length - 1);
      } else if (e.key >= '1' && e.key <= String(SLIDES_DATA.length)) {
        goTo(Number(e.key) - 1);
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        handleTimer(e.shiftKey ? 'reset' : 'toggle');
      }
    });

    window.__CLUBFLOW_DECK__ = { mode: 'presenter', getState: () => ({ ...state }), goTo };
    return;
  }

  // Standard Audience Presentation Mode
  const slideLayer = document.getElementById('slide-layer');
  if (query.capture) {
    document.documentElement.classList.add('is-capture-mode');
  }
  const progressFill = document.getElementById('stage-progress-fill');
  const stageDots = document.getElementById('stage-dots');
  const hudStatus = document.getElementById('hud-status');
  const btnPrev = document.getElementById('hud-prev');
  const btnNext = document.getElementById('hud-next');
  const btnReplay = document.getElementById('hud-replay');
  const btnStatic = document.getElementById('hud-static');
  const btnMotion = document.getElementById('hud-motion');
  const btnFullscreen = document.getElementById('hud-fullscreen');
  const btnPresenter = document.getElementById('hud-presenter');
  const btnHelp = document.getElementById('hud-help');
  const helpOverlay = document.getElementById('help-overlay');
  const helpClose = document.getElementById('help-close');

  function updateStageScale() {
    const isFs = Boolean(document.fullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFs);
    const pad = isFs || query.capture ? 0 : 14;
    const availW = Math.max(320, window.innerWidth - 2 * pad);
    const availH = Math.max(180, window.innerHeight - 2 * pad);
    const scale = Math.max(0.2, Math.min(availW / 1920, availH / 1080));
    document.documentElement.style.setProperty('--stage-scale', String(scale));
  }

  function playCurrentSlideMotion(instant) {
    const shouldBeInstant = instant || state.reducedMotion || state.staticMode;
    if (state.slideIndex === 0) motion.playSlide1(slideLayer, shouldBeInstant);
    else if (state.slideIndex === 1) motion.playSlide2(slideLayer, shouldBeInstant, state.archFlow);
    else if (state.slideIndex === 2) motion.playSlide3(slideLayer, shouldBeInstant);
    else if (state.slideIndex === 3) motion.playSlide4(slideLayer, shouldBeInstant);
  }

  function updateChrome() {
    const idx = state.slideIndex;
    const pct = ((idx + 1) / SLIDES_DATA.length) * 100;
    if (progressFill) progressFill.style.width = `${pct.toFixed(3)}%`;
    if (hudStatus) hudStatus.textContent = `${SLIDES_DATA[idx].index} / 0${SLIDES_DATA.length}`;
    if (btnPrev) btnPrev.disabled = idx === 0;
    if (btnNext) btnNext.disabled = idx === SLIDES_DATA.length - 1;
    if (btnStatic) btnStatic.setAttribute('aria-pressed', String(state.staticMode));
    if (btnMotion) btnMotion.setAttribute('aria-pressed', String(state.reducedMotion));

    if (stageDots) {
      stageDots.innerHTML = SLIDES_DATA.map(
        (s, i) => `
        <button type="button"
                class="stage-dot-btn ${i === idx ? 'is-active' : i < idx ? 'is-done' : ''}"
                data-dot-idx="${i}"
                aria-label="Go to slide ${s.index}: ${s.shortLabel}"
                aria-current="${i === idx ? 'step' : 'false'}">
          <span class="stage-dot-mark"></span>
        </button>`
      ).join('');
      stageDots.querySelectorAll('[data-dot-idx]').forEach((btn) => {
        btn.addEventListener('click', () => goToSlide(Number(btn.dataset.dotIdx)));
      });
    }
  }

  function mountCurrentSlide({ direction = 'forward', instant = false, broadcast = true } = {}) {
    applyRootFlags();
    motion.stopAll();
    slideLayer.innerHTML = renderSlideByIndex(state.slideIndex, `live-s${state.slideIndex + 1}`);

    // Bind interactive architecture trace buttons on Slide 2
    slideLayer.querySelectorAll('[data-arch-flow]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        state.archFlow = btn.dataset.archFlow;
        playCurrentSlideMotion(false);
        if (ev.detail > 0) btn.blur();
      });
    });

    updateChrome();
    updateHash();
    motion.playSlideTransition(slideLayer, direction, instant || state.reducedMotion || state.staticMode);
    playCurrentSlideMotion(instant);
    if (broadcast) persistAndBroadcast();
  }

  function goToSlide(targetIdx, options = {}) {
    const clamped = Math.max(0, Math.min(SLIDES_DATA.length - 1, targetIdx));
    if (clamped === state.slideIndex && !options.force) return;
    const direction = clamped < state.slideIndex ? 'backward' : 'forward';
    state.slideIndex = clamped;
    mountCurrentSlide({ direction, instant: Boolean(options.instant), broadcast: options.broadcast !== false });
  }

  function replayAnimation() {
    if (state.staticMode || state.reducedMotion) {
      state.staticMode = false;
      state.reducedMotion = false;
      applyRootFlags();
      updateChrome();
    }
    playCurrentSlideMotion(false);
  }

  function toggleStaticMode() {
    state.staticMode = !state.staticMode;
    applyRootFlags();
    updateChrome();
    if (state.staticMode) motion.settleAll(slideLayer);
    else playCurrentSlideMotion(false);
    persistAndBroadcast();
  }

  function toggleReducedMotion() {
    state.reducedMotion = !state.reducedMotion;
    applyRootFlags();
    updateChrome();
    if (state.reducedMotion) motion.settleAll(slideLayer);
    else playCurrentSlideMotion(false);
    persistAndBroadcast();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function openPresenter() {
    const url = new URL(window.location.href);
    url.searchParams.set('presenter', '1');
    url.hash = '';
    window.open(url.toString(), 'clubflow-presenter-console', 'width=1360,height=820,noopener');
  }

  function toggleHelp(forceState) {
    if (!helpOverlay) return;
    const willShow = typeof forceState === 'boolean' ? forceState : helpOverlay.hidden;
    helpOverlay.hidden = !willShow;
    if (willShow) helpClose?.focus();
    else btnHelp?.focus();
  }

  // Bind HUD controls (blur after pointer click so Space always advances slides)
  const bindHud = (el, fn) => {
    el?.addEventListener('click', (ev) => {
      fn();
      if (ev.detail > 0) el.blur();
    });
  };
  bindHud(btnPrev, () => goToSlide(state.slideIndex - 1));
  bindHud(btnNext, () => goToSlide(state.slideIndex + 1));
  bindHud(btnReplay, replayAnimation);
  bindHud(btnStatic, toggleStaticMode);
  bindHud(btnMotion, toggleReducedMotion);
  bindHud(btnFullscreen, toggleFullscreen);
  bindHud(btnPresenter, openPresenter);
  btnHelp?.addEventListener('click', () => toggleHelp(true));
  helpClose?.addEventListener('click', () => toggleHelp(false));
  helpOverlay?.addEventListener('click', (e) => {
    if (e.target === helpOverlay) toggleHelp(false);
  });

  // Sync across Audience <-> Presenter Console
  channel?.addEventListener('message', (ev) => {
    if (ev.data?.type === 'SYNC_STATE' && ev.data.state?.updatedAt > state.updatedAt) {
      const prevIdx = state.slideIndex;
      state = { ...state, ...ev.data.state };
      if (state.slideIndex !== prevIdx) {
        mountCurrentSlide({ direction: state.slideIndex < prevIdx ? 'backward' : 'forward', broadcast: false });
      }
    }
  });

  window.addEventListener('storage', (ev) => {
    if (ev.key === STORAGE_KEY && ev.newValue) {
      try {
        const next = JSON.parse(ev.newValue);
        if (next.updatedAt > state.updatedAt) {
          const prevIdx = state.slideIndex;
          state = { ...state, ...next };
          if (state.slideIndex !== prevIdx) {
            mountCurrentSlide({ direction: state.slideIndex < prevIdx ? 'backward' : 'forward', broadcast: false });
          }
        }
      } catch {
        // Ignore malformed payload
      }
    }
  });

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (helpOverlay && !helpOverlay.hidden) {
        e.preventDefault();
        toggleHelp(false);
      }
      return;
    }

    if (helpOverlay && !helpOverlay.hidden) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'button')) {
      e.preventDefault();
      goToSlide(state.slideIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(state.slideIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(SLIDES_DATA.length - 1);
    } else if (e.key >= '1' && e.key <= String(SLIDES_DATA.length)) {
      goToSlide(Number(e.key) - 1);
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      replayAnimation();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleReducedMotion();
    } else if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      toggleStaticMode();
    } else if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      openPresenter();
    } else if (e.key === 'u' || e.key === 'U') {
      e.preventDefault();
      document.body.classList.toggle('hud-pinned');
    } else if (e.key === '?') {
      e.preventDefault();
      toggleHelp();
    }
  });

  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', updateStageScale);
  window.addEventListener('hashchange', () => {
    const hashIdx = parseHashSlide();
    if (hashIdx !== null && hashIdx !== state.slideIndex) {
      goToSlide(hashIdx, { broadcast: true });
    }
  });

  updateStageScale();
  mountCurrentSlide({ instant: false, broadcast: false });

  // Stable inspection API for automated verification
  window.__CLUBFLOW_DECK__ = {
    mode: 'audience',
    meta: DECK_META,
    slideCount: SLIDES_DATA.length,
    getState: () => ({ ...state }),
    goTo: (idx, instant = false) => goToSlide(idx, { instant, force: true }),
    replay: replayAnimation,
    setStaticMode: (val) => {
      state.staticMode = Boolean(val);
      applyRootFlags();
      updateChrome();
      if (state.staticMode) motion.settleAll(slideLayer);
    },
    setReducedMotion: (val) => {
      state.reducedMotion = Boolean(val);
      applyRootFlags();
      updateChrome();
      if (state.reducedMotion) motion.settleAll(slideLayer);
    },
    setArchFlow: (flow) => {
      state.archFlow = flow;
      if (state.slideIndex === 1) playCurrentSlideMotion(false);
    },
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDeck, { once: true });
} else {
  initDeck();
}
