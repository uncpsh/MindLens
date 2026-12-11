/* Learning dashboard ("My learning") and the module catalog ("Explore modules"). */
(function (ML) {
  'use strict';

  const { esc } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const E = ML.engine;
  const P = (ML.pages = ML.pages || {});

  function safeTask(state, mod) {
    try {
      return E.isConsistent(state, mod) ? E.task(state, mod) : null;
    } catch (e) {
      return null;
    }
  }

  function moduleLink(mod) {
    const state = ML.store.moduleState(mod.id);
    if (!mod.available || !state || state.stage === 'intro') return { href: ui.route(mod), action: mod.available ? 'Start' : 'See what it covers' };
    if (state.stage === 'report') return { href: ui.route(mod, 'report'), action: 'Review' };
    const task = safeTask(state, mod);
    return { href: task ? ui.route(mod, task.route) : ui.route(mod), action: 'Continue' };
  }

  /* The featured card for a module that's ready, used on Explore modules. */
  ui.featuredModule = function (mod) {
    const state = ML.store.moduleState(mod.id);
    const started = !!(state && state.startedAt);
    const link = moduleLink(mod);
    const pct = E.progress(state, mod);
    return `<article class="feature" ${ui.tone(mod)}>
      <div class="feature__art" aria-hidden="true"><span class="feature__icon">${G.icon(mod.icon, 40)}</span></div>
      <div class="feature__body">
        <p class="feature__label">${started ? (state.stage === 'report' ? 'Completed' : 'In progress') : 'Ready to explore'}</p>
        <h2 class="feature__title">${esc(mod.title)}</h2>
        <p class="feature__desc">${esc(mod.description)}</p>
        <ul class="feature__topics">${(mod.topics || []).slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="feature__meta">${G.icon('clock', 16)}<span>About ${mod.estimatedMinutes} minutes</span></p>
        ${started ? ui.progressBar(pct, E.stageLabel(state)) : ''}
        <div class="feature__actions">
          <a class="btn btn-primary btn-large" href="${link.href}">${link.action}<span class="sr-only">: ${esc(mod.title)}</span></a>
          ${link.action === 'Start' ? '' : `<a class="btn btn-secondary btn-large" href="${ui.route(mod)}">About this module</a>`}
        </div>
      </div>
    </article>`;
  };

  /* A compact list of modules: one row each, not a grid of identical cards. */
  function moduleList(mods, id, title, lede) {
    if (!mods.length) return '';
    return `<section class="module-list" aria-labelledby="${id}">
      <h2 id="${id}" class="section-title">${esc(title)}</h2>
      ${lede ? `<p class="module-list__lede">${esc(lede)}</p>` : ''}
      <ul class="module-list__items">${mods
        .map((m) => {
          const state = ML.store.moduleState(m.id);
          const started = m.available && !!(state && state.startedAt);
          const link = m.available ? moduleLink(m) : { href: ui.route(m), action: 'See what it covers' };
          const meta = !m.available ? '' : started ? (state.stage === 'report' ? 'Completed' : E.stageLabel(state)) : `About ${m.estimatedMinutes} minutes`;
          return `<li class="module-row" ${ui.tone(m)}>
            <span class="module-row__icon" aria-hidden="true">${G.icon(m.icon, 22)}</span>
            <div class="module-row__text">
              <h3 class="module-row__title">${esc(m.title)}</h3>
              <p>${esc(m.description)}</p>
              ${meta ? `<p class="module-row__meta">${started ? '' : G.icon('clock', 14)}<span>${esc(meta)}</span></p>` : ''}
            </div>
            <a class="module-row__link" href="${link.href}">${esc(link.action)}<span class="sr-only">: ${esc(m.title)}</span></a>
          </li>`;
        })
        .join('')}</ul>
    </section>`;
  }

  /* Modules still being written. */
  ui.comingSoon = function (mods) {
    return moduleList(mods, 'soon-title', 'Coming soon', 'These topics are being written. Each one will work the same way: a check-in, your own path, practice and new situations.');
  };

  /* The module to feature on Explore: one in progress, then one not started, then the first. */
  function featured(ready) {
    const st = (m) => ML.store.moduleState(m.id);
    return (
      ready.find((m) => st(m) && st(m).startedAt && st(m).stage !== 'report') ||
      ready.find((m) => !st(m) || !st(m).startedAt) ||
      ready[0]
    );
  }

  // Shared with the home page.
  ui.moduleLink = moduleLink;
  ui.pickModule = featured;
  ui.moduleProgress = function (mod) {
    const state = ML.store.moduleState(mod.id);
    if (!state || !state.startedAt) return 'new';
    return state.stage === 'report' ? 'done' : 'started';
  };

  /* One row per module the student has started, on My learning. */
  function startedRow(mod) {
    const state = ML.store.moduleState(mod.id);
    const link = moduleLink(mod);
    const done = state.stage === 'report';
    return `<li class="started" ${ui.tone(mod)}>
      <span class="started__icon" aria-hidden="true">${G.icon(mod.icon, 24)}</span>
      <div class="started__body">
        <h3 class="started__title">${esc(mod.title)}</h3>
        ${ui.progressBar(done ? 100 : E.progress(state, mod), done ? 'Completed' : E.stageLabel(state))}
      </div>
      <a class="btn ${done ? 'btn-secondary' : 'btn-primary'} started__action" href="${link.href}">${done ? 'View report' : link.action}<span class="sr-only">: ${esc(mod.title)}</span></a>
    </li>`;
  }

  function stats(mods) {
    const out = { explored: 0, completed: 0, practiced: 0, revisit: 0 };
    mods.forEach((mod) => {
      const state = ML.store.moduleState(mod.id);
      if (!mod.available || !state || !state.startedAt) return;
      out.explored++;
      if (state.stage === 'report') out.completed++;
      mod.concepts.forEach((c) => {
        const practiced = state.evidence.some((e) => e.concept === c.id && ['practice', 'transfer1', 'transfer2', 'retry'].indexOf(e.phase) >= 0);
        if (practiced) out.practiced++;
        const unit = state.path.find((u) => u.concept === c.id);
        const finished = state.stage === 'report' || (unit && unit.done);
        const status = E.conceptStatus(state, c.id);
        if (finished && (status === 'needs_learning' || status === 'potential_misconception' || status === 'insufficient')) out.revisit++;
      });
    });
    return out;
  }

  /* Suggestions come from learning progress only, never from what answers might say about the student. */
  function suggestion(mods) {
    const available = mods.filter((m) => m.available);
    const inProgress = available.find((m) => {
      const s = ML.store.moduleState(m.id);
      return s && s.startedAt && s.stage !== 'report';
    });
    if (inProgress) {
      const link = moduleLink(inProgress);
      const state = ML.store.moduleState(inProgress.id);
      return `<section class="resume" ${ui.tone(inProgress)} aria-labelledby="resume-title">
        <span class="resume__icon" aria-hidden="true">${G.icon(inProgress.icon, 32)}</span>
        <div class="resume__body">
          <h2 id="resume-title" class="resume__title">Pick up where you left off</h2>
          <p class="resume__module">${esc(inProgress.title)}</p>
          ${ui.progressBar(E.progress(state, inProgress), E.stageLabel(state))}
        </div>
        <a class="btn btn-primary btn-large resume__action" href="${link.href}">Continue<span class="sr-only">: ${esc(inProgress.title)}</span></a>
      </section>`;
    }
    const fresh = available.find((m) => !ML.store.moduleState(m.id) || !ML.store.moduleState(m.id).startedAt);
    if (fresh) {
      const anyDone = available.some((m) => (ML.store.moduleState(m.id) || {}).stage === 'report');
      return `<section class="resume resume--start" ${ui.tone(fresh)} aria-labelledby="resume-title">
        <span class="resume__icon" aria-hidden="true">${G.icon(fresh.icon, 32)}</span>
        <div class="resume__body">
          <h2 id="resume-title" class="resume__title">${anyDone ? 'Ready for another topic?' : 'Not sure where to start?'}</h2>
          <p class="resume__module">${esc(fresh.title)} takes about ${fresh.estimatedMinutes} minutes. It starts by finding out what you already know.</p>
        </div>
        <a class="btn btn-primary btn-large resume__action" href="${ui.route(fresh)}">Start<span class="sr-only">: ${esc(fresh.title)}</span></a>
      </section>`;
    }
    const writing = mods.some((m) => !m.available);
    return `<section class="resume resume--done" aria-labelledby="resume-title">
      <span class="resume__icon" aria-hidden="true">${G.icon('check-circle', 32)}</span>
      <div class="resume__body">
        <h2 id="resume-title" class="resume__title">${writing ? 'You’ve finished every module that’s ready' : 'You’ve finished every module'}</h2>
        <p class="resume__module">${writing ? 'More modules are being written. ' : ''}You can review a module or try another scenario from any report.</p>
      </div>
    </section>`;
  }

  P.dashboard = {
    title: () => 'My learning',

    render() {
      const mods = ML.content.modules();
      const s = stats(mods);
      const started = mods.filter((m) => m.available && ML.store.moduleState(m.id) && ML.store.moduleState(m.id).startedAt);
      const ready = mods.filter((m) => m.available).length;
      // The module in the continue card isn't listed again below it.
      const current = started.find((m) => ML.store.moduleState(m.id).stage !== 'report');
      const others = started.filter((m) => m !== current);
      return `<div class="view dashboard">
        <header class="page-head">
          <h1 tabindex="-1" data-autofocus>My learning</h1>
          <p class="page-head__lede">${started.length ? 'Your progress so far, and where to pick up.' : 'Your progress will appear here once you start a module. Each one starts by finding out what you already know.'}</p>
        </header>

        ${suggestion(mods)}

        ${
          started.length
            ? `<section class="summary" aria-labelledby="summary-title">
          <h2 id="summary-title" class="section-title">Your progress</h2>
          <dl class="summary__list">
            <div><dt>Modules explored</dt><dd>${s.explored}<span class="summary__of"> of ${ready} ready</span></dd></div>
            <div><dt>Modules completed</dt><dd>${s.completed}</dd></div>
            <div><dt>Concepts practiced</dt><dd>${s.practiced}</dd></div>
            <div><dt>Concepts to revisit</dt><dd>${s.revisit}</dd></div>
          </dl>
          ${others.length ? `<ul class="started-list">${others.map(startedRow).join('')}</ul>` : ''}
        </section>`
            : ''
        }

        <p class="dashboard__more">${G.icon('book', 20)}<span>Looking for something else? <a href="#/modules">Explore all modules</a>${mods.some((m) => !m.available) ? ', including the topics being written' : ''}.</span></p>

        <section class="record" aria-labelledby="record-title">
          <h2 id="record-title" class="section-title">Your learning record</h2>
          <p>Your progress is saved only in this browser, on this device. There’s no account, and nothing is sent anywhere. Anything you write in the optional boxes is never saved.</p>
          ${ML.store.persistent ? '' : '<p class="warning">This browser isn’t letting MindLens save progress, so it will be lost when you close the page.</p>'}
          <button type="button" class="btn btn-secondary" data-reset-all>Reset my learning</button>
          <p class="form-message" role="status" data-reset-message></p>
        </section>
      </div>`;
    },

    mount(root, ctx) {
      const button = root.querySelector('[data-reset-all]');
      button.addEventListener('click', () => {
        // eslint-disable-next-line no-alert
        const ok = window.confirm('Reset my learning? This clears all your progress and reports in this browser. It can’t be undone.');
        if (!ok) return;
        ML.store.resetAll();
        ctx.rerender();
        const msg = document.querySelector('[data-reset-message]');
        if (msg) msg.textContent = 'Your learning record has been cleared.';
      });
    }
  };

  P.modules = {
    title: () => 'Explore modules',

    render() {
      const mods = ML.content.modules();
      const ready = mods.filter((m) => m.available);
      const top = ready.length ? featured(ready) : null;
      const rest = ready.filter((m) => m !== top);
      return `<div class="view catalog">
        <header class="page-head">
          <h1 tabindex="-1" data-autofocus>Explore modules</h1>
          <p class="page-head__lede">Six topics, each built around everyday situations. Start anywhere: every module begins by finding out what you already know, so your path is your own.</p>
        </header>
        ${top ? `<div class="features">${ui.featuredModule(top)}</div>` : ''}
        ${moduleList(rest, 'more-title', 'More topics', '')}
        ${ui.comingSoon(mods.filter((m) => !m.available))}
      </div>`;
    }
  };
})((globalThis.ML = globalThis.ML || {}));
