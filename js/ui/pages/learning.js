/*
 * The learning flow: check-in and follow-ups, interactive lessons, guided practice,
 * the transfer test and "try another scenario". Each page shows one task at a time and
 * hands every answer to the engine.
 */
(function (ML) {
  'use strict';

  const { esc, byId } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const E = ML.engine;
  const P = (ML.pages = ML.pages || {});

  function taskHead(title, lede, count, focus) {
    return `<header class="task__head">
      ${count ? `<p class="task__count">${esc(count)}</p>` : ''}
      <h1 class="task__title" tabindex="-1"${focus === false ? '' : ' data-autofocus'}>${esc(title)}</h1>
      ${lede ? `<p class="task__lede">${esc(lede)}</p>` : ''}
    </header>`;
  }

  function view(mod, stepperKey, inner) {
    return `<div class="view flow" ${ui.tone(mod)}>${ui.flowHeader(mod, stepperKey)}${inner}</div>`;
  }

  function wireAnswer(root, ctx, q) {
    ui.wireForm(root.querySelector('form.task__form'), q, (res) => ctx.act((s) => E.answer(s, ctx.mod, res)));
  }

  function wireNext(root, ctx) {
    root.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => ctx.act((s) => E.next(s, ctx.mod))));
    root.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => ctx.act((s) => E.back(s, ctx.mod))));
  }

  const noteKey = (mod, q) => mod.id + ':' + q.id;

  // ------------------------------------------------------------------ check-in, clarify, follow-up

  P.assess = {
    title: (ctx) => (ctx.task.type === 'followup' || ctx.task.from === 'followup' ? 'Follow-up' : 'Check-in') + ' – ' + ctx.mod.title,

    render(ctx) {
      const { mod, task } = ctx;
      let head;
      let form;
      if (task.type === 'clarify') {
        head = taskHead('Tell us a bit more', 'Pick any statements that are close to what you think, or choose “None of these”. There are no wrong answers here.');
        form = ui.questionForm(Object.assign({}, task.question, { scenario: task.parent.scenario }), { submit: 'Continue' });
      } else if (task.type === 'pre') {
        const lede =
          task.index === 0
            ? 'Read each situation and pick the answer closest to what you think. This isn’t a test: there are no grades, and “I’m not sure” is always a fine answer.'
            : 'Here’s the second situation.';
        head = taskHead('What do you already know?', lede, `Scenario ${task.index + 1} of ${task.total}`);
        form = ui.questionForm(task.question, { notes: true, notesKey: noteKey(mod, task.question), confidence: true });
      } else {
        head = taskHead('A little more about your thinking', 'Here’s another situation. Your answer helps MindLens decide what to explore with you.', `Follow-up ${task.index + 1}`);
        form = ui.questionForm(task.question, { notes: true, notesKey: noteKey(mod, task.question), confidence: true });
      }
      return view(mod, 'check-in', `<section class="task">${head}${form}</section>`);
    },

    mount(root, ctx) {
      wireAnswer(root, ctx, ctx.task.question);
    }
  };

  // ------------------------------------------------------------------ lesson: challenge, ideas, support

  function bridge(task) {
    const choiceId = task.unit.challengeChoice;
    if (!choiceId || task.cardIndex !== 0 || !task.lesson.challenge) return '';
    const choice = byId(task.lesson.challenge.options, choiceId);
    if (!choice || !choice.bridge) return '';
    return `<div class="bridge">
      ${G.icon('chat', 20)}
      <div><p class="bridge__label">You chose: “${esc(choice.text)}”</p><p>${esc(choice.bridge)}</p></div>
    </div>`;
  }

  function ideaView(task) {
    const total = task.cards.length;
    const i = task.cardIndex;
    const last = i === total - 1;
    const intro =
      task.unit.mode === 'explore' && i === 0 ? `<p class="explore-intro">${G.icon('book', 18)}<span>Let’s build this idea step by step.</span></p>` : '';
    return `<section class="idea">
      ${bridge(task)}${intro}
      <p class="idea__count">Idea ${i + 1} of ${total}</p>
      <h2 class="idea__title" tabindex="-1" data-autofocus>${esc(task.card.title)}</h2>
      ${ui.lessonCard(task.card)}
      <div class="idea__nav">
        ${i > 0 ? '<button type="button" class="btn btn-quiet" data-back>Back</button>' : '<span></span>'}
        <span class="dots" aria-hidden="true">${task.cards.map((c, j) => `<span class="${j === i ? 'is-current' : j < i ? 'is-done' : ''}"></span>`).join('')}</span>
        <button type="button" class="btn btn-primary" data-next>${last ? 'Start practicing' : 'Next idea'}</button>
      </div>
    </section>`;
  }

  function supportView(task) {
    return `<section class="idea idea--support">
      <p class="idea__count">${G.icon('refresh', 16)}<span>Another way to look at it</span></p>
      <h2 class="idea__title" tabindex="-1" data-autofocus>${esc(task.support.title)}</h2>
      ${ui.supportContent(task.support)}
      <div class="idea__nav"><span></span><button type="button" class="btn btn-primary" data-next>Try a new situation</button></div>
    </section>`;
  }

  P.lesson = {
    title: (ctx) => ctx.task.concept.title + ' – ' + ctx.mod.title,

    render(ctx) {
      const { mod, task } = ctx;
      if (task.type === 'challenge') {
        const c = task.challenge;
        const body = `<section class="task">
          <p class="stage-intro">${G.icon('lightbulb', 20)}<span>${esc(c.intro)}</span></p>
          ${ui.questionForm(c, { submit: 'See what’s going on' })}
        </section>`;
        return view(mod, 'learn', ui.unitHead(task, 'challenge', true) + body);
      }
      if (task.type === 'reconstruct') return view(mod, 'learn', ui.unitHead(task, 'reconstruct', false) + ideaView(task));
      return view(mod, 'learn', ui.unitHead(task, 'practice', false) + supportView(task));
    },

    mount(root, ctx) {
      if (ctx.task.type === 'challenge') wireAnswer(root, ctx, ctx.task.challenge);
      wireNext(root, ctx);
    }
  };

  // ------------------------------------------------------------------ practice

  function practiceView(task) {
    const q = task.question;
    const retry = task.attempt > 1;
    const scaffold = retry && q.scaffold ? `<div class="scaffold">${G.icon('lightbulb', 20)}<p>${esc(q.scaffold)}</p></div>` : '';
    return `<section class="task">
      ${ui.supportMeter(task.level)}
      <h2 class="task__title task__title--small" tabindex="-1" data-autofocus>${retry ? 'Try it once more' : 'Your turn'}</h2>
      ${ui.questionForm(q, { before: scaffold, hints: !retry, level: task.level, unsure: true, submit: 'Check my answer', prefix: 'try' + task.attempt })}
    </section>`;
  }

  const PRACTICE_FEEDBACK = {
    complete: ['good', 'That works', 'Finish this part'],
    'level-up': ['good', 'That works', 'Next situation'],
    retry: ['think', 'Let’s think it through', 'Try again'],
    support: ['revisit', 'Let’s look at this from another angle', 'Continue'],
    pause: ['revisit', 'Here’s another way to see it', 'Continue']
  };

  function practiceFeedback(task) {
    const p = task.pending;
    const q = task.question;
    const [tone, baseTitle, button] = PRACTICE_FEEDBACK[p.next];
    const title = p.result === 'pos' && p.attempt > 1 ? 'You worked it out' : baseTitle;
    let body = '';
    if (p.next === 'retry') {
      body += p.result === 'partial' ? `<p>${esc(q.partialFeedback || 'You’re on the right track, but something is missing or doesn’t quite fit.')}</p>` : '<p>That’s okay. Here’s something to help you think it through.</p>';
      if (q.scaffold) body += `<p class="scaffold-text">${esc(q.scaffold)}</p>`;
    } else if (p.result === 'pos') {
      body += ui.answerReview(q, p);
      if (q.explanation) body += `<p class="why"><strong>Why this makes sense.</strong> ${esc(q.explanation)}</p>`;
    } else {
      const targeted = ui.feedbackText(q, p);
      if (targeted) body += `<p>${esc(targeted)}</p>`;
      body += ui.answerReview(q, p);
      if (q.explanation) body += `<p class="why"><strong>Why the reasonable answer works.</strong> ${esc(q.explanation)}</p>`;
      body +=
        p.next === 'support'
          ? '<p class="next-note">Next, you’ll look at the idea through a different situation.</p>'
          : '<p class="next-note">Some ideas take a few tries. You’ve worked hard on this one, so we’ll pause it here.</p>';
    }
    return `<section class="task">${ui.feedback(tone, title, body)}
      <div class="task__actions"><button type="button" class="btn btn-primary" data-next>${button}</button></div>
    </section>`;
  }

  function pauseView() {
    const body = `<p>Some ideas take more than one try, and that’s a normal part of learning. We’ve noted this one as something to come back to, and you’ll find it in your learning report.</p>
      <p>You can keep going with your path or take a break. Your progress is saved on this device.</p>`;
    return `<section class="task">${ui.feedback('info', 'Let’s pause on this idea for now', body)}
      <div class="task__actions">
        <button type="button" class="btn btn-primary" data-next>Keep going</button>
        <a class="btn btn-secondary" href="#/my-learning">Take a break</a>
      </div>
    </section>`;
  }

  P.practice = {
    title: (ctx) => 'Practice: ' + ctx.task.concept.title + ' – ' + ctx.mod.title,

    render(ctx) {
      const { mod, task } = ctx;
      let body;
      if (task.type === 'practice') body = practiceView(task);
      else if (task.type === 'practice-feedback') body = practiceFeedback(task);
      else body = pauseView(task);
      return view(mod, 'learn', ui.unitHead(task, 'practice', false) + body);
    },

    mount(root, ctx) {
      if (ctx.task.type === 'practice') wireAnswer(root, ctx, ctx.task.question);
      wireNext(root, ctx);
    }
  };

  // ------------------------------------------------------------------ transfer test

  function transferFeedback(task) {
    const p = task.pending;
    const q = task.question;
    let tone;
    let title;
    let button;
    let next;
    if (p.result === 'pos') {
      tone = 'good';
      title = p.attempt > 1 ? 'You applied it this time' : 'You applied it';
      button = 'Continue';
      next = '';
    } else if (p.next === 'support') {
      tone = 'revisit';
      title = 'Not quite yet';
      button = 'See a short refresher';
      next = '<p class="next-note">Next: a short refresher, then one more new situation.</p>';
    } else {
      tone = 'info';
      title = 'Let’s note this one for review';
      button = 'Continue';
      next = '<p class="next-note">This idea will show as one to review in your report, where you can revisit it whenever you like.</p>';
    }
    let body = '';
    if (p.result !== 'pos') {
      const targeted = ui.feedbackText(q, p);
      if (targeted) body += `<p>${esc(targeted)}</p>`;
    }
    body += ui.answerReview(q, p);
    if (q.explanation) body += `<p class="why"><strong>${p.result === 'pos' ? 'Why this makes sense.' : 'Why the reasonable answer works.'}</strong> ${esc(q.explanation)}</p>`;
    body += next;
    return `<section class="task">${ui.feedback(tone, title, body)}
      <div class="task__actions"><button type="button" class="btn btn-primary" data-next>${button}</button></div>
    </section>`;
  }

  P.transfer = {
    title: (ctx) => 'New situations – ' + ctx.mod.title,

    render(ctx) {
      const { mod, task } = ctx;
      let body = '';
      if (task.type === 'transfer-intro') {
        body = `<section class="task task--intro">
          <span class="intro-mark" aria-hidden="true">${G.icon('globe', 30)}</span>
          ${taskHead('New situations', `Now use what you’ve learned in ${task.total} situations you haven’t seen before.`)}
          <ul class="rules">
            <li>${G.icon('lightbulb', 18)}<span>There are no hints this time.</span></li>
            <li>${G.icon('book', 18)}<span>Your first answer to each situation is recorded in your learning report.</span></li>
            <li>${G.icon('refresh', 18)}<span>If one is tricky, you’ll get a short refresher and one more new situation.</span></li>
          </ul>
          ${ui.supportMeter(4)}
          <div class="task__actions"><button type="button" class="btn btn-primary btn-large" data-next>Begin</button></div>
        </section>`;
      } else if (task.type === 'transfer') {
        const count = `Situation ${task.index + 1} of ${task.total}${task.attempt > 1 ? ', second try' : ''}`;
        body = `<section class="task">
          ${taskHead(task.attempt > 1 ? 'One more new situation' : 'Apply what you know', null, count)}
          ${ui.questionForm(task.question, { notes: true, notesKey: noteKey(mod, task.question), notesLabel: 'Explain your thinking', unsure: true, submit: 'Submit my answer' })}
        </section>`;
      } else if (task.type === 'transfer-feedback') {
        body = transferFeedback(task);
      } else if (task.type === 'transfer-support') {
        body = `<section class="idea idea--support">
          <p class="idea__count">${G.icon('refresh', 16)}<span>A short refresher: ${esc(task.concept.title)}</span></p>
          <h1 class="idea__title" tabindex="-1" data-autofocus>${esc(task.support.title)}</h1>
          ${ui.supportContent(task.support, 'transfer-' + task.support.id)}
          <div class="idea__nav"><span></span><button type="button" class="btn btn-primary" data-next>Try a new situation</button></div>
        </section>`;
      }
      return view(mod, 'apply', body);
    },

    mount(root, ctx) {
      if (ctx.task.type === 'transfer') wireAnswer(root, ctx, ctx.task.question);
      wireNext(root, ctx);
    }
  };

  // ------------------------------------------------------------------ try another scenario

  P.scenario = {
    title: (ctx) => 'Another situation – ' + ctx.mod.title,

    render(ctx) {
      const { mod, task } = ctx;
      let body;
      if (task.type === 'retry') {
        body = `<section class="task">
          ${taskHead('Try another situation', 'One you haven’t seen before. No hints, and you’ll see an explanation after you answer.', task.concept.title)}
          ${ui.questionForm(task.question, { notes: true, notesKey: noteKey(mod, task.question), notesLabel: 'Explain your thinking', unsure: true, submit: 'Submit my answer' })}
        </section>`;
      } else if (task.type === 'retry-feedback') {
        const p = task.pending;
        const q = task.question;
        let inner = '';
        if (p.result !== 'pos') {
          const targeted = ui.feedbackText(q, p);
          if (targeted) inner += `<p>${esc(targeted)}</p>`;
        }
        inner += ui.answerReview(q, p);
        if (q.explanation) inner += `<p class="why"><strong>${p.result === 'pos' ? 'Why this makes sense.' : 'Why the reasonable answer works.'}</strong> ${esc(q.explanation)}</p>`;
        body = `<section class="task">${ui.feedback(p.result === 'pos' ? 'good' : 'revisit', p.result === 'pos' ? 'You applied it' : 'Not quite yet', inner)}
          <div class="task__actions"><button type="button" class="btn btn-primary" data-next>Back to my report</button></div>
        </section>`;
      } else {
        body = `<section class="task">
          ${taskHead('Try another situation', 'MindLens picks an idea that could use more practice and a situation you haven’t answered yet. No hints, and you’ll see an explanation after you answer.')}
          <div class="task__actions">
            <button type="button" class="btn btn-primary" data-start-retry>Start</button>
            <a class="btn btn-secondary" href="${ui.route(mod, 'report')}">Back to my report</a>
          </div>
          <p class="form-message" role="status" data-retry-message></p>
        </section>`;
      }
      return view(mod, 'report', body);
    },

    mount(root, ctx) {
      if (ctx.task.type === 'retry') wireAnswer(root, ctx, ctx.task.question);
      wireNext(root, ctx);
      const start = root.querySelector('[data-start-retry]');
      if (start) {
        start.addEventListener('click', () => {
          const state = ML.store.ensureModule(ctx.mod);
          if (E.startRetry(state, ctx.mod)) {
            ML.store.save();
            ctx.rerender();
          } else {
            root.querySelector('[data-retry-message]').textContent = 'You’ve answered every situation in this module. Try reviewing a concept from your report.';
          }
        });
      }
    }
  };
})((globalThis.ML = globalThis.ML || {}));
