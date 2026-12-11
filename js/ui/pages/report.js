/*
 * Reflection (confidence after learning), the personal learning report and concept review.
 * The report describes learning only: no mental health scores, risk levels or clinical labels.
 */
(function (ML) {
  'use strict';

  const { esc } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const E = ML.engine;
  const P = (ML.pages = ML.pages || {});

  const INITIAL = {
    accurate: ['understanding', 'Accurate'],
    misconception: ['potential_misconception', 'A common misconception'],
    mixed: ['developing', 'Mixed answers'],
    unsure: ['insufficient', 'Not sure yet'],
    not_assessed: ['not_assessed', 'Not assessed']
  };

  const RESULT = {
    pos: ['understanding', 'Accurate'],
    partial: ['developing', 'Partly accurate'],
    mis: ['potential_misconception', 'Not yet accurate'],
    ins: ['insufficient', 'Not sure']
  };

  const cell = (pair) => `<span class="result">${G.glyph(pair[0], 16)}<span>${esc(pair[1])}</span></span>`;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  function evidenceNote(c) {
    if (c.status === 'transfer') return 'You used this idea accurately in a new situation, on your first try.';
    if (c.transfer1) {
      if (c.transfer2 === 'pos') return 'After a short refresher, you used this idea accurately in another new situation.';
      if (c.retry === 'pos') return 'You used this idea accurately when you tried another situation from this report.';
      return 'The new situations were tricky for this idea. Reviewing it is a good next step.';
    }
    if (c.status === 'understanding') return 'Your answers showed a clear understanding of this idea.';
    if (c.status === 'developing') return 'Your understanding of this idea is developing.';
    if (c.status === 'not_assessed') return 'This idea hasn’t been assessed yet.';
    return 'This idea is worth reviewing.';
  }

  // ------------------------------------------------------------------ reflect

  function reflectView(mod) {
    return `<div class="view flow" ${ui.tone(mod)}>
      ${ui.flowHeader(mod, 'report')}
      <section class="task">
        <header class="task__head">
          <h1 class="task__title" tabindex="-1" data-autofocus>Before you see your report</h1>
          <p class="task__lede">Two optional questions. Your answers appear in your report, next to what you showed in the activities.</p>
        </header>
        <form class="task__form" data-reflect>
          ${ui.confidence('confidence', 'How confident are you now in your understanding of this topic?')}
          ${ui.confidence('helpfulness', 'How helpful was this learning experience?', ui.HELPFUL)}
          <div class="task__actions"><button type="submit" class="btn btn-primary btn-large">See my report</button></div>
        </form>
      </section>
    </div>`;
  }

  // ------------------------------------------------------------------ report sections

  function explored(mod, r, state) {
    const m = r.metrics;
    const practiced = r.concepts.reduce((n, c) => n + c.practiceItems, 0);
    const transfers = r.concepts.reduce((n, c) => n + (c.transfer1 ? 1 : 0) + (c.transfer2 ? 1 : 0), 0);
    return `<section class="report-section" aria-labelledby="r-explored">
      <h2 id="r-explored">What you explored</h2>
      <dl class="facts">
        <div><dt>Key ideas</dt><dd>${r.total}</dd></div>
        <div><dt>Learning activities</dt><dd>${m.learningActivities}</dd></div>
        <div><dt>Practice situations</dt><dd>${practiced}</dd></div>
        <div><dt>New situations</dt><dd>${transfers}</dd></div>
        ${m.minutes ? `<div><dt>Time</dt><dd>${m.minutes} min</dd></div>` : ''}
      </dl>
      <ul class="explored-list">${r.concepts
        .map((c) => {
          const bits = [];
          if (c.thought) bits.push('thought through a situation');
          if (c.ideas) bits.push(`explored ${plural(c.ideas, 'idea', 'ideas')}`);
          if (c.mode === 'advanced') bits.push('skipped the basics');
          if (c.practiceItems) bits.push(`practiced with ${plural(c.practiceItems, 'situation', 'situations')}`);
          if (c.supportRounds) bits.push(`looked at it another way ${c.supportRounds === 1 ? 'once' : 'twice'}`);
          const text = bits.length ? bits.join(', ') : 'not explored yet';
          return `<li><strong>${esc(c.concept.title)}</strong><span>${esc(text.charAt(0).toUpperCase() + text.slice(1))}.</span></li>`;
        })
        .join('')}</ul>
      <p class="small">Learning activities count each idea, practice situation, refresher and new situation you worked through.${state.metrics.hints ? ` You used ${plural(state.metrics.hints, 'hint', 'hints')} along the way.` : ''}</p>
    </section>`;
  }

  function journey(mod, r, state) {
    const followUps = r.followUps.length;
    let checkIn = plural(r.checkInCount, 'situation', 'situations');
    if (followUps) checkIn += ` and ${plural(followUps, 'follow-up question', 'follow-up questions')}`;
    checkIn += '.';
    if (r.clarified) checkIn += ' You also told us more about how you saw a situation.';
    const units = state.path
      .map((u) => {
        const c = r.concepts.find((x) => x.id === u.concept);
        const mode = ui.MODE[u.mode];
        const steps = [];
        if (c.thought) steps.push('Thought it through');
        if (c.ideas) steps.push(`Explored ${plural(c.ideas, 'idea', 'ideas')}`);
        if (c.practiceItems) steps.push(`Practiced with ${plural(c.practiceItems, 'situation', 'situations')}`);
        if (c.supportRounds) steps.push(`Looked at it another way ${c.supportRounds === 1 ? 'once' : 'twice'}`);
        if (c.paused) steps.push('Paused to come back to later');
        return `<li class="journey__step">
          <span class="journey__marker" aria-hidden="true">${G.icon(mode.icon, 18)}</span>
          <div><h3>${esc(c.concept.title)} <span class="pill pill--mode">${esc(mode.name)}</span></h3>
          <p class="small">${esc(ui.BASIS[u.basis])}</p>
          ${steps.length ? `<ul class="journey__bits">${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</div>
        </li>`;
      })
      .join('');
    const t1 = r.metrics.firstAttemptTransfer;
    const t2 = r.metrics.transferAfterSupport;
    let transferText = `${t1.accurate} of ${t1.attempted} accurate on the first try.`;
    if (t2.attempted) transferText += ` After a refresher, ${t2.accurate} of ${t2.attempted} more.`;
    return `<section class="report-section" aria-labelledby="r-journey">
      <h2 id="r-journey">Your learning journey</h2>
      <p>Your path was built from your own answers, so it may look different from someone else’s.</p>
      <ol class="journey">
        <li class="journey__step"><span class="journey__marker" aria-hidden="true">${G.icon('chat', 18)}</span>
          <div><h3>Check-in</h3><p class="small">${esc(checkIn)}</p></div></li>
        ${units}
        <li class="journey__step"><span class="journey__marker" aria-hidden="true">${G.icon('globe', 18)}</span>
          <div><h3>New situations</h3><p class="small">${esc(transferText)}</p></div></li>
      </ol>
    </section>`;
  }

  function development(r) {
    return `<section class="report-section" aria-labelledby="r-dev">
      <h2 id="r-dev">Knowledge development</h2>
      <ul class="development">${r.concepts
        .map(
          (c) => `<li class="development__row">
            <h3>${esc(c.concept.title)}</h3>
            ${ui.statusTag(c.status, c.label)}
            <p class="small">${esc(evidenceNote(c))}</p>
          </li>`
        )
        .join('')}</ul>
      <details class="legend">
        <summary>What do these mean?</summary>
        <ul>${['transfer', 'understanding', 'developing', 'needs_learning', 'potential_misconception', 'insufficient', 'not_assessed']
          .map((s) => `<li>${ui.statusTag(s, s === 'needs_learning' ? 'Needs further review' : null)}<span>${esc(LEGEND[s])}</span></li>`)
          .join('')}</ul>
        <p class="small">Finishing the pages doesn’t count as mastering an idea. Only using it accurately in a new situation, on your first try, shows as Demonstrated transfer.</p>
      </details>
    </section>`;
  }

  const LEGEND = {
    transfer: 'You used the idea accurately in a new situation on your first try.',
    understanding: 'Your answers showed the idea clearly, in practice or after a refresher.',
    developing: 'You’re getting there: answers were partly accurate, or needed hints or a second try.',
    needs_learning: 'The idea is still tricky. It’s a good one to review.',
    potential_misconception: 'One answer suggested a common misconception that hasn’t been confirmed.',
    insufficient: 'There isn’t enough information yet, for example after “I’m not sure”.',
    not_assessed: 'No question has asked about this idea yet. This isn’t a score of zero.'
  };

  function initialFinal(r) {
    const both = r.concepts.filter((c) => c.beforeLearning !== 'not_assessed' && c.transfer1);
    const before = both.filter((c) => c.beforeLearning === 'accurate').length;
    const after = both.filter((c) => c.transfer1 === 'pos').length;
    const summary = both.length
      ? `Of the ${plural(both.length, 'idea', 'ideas')} assessed both before learning and in new situations, ${before} ${before === 1 ? 'was' : 'were'} accurate before learning and ${after} on the first try in new situations.`
      : 'No idea was assessed both before learning and in new situations, so there’s nothing to compare yet.';
    return `<section class="report-section" aria-labelledby="r-compare">
      <h2 id="r-compare">Initial vs. final understanding</h2>
      <p>${esc(summary)}</p>
      <div class="table-wrap"><table class="data-table">
        <caption class="sr-only">Your answers about each idea in the check-in and in new situations</caption>
        <thead><tr><th scope="col">Key idea</th><th scope="col">Before learning</th><th scope="col">New situation, first try</th><th scope="col">After a refresher</th></tr></thead>
        <tbody>${r.concepts
          .map((c) => {
            const t2 = c.transfer2 ? cell(RESULT[c.transfer2]) : c.transfer1 === 'pos' ? '<span class="result result--none">Not needed</span>' : cell(INITIAL.not_assessed);
            return `<tr>
              <th scope="row">${esc(c.concept.title)}</th>
              <td data-label="Before learning">${cell(INITIAL[c.beforeLearning])}</td>
              <td data-label="New situation, first try">${c.transfer1 ? cell(RESULT[c.transfer1]) : cell(INITIAL.not_assessed)}</td>
              <td data-label="After a refresher">${t2}</td>
            </tr>`;
          })
          .join('')}</tbody>
      </table></div>
      <p class="small">“Before learning” covers the check-in and any follow-up questions. Both points asked about the same ideas, in different situations. “Not assessed” means no question covered the idea at that point, and it isn’t counted as zero.</p>
    </section>`;
  }

  function perceived(r) {
    const before = r.confidence.before;
    const after = r.confidence.after;
    const label = (v) => (v != null ? ui.CONFIDENCE[v] : 'Not answered');
    const t1 = r.metrics.firstAttemptTransfer;
    const t2 = r.metrics.transferAfterSupport;
    return `<section class="report-section" aria-labelledby="r-perceived">
      <h2 id="r-perceived">Perceived vs. demonstrated knowledge</h2>
      <div class="side-by-side">
        <div class="side">
          <h3>How confident you felt</h3>
          <dl class="pairs">
            <div><dt>Before learning</dt><dd>${scale(before)}<span>${esc(label(before))}</span></dd></div>
            <div><dt>After learning</dt><dd>${scale(after)}<span>${esc(label(after))}</span></dd></div>
          </dl>
        </div>
        <div class="side">
          <h3>What you showed in new situations</h3>
          <dl class="pairs">
            <div><dt>First try</dt><dd><span>${t1.attempted ? `${t1.accurate} of ${plural(t1.attempted, 'idea', 'ideas')} accurate` : 'Not assessed'}</span></dd></div>
            <div><dt>After a refresher</dt><dd><span>${t2.attempted ? `${t2.accurate} of ${plural(t2.attempted, 'idea', 'ideas')} accurate` : 'No refresher needed'}</span></dd></div>
          </dl>
        </div>
      </div>
      <p class="small">Feeling confident and showing understanding are different things, and both are worth noticing. Confidence isn’t a measure of what you know, and neither of these is a grade.</p>
    </section>`;
  }

  function scale(value) {
    return `<span class="mini-scale" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<span class="${value != null && i <= value ? 'is-on' : ''}"></span>`).join('')}</span>`;
  }

  function nextSteps(mod, r) {
    const order = { needs_learning: 0, potential_misconception: 1, insufficient: 2, not_assessed: 3, developing: 4, understanding: 5, transfer: 6 };
    const concepts = r.concepts.slice().sort((a, b) => order[a.status] - order[b.status]);
    // Suggest a module that's in progress, then one not started yet.
    const all = ML.content.modules();
    const others = all.filter((m) => m.id !== mod.id && m.available);
    const started = (m) => {
      const st = ML.store.moduleState(m.id);
      return !!(st && st.startedAt);
    };
    const inProgress = others.find((m) => started(m) && ML.store.moduleState(m.id).stage !== 'report');
    const other = inProgress || others.find((m) => !started(m)) || null;
    const soon = all.filter((m) => !m.available).length;
    const otherText = inProgress
      ? `Pick up ${esc(other.title)} where you left off.`
      : other
        ? `${esc(other.title)} is ready to explore.`
        : soon
          ? 'More modules are being written. See what they’ll cover.'
          : 'You’ve explored every module. You can go back to any of them.';
    return `<section class="report-section" aria-labelledby="r-next">
      <h2 id="r-next">Next steps</h2>
      <div class="next-grid">
        <div class="next-card">
          <h3>${G.icon('book', 20)}<span>Review a concept</span></h3>
          <ul class="link-list">${concepts
            .map((c) => `<li><a href="#/m/${mod.id}/review/${encodeURIComponent(c.id)}">${esc(c.concept.title)}</a>${['needs_learning', 'potential_misconception', 'insufficient'].indexOf(c.status) >= 0 ? ' <span class="pill">Suggested</span>' : ''}</li>`)
            .join('')}</ul>
        </div>
        <div class="next-card">
          <h3>${G.icon('refresh', 20)}<span>Try another scenario</span></h3>
          <p>Practice with a situation you haven’t answered yet.</p>
          <a class="btn btn-secondary" href="${ui.route(mod, 'scenario')}">Try another scenario</a>
        </div>
        <div class="next-card">
          <h3>${G.icon('path', 20)}<span>Explore another module</span></h3>
          <p>${otherText}</p>
          <a class="btn btn-secondary" href="${other ? ui.route(other) : '#/modules'}">Explore another module</a>
        </div>
        <div class="next-card">
          <h3>${G.icon('check-circle', 20)}<span>Return to dashboard</span></h3>
          <p>See all your modules and progress.</p>
          <a class="btn btn-secondary" href="#/my-learning">Return to dashboard</a>
        </div>
      </div>
    </section>`;
  }

  function notesSection(mod) {
    const prefix = mod.id + ':';
    const notes = Array.from(ML.notes.entries()).filter(([k, v]) => k.indexOf(prefix) === 0 && v.trim());
    if (!notes.length) return '';
    return `<section class="report-section report-section--notes" aria-labelledby="r-notes">
      <h2 id="r-notes">Your notes from this session</h2>
      <p class="small">${G.icon('lock', 14)} These are only in this browser tab. They disappear when you close or refresh the page, and they aren’t in your downloaded record.</p>
      <ul class="notes">${notes
        .map(([k, v]) => {
          const q = E.question(mod, k.slice(prefix.length));
          return `<li>${q ? `<p class="notes__q">${esc(q.prompt)}</p>` : ''}<p class="notes__a">${esc(v)}</p></li>`;
        })
        .join('')}</ul>
    </section>`;
  }

  function reportView(mod, state) {
    const r = E.report(state, mod);
    const date = state.completedAt ? new Date(state.completedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
    return `<div class="view flow report" ${ui.tone(mod)}>
      ${ui.flowHeader(mod, 'report')}
      <header class="report-head">
        <div>
          <h1 tabindex="-1" data-autofocus>Your learning report</h1>
          ${date ? `<p class="small">Completed ${esc(date)}</p>` : ''}
        </div>
        <div class="report-head__actions">
          <button type="button" class="btn btn-secondary btn-small" data-download>${G.icon('download', 16)}<span>Download my learning record</span></button>
          <button type="button" class="btn btn-quiet btn-small" data-print>${G.icon('print', 16)}<span>Print or save as PDF</span></button>
        </div>
      </header>
      <p class="notice">${G.icon('shield', 18)}<span>This report shows your learning in this module. It isn’t a mental health score, a diagnosis or a judgment about you.</span></p>
      ${development(r)}
      ${initialFinal(r)}
      ${perceived(r)}
      ${journey(mod, r, state)}
      ${explored(mod, r, state)}
      ${nextSteps(mod, r)}
      ${notesSection(mod)}
      <section class="report-section report-section--record" aria-labelledby="r-record">
        <h2 id="r-record">About your record</h2>
        <p>Your learning record is saved only in this browser. The download contains your choices and results, without anything you wrote. You can clear it any time from <a href="#/my-learning">My learning</a>.</p>
        <button type="button" class="btn btn-quiet" data-restart>Start this module again</button>
      </section>
    </div>`;
  }

  function download(mod, state) {
    const data = JSON.stringify(E.exportData(state, mod), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindlens-${mod.id}-learning-record.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  P.report = {
    title: (ctx) => (ctx.state.stage === 'reflect' ? 'Before your report' : 'Your learning report') + ' – ' + ctx.mod.title,

    render(ctx) {
      return ctx.state.stage === 'reflect' ? reflectView(ctx.mod) : reportView(ctx.mod, ctx.state);
    },

    mount(root, ctx) {
      const { mod } = ctx;
      const form = root.querySelector('form[data-reflect]');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const pick = (name) => {
            const el = form.querySelector(`input[name="${name}"]:checked`);
            return el ? Number(el.value) : null;
          };
          ctx.act((s) => E.reflect(s, mod, { confidence: pick('confidence'), helpfulness: pick('helpfulness') }));
        });
      }
      const dl = root.querySelector('[data-download]');
      if (dl) dl.addEventListener('click', () => download(mod, ML.store.moduleState(mod.id)));
      const pr = root.querySelector('[data-print]');
      if (pr) pr.addEventListener('click', () => window.print());
      const restart = root.querySelector('[data-restart]');
      if (restart) {
        restart.addEventListener('click', () => {
          // eslint-disable-next-line no-alert
          if (!window.confirm('Start this module again? Your progress and report for this module will be cleared.')) return;
          ML.store.resetModule(mod.id);
          ctx.go(ui.route(mod));
        });
      }
    }
  };

  // ------------------------------------------------------------------ concept review

  P.review = {
    title: (ctx) => 'Review: ' + ctx.concept.title + ' – ' + ctx.mod.title,

    render(ctx) {
      const { mod, state, concept: c } = ctx;
      const lesson = (mod.lessons || {})[c.id] || {};
      const status = E.conceptStatus(state, c.id);
      const rec = (state.transfer && state.transfer.records[c.id]) || null;
      return `<div class="view flow" ${ui.tone(mod)}>
        ${ui.flowHeader(mod, 'report')}
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${ui.route(mod, 'report')}">Your learning report</a><span aria-hidden="true">/</span><span aria-current="page">Review</span></nav>
        <header class="task__head">
          <h1 class="task__title" tabindex="-1" data-autofocus>${esc(c.title)}</h1>
          ${ui.statusTag(status, E.statusLabel(status, !!(rec && rec.t1)))}
          <p class="task__lede">${esc(c.summary)}</p>
        </header>
        <div class="review-cards">${(lesson.cards || [])
          .map((card) => `<section class="idea idea--flat"><h2 class="idea__title">${esc(card.title)}</h2>${ui.lessonCard(card)}</section>`)
          .join('')}
          ${(lesson.support || [])
            .map(
              (s) => `<section class="idea idea--flat idea--support">
                <p class="idea__count">${G.icon('refresh', 16)}<span>Another way to look at it</span></p>
                <h2 class="idea__title">${esc(s.title)}</h2>${ui.supportContent(s, 'review-' + s.id)}
              </section>`
            )
            .join('')}
        </div>
        <div class="task__actions">
          <button type="button" class="btn btn-primary" data-try>Try a new situation about this idea</button>
          <a class="btn btn-secondary" href="${ui.route(mod, 'report')}">Back to my report</a>
        </div>
        <p class="form-message" role="status" data-try-message></p>
      </div>`;
    },

    mount(root, ctx) {
      const { mod, concept: c } = ctx;
      root.querySelector('[data-try]').addEventListener('click', () => {
        const state = ML.store.ensureModule(mod);
        if (E.startRetry(state, mod, c.id)) {
          ML.store.save();
          ctx.go(ui.route(mod, 'scenario'));
        } else {
          root.querySelector('[data-try-message]').textContent = 'You’ve answered every situation about this idea. Try another scenario from your report, or another module.';
        }
      });
    }
  };
})((globalThis.ML = globalThis.ML || {}));
