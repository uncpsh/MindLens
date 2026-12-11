/*
 * MindLens engine and content tests.
 * Run with:  node tests/run-tests.js
 *
 * Simulates different students answering in different ways and checks that the
 * adaptive engine builds the expected follow-ups, learning paths, feedback branches,
 * transfer results and report data. No browser needed.
 */
'use strict';

const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
['js/core/util.js', 'js/core/registry.js', 'js/core/engine.js', 'js/core/validate.js', 'content/catalog.js', 'content/modules/stress.js', 'content/resources.js'].forEach(
  (file) => require(path.join(root, file))
);

const ML = globalThis.ML;
const E = ML.engine;
const mod = ML.content.module('stress');

// ------------------------------------------------------------------ helpers

function newStudent(confidence) {
  const s = E.createState(mod);
  E.start(s, mod, { confidence: confidence == null ? 2 : confidence });
  return s;
}

function answer(s, selected, extra) {
  E.answer(s, mod, Object.assign({ selected: Array.isArray(selected) ? selected : [selected] }, extra || {}));
}

function task(s) {
  return E.task(s, mod);
}

function modes(s) {
  return s.path.map((u) => u.concept + ':' + u.mode);
}

/* The accurate response for any practice / transfer question. */
function accurate(q) {
  const type = q.type || 'single';
  if (type === 'match') {
    const matches = {};
    q.items.forEach((it) => (matches[it.id] = it.answer));
    return { matches };
  }
  return { selected: q.options.filter((o) => o.correct).map((o) => o.id) };
}

/* An inaccurate response that shows a misconception when the question has one. */
function inaccurate(q) {
  const type = q.type || 'single';
  if (type === 'match') {
    const matches = {};
    q.items.forEach((it) => (matches[it.id] = q.targets.find((t) => t.id !== it.answer).id));
    return { matches };
  }
  const wrong = q.options.find((o) => o.misconception) || q.options.find((o) => o.inaccurate) || q.options.find((o) => !o.correct && !o.unsure);
  return { selected: [wrong.id] };
}

/* Answers every remaining learning step with a policy until the transfer test begins. */
function completeLearning(s, policy) {
  let guard = 0;
  while (s.stage === 'path' || s.stage === 'learn') {
    if (++guard > 300) throw new Error('Learning did not finish');
    const t = task(s);
    if (t.type === 'path') E.next(s, mod);
    else if (t.type === 'challenge') answer(s, t.challenge.options[0].id);
    else if (t.type === 'reconstruct' || t.type === 'support' || t.type === 'practice-feedback' || t.type === 'unit-pause') E.next(s, mod);
    else if (t.type === 'practice') E.answer(s, mod, policy(t.question, t));
    else throw new Error('Unexpected learning step ' + t.type);
  }
}

function completeTransfer(s, policy) {
  let guard = 0;
  while (s.stage === 'transfer') {
    if (++guard > 100) throw new Error('Transfer did not finish');
    const t = task(s);
    if (t.type === 'transfer') E.answer(s, mod, policy(t.question, t));
    else E.next(s, mod);
  }
}

// ------------------------------------------------------------------ content

test('stress module content passes validation', () => {
  const result = ML.validate.module(mod);
  if (result.warnings.length) console.log('  Content warnings:\n   - ' + result.warnings.join('\n   - '));
  assert.deepEqual(result.errors, []);
});

test('content meets the brief’s minimum amounts', () => {
  assert.ok(mod.concepts.length >= 3);
  assert.ok(mod.misconceptions.length >= 3);
  assert.ok(mod.preAssessment.length >= 2);
  assert.ok(mod.followUps.length >= 3);
  assert.ok(mod.practice.length >= 6);
  assert.ok(mod.transfer.length >= 6);
  mod.concepts.forEach((c) => assert.ok(mod.transfer.filter((t) => t.concept === c.id).length >= 2, c.id + ' needs two transfer situations'));
});

test('concepts are taught in prerequisite order', () => {
  assert.deepEqual(
    E.orderedConcepts(mod).map((c) => c.id),
    ['C01-1', 'C01-3', 'C01-2']
  );
});

// ------------------------------------------------------------------ the brief’s example students (section 16)

test('Student A: "stress is harmful" is confirmed, then targeted learning', () => {
  const s = newStudent();
  answer(s, 'A', { confidence: 4 });
  answer(s, 'B');
  let t = task(s);
  assert.equal(t.type, 'followup');
  assert.equal(t.question.id, 'S-FU-1A', 'confirms the possible misconception first');
  assert.equal(t.reason, 'confirm');
  answer(s, 'a'); // misconception again
  t = task(s);
  assert.equal(t.question.concept, 'C01-2', 'then checks the concept the check-in did not cover');
  assert.equal(t.reason, 'probe');
  answer(s, 'a'); // accurate
  assert.equal(s.stage, 'path');
  assert.equal(E.conceptStatus(s, 'C01-1'), 'needs_learning');
  assert.deepEqual(modes(s), ['C01-1:full', 'C01-3:advanced', 'C01-2:advanced']);
});

test('Student B: "nervousness means a disorder" leads to the stress-vs-condition path', () => {
  const s = newStudent();
  answer(s, 'B');
  answer(s, 'B');
  let t = task(s);
  assert.equal(t.question.id, 'S-FU-2A');
  assert.equal(t.reason, 'confirm');
  answer(s, 'b'); // M01-B again
  t = task(s);
  assert.equal(t.question.concept, 'C01-1');
  answer(s, 'b'); // accurate
  assert.deepEqual(modes(s), ['C01-1:advanced', 'C01-3:advanced', 'C01-2:full']);
});

test('Student C: accurate answers skip the basics, and the uncovered concept is checked', () => {
  const s = newStudent();
  answer(s, 'D');
  answer(s, 'B');
  const t = task(s);
  assert.equal(t.type, 'followup');
  assert.equal(t.question.concept, 'C01-2');
  assert.equal(t.reason, 'probe');
  answer(s, 'a');
  assert.equal(s.followUp.asked.length, 1);
  assert.deepEqual(modes(s), ['C01-1:advanced', 'C01-3:advanced', 'C01-2:advanced']);
  E.next(s, mod);
  const first = task(s);
  assert.equal(first.type, 'practice', 'no explanation cards for an advanced unit');
  assert.equal(first.question.level, 3);
});

test('Same module, different students, different paths', () => {
  const paths = [
    ['A', 'B', 'a', 'a'],
    ['B', 'B', 'b', 'b'],
    ['D', 'B', 'a']
  ].map((answers) => {
    const s = newStudent();
    answers.forEach((a) => answer(s, a));
    return modes(s).join(' ');
  });
  assert.equal(new Set(paths).size, 3);
});

// ------------------------------------------------------------------ routing rules (section 10.4)

test('Case D: several misconceptions are combined and ordered by prerequisites', () => {
  const s = newStudent();
  answer(s, 'A', { confidence: 2 });
  answer(s, 'A', { confidence: 4 });
  let t = task(s);
  assert.equal(t.question.concept, 'C01-3', 'the more confident answer is checked first');
  answer(s, 'a');
  t = task(s);
  assert.equal(t.question.concept, 'C01-1');
  answer(s, 'a');
  t = task(s);
  assert.equal(t.question.concept, 'C01-2');
  answer(s, 'b');
  assert.equal(s.stage, 'path', 'stops at the follow-up limit');
  assert.equal(s.followUp.asked.length, 3);
  assert.deepEqual(modes(s), ['C01-1:full', 'C01-3:full', 'C01-2:full']);
  assert.equal(E.conceptStatus(s, 'C01-2'), 'potential_misconception', 'a single signal stays "potential"');
});

test('Case E: uncertain answers get follow-ups spread across concepts, then exploration', () => {
  const s = newStudent();
  answer(s, 'F');
  answer(s, 'E');
  const asked = [];
  while (s.stage === 'followup') {
    const t = task(s);
    asked.push(t.question.concept);
    answer(s, 'e');
  }
  assert.deepEqual(asked, ['C01-1', 'C01-3', 'C01-2']);
  assert.deepEqual(modes(s), ['C01-1:explore', 'C01-3:explore', 'C01-2:explore']);
  assert.equal(E.conceptStatus(s, 'C01-1'), 'insufficient');
});

test('Case B: conflicting answers trigger a follow-up before deciding', () => {
  const s = newStudent();
  answer(s, 'E'); // different interpretation
  let t = task(s);
  assert.equal(t.type, 'clarify');
  assert.equal(t.question.type, 'statements');
  answer(s, ['s1', 's3']); // one misconception and one accurate statement
  answer(s, 'B');
  t = task(s);
  assert.equal(t.question.concept, 'C01-1');
  assert.equal(t.reason, 'resolve');
  answer(s, 'b');
  while (s.stage === 'followup') answer(s, 'a');
  assert.equal(s.path.find((u) => u.concept === 'C01-1').mode, 'light');
});

test('"None of these" is recorded as insufficient evidence, not a misconception', () => {
  const s = newStudent();
  answer(s, 'E');
  answer(s, ['none']);
  const ev = s.evidence.filter((e) => e.concept === 'C01-1');
  assert.equal(ev.length, 1);
  assert.equal(ev[0].kind, 'ins');
});

test('"I see it differently" on a follow-up opens concept-level statements', () => {
  const s = newStudent();
  answer(s, 'A');
  answer(s, 'B');
  answer(s, 'd'); // follow-up: different interpretation
  const t = task(s);
  assert.equal(t.type, 'clarify');
  assert.equal(t.route, 'follow-up');
  assert.ok(t.question.statements.length >= 3);
  answer(s, ['s2']);
  assert.equal(E.diagnosticStatus(s, 'C01-1'), 'needs_learning');
});

test('Case F: a concept the check-in never covered is not marked as understood', () => {
  const s = newStudent();
  s.followUp.asked = [{ qid: 'x1', concept: 'C01-1' }, { qid: 'x2', concept: 'C01-1' }, { qid: 'x3', concept: 'C01-1' }]; // no follow-ups left
  answer(s, 'D');
  answer(s, 'B');
  assert.equal(s.stage, 'path');
  assert.equal(E.conceptStatus(s, 'C01-2'), 'not_assessed');
  assert.equal(s.path.find((u) => u.concept === 'C01-2').mode, 'explore');
});

// ------------------------------------------------------------------ teaching, practice and fading support

test('full unit: think, then a bridge from the student’s answer, then ideas, then practice', () => {
  const s = newStudent();
  ['A', 'B', 'a', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod);
  let t = task(s);
  assert.equal(t.type, 'challenge');
  answer(s, 'c');
  t = task(s);
  assert.equal(t.type, 'reconstruct');
  assert.equal(t.cardIndex, 0);
  assert.equal(s.path[0].challengeChoice, 'c');
  const cards = t.cards.length;
  for (let i = 0; i < cards; i++) E.next(s, mod);
  t = task(s);
  assert.equal(t.type, 'practice');
  assert.equal(t.question.level, 1, 'full units start with high support');
});

test('light units show only the core ideas', () => {
  const unit = { concept: 'C01-1', mode: 'light' };
  const core = E.lessonCards(mod, unit);
  assert.ok(core.length < mod.lessons['C01-1'].cards.length);
  assert.ok(core.every((c) => c.core));
});

test('support fades: accurate answers move up a level and finish the unit', () => {
  const s = newStudent();
  ['A', 'B', 'a', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod);
  answer(s, 'b');
  while (task(s).type === 'reconstruct') E.next(s, mod);
  let t = task(s);
  E.answer(s, mod, accurate(t.question));
  assert.equal(s.pending.next, 'level-up');
  E.next(s, mod);
  t = task(s);
  assert.equal(t.question.level, 2);
  E.answer(s, mod, accurate(t.question));
  assert.equal(s.pending.next, 'complete');
  E.next(s, mod);
  assert.equal(s.unitIndex, 1);
  assert.equal(s.path[0].done, true);
});

test('unsure on a first try gives scaffolding and one more try at the same item', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod);
  let t = task(s);
  const item = t.question.id;
  E.answer(s, mod, { unsure: true });
  assert.equal(s.pending.next, 'retry');
  E.next(s, mod);
  t = task(s);
  assert.equal(t.type, 'practice');
  assert.equal(t.question.id, item);
  assert.equal(t.attempt, 2);
});

test('misconceptions in practice lead to re-teaching in new situations, at most twice, then a pause', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod); // advanced unit for C01-1, starts at level 3
  const seen = [];
  const supports = [];
  let guard = 0;
  while (s.unitIndex === 0) {
    if (++guard > 30) throw new Error('loop');
    const t = task(s);
    if (t.type === 'practice') {
      assert.ok(seen.indexOf(t.question.id) < 0, 'never repeats a practice item after re-teaching');
      seen.push(t.question.id);
      E.answer(s, mod, inaccurate(t.question));
    } else if (t.type === 'support') {
      supports.push(t.support.id);
      E.next(s, mod);
    } else if (t.type === 'unit-pause') {
      E.next(s, mod);
    } else E.next(s, mod);
  }
  assert.deepEqual(supports, ['C01-1-S1', 'C01-1-S2'], 'two different supports');
  assert.equal(seen.length, 3);
  assert.equal(s.path[0].outcome, 'needs_learning');
  assert.equal(E.conceptStatus(s, 'C01-1'), 'needs_learning');
});

test('an advanced student who struggles gets support and an easier item', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod);
  let t = task(s);
  assert.equal(t.question.level, 3);
  E.answer(s, mod, inaccurate(t.question));
  E.next(s, mod);
  assert.equal(task(s).type, 'support');
  E.next(s, mod);
  t = task(s);
  assert.equal(t.question.level, 2);
  E.answer(s, mod, accurate(t.question));
  assert.equal(s.pending.next, 'complete');
});

test('hints are counted, and a hinted answer counts as developing rather than demonstrated', () => {
  const s = newStudent();
  ['A', 'B', 'a', 'a'].forEach((a) => answer(s, a));
  E.next(s, mod);
  answer(s, 'b');
  while (task(s).type === 'reconstruct') E.next(s, mod);
  const t = task(s);
  E.answer(s, mod, Object.assign(accurate(t.question), { hintsUsed: 2 }));
  assert.equal(s.metrics.hints, 2);
  assert.equal(E.conceptStatus(s, 'C01-1'), 'developing');
});

// ------------------------------------------------------------------ transfer test (section 14)

test('finishing every page never marks a concept as mastered', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  completeLearning(s, accurate);
  assert.equal(s.stage, 'transfer');
  mod.concepts.forEach((c) => assert.notEqual(E.conceptStatus(s, c.id), 'transfer'));
});

test('transfer: first attempts, support after a miss, a new second situation, separate records', () => {
  const s = newStudent();
  ['A', 'B', 'a', 'a'].forEach((a) => answer(s, a));
  completeLearning(s, accurate);
  assert.equal(task(s).type, 'transfer-intro');
  E.next(s, mod);

  // C01-1: wrong first, then support, then a different accurate second attempt.
  let t = task(s);
  assert.equal(t.question.concept, 'C01-1');
  assert.equal(t.attempt, 1);
  const first = t.question.id;
  E.answer(s, mod, inaccurate(t.question));
  assert.equal(s.pending.next, 'support');
  E.next(s, mod);
  assert.equal(task(s).type, 'transfer-support');
  E.next(s, mod);
  t = task(s);
  assert.equal(t.attempt, 2);
  assert.notEqual(t.question.id, first, 'the second situation is new');
  E.answer(s, mod, accurate(t.question));
  E.next(s, mod);

  // C01-3: accurate first time.
  t = task(s);
  assert.equal(t.question.concept, 'C01-3');
  E.answer(s, mod, accurate(t.question));
  assert.equal(s.pending.next, 'next');
  E.next(s, mod);

  // C01-2: wrong twice.
  t = task(s);
  E.answer(s, mod, inaccurate(t.question));
  E.next(s, mod);
  E.next(s, mod);
  t = task(s);
  E.answer(s, mod, inaccurate(t.question));
  E.next(s, mod);

  assert.equal(s.stage, 'reflect');
  const rec = s.transfer.records;
  assert.equal(rec['C01-1'].t1.result, 'mis');
  assert.equal(rec['C01-1'].t2.result, 'pos');
  assert.equal(rec['C01-3'].t1.result, 'pos');
  assert.equal(rec['C01-3'].t2, undefined);
  assert.equal(E.conceptStatus(s, 'C01-1'), 'understanding');
  assert.equal(E.conceptStatus(s, 'C01-3'), 'transfer');
  assert.equal(E.conceptStatus(s, 'C01-2'), 'needs_learning');
  assert.equal(E.statusLabel('needs_learning', true), 'Needs further review');
});

test('transfer support uses a support activity the student has not seen yet', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  let used = false;
  completeLearning(s, (q) => {
    if (!used && q.concept === 'C01-1') {
      used = true;
      return inaccurate(q);
    }
    return accurate(q);
  });
  E.next(s, mod);
  const t = task(s);
  E.answer(s, mod, inaccurate(t.question));
  E.next(s, mod);
  const support = task(s);
  assert.equal(support.type, 'transfer-support');
  assert.equal(support.support.id, 'C01-1-S2');
});

// ------------------------------------------------------------------ report (section 15)

test('report compares only what was assessed and shows "Not assessed" otherwise', () => {
  const s = newStudent(1);
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  completeLearning(s, accurate);
  completeTransfer(s, accurate);
  E.reflect(s, mod, { confidence: 3, helpfulness: 4 });
  assert.equal(s.stage, 'report');
  const r = E.report(s, mod);
  const byId = Object.fromEntries(r.concepts.map((c) => [c.id, c]));
  assert.equal(byId['C01-1'].initial, 'accurate');
  assert.equal(byId['C01-3'].initial, 'accurate');
  assert.equal(byId['C01-2'].initial, 'not_assessed', 'only probed in a follow-up, so not part of the check-in measure');
  assert.equal(byId['C01-2'].beforeLearning, 'accurate', 'the report’s "before learning" view includes follow-ups');
  assert.equal(r.metrics.initialAccuracy.assessed, 2, 'the research measure counts check-in scenarios only');
  assert.equal(r.firstTry, 3);
  assert.equal(r.confidence.before, 1);
  assert.equal(r.confidence.after, 3);
  assert.equal(r.metrics.perceivedChange, 2);
  assert.equal(r.metrics.completed, true);
  r.concepts.forEach((c) => assert.equal(c.status, 'transfer'));
});

test('exported data contains no written reflections', () => {
  const s = newStudent();
  ['A', 'B', 'a', 'a'].forEach((a) => answer(s, a));
  const data = E.exportData(s, mod);
  const json = JSON.stringify(data);
  assert.ok(!/note|reflection|text"/i.test(json));
  assert.equal(data.answers.length, s.answers.length);
});

test('the answer log records what each check-in answer showed, including "I’m not sure"', () => {
  const s = newStudent();
  const pre = mod.preAssessment[0];
  const unsure = pre.options.find((o) => o.unsure);
  const right = mod.preAssessment[1].options.find((o) => o.correct);
  answer(s, unsure.id);
  answer(s, right.id);
  const [first, second] = E.exportData(s, mod).answers;
  assert.equal(first.unsure, true);
  assert.equal(first.result, 'ins');
  assert.equal(second.unsure, false);
  assert.equal(second.result, 'pos');
});

test('"Try another scenario" uses a situation the student has not answered', () => {
  const s = newStudent();
  ['D', 'B', 'a'].forEach((a) => answer(s, a));
  completeLearning(s, accurate);
  completeTransfer(s, inaccurate);
  E.reflect(s, mod, {});
  const answered = new Set(s.answers.map((a) => a.qid));
  assert.ok(E.startRetry(s, mod));
  let t = task(s);
  assert.equal(t.type, 'retry');
  assert.equal(t.route, 'scenario');
  assert.ok(!answered.has(t.question.id));
  E.answer(s, mod, accurate(t.question));
  t = task(s);
  assert.equal(t.type, 'retry-feedback');
  E.next(s, mod);
  assert.equal(task(s).type, 'report');
});

// ------------------------------------------------------------------ robustness

test('random students always reach the report, with consistent state', () => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const randomResponse = (q) => {
    const r = rand();
    if (r < 0.45) return accurate(q);
    if (r < 0.8) return inaccurate(q);
    if ((q.type || 'single') === 'single') return { selected: [pick(q.options).id] };
    return { unsure: true };
  };
  for (let run = 0; run < 300; run++) {
    const s = newStudent(pick([null, 1, 2, 3, 4]));
    let guard = 0;
    while (s.stage !== 'report') {
      if (++guard > 400) throw new Error('Student ' + run + ' got stuck at ' + s.stage);
      assert.ok(E.isConsistent(s, mod), 'state stays consistent');
      const t = task(s);
      switch (t.type) {
        case 'pre':
        case 'followup':
          answer(s, pick(t.question.options).id, { confidence: pick([null, 1, 4]) });
          break;
        case 'clarify': {
          const st = t.question.statements;
          const chosen = st.filter(() => rand() < 0.4).map((x) => x.id);
          answer(s, chosen.length ? chosen : [pick(st).id]);
          break;
        }
        case 'challenge':
          answer(s, pick(t.challenge.options).id);
          break;
        case 'practice':
        case 'transfer':
          E.answer(s, mod, Object.assign(randomResponse(t.question), { hintsUsed: rand() < 0.3 ? 1 : 0 }));
          break;
        case 'reconstruct':
          if (rand() < 0.15) E.back(s, mod);
          else E.next(s, mod);
          break;
        default:
          E.next(s, mod);
      }
      if (s.stage === 'reflect') E.reflect(s, mod, { confidence: pick([null, 2, 3]) });
    }
    assert.equal(s.followUp.asked.length <= E.settings(mod).maxFollowUps, true);
    mod.concepts.forEach((c) => {
      const rec = s.transfer.records[c.id];
      assert.ok(rec && rec.t1, 'every concept has a first transfer attempt');
      assert.ok(E.STATUSES.indexOf(E.conceptStatus(s, c.id)) >= 0);
    });
  }
});

// ------------------------------------------------------------------ every module

/* Generic checks (validation, minimum amounts, simulated students) for each module in content/modules/. */
{
  const { load, checkModule } = require('./check-module.js');
  load();
  ML.content
    .modules()
    .filter((m) => m.available)
    .forEach((meta) => {
      test(`module "${meta.id}": content checks and simulated students`, () => {
        const result = checkModule(ML, ML.content.module(meta.id));
        assert.deepEqual(result.problems, []);
      });
    });
}
