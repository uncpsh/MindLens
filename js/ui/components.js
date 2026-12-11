/*
 * Shared interface components. Each returns an HTML string; behaviour is attached by
 * the page that uses it (see wireForm) or by the app-wide handlers in app.js.
 */
(function (ML) {
  'use strict';

  const { esc, byId } = ML.util;
  const G = ML.graphics;
  const ui = (ML.ui = ML.ui || {});

  ui.safeId = (value) => String(value).replace(/[^a-zA-Z0-9_-]/g, '-');

  /* A module's color comes from its tone (see DESIGN.md); CSS maps data-tone to --tint and --tint-deep. */
  ui.TONES = ['peach', 'butter', 'sky', 'mint', 'rose', 'sand'];
  ui.tone = (mod) => `data-tone="${mod && ui.TONES.indexOf(mod.tone) >= 0 ? mod.tone : 'sand'}"`;

  ui.route = (mod, route) => (!route || route === 'overview' ? `#/m/${mod.id}` : `#/m/${mod.id}/${route}`);

  ui.CONFIDENCE = { 1: 'Very unsure', 2: 'Somewhat unsure', 3: 'Somewhat confident', 4: 'Very confident' };
  ui.HELPFUL = { 1: 'Not really', 2: 'A little', 3: 'Quite helpful', 4: 'Very helpful' };

  ui.MODE = {
    full: { name: 'Look closer', steps: 'Think, understand, then practice with guidance', icon: 'eye' },
    light: { name: 'Strengthen', steps: 'Compare situations, the key ideas, then practice', icon: 'refresh' },
    explore: { name: 'Explore together', steps: 'Build the idea step by step, then practice with guidance', icon: 'book' },
    advanced: { name: 'Go deeper', steps: 'Skip the basics: one more complex situation', icon: 'spark' }
  };

  ui.BASIS = {
    needs_learning: 'A couple of your answers pointed to the same idea, so we’ll explore it closely.',
    potential_misconception: 'One of your answers suggested this idea is worth a closer look.',
    developing: 'Your answers pointed in different directions, so we’ll compare a few situations.',
    understanding: 'Your answers showed a clear understanding of this idea.',
    insufficient: 'We don’t have enough information about this idea yet, so we’ll build it up from the start.',
    not_assessed: 'The check-in didn’t cover this idea, so we’ll explore it from the start.'
  };

  // ------------------------------------------------------------------ layout pieces

  ui.stepper = function (active) {
    const steps = [
      ['check-in', 'Check-in'],
      ['path', 'Your path'],
      ['learn', 'Learn and practice'],
      ['apply', 'New situations'],
      ['report', 'Report']
    ];
    const current = steps.findIndex((s) => s[0] === active);
    return `<ol class="stepper" aria-label="Module progress">${steps
      .map((s, i) => {
        const state = i < current ? 'is-done' : i === current ? 'is-current' : '';
        return `<li class="stepper__item ${state}"${i === current ? ' aria-current="step"' : ''}>
          <span class="stepper__dot" aria-hidden="true">${i < current ? G.icon('check', 12) : ''}</span>
          <span class="stepper__label">${s[1]}${i < current ? '<span class="sr-only"> (done)</span>' : ''}</span>
        </li>`;
      })
      .join('')}</ol>
      <p class="stepper__compact" aria-hidden="true">Step ${current + 1} of ${steps.length}: ${steps[current][1]}</p>`;
  };

  ui.flowHeader = function (mod, active) {
    return `<div class="flow-head">
      <a class="flow-head__module" href="${ui.route(mod)}">${G.icon(mod.icon, 20)}<span>${esc(mod.title)}</span></a>
      ${ui.stepper(active)}
    </div>`;
  };

  ui.unitHead = function (task, active, focus) {
    const names = { challenge: 'Think', reconstruct: 'Understand', practice: 'Practice' };
    const stages = task.unit.stages;
    const current = stages.indexOf(active);
    return `<header class="unit-head">
      <p class="unit-head__count">Part ${task.unitIndex + 1} of ${task.units} <span class="unit-head__mode">${esc(ui.MODE[task.unit.mode].name)}</span></p>
      <h1 class="unit-head__title" tabindex="-1"${focus ? ' data-autofocus' : ''}>${esc(task.concept.title)}</h1>
      ${
        stages.length > 1
          ? `<ol class="unit-stages" aria-label="Steps in this part">${stages
              .map((s, i) => {
                const state = i < current ? 'is-done' : i === current ? 'is-current' : '';
                return `<li class="${state}"${i === current ? ' aria-current="step"' : ''}>${names[s]}</li>`;
              })
              .join('')}</ol>`
          : ''
      }
    </header>`;
  };

  ui.statusTag = function (status, label) {
    return `<span class="status status--${esc(status)}">${G.glyph(status, 18)}<span>${esc(label || ML.engine.STATUS_LABELS[status])}</span></span>`;
  };

  ui.progressBar = function (pct, label) {
    return `<div class="progress">
      <div class="progress__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(label || 'Progress')}">
        <span class="progress__fill" style="width:${pct}%"></span>
      </div>
      <span class="progress__label">${esc(label || pct + '%')}</span>
    </div>`;
  };

  // ------------------------------------------------------------------ scenarios

  ui.characterCards = function (people, prefix) {
    return `<div class="cast-cards">${people
      .map((p, i) => {
        const id = `${prefix}-cast-${i}`;
        const cue = p.quote ? `What ${esc(p.name)} is thinking` : `About ${esc(p.name)}`;
        return `<div class="cast-card">
          <button type="button" class="cast-card__toggle" aria-expanded="false" aria-controls="${id}" data-toggle>
            ${G.initial(p.name)}
            <span class="cast-card__text">
              <strong>${esc(p.name)}</strong>
              ${p.feels ? `<span class="cast-card__feels">${esc(p.feels)}</span>` : ''}
              <span class="cast-card__cue">${cue}</span>
            </span>
          </button>
          <div class="cast-card__detail" id="${id}" hidden>
            ${p.quote ? `<blockquote class="story">“${esc(p.detail)}”</blockquote>` : `<p class="story">${esc(p.detail)}</p>`}
          </div>
        </div>`;
      })
      .join('')}</div>`;
  };

  ui.scenario = function (sc, prefix) {
    if (!sc) return '';
    if (sc.compare) {
      return `<div class="scenario scenario--compare">
        ${sc.intro ? `<p class="story scenario__intro">${esc(sc.intro)}</p>` : ''}
        <div class="compare">${sc.compare
          .map(
            (p) => `<figure class="person">
              <figcaption class="person__head">${G.initial(p.name)}<strong class="person__name">${esc(p.name)}</strong></figcaption>
              <p class="story">${esc(p.text)}</p>
            </figure>`
          )
          .join('')}</div>
      </div>`;
    }
    const people = sc.characters || [];
    const interactive = people.some((p) => p.detail);
    if (interactive) {
      return `<div class="scenario">
        ${sc.text ? `<p class="story">${esc(sc.text)}</p>` : ''}
        ${ui.characterCards(people, prefix || 'sc')}
      </div>`;
    }
    return `<div class="scenario">
      ${sc.text ? `<p class="story">${esc(sc.text)}</p>` : ''}
    </div>`;
  };

  // ------------------------------------------------------------------ questions

  ui.choices = function (q, prefix) {
    const type = q.type || 'single';
    const base = ui.safeId((prefix || '') + q.id);
    if (type === 'match') {
      return `<fieldset class="match">
        <legend class="prompt">${esc(q.prompt)}</legend>
        <div class="match__list">${q.items
          .map((item) => {
            const id = `${base}-${ui.safeId(item.id)}`;
            return `<div class="match__row">
              <label class="match__item" for="${id}">${esc(item.text)}</label>
              <select class="match__select" id="${id}" name="match-${esc(item.id)}">
                <option value="">Choose a match</option>
                ${q.targets.map((t) => `<option value="${esc(t.id)}">${esc(t.label)}</option>`).join('')}
              </select>
            </div>`;
          })
          .join('')}</div>
      </fieldset>`;
    }
    const multi = type === 'multi' || type === 'statements';
    const options = type === 'statements' ? q.statements : q.options;
    return `<fieldset class="choices">
      <legend class="prompt">${esc(q.prompt)}${multi ? '<span class="prompt__help">Choose all that apply.</span>' : ''}</legend>
      <div class="choices__list">${options
        .map((o) => {
          const id = `${base}-${ui.safeId(o.id)}`;
          const aside = o.unsure || o.clarify || o.none ? ' choice--aside' : '';
          return `<label class="choice${aside}" for="${id}">
            <input type="${multi ? 'checkbox' : 'radio'}" id="${id}" name="answer" value="${esc(o.id)}"${o.none ? ' data-none' : ''}${o.unsure || o.clarify ? ' data-no-confidence' : ''}>
            <span class="choice__mark" aria-hidden="true"></span>
            <span class="choice__text">${esc(o.text)}</span>
          </label>`;
        })
        .join('')}</div>
    </fieldset>`;
  };

  ui.hintBlock = function (q, level) {
    const allowance = level >= 3 ? 0 : level === 2 ? 1 : 2;
    const hints = (q.hints || []).slice(0, allowance);
    if (!hints.length) return '';
    return `<div class="hints">
      <ol class="hints__list">${hints.map((h, i) => `<li class="hint" data-hint="${i}" hidden>${G.icon('lightbulb', 18)}<span>${esc(h)}</span></li>`).join('')}</ol>
      <button type="button" class="btn btn-quiet btn-small" data-show-hint>${G.icon('lightbulb', 16)}<span>Show a hint</span></button>
    </div>`;
  };

  ui.confidence = function (name, legend, scale) {
    const labels = scale || ui.CONFIDENCE;
    return `<fieldset class="scale">
      <legend>${esc(legend)} <span class="optional">Optional</span></legend>
      <div class="scale__options">${Object.keys(labels)
        .map(
          (v) => `<label class="scale__option">
            <input type="radio" name="${esc(name)}" value="${v}">
            <span>${esc(labels[v])}</span>
          </label>`
        )
        .join('')}</div>
    </fieldset>`;
  };

  ui.ownWords = function (key, label) {
    const value = ML.notes.get(key) || '';
    const id = 'note-' + ui.safeId(key);
    return `<details class="own-words"${value ? ' open' : ''}>
      <summary>${esc(label)} <span class="optional">Optional</span></summary>
      <label class="sr-only" for="${id}">${esc(label)}</label>
      <textarea id="${id}" data-note="${esc(key)}" rows="3" placeholder="Write as much or as little as you like.">${esc(value)}</textarea>
      <p class="own-words__note">${G.icon('lock', 14)}<span>Only you can see this. It isn’t saved, scored or used to choose your path.</span></p>
    </details>`;
  };

  /* One question with everything it needs, as a form. */
  ui.questionForm = function (q, opts) {
    const o = opts || {};
    const type = q.type || 'single';
    const showUnsure = o.unsure && type !== 'single' && type !== 'statements';
    return `<form class="task__form" novalidate>
      ${o.before || ''}
      ${ui.scenario(q.scenario, ui.safeId(q.id))}
      ${ui.choices(q, o.prefix)}
      ${o.hints ? ui.hintBlock(q, o.level) : ''}
      ${o.notes ? ui.ownWords(o.notesKey || q.id, o.notesLabel || 'What made you choose this answer?') : ''}
      ${o.confidence ? ui.confidence('confidence', 'How sure are you about your answer?') : ''}
      <p class="form-message" data-form-message role="alert"></p>
      <div class="task__actions">
        <button type="submit" class="btn btn-primary">${esc(o.submit || 'Continue')}</button>
        ${showUnsure ? '<button type="button" class="btn btn-quiet" data-unsure>I’m not sure</button>' : ''}
      </div>
    </form>`;
  };

  ui.readResponse = function (form, q) {
    const type = q.type || 'single';
    if (type === 'match') {
      const matches = {};
      q.items.forEach((item) => {
        const el = form.querySelector(`select[name="match-${CSS.escape(item.id)}"]`);
        if (el && el.value) matches[item.id] = el.value;
      });
      return { matches, complete: Object.keys(matches).length === q.items.length };
    }
    const selected = Array.from(form.querySelectorAll('input[name="answer"]:checked')).map((i) => i.value);
    return { selected, complete: selected.length > 0 };
  };

  /* Selection styling, "None of these" exclusivity, hints, validation and submission. */
  ui.wireForm = function (form, q, onSubmit) {
    if (!form) return;
    const message = form.querySelector('[data-form-message]');
    const confidenceInput = form.querySelector('input[name="confidence"]');
    const confidenceSet = confidenceInput ? confidenceInput.closest('fieldset') : null;
    const sync = () => {
      form.querySelectorAll('.choice').forEach((label) => {
        const input = label.querySelector('input');
        label.classList.toggle('is-selected', !!(input && input.checked));
      });
      // "How sure are you?" doesn't fit "I'm not sure" or "I see it differently", so it steps aside.
      if (confidenceSet) {
        const skip = !!form.querySelector('input[name="answer"][data-no-confidence]:checked');
        confidenceSet.hidden = skip;
        if (skip) confidenceSet.querySelectorAll('input').forEach((i) => (i.checked = false));
      }
    };
    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === 'answer' && t.type === 'checkbox' && t.checked) {
        if (t.hasAttribute('data-none')) {
          form.querySelectorAll('input[name="answer"]').forEach((i) => {
            if (i !== t) i.checked = false;
          });
        } else {
          const none = form.querySelector('input[data-none]');
          if (none) none.checked = false;
        }
      }
      sync();
      if (message) message.textContent = '';
    });
    sync();

    const extras = (more) => {
      const conf = form.querySelector('input[name="confidence"]:checked');
      return Object.assign(
        {
          confidence: conf ? Number(conf.value) : null,
          hintsUsed: form.querySelectorAll('[data-hint]:not([hidden])').length
        },
        more
      );
    };

    let sent = false;
    const send = (res) => {
      if (sent) return;
      sent = true;
      onSubmit(res);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = ui.readResponse(form, q);
      if (!r.complete) {
        if (message) message.textContent = (q.type || 'single') === 'match' ? 'Choose a match for every item to continue.' : 'Choose an answer to continue.';
        return;
      }
      send(extras({ selected: r.selected, matches: r.matches }));
    });

    const unsure = form.querySelector('[data-unsure]');
    if (unsure) unsure.addEventListener('click', () => send(extras({ unsure: true })));

    const hintButton = form.querySelector('[data-show-hint]');
    if (hintButton) {
      hintButton.addEventListener('click', () => {
        const nextHint = form.querySelector('[data-hint][hidden]');
        if (nextHint) {
          nextHint.hidden = false;
          nextHint.setAttribute('tabindex', '-1');
          nextHint.focus();
        }
        if (!form.querySelector('[data-hint][hidden]')) hintButton.hidden = true;
        else hintButton.querySelector('span').textContent = 'Show another hint';
      });
    }
  };

  // ------------------------------------------------------------------ feedback

  ui.feedback = function (tone, title, body) {
    const icons = { good: 'check-circle', revisit: 'refresh', think: 'lightbulb', info: 'pause' };
    return `<div class="feedback feedback--${tone}">
      <span class="feedback__icon">${G.icon(icons[tone] || 'info', 24)}</span>
      <div class="feedback__body">
        <h2 class="feedback__title" tabindex="-1" data-autofocus>${esc(title)}</h2>
        ${body || ''}
      </div>
    </div>`;
  };

  /* The targeted explanation for a submitted answer (Stage 4: adaptive feedback). */
  ui.feedbackText = function (q, p) {
    if (p.result === 'pos') return q.explanation || '';
    if (p.unsure || p.result === 'ins') return '';
    const type = q.type || 'single';
    if (type === 'single') {
      const o = byId(q.options, (p.selected || [])[0]);
      return (o && o.feedback) || '';
    }
    if (type === 'multi') {
      const chosen = q.options.filter((o) => !o.correct && (p.selected || []).indexOf(o.id) >= 0 && o.feedback);
      return chosen.length ? chosen[0].feedback : q.partialFeedback || '';
    }
    return q.partialFeedback || '';
  };

  /* Shows the student's answer next to a reasonable one, marked with words, not only color. */
  ui.answerReview = function (q, p) {
    const type = q.type || 'single';
    if (p.unsure) return '<p class="review-note">You chose “I’m not sure”. That’s useful to know, and it helps MindLens adjust.</p>';
    if (type === 'match') {
      const label = (id) => (q.targets.find((t) => t.id === id) || {}).label || 'No match';
      return `<ul class="review">${q.items
        .map((item) => {
          const chosen = (p.matches || {})[item.id];
          const fits = chosen === item.answer;
          return `<li class="review__row ${fits ? 'is-fit' : 'is-off'}">
            <span class="review__item">${esc(item.text)}</span>
            <span class="review__line"><span class="review__tag${fits ? ' review__tag--fit' : ''}">${fits ? G.icon('check', 14) + 'Your match fits' : 'Your match'}</span>${esc(label(chosen))}</span>
            ${fits ? '' : `<span class="review__line"><span class="review__tag review__tag--fit">${G.icon('check', 14)}A better fit</span>${esc(label(item.answer))}</span>`}
          </li>`;
        })
        .join('')}</ul>`;
    }
    const selected = new Set(p.selected || []);
    const rows = q.options
      .filter((o) => !o.unsure && !o.clarify)
      .map((o) => {
        const chosen = selected.has(o.id);
        const fits = !!o.correct;
        if (!chosen && !fits) return '';
        let tags = '';
        if (type === 'multi') {
          if (chosen && fits) tags = `<span class="review__tag review__tag--fit">${G.icon('check', 14)}You chose this, and it fits</span>`;
          else if (chosen) tags = '<span class="review__tag">You chose this, but it doesn’t fit</span>';
          else tags = `<span class="review__tag review__tag--fit">${G.icon('check', 14)}This also fits</span>`;
        } else {
          if (chosen) tags += `<span class="review__tag">Your answer</span>`;
          if (fits) tags += `<span class="review__tag review__tag--fit">${G.icon('check', 14)}A reasonable answer</span>`;
        }
        return `<li class="review__row ${fits ? 'is-fit' : 'is-off'}"><span class="review__tags">${tags}</span><span>${esc(o.text)}</span></li>`;
      })
      .join('');
    return `<ul class="review">${rows}</ul>`;
  };

  ui.supportMeter = function (level) {
    const info = {
      1: ['Guided', 'Hints are here if you want them.'],
      2: ['Some support', 'One hint is available.'],
      3: ['On your own', 'A more complex situation, without hints.'],
      4: ['Independent', 'A new situation. No hints, and your first answer is recorded.']
    }[level];
    const bars = 4 - level;
    return `<div class="support-meter">
      <span class="support-meter__bars" aria-hidden="true">${[0, 1, 2].map((i) => `<span class="${i < bars ? 'is-on' : ''}"></span>`).join('')}</span>
      <span><strong>Support: ${info[0]}.</strong> ${info[1]}</span>
    </div>`;
  };

  // ------------------------------------------------------------------ lesson content

  ui.lessonCard = function (card) {
    let inner = '';
    if (card.body) inner += `<p class="idea__body">${esc(card.body)}</p>`;
    switch (card.kind) {
      case 'factors':
        inner += `<div class="factors">${card.factors
          .map(
            (f, i) => `<details class="factor"${i === 0 ? ' open' : ''}>
              <summary><span class="factor__label">${esc(f.label)}</span></summary>
              <p>${esc(f.text)}</p>
            </details>`
          )
          .join('')}</div>`;
        break;
      case 'compare-table':
        inner += `<div class="table-wrap"><table class="compare-table">
          <thead><tr><td></td>${card.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
          <tbody>${card.rows
            .map((r) => `<tr><th scope="row">${esc(r.label)}</th>${r.values.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`)
            .join('')}</tbody>
        </table></div>`;
        if (card.takeaway) inner += `<p class="takeaway">${esc(card.takeaway)}</p>`;
        break;
      case 'reframe':
        inner += `<div class="reframe">
          <div class="reframe__side reframe__side--common">
            <p class="reframe__label">${G.glyph('potential_misconception', 20)}<span>A common idea</span></p>
            <p class="reframe__text">“${esc(card.common)}”</p>
          </div>
          <div class="reframe__side reframe__side--better">
            <p class="reframe__label">${G.glyph('transfer', 20)}<span>A more accurate idea</span></p>
            <p class="reframe__text">${esc(card.better)}</p>
          </div>
        </div>`;
        if (card.also) inner += `<p class="idea__aside">${esc(card.also)}</p>`;
        break;
      case 'summary':
        inner += `<ul class="key-ideas">${card.points.map((p) => `<li>${G.icon('check', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>`;
        if (card.extra) {
          inner += `<div class="extra">
            <h3>${esc(card.extra.title)}</h3>
            ${card.extra.points.length > 1 ? `<ul>${card.extra.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : `<p>${esc(card.extra.points[0])}</p>`}
            ${card.extra.note ? `<p class="extra__note">${esc(card.extra.note)}</p>` : ''}
          </div>`;
        }
        break;
      default:
        if (card.points) inner += `<ul class="idea__points">${card.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
    }
    if (card.aside && card.kind !== 'reframe') inner += `<p class="idea__aside">${G.icon('info', 18)}<span>${esc(card.aside)}</span></p>`;
    return inner;
  };

  ui.reveal = function (id, question, answer, label) {
    const show = label || 'Show an answer';
    const hide = show.replace(/^Show (an?|the) /, 'Hide the ');
    return `<div class="reveal">
      <p class="reveal__question">${esc(question)}</p>
      <button type="button" class="btn btn-quiet btn-small" aria-expanded="false" aria-controls="${id}" data-toggle data-alt-label="${esc(hide)}">${esc(show)}</button>
      <p class="reveal__answer" id="${id}" hidden>${esc(answer)}</p>
    </div>`;
  };

  ui.supportContent = function (support, prefix) {
    const p = ui.safeId(prefix || support.id);
    let html = support.intro ? `<p class="idea__body">${esc(support.intro)}</p>` : '';
    switch (support.kind) {
      case 'analogy':
        html += `<p class="story story--large">${esc(support.body)}</p>`;
        if (support.check) html += ui.reveal(`${p}-check`, support.check.question, support.check.answer, 'Show an example');
        break;
      case 'walkthrough':
        html += ui.scenario(support.scenario, p);
        html += `<ol class="walkthrough">${support.steps
          .map((s, i) => `<li>${ui.reveal(`${p}-step-${i}`, s.question, s.answer, 'Show an answer')}</li>`)
          .join('')}</ol>`;
        if (support.takeaway) html += `<p class="takeaway">${esc(support.takeaway)}</p>`;
        break;
      case 'timeline':
        html += `<div class="timelines">${support.timelines
          .map(
            (t) => `<div class="timeline">
              <h3 class="timeline__label">${esc(t.label)}</h3>
              <ol>${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
            </div>`
          )
          .join('')}</div>`;
        if (support.takeaway) html += `<p class="takeaway">${esc(support.takeaway)}</p>`;
        break;
      case 'recap':
        if (support.body) html += `<p class="story story--large">${esc(support.body)}</p>`;
        (support.cards || []).forEach((card) => {
          html += `<section class="recap-card"><h3>${esc(card.title)}</h3>${ui.lessonCard(card)}</section>`;
        });
        break;
      default:
        if (support.body) html += `<p>${esc(support.body)}</p>`;
    }
    return html;
  };

  // ------------------------------------------------------------------ misc

  ui.notice = function (text, iconName) {
    return `<p class="notice">${G.icon(iconName || 'shield', 18)}<span>${esc(text)}</span></p>`;
  };
})((globalThis.ML = globalThis.ML || {}));
