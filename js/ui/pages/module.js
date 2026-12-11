/* Module overview (introduction and learning goals) and the personalized learning path. */
(function (ML) {
  'use strict';

  const { esc } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const E = ML.engine;
  const P = (ML.pages = ML.pages || {});

  ui.stageKey = function (state) {
    return (
      {
        pre: 'check-in',
        followup: 'check-in',
        path: 'path',
        learn: 'learn',
        transfer: 'apply',
        reflect: 'report',
        report: 'report'
      }[state && state.stage] || 'check-in'
    );
  };

  const HOW = [
    ['Check-in', 'Two short everyday situations, plus a follow-up if MindLens needs to understand your thinking better.'],
    ['Your path', 'A learning path built from your answers. Different answers lead to different paths.'],
    ['Learn and practice', 'Think it through, explore the ideas and practice, with support that fades as you go. What you already understand is skipped.'],
    ['New situations', 'Use what you learned in situations you haven’t seen before, on your own.'],
    ['Your report', 'See how your understanding developed. It shows learning only, never your mental health.']
  ];

  function startPanel(mod, state) {
    if (state && !E.isConsistent(state, mod)) {
      return `<section class="start-panel">
        <h2>This module has been updated</h2>
        <p>The learning content changed since you last used it, so your saved progress no longer fits. Start again to continue.</p>
        <button type="button" class="btn btn-primary" data-restart>Start again</button>
      </section>`;
    }
    if (!state || state.stage === 'intro') {
      return `<section class="start-panel" aria-labelledby="start-title">
        <h2 id="start-title">Before you start</h2>
        <form class="task__form" data-start>
          ${ui.confidence('confidence', 'How confident are you in your understanding of this topic?')}
          <div class="task__actions">
            <button type="submit" class="btn btn-primary btn-large">Start the check-in</button>
          </div>
        </form>
        <p class="small">There are no grades. Your answers are used only to shape your learning path.</p>
      </section>`;
    }
    if (state.stage === 'report') {
      return `<section class="start-panel" aria-labelledby="start-title">
        <h2 id="start-title">You’ve completed this module</h2>
        ${ui.progressBar(100, 'Completed')}
        <div class="task__actions">
          <a class="btn btn-primary" href="${ui.route(mod, 'report')}">View my report</a>
          <button type="button" class="btn btn-quiet" data-restart>Start again</button>
        </div>
      </section>`;
    }
    const task = E.task(state, mod);
    return `<section class="start-panel" aria-labelledby="start-title">
      <h2 id="start-title">You’re part way through</h2>
      ${ui.progressBar(E.progress(state, mod), E.stageLabel(state))}
      <div class="task__actions">
        <a class="btn btn-primary" href="${ui.route(mod, task.route)}">Continue</a>
        ${state.path.length ? `<a class="btn btn-secondary" href="${ui.route(mod, 'path')}">View my path</a>` : ''}
        <button type="button" class="btn btn-quiet" data-restart>Start again</button>
      </div>
    </section>`;
  }

  P.overview = {
    title: (ctx) => ctx.mod.title,

    render(ctx) {
      const { mod, state } = ctx;
      const head = `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/modules">Modules</a><span aria-hidden="true">/</span><span aria-current="page">${esc(mod.title)}</span></nav>
        <header class="module-hero">
          <span class="module-hero__icon">${G.icon(mod.icon, 36)}</span>
          <div>
            <h1 tabindex="-1" data-autofocus>${esc(mod.title)}</h1>
            <p class="module-hero__desc">${esc(mod.description)}</p>
            <p class="module-hero__meta">${G.icon('clock', 16)}<span>About ${mod.estimatedMinutes} minutes. You can stop at any point and pick up later.</span></p>
          </div>
        </header>`;

      if (!mod.available) {
        const ready = ML.content.modules().find((m) => m.available);
        return `<div class="view overview" ${ui.tone(mod)}>
          ${head}
          <section class="soon">
            <h2>This module is being written</h2>
            <p>It will use the same learning engine as ${ready ? esc(ready.title) : 'the other modules'}: a check-in, a personalized path, practice and new situations.</p>
            ${ready ? `<a class="btn btn-primary" href="${ui.route(ready)}">Try ${esc(ready.title)}</a>` : ''}
          </section>
          <section class="overview__section">
            <h2>What it will cover</h2>
            <ul class="topic-tags">${(mod.topics || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          </section>
        </div>`;
      }

      const started = state && state.stage !== 'intro' && E.isConsistent(state, mod);
      return `<div class="view overview" ${ui.tone(mod)}>
        ${head}
        <div class="overview__grid">
          <div class="overview__main">
            <section class="overview__section">
              <h2>What you’ll explore</h2>
              <ul class="concept-list">${E.orderedConcepts(mod)
                .map((c) => {
                  const status = started ? E.conceptStatus(state, c.id) : null;
                  return `<li>${G.icon('book', 20)}<span class="concept-list__title">${esc(c.title)}</span>${
                    started && state.path.length ? ui.statusTag(status, E.statusLabel(status, !!(state.transfer && state.transfer.records[c.id]))) : ''
                  }</li>`;
                })
                .join('')}</ul>
            </section>
            <section class="overview__section">
              <h2>What you’ll be able to do</h2>
              <ul class="objectives">${mod.objectives.map((o) => `<li>${G.icon('check', 18)}<span>${esc(o)}</span></li>`).join('')}</ul>
            </section>
            <section class="overview__section">
              <h2>How this module works</h2>
              <ol class="how-list">${HOW.map((h) => `<li><strong>${esc(h[0])}</strong><span>${esc(h[1])}</span></li>`).join('')}</ol>
            </section>
          </div>
          <aside class="overview__side">
            ${startPanel(mod, state)}
            <div class="content-note">
              <h2>About this content</h2>
              <p>${esc(mod.reviewNote || '')}</p>
              <p>This isn’t a test of your mental health. It’s about understanding ideas. You can skip any optional question or stop whenever you like.</p>
            </div>
          </aside>
        </div>
      </div>`;
    },

    mount(root, ctx) {
      const { mod } = ctx;
      const form = root.querySelector('form[data-start]');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const picked = form.querySelector('input[name="confidence"]:checked');
          ctx.act((s) => E.start(s, mod, { confidence: picked ? Number(picked.value) : null }));
        });
      }
      root.querySelectorAll('[data-restart]').forEach((button) => {
        button.addEventListener('click', () => {
          // eslint-disable-next-line no-alert
          if (!window.confirm('Start this module again? Your progress and report for this module will be cleared.')) return;
          ML.store.resetModule(mod.id);
          ctx.rerender();
        });
      });
    }
  };

  // ------------------------------------------------------------------ learning path

  function pathStep(mod, state, unit, index) {
    const c = mod.concepts.find((x) => x.id === unit.concept);
    const mode = ui.MODE[unit.mode];
    const current = state.stage === 'learn' && state.unitIndex === index;
    const cls = unit.done ? 'is-done' : current ? 'is-current' : '';
    let progress = '';
    if (unit.done) progress = `<p class="path-step__progress">${G.icon('check', 16)}<span>Done</span></p>`;
    else if (current) progress = `<p class="path-step__progress">${G.icon('path', 16)}<span>You’re here</span></p>`;
    return `<li class="path-step path-step--${unit.mode} ${cls}">
      <span class="path-step__marker" aria-hidden="true">${G.icon(mode.icon, 20)}</span>
      <div class="path-step__body">
        <h2 class="path-step__title">${esc(c.title)} <span class="pill pill--mode">${esc(mode.name)}</span></h2>
        <p class="path-step__why">${esc(ui.BASIS[unit.basis])}</p>
        <p class="path-step__what">${esc(mode.steps)}.</p>
        ${progress}
      </div>
    </li>`;
  }

  P.path = {
    title: (ctx) => 'Your learning path – ' + ctx.mod.title,

    render(ctx) {
      const { mod, state, task } = ctx;
      const ready = state.stage === 'path';
      const transferDone = state.stage === 'reflect' || state.stage === 'report';
      return `<div class="view flow" ${ui.tone(mod)}>
        ${ui.flowHeader(mod, ready ? 'path' : ui.stageKey(state))}
        <section class="task">
          <header class="task__head">
            <h1 class="task__title" tabindex="-1" data-autofocus>Let’s explore a few ideas together.</h1>
            <p class="task__lede">Your learning journey is based on the ways you responded to the scenarios. Here’s what we’ll explore, and why.</p>
          </header>
          <ol class="path-list">
            ${state.path.map((u, i) => pathStep(mod, state, u, i)).join('')}
            <li class="path-step path-step--fixed ${transferDone ? 'is-done' : state.stage === 'transfer' ? 'is-current' : ''}">
              <span class="path-step__marker" aria-hidden="true">${G.icon('globe', 20)}</span>
              <div class="path-step__body">
                <h2 class="path-step__title">New situations</h2>
                <p class="path-step__why">Use each idea on your own, in situations you haven’t seen before.</p>
              </div>
            </li>
            <li class="path-step path-step--fixed ${state.stage === 'report' ? 'is-done' : ''}">
              <span class="path-step__marker" aria-hidden="true">${G.icon('book', 20)}</span>
              <div class="path-step__body">
                <h2 class="path-step__title">Your learning report</h2>
                <p class="path-step__why">See how your understanding developed along the way.</p>
              </div>
            </li>
          </ol>
          <div class="task__actions">
            ${
              ready
                ? '<button type="button" class="btn btn-primary btn-large" data-next>Start my path</button>'
                : `<a class="btn btn-primary" href="${ui.route(mod, task.route)}">${state.stage === 'report' ? 'Back to my report' : 'Continue'}</a>`
            }
          </div>
        </section>
      </div>`;
    },

    mount(root, ctx) {
      const button = root.querySelector('[data-next]');
      if (button) button.addEventListener('click', () => ctx.act((s) => E.next(s, ctx.mod)));
    }
  };
})((globalThis.ML = globalThis.ML || {}));
