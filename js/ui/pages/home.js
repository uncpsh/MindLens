/*
 * Landing page. Each section is a "band" (data-bg): as it reaches the middle of the screen
 * the page background changes to its color (see ML.motion and DESIGN.md, Motion).
 *
 * Hero, why it suits exam weeks, how a topic works (sticky phone), a breathing pause, the
 * topic carousel, a live scenario with what MindLens is and isn't, and a closing band.
 */
(function (ML) {
  'use strict';

  const { esc } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const P = (ML.pages = ML.pages || {});

  // ------------------------------------------------------------------ try a scenario

  const DEMO = {
    text: 'Maya has an important exam tomorrow. She feels nervous, her heart is beating faster than usual, and she has been thinking about the exam all day.',
    prompt: 'What can we reasonably conclude?',
    options: [
      {
        id: 'a',
        text: 'Her stress will make her do worse.',
        path: 'MindLens would first check this idea with another situation. If it comes up again, your path would compare times when stress helps with times it gets in the way.'
      },
      {
        id: 'b',
        text: 'Her nervousness means she has a mental health disorder.',
        path: 'Your path would explore the difference between everyday nerves and mental health conditions, and why one reaction can’t tell us much on its own.'
      },
      {
        id: 'c',
        text: 'Her stress will definitely help her.',
        path: 'Your path would look at when stress helps and when it doesn’t, because its effects aren’t fixed in either direction.'
      },
      {
        id: 'd',
        text: 'We need more information to know how it will affect her.',
        path: 'A careful answer. MindLens would skip the basics here and give you a more complex situation to think through.'
      }
    ]
  };

  function demo() {
    const stress = ML.content.module('stress');
    return `<div class="demo" ${ui.tone(stress)}>
      <div class="scenario demo__scene"><p class="story">${esc(DEMO.text)}</p></div>
      <fieldset class="choices choices--compact">
        <legend class="prompt prompt--small">${esc(DEMO.prompt)}</legend>
        <div class="choices__list">${DEMO.options
          .map(
            (o) => `<label class="choice" for="demo-${o.id}">
              <input type="radio" id="demo-${o.id}" name="demo" value="${o.id}">
              <span class="choice__mark" aria-hidden="true"></span>
              <span class="choice__text">${esc(o.text)}</span>
            </label>`
          )
          .join('')}</div>
      </fieldset>
      <div class="demo__result" aria-live="polite"></div>
      <p class="demo__foot">Different answers lead to different learning paths. Nothing here is saved.</p>
    </div>`;
  }

  // ------------------------------------------------------------------ phone mock-ups

  /* Small, decorative copies of real MindLens screens, using the Stress module's own text.
     The dashes at the top are the five steps of a topic. */
  function screen(step, label, body) {
    const dashes = [0, 1, 2, 3, 4].map((i) => `<span class="${i < step ? 'is-done' : i === step ? 'is-on' : ''}"></span>`).join('');
    return `<div class="ph-screen">
      <span class="ph-dashes">${dashes}</span>
      <p class="ph-kicker">${esc(label)}</p>
      ${body}
    </div>`;
  }

  const SCREENS = {
    checkin: () =>
      screen(
        0,
        'Check-in, scenario 1 of 2',
        `<p class="ph-title">What do you already know?</p>
        <p class="ph-story">Maya has an important exam tomorrow. She feels nervous, and her heart is beating faster than usual.</p>
        <p class="ph-prompt">What can we reasonably conclude?</p>
        <span class="ph-option">Her stress will make her do worse.</span>
        <span class="ph-option is-picked">We need more information.</span>
        <span class="ph-option">She has a mental health disorder.</span>
        <span class="ph-option">I’m not sure.</span>
        <span class="ph-btn">Continue</span>`
      ),
    path: () =>
      screen(
        1,
        'Your path',
        `<p class="ph-title">Let’s explore a few ideas together.</p>
        ${[
          ['eye', 'How stress affects us', 'Look closer'],
          ['refresh', 'Everyday stress or something more?', 'Strengthen'],
          ['spark', 'Same situation, different reactions', 'Go deeper']
        ]
          .map((r) => `<span class="ph-path"><span class="ph-path__icon">${G.icon(r[0], 14)}</span><span class="ph-path__text"><span class="ph-path__title">${esc(r[1])}</span><span class="ph-pill">${esc(r[2])}</span></span></span>`)
          .join('')}
        <span class="ph-btn">Start my path</span>`
      ),
    practice: () =>
      screen(
        2,
        'Learn and practice',
        `<p class="ph-title">What helps explain the difference?</p>
        <span class="ph-person"><strong>Noah</strong> feels a little nervous the night before a quiz, then goes to bed.</span>
        <span class="ph-person"><strong>Hana</strong> has felt intense pressure about her grades all term.</span>
        <span class="ph-hint">Hint: compare how long each of them has felt this way.</span>
        <span class="ph-fade"><span>Support fades as you go</span><span class="ph-fade__bar"><i></i><i></i><i></i></span></span>
        <span class="ph-btn">Check my answer</span>`
      ),
    report: () =>
      screen(
        5,
        'Your learning report',
        `<p class="ph-title">How your understanding developed</p>
        ${[
          ['How stress affects us', 'transfer'],
          ['Everyday stress or something more?', 'understanding'],
          ['Same situation, different reactions', 'transfer']
        ]
          .map((r) => `<span class="ph-result"><span class="ph-result__title">${esc(r[0])}</span><span class="ph-status ph-status--${r[1]}">${G.glyph(r[1], 10)}${esc(ML.engine.STATUS_LABELS[r[1]])}</span></span>`)
          .join('')}
        <span class="ph-note">Not a score, a diagnosis or a judgment about you.</span>
        <span class="ph-btn ph-btn--quiet">Download my learning record</span>`
      )
  };

  function phone(names, extra) {
    const stress = ML.content.module('stress');
    return `<div class="phone${extra ? ' ' + extra : ''}" ${ui.tone(stress)} aria-hidden="true">
      <div class="phone__glass"><span class="phone__notch"></span>${names.map((n, i) => `<div class="phone__screen${i === 0 ? ' is-on' : ''}">${SCREENS[n]()}</div>`).join('')}</div>
    </div>`;
  }

  /* Flat shapes around the hero phone. data-speed: how far each moves per pixel scrolled. */
  const SHAPES = `
    <svg class="shape shape--sun" data-speed="0.32" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="50"/><circle class="shape__light" cx="36" cy="34" r="17"/></svg>
    <svg class="shape shape--cloud" data-speed="0.22" viewBox="0 0 160 86" aria-hidden="true" focusable="false"><path d="M28 78a26 26 0 0 1-2-52 34 34 0 0 1 62-12 30 30 0 0 1 46 18 23 23 0 0 1-2 46z"/><path class="shape__line" d="M14 84h132"/></svg>
    <svg class="shape shape--leaf" data-speed="0.16" viewBox="0 0 80 120" aria-hidden="true" focusable="false"><path class="shape__fill" d="M40 4C10 32 4 70 40 116 76 70 70 32 40 4z"/><path class="shape__line" d="M40 24v84"/></svg>
    <svg class="shape shape--stones" data-speed="0.1" viewBox="0 0 140 120" aria-hidden="true" focusable="false"><ellipse class="shape__deep" cx="70" cy="100" rx="62" ry="17"/><ellipse cx="70" cy="74" rx="48" ry="15"/><ellipse class="shape__deep" cx="70" cy="51" rx="36" ry="13"/><ellipse cx="70" cy="31" rx="25" ry="11"/></svg>`;

  // ------------------------------------------------------------------ sections

  function hero() {
    return `<section class="hero band" data-bg="cream">
      <div class="hero__copy">
        <h1 class="hero__title" tabindex="-1"><span class="line"><span>Understand your mind,</span></span><span class="line"><span>in your own way.</span></span></h1>
        <p class="hero__lede">Explore what you already know, question your assumptions and build a deeper understanding through everyday situations.</p>
        <div class="hero__actions">
          <a class="btn btn-primary btn-large" href="#/my-learning">Start learning</a>
          <a class="btn btn-secondary btn-large" href="#/modules">Explore modules</a>
        </div>
        <p class="hero__note">${G.icon('shield', 18)}<span>A learning platform, not a mental health test. No sign-up needed, and your progress stays on this device.</span></p>
      </div>
      <div class="hero__art">
        ${SHAPES}
        <div class="hero__phone" data-speed="-0.12">${phone(['checkin'])}</div>
      </div>
    </section>`;
  }

  const REASONS = [
    ['question', '“I’m not sure” is a fine answer', 'There are no grades. You’re exploring ideas, not taking a test.'],
    ['skip', 'Skips what you already know', 'Your path is built from your answers, so time goes where it matters.'],
    ['device', 'Stays on this device', 'No account, and nothing is sent anywhere. What you type in the optional note boxes is never saved.']
  ];

  function why(minutes) {
    return `<section class="why band" data-bg="butter" aria-labelledby="why-title">
      <div class="why__intro rv">
        <h2 id="why-title">Made for exam weeks</h2>
        <p class="band__lede">Short sessions you can fit between classes, built around situations students actually run into.</p>
        <p class="why__stat"><span class="why__num">${esc(minutes)}</span> <span class="why__unit">min</span></p>
        <p class="why__note">per topic. You can stop at any point and pick up later.</p>
      </div>
      <ul class="why__list">${REASONS.map(
        (r, i) => `<li class="why__item rv" style="--d:${(i * 0.1).toFixed(1)}s">
          <span class="why__icon" aria-hidden="true">${G.icon(r[0], 20)}</span>
          <div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div>
        </li>`
      ).join('')}</ul>
    </section>`;
  }

  const STEPS = [
    ['Check-in', 'Start with two short, everyday situations. There are no grades, and “I’m not sure” is always a fine answer. If MindLens can’t tell what you think, it asks a follow-up.'],
    ['Your path', 'A learning path built from your answers. Different answers lead to different paths, and what you already understand is skipped.'],
    ['Learn and practice', 'Think about a situation, understand the key idea, then practice. Hints are there when you want them, and the support fades as you go.'],
    ['New situations and report', 'Use each idea in situations you haven’t seen before. Then see a learning report: how your understanding developed, never a score about you.']
  ];

  function how(minutes) {
    return `<section class="how band" data-bg="sky" aria-labelledby="how-title">
      <header class="band__head rv">
        <h2 id="how-title">How a topic works</h2>
        <p class="band__lede">Every topic follows the same four steps and takes about ${esc(minutes)} minutes.</p>
      </header>
      <div class="how__layout">
        <div class="how__visual"><div class="how__sticky">${phone(['checkin', 'path', 'practice', 'report'], 'phone--how')}</div></div>
        <ol class="how__steps">${STEPS.map(
          (s, i) => `<li class="how__step${i === 0 ? ' is-active' : ''}">
            <div class="how__text">
              <p class="how__count">Step ${i + 1} of ${STEPS.length}</p>
              <h3>${esc(s[0])}</h3>
              <p>${esc(s[1])}</p>
            </div>
          </li>`
        ).join('')}</ol>
      </div>
    </section>`;
  }

  function breathe() {
    return `<section class="breathe band" data-bg="mint" aria-labelledby="breathe-title">
      <div class="breathe__sticky">
        <h2 id="breathe-title" class="breathe__title">A pause before you start</h2>
        <div class="breathe__stage">
          <div class="breathe__circle"></div>
          <p class="breathe__label" aria-hidden="true">Take one slow breath</p>
        </div>
        <p class="breathe__hint" data-hint>Breathe in slowly, then let the breath out slowly.</p>
      </div>
    </section>`;
  }

  const PROGRESS = { new: ['Ready to explore', 'ready'], started: ['In progress', 'started'], done: ['Completed', 'done'] };

  function topics(modules) {
    const card = (m) => {
      const status = m.available ? PROGRESS[ui.moduleProgress(m)] : ['Coming soon', 'soon'];
      const inner = `<span class="tcard__art" aria-hidden="true"><span class="tcard__disc"></span>${G.icon(m.icon, 44)}</span>
        <span class="tcard__body">
          <span class="tcard__title">${esc(m.title)}</span>
          <span class="tcard__desc">${esc(m.description)}</span>
          <span class="tcard__meta"><span>About ${m.estimatedMinutes} minutes</span><span class="tcard__status tcard__status--${status[1]}">${status[0]}</span></span>
        </span>`;
      return m.available
        ? `<a class="tcard" href="${ui.moduleLink(m).href}" ${ui.tone(m)}>${inner}</a>`
        : `<div class="tcard tcard--soon" ${ui.tone(m)}>${inner}</div>`;
    };
    const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
    return `<section class="topics band" data-bg="peach" aria-labelledby="topics-title">
      <header class="topics__head rv">
        <div class="topics__intro">
          <h2 id="topics-title">${esc(words[modules.length] || String(modules.length))} topics to explore</h2>
          <p class="band__lede">Start anywhere. Every topic begins by finding out what you already know.</p>
        </div>
        <div class="carousel__nav">
          <p class="carousel__count" aria-live="polite" data-count>1 of ${modules.length}</p>
          <button type="button" class="carousel__btn" data-prev aria-label="Previous topic">${G.icon('back', 20)}</button>
          <button type="button" class="carousel__btn carousel__btn--next" data-next aria-label="Next topic">${G.icon('back', 20)}</button>
        </div>
      </header>
      <ul class="carousel__track rv" style="--d:.1s" tabindex="0" aria-label="Topics. Use the left and right arrow keys to move between them." data-track>
        ${modules.map((m) => `<li class="carousel__item is-full">${card(m)}</li>`).join('')}
      </ul>
      <p class="topics__all-wrap"><a class="topics__all" href="#/modules">See all modules</a></p>
    </section>`;
  }

  function tryAndIsnt() {
    return `<section class="tryit band" data-bg="cream" aria-labelledby="try-title">
      <div class="tryit__copy rv">
        <h2 id="try-title">Try a scenario</h2>
        <p class="band__lede">Pick an answer to see where MindLens would take you next. Different answers lead to different paths, because each one says something different about what you already know.</p>
      </div>
      <div class="tryit__demo rv" style="--d:.1s">${demo()}</div>
    </section>

    <section class="is-isnt band" data-bg="cream" aria-labelledby="is-title">
      <h2 id="is-title" class="rv">What MindLens is, and isn’t</h2>
      <div class="is-isnt__grid">
        <div class="is-isnt__col is-isnt__col--is rv">
          <h3>MindLens is</h3>
          <ul>
            <li>A place to learn how mental health works, through everyday situations</li>
            <li>Personalized: what you already understand gets skipped</li>
            <li>Private: no accounts, and nothing you do leaves this device</li>
          </ul>
        </div>
        <div class="is-isnt__col is-isnt__col--isnt rv" style="--d:.1s">
          <h3>MindLens isn’t</h3>
          <ul>
            <li>A mental health test or a diagnosis</li>
            <li>Therapy, counseling or an AI therapist</li>
            <li>A way to get help in an emergency. <a href="#/resources">See support options</a>.</li>
          </ul>
        </div>
      </div>
    </section>`;
  }

  /* The closing band suggests one topic: one in progress, else one not started. */
  function finale(modules) {
    const ready = modules.filter((m) => m.available);
    const m = ready.length ? ui.pickModule(ready) : null;
    let title = 'Start with what you already know.';
    let lede = 'Two short situations to begin with, and no wrong answers. Your progress stays on this device.';
    let cta = `<a class="btn btn-primary btn-large" href="#/my-learning">Start learning</a>`;
    if (m) {
      const progress = ui.moduleProgress(m);
      const link = ui.moduleLink(m);
      if (progress === 'started') {
        title = `Pick up ${m.title}`;
        lede = 'Your place is saved on this device. Carry on from where you stopped.';
        cta = `<a class="btn btn-primary btn-large" href="${link.href}">Continue</a>`;
      } else if (progress === 'new') {
        title = `Start with ${m.title}`;
        lede = `About ${m.estimatedMinutes} minutes. ${m.description}`;
        cta = `<a class="btn btn-primary btn-large" href="${link.href}">Start this topic</a>`;
      }
    }
    return `<section class="finale band" data-bg="night" aria-labelledby="finale-title">
      <div class="finale__copy rv">
        <h2 id="finale-title">${esc(title)}</h2>
        <p class="band__lede">${esc(lede)}</p>
        <div class="finale__actions">
          ${cta}
          <a class="finale__link" href="#/modules">See all topics</a>
        </div>
      </div>
      <div class="finale__scene" aria-hidden="true">
        <span class="finale__line"></span>
        <div class="finale__sun"></div>
      </div>
    </section>`;
  }

  // ------------------------------------------------------------------ behavior

  /* Sticky steps: the step whose heading is nearest the line becomes active; the phone shows its screen. */
  function wireSteps(root, motion) {
    const section = root.querySelector('.how');
    const steps = Array.from(root.querySelectorAll('.how__step'));
    const screens = Array.from(root.querySelectorAll('.phone--how .phone__screen'));
    const narrow = window.matchMedia('(max-width: 860px)');
    let active = 0;
    motion.whileNear(section, () => {
      const line = window.innerHeight * (narrow.matches ? 0.72 : 0.5);
      let best = 0;
      let bestDist = Infinity;
      steps.forEach((step, i) => {
        const r = step.querySelector('h3').getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - line);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best === active) return;
      steps[active].classList.remove('is-active');
      screens[active].classList.remove('is-on');
      active = best;
      steps[active].classList.add('is-active');
      screens[active].classList.add('is-on');
    }, '0px');
  }

  /* Hero parallax: each [data-speed] element moves by scrollY × speed while the hero is in view. */
  function wireParallax(root, motion) {
    if (motion.reduced()) return;
    const hero = root.querySelector('.hero');
    const layers = Array.from(hero.querySelectorAll('[data-speed]')).map((el) => [el, parseFloat(el.dataset.speed) || 0]);
    motion.whileNear(hero, () => {
      const y = window.scrollY;
      layers.forEach(([el, speed]) => {
        el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      });
    }, '0px');
  }

  /* The breathing circle: scroll progress p (0–1) through the section sets its size. */
  function wireBreathe(root, motion) {
    if (motion.reduced()) return;
    const section = root.querySelector('.breathe');
    const circle = section.querySelector('.breathe__circle');
    const label = section.querySelector('.breathe__label');
    const hint = section.querySelector('[data-hint]');
    section.classList.add('is-live');
    hint.textContent = 'Scroll slowly. Breathe in as the circle grows, and out as it gets smaller.';
    let text = '';
    motion.whileNear(section, () => {
      const r = section.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? motion.clamp(-r.top / travel, 0, 1) : 0;
      circle.style.transform = `scale(${(0.5 + 0.5 * Math.sin(Math.PI * p)).toFixed(4)})`;
      const next = p < 0.03 ? 'Scroll to breathe in' : p < 0.5 ? 'Breathe in' : p < 0.97 ? 'Breathe out' : 'Ready when you are';
      if (next !== text) label.textContent = text = next;
    });
  }

  /* The closing sun rises as the last band scrolls in. */
  function wireSun(root, motion) {
    if (motion.reduced()) return;
    const band = root.querySelector('.finale');
    const sun = band.querySelector('.finale__sun');
    motion.whileNear(band, () => {
      const r = band.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = motion.clamp((vh - r.top) / Math.min(vh, r.height), 0, 1);
      sun.style.transform = `translate3d(0, ${(18 - 40 * p).toFixed(2)}%, 0)`;
    });
  }

  /* Topic carousel: a native scroller with buttons, arrow keys and a "1 of 6" counter. */
  function wireCarousel(root, motion) {
    const track = root.querySelector('[data-track]');
    const items = Array.from(track.children);
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const count = root.querySelector('[data-count]');
    let index = 0;
    let raf = 0;

    const fullyVisible = (el) => {
      const left = track.scrollLeft;
      return el.offsetLeft >= left - 2 && el.offsetLeft + el.offsetWidth <= left + track.clientWidth + 2;
    };

    const update = () => {
      raf = 0;
      let first = -1;
      items.forEach((item, i) => {
        const full = fullyVisible(item);
        item.classList.toggle('is-full', full);
        if (full && first < 0) first = i;
      });
      if (first < 0) {
        // Narrower than one card: count the card nearest the start.
        first = items.reduce((best, item, i) => (Math.abs(item.offsetLeft - track.scrollLeft) < Math.abs(items[best].offsetLeft - track.scrollLeft) ? i : best), 0);
      }
      if (first !== index || count.textContent === '') {
        index = first;
        count.textContent = `${index + 1} of ${items.length}`;
      }
      const max = track.scrollWidth - track.clientWidth;
      prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
      next.setAttribute('aria-disabled', String(track.scrollLeft >= max - 2));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const go = (i) => {
      const target = items[motion.clamp(i, 0, items.length - 1)];
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({ left: target.offsetLeft - pad, behavior: motion.reduced() ? 'auto' : 'smooth' });
    };

    motion.listen(track, 'scroll', schedule, { passive: true });
    motion.listen(window, 'resize', schedule, { passive: true });
    motion.add(() => raf && cancelAnimationFrame(raf));
    motion.listen(prev, 'click', () => prev.getAttribute('aria-disabled') !== 'true' && go(index - 1));
    motion.listen(next, 'click', () => next.getAttribute('aria-disabled') !== 'true' && go(index + 1));
    motion.listen(track, 'keydown', (e) => {
      if (e.target !== track) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(index - 1);
      }
    });
    update();
  }

  /* The page background follows the band at the middle of the screen. */
  function wireBands(root, motion) {
    const body = document.body;
    motion.observe(
      root.querySelectorAll('[data-bg]'),
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) body.dataset.bg = entry.target.dataset.bg;
        });
      },
      { rootMargin: '-46% 0px -50% 0px' }
    );
    motion.add(() => {
      // Leaving the home page: back to the default background at once, without a fade.
      body.style.transition = 'none';
      delete body.dataset.bg;
      void body.offsetWidth;
      body.style.transition = '';
    });
  }

  function wireDemo(root, motion) {
    const result = root.querySelector('.demo__result');
    root.querySelectorAll('input[name="demo"]').forEach((input) => {
      motion.listen(input, 'change', () => {
        root.querySelectorAll('.demo .choice').forEach((l) => l.classList.toggle('is-selected', l.querySelector('input').checked));
        const option = DEMO.options.find((o) => o.id === input.value);
        result.innerHTML = `<p class="demo__path">${G.icon('path', 20)}<span><strong>What would happen next.</strong> ${esc(option.path)}</span></p>`;
      });
    });
  }

  P.home = {
    title: () => 'Understand your mind, in your own way',

    render() {
      const modules = ML.content.modules();
      const ready = modules.filter((m) => m.available && m.estimatedMinutes);
      const mins = ready.map((m) => m.estimatedMinutes);
      const minutes = mins.length && Math.min(...mins) !== Math.max(...mins) ? `${Math.min(...mins)}–${Math.max(...mins)}` : String(mins[0] || 25);
      return `<div class="view home">
        ${hero()}
        ${why(minutes)}
        ${how(minutes)}
        ${breathe()}
        ${topics(modules)}
        ${tryAndIsnt()}
        ${finale(modules)}
      </div>`;
    },

    mount(root, ctx) {
      const motion = ctx.motion;
      wireDemo(root, motion);
      wireBands(root, motion);
      wireCarousel(root, motion);
      wireSteps(root, motion);
      wireParallax(root, motion);
      wireBreathe(root, motion);
      wireSun(root, motion);
    }
  };
})((globalThis.ML = globalThis.ML || {}));
