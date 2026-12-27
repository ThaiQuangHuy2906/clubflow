/* Purposeful Motion Choreography for ClubFlow PA#6 Presentation
 * Uses Web Animations API + requestAnimationFrame SVG path tracing.
 * Strictly non-blocking, instantly cancellable on slide switch, replayable via 'R',
 * high inactive-context readability on Light Theme, zero packet-over-text overlap,
 * and cleanly settled in reduced-motion, static, and print/PDF modes.
 */

export function createMotionController() {
  let activeCancels = [];

  function stopAll() {
    for (const cancel of activeCancels) {
      try {
        cancel();
      } catch {
        // Ignore already-finished animations
      }
    }
    activeCancels = [];
  }

  function trackAnim(anim) {
    activeCancels.push(() => anim.cancel());
    return anim;
  }

  function animatePacketAlongPath(pathEl, packetEl, durationMs, delayMs = 0, onDone = null) {
    if (!pathEl || !packetEl || typeof pathEl.getTotalLength !== 'function') return;
    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    let rafId = 0;
    let cancelled = false;
    let startTime = null;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      packetEl.setAttribute('opacity', '1');

      function tick(now) {
        if (cancelled) return;
        if (startTime === null) startTime = now;
        const rawT = Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-in-out cubic pacing
        const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
        const pt = pathEl.getPointAtLength(totalLen * t);
        packetEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

        const alpha = rawT < 0.07 ? rawT / 0.07 : rawT > 0.91 ? (1 - rawT) / 0.09 : 1;
        packetEl.setAttribute('opacity', alpha.toFixed(3));

        if (rawT < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          packetEl.setAttribute('opacity', '0');
          if (onDone) onDone();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    activeCancels.push(() => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
      packetEl.setAttribute('opacity', '0');
    });
  }

  function settleAll(root) {
    stopAll();
    if (!root) return;
    root.querySelectorAll('[data-anim]').forEach((el) => {
      el.style.opacity = '';
      el.style.transform = '';
    });
    root.querySelectorAll('.lc-node-halo, .wf-node-halo').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-wire-path, .wf-wire-path').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.lc-packet, .wf-packet, .arch-packet').forEach((el) => el.setAttribute('opacity', '0'));
    root.querySelectorAll('.arch-node, .arch-conn-group').forEach((el) => {
      el.style.opacity = '';
      el.style.filter = '';
    });
  }

  function playSlide1(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    // 1. Editorial stagger (starts legible at opacity 0.45 so primary message is immediate)
    const items = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    items.forEach((el, idx) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 360, delay: idx * 60, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    // 2. Sequential 6-stage recruitment journey light wave (~2.2s, non-blocking)
    const nodes = Array.from(root.querySelectorAll('.lc-stage-node'));
    const wires = Array.from(root.querySelectorAll('.lc-wire-path'));
    const packet = root.querySelector('.lc-packet');

    nodes.forEach((node, idx) => {
      const halo = node.querySelector('.lc-node-halo');
      const delay = 200 + idx * 305;
      if (halo) {
        trackAnim(
          halo.animate(
            [{ opacity: 0 }, { opacity: 0.9, offset: 0.35 }, { opacity: 0 }],
            { duration: 640, delay, easing: 'ease-out', fill: 'none' }
          )
        );
      }
      if (idx < wires.length) {
        const wire = wires[idx];
        trackAnim(
          wire.animate(
            [{ opacity: 0 }, { opacity: 0.96, offset: 0.42 }, { opacity: 0 }],
            { duration: 480, delay: delay + 125, easing: 'ease-in-out', fill: 'none' }
          )
        );
        if (packet) {
          animatePacketAlongPath(wire, packet, 270, delay + 115);
        }
      }
    });
  }

  function playSlide2(root, instant, flowMode = 'api') {
    settleAll(root);
    if (!root) return;

    root.querySelectorAll('[data-arch-flow]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.archFlow === flowMode));
    });

    if (instant) return;

    const reqTrack = root.querySelector(`svg [id$="-track-${flowMode}-req"]`);
    const resTrack = root.querySelector(`svg [id$="-track-${flowMode}-res"]`);
    const reqPacket = root.querySelector('.arch-packet--req');
    const resPacket = root.querySelector('.arch-packet--res');

    // Crisp Light-Stage semantic packet colors (high contrast on porcelain white)
    if (reqPacket) {
      const colorMap = {
        api: { halo: '#1e4fd6', core: '#1e4fd6' },
        auth: { halo: '#6d28d9', core: '#6d28d9' },
        cv: { halo: '#d97706', core: '#d97706' },
      };
      const palette = colorMap[flowMode] || colorMap.api;
      const circles = reqPacket.querySelectorAll('circle');
      if (circles[0]) circles[0].setAttribute('fill', palette.halo);
      if (circles[1]) circles[1].setAttribute('fill', palette.core);
    }

    // Keep full diagram clearly legible while gently softening non-participating nodes
    // (0.74 opacity + 0.72 saturate preserves crisp 720p readability on porcelain canvas)
    const focusMap = {
      api: ['spa', 'proxy', 'auth', 'modules', 'postgres'],
      auth: ['spa', 'proxy', 'auth', 'postgres', 'session'],
      cv: ['spa', 'proxy', 'auth', 'modules', 'postgres', 'cvstore'],
    };
    const activeNodes = new Set(focusMap[flowMode] || focusMap.api);
    const totalCycleMs = flowMode === 'cv' ? 3500 : 3150;

    root.querySelectorAll('.arch-node').forEach((nodeEl) => {
      const key = nodeEl.getAttribute('data-node');
      if (!activeNodes.has(key)) {
        trackAnim(
          nodeEl.animate(
            [
              { opacity: 1, filter: 'saturate(1)' },
              { opacity: 0.74, filter: 'saturate(0.72)', offset: 0.08 },
              { opacity: 0.74, filter: 'saturate(0.72)', offset: 0.92 },
              { opacity: 1, filter: 'saturate(1)' },
            ],
            { duration: totalCycleMs, easing: 'ease-in-out', fill: 'none' }
          )
        );
      }
    });

    // Keep inactive channel labels readable (0.56 opacity) instead of washed out
    root.querySelectorAll('.arch-conn-group').forEach((connEl) => {
      const modes = (connEl.getAttribute('data-conn-modes') || '').split(/\s+/);
      if (!modes.includes(flowMode)) {
        trackAnim(
          connEl.animate(
            [
              { opacity: 1, filter: 'saturate(1)' },
              { opacity: 0.56, filter: 'saturate(0.62)', offset: 0.08 },
              { opacity: 0.56, filter: 'saturate(0.62)', offset: 0.92 },
              { opacity: 1, filter: 'saturate(1)' },
            ],
            { duration: totalCycleMs, easing: 'ease-in-out', fill: 'none' }
          )
        );
      }
    });

    // Trace exact corridor-routed request forward, then response back
    const reqDur = flowMode === 'cv' ? 1900 : 1500;
    const resDur = 1250;
    animatePacketAlongPath(reqTrack, reqPacket, reqDur, 160, () => {
      animatePacketAlongPath(resTrack, resPacket, resDur, 90);
    });
  }

  function playSlide3(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    // Tier 1 direct limitations enter first; Tier 2 intentional boundaries settle smoothly after
    const rows = Array.from(root.querySelectorAll('[data-anim="limit-row"]'));
    rows.forEach((el, idx) => {
      const delay = idx < 2 ? 60 + idx * 125 : 340 + (idx - 2) * 85;
      trackAnim(
        el.animate(
          [
            { opacity: 0.35, transform: 'translateX(-10px)' },
            { opacity: 1, transform: 'translateX(0)' },
          ],
          { duration: 360, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const evidence = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    evidence.forEach((el) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 400, delay: 160, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const box = root.querySelector('.s3-highlight-box');
    const tag = root.querySelector('.s3-callout-tag');
    if (box) {
      trackAnim(
        box.animate(
          [{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 0.68, offset: 0.72 }, { opacity: 0.96 }],
          { duration: 880, delay: 340, easing: 'ease-out', fill: 'backwards' }
        )
      );
    }
    if (tag) {
      trackAnim(
        tag.animate(
          [
            { opacity: 0, transform: 'translateY(-8px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 340, delay: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    }
  }

  function playSlide4(root, instant) {
    settleAll(root);
    if (instant || !root) return;

    const fadeItems = Array.from(root.querySelectorAll('[data-anim="fade-up"]'));
    fadeItems.forEach((el) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.45, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const pillars = Array.from(root.querySelectorAll('[data-anim="wf-pillar"]'));
    pillars.forEach((el, idx) => {
      trackAnim(
        el.animate(
          [
            { opacity: 0.4, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 380, delay: 120 + idx * 95, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        )
      );
    });

    const nodes = Array.from(root.querySelectorAll('.wf-stage-node'));
    const wires = Array.from(root.querySelectorAll('.wf-wire-path'));
    const packet = root.querySelector('.wf-packet');

    nodes.forEach((node, idx) => {
      const halo = node.querySelector('.wf-node-halo');
      const delay = 180 + idx * 320;
      if (halo) {
        trackAnim(
          halo.animate(
            [{ opacity: 0 }, { opacity: 0.9, offset: 0.35 }, { opacity: 0 }],
            { duration: 640, delay, easing: 'ease-out', fill: 'none' }
          )
        );
      }
      if (idx < wires.length) {
        const wire = wires[idx];
        trackAnim(
          wire.animate(
            [{ opacity: 0 }, { opacity: 0.96, offset: 0.42 }, { opacity: 0 }],
            { duration: 480, delay: delay + 125, easing: 'ease-in-out', fill: 'none' }
          )
        );
        if (packet) {
          animatePacketAlongPath(wire, packet, 280, delay + 115);
        }
      }
    });
  }

  function playSlideTransition(layerEl, direction, instant) {
    if (instant || !layerEl) return;
    const dx = direction === 'backward' ? -20 : 20;
    trackAnim(
      layerEl.animate(
        [
          { opacity: 0.82, transform: `translateX(${dx}px) scale(0.995)` },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
      )
    );
  }

  return {
    stopAll,
    settleAll,
    playSlide1,
    playSlide2,
    playSlide3,
    playSlide4,
    playSlideTransition,
  };
}
