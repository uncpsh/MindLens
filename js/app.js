/*
 * App shell: hash router, flow guard and app-wide interface behaviour.
 * Hash routes work from file:// and on any static host without server rewrites.
 */
(function (ML) {
  'use strict';

  const E = ML.engine;
  const P = ML.pages;
  const ui = ML.ui;

  const main = document.getElementById('main');
  let firstRender = true;

  /* If js/ui/motion.js didn't load, pages still work, just without motion. The script in
     index.html then removes .js, so nothing stays hidden. */
  const noMotion = {
    reduced: () => true,
    clamp: (v, lo, hi) => Math.min(hi, Math.max(lo, v)),
    request() {},
    observe() {},
    listen(target, type, fn, options) {
      target.addEventListener(type, fn, options);
    },
    whileNear() {},
    add() {},
    reveal() {}
  };

  const FLOW_ROUTES = {
    'check-in': 'assess',
    'follow-up': 'assess',
    path: 'path',
    lesson: 'lesson',
    practice: 'practice',
    transfer: 'transfer',
    report: 'report',
    scenario: 'scenario'
  };

  const SIMPLE = { '': 'home', modules: 'modules', 'my-learning': 'dashboard', about: 'about', resources: 'resources' };

  function parse(hash) {
    const path = (hash || '').replace(/^#/, '') || '/';
    const parts = path.split('/').filter(Boolean);
    if (parts.length <= 1 && SIMPLE[parts[0] || ''] !== undefined) return { page: SIMPLE[parts[0] || ''], path };
    if (parts[0] === 'm' && parts[1]) {
      const id = decodeURIComponent(parts[1]);
      if (parts.length === 2) return { page: 'overview', id, route: 'overview', path };
      if (parts.length === 3 && FLOW_ROUTES[parts[2]]) return { page: FLOW_ROUTES[parts[2]], id, route: parts[2], path };
      if (parts.length === 4 && parts[2] === 'review') return { page: 'review', id, route: 'review', cid: decodeURIComponent(parts[3]), path };
    }
    return { page: 'notfound', path };
  }

  /*
   * Flow guard: a module page is shown only when it matches where the student is.
   * Otherwise the student is sent to their current step. The path stays viewable once
   * built, and the report, review and "another scenario" pages once the module is done.
   */
  function resolve(r) {
    if (!r.id) return { r };
    const mod = ML.content.module(r.id);
    if (!mod) return { r: { page: 'notfound', path: r.path } };
    const state = ML.store.moduleState(mod.id);
    if (r.page === 'overview') return { r, mod, state };
    if (!mod.available || !state || state.stage === 'intro' || !E.isConsistent(state, mod)) return { redirect: ui.route(mod) };
    const task = E.task(state, mod);
    const done = state.stage === 'report';
    let allowed = r.route === task.route;
    if (r.route === 'path' && state.path.length) allowed = true;
    if (done && (r.route === 'report' || r.route === 'scenario' || r.route === 'review')) allowed = true;
    let concept = null;
    if (r.route === 'review') {
      concept = mod.concepts.find((c) => c.id === r.cid) || null;
      if (!concept) allowed = false;
    }
    if (!allowed) return { redirect: ui.route(mod, done && r.route === 'review' ? 'report' : task.route) };
    return { r, mod, state, task, concept };
  }

  function go(hash, replace) {
    if (location.hash === hash) return render();
    if (replace) location.replace(hash);
    else location.hash = hash;
  }

  function updateNav(r) {
    const section = r.id ? 'modules' : r.page === 'dashboard' ? 'my-learning' : r.page === 'home' ? '' : r.page;
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.getAttribute('data-nav') === section) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    setMenu(false);
  }

  function focusMain() {
    const target = main.querySelector('[data-autofocus]') || main.querySelector('h1');
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  function showError(error) {
    // eslint-disable-next-line no-console
    console.error(error);
    if (ML.motion) ML.motion.begin();
    main.innerHTML = `<div class="view prose-page">
      <header class="page-head">
        <h1 tabindex="-1" data-autofocus>Something went wrong</h1>
        <p class="page-head__lede">This page couldn’t be shown. Your saved progress hasn’t been changed.</p>
      </header>
      <div class="task__actions"><a class="btn btn-primary" href="#/my-learning">Go to My learning</a></div>
    </div>`;
    focusMain();
  }

  function render() {
    let ctx = null;
    try {
      const res = resolve(parse(location.hash));
      if (res.redirect) {
        location.replace(res.redirect);
        return;
      }
      const page = P[res.r.page] || P.notfound;
      ctx = {
        mod: res.mod || null,
        state: res.state || null,
        task: res.task || null,
        concept: res.concept || null,
        params: res.r,
        go,
        rerender: render,
        act(mutator) {
          const mod = ctx.mod;
          const state = ML.store.ensureModule(mod);
          try {
            mutator(state);
          } catch (e) {
            showError(e);
            return;
          }
          ML.store.save();
          const next = ui.route(mod, E.task(state, mod).route);
          // Moving on from the overview adds a history entry; steps inside the flow replace it,
          // so the browser's Back button leaves the flow instead of stepping through questions.
          go(next, res.r.route !== 'overview');
        }
      };
      document.title = `${page.title ? page.title(ctx) : 'MindLens'} | MindLens`;
      // A new motion scope per render: the previous page's observers and listeners end here.
      const motion = ML.motion ? ML.motion.begin() : noMotion;
      ctx.motion = motion;
      main.innerHTML = page.render(ctx);
      if (page.mount) page.mount(main, ctx);
      updateNav(res.r);
      // Every render shows a new step, so start at the top and move focus to its heading
      // (not on first load, where focus belongs to the browser).
      if (!firstRender) {
        window.scrollTo(0, 0);
        focusMain();
      }
      firstRender = false;
      motion.reveal(main);
    } catch (e) {
      showError(e);
    }
  }

  // ------------------------------------------------------------------ app-wide behaviour

  const menuButton = document.querySelector('[data-menu]');
  const nav = document.getElementById('site-nav');

  function setMenu(open) {
    if (!menuButton) return;
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    menuButton.querySelector('[data-menu-label]').textContent = open ? 'Close menu' : 'Menu';
  }

  if (menuButton) {
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  document.addEventListener('click', (e) => {
    const skip = e.target.closest('[data-skip]');
    if (skip) {
      e.preventDefault();
      main.focus();
      return;
    }
    const toggle = e.target.closest('[data-toggle]');
    if (toggle) {
      const target = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!target) return;
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      target.hidden = !open;
      const alt = toggle.getAttribute('data-alt-label');
      if (alt) {
        toggle.setAttribute('data-alt-label', toggle.textContent);
        toggle.textContent = alt;
      }
    }
  });

  // Written reflections are kept in memory only, never in localStorage.
  document.addEventListener('input', (e) => {
    const key = e.target.getAttribute && e.target.getAttribute('data-note');
    if (!key) return;
    if (e.target.value.trim()) ML.notes.set(key, e.target.value);
    else ML.notes.delete(key);
  });

  // Content checks for authors: problems are reported in the browser console.
  ML.content.modules().forEach((mod) => {
    if (!mod.available) return;
    const result = ML.validate.module(mod);
    // eslint-disable-next-line no-console
    result.errors.forEach((msg) => console.error(`[MindLens content] ${mod.id}: ${msg}`));
    // eslint-disable-next-line no-console
    result.warnings.forEach((msg) => console.info(`[MindLens content] ${mod.id}: ${msg}`));
  });

  window.addEventListener('hashchange', render);
  render();
})((globalThis.ML = globalThis.ML || {}));
