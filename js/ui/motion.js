/*
 * Scroll and motion effects.
 *
 * The app renders one route at a time into <main>. Each render gets a fresh motion scope
 * (ML.motion.begin), and beginning a new one disposes the old one: its observers are
 * disconnected and its listeners removed, so nothing piles up as students move around.
 *
 * Rules (see DESIGN.md, Motion):
 * - Scroll-linked motion runs in requestAnimationFrame from passive listeners, and only
 *   while its section is near the viewport.
 * - Only transform and opacity are animated by scroll.
 * - Under prefers-reduced-motion nothing moves: content is shown in its final state.
 */
(function (ML) {
  'use strict';

  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const reduced = () => mq.matches;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  let current = null;

  function createScope() {
    const cleanups = [];
    const frames = new Set();
    let raf = 0;
    let disposed = false;

    const run = () => {
      raf = 0;
      if (!disposed) frames.forEach((fn) => fn());
    };
    const request = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(run);
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    cleanups.push(() => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (raf) cancelAnimationFrame(raf);
    });

    const scope = {
      reduced,
      clamp,
      request,

      /* An IntersectionObserver that is disconnected when the scope ends. */
      observe(targets, callback, options) {
        const io = new IntersectionObserver(callback, options);
        Array.prototype.forEach.call(targets.length != null ? targets : [targets], (t) => t && io.observe(t));
        cleanups.push(() => io.disconnect());
        return io;
      },

      /* An event listener that is removed when the scope ends. */
      listen(target, type, fn, options) {
        target.addEventListener(type, fn, options);
        cleanups.push(() => target.removeEventListener(type, fn, options));
      },

      /* Runs fn on scroll and resize (once per frame), but only while el is near the viewport. */
      whileNear(el, fn, margin) {
        if (!el) return;
        let near = false;
        frames.add(() => {
          if (near) fn();
        });
        scope.observe(
          el,
          (entries) => {
            near = entries[entries.length - 1].isIntersecting;
            if (near) request();
          },
          { rootMargin: margin || '10% 0px' }
        );
      },

      /* Something to undo when the scope ends. */
      add(fn) {
        cleanups.push(fn);
      },

      /* Fades and lifts .rv elements in once, as they scroll into view. */
      reveal(container) {
        const items = container.querySelectorAll('.rv:not(.in)');
        if (items.length) {
          if (reduced() || !('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('in'));
          } else {
            scope.observe(
              items,
              (entries, io) => {
                entries.forEach((entry) => {
                  if (!entry.isIntersecting) return;
                  entry.target.classList.add('in');
                  io.unobserve(entry.target);
                });
              },
              { rootMargin: '0px 0px -10% 0px' }
            );
          }
        }
        // Tells the fallback in index.html that reveals are working (see the .js class).
        ML.motion.ready = true;
      },

      dispose() {
        disposed = true;
        frames.clear();
        cleanups.splice(0).forEach((fn) => {
          try {
            fn();
          } catch (e) {
            /* keep disposing the rest */
          }
        });
      }
    };
    return scope;
  }

  // ------------------------------------------------------------------ header

  /* Transparent at the top of the page; after 24px of scroll it turns solid. */
  function watchHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return () => {};
    let solid = null;
    let raf = 0;
    const update = () => {
      raf = 0;
      const next = window.scrollY > 24;
      if (next !== solid) {
        solid = next;
        header.classList.toggle('solid', next);
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!raf) raf = requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
    return update;
  }

  const updateHeader = watchHeader();

  ML.motion = {
    ready: false,
    reduced,
    clamp,

    /* Ends the previous route's effects and returns a scope for the new route. */
    begin() {
      if (current) current.dispose();
      current = createScope();
      updateHeader();
      return current;
    }
  };
})((globalThis.ML = globalThis.ML || {}));
