/*
 * Generic checks for any MindLens module: content validation, the brief's minimum
 * amounts, and simulated students (accurate, misconception, "I'm not sure" and random)
 * who must all reach the report with consistent state.
 *
 * Run one module:   node tests/check-module.js emotions
 * Run all modules:  node tests/check-module.js
 * Also used by tests/run-tests.js.
 */
'use strict';

const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');

/* Loads the engine and content. With an id, only that module's file is loaded. */
function load(only) {
  ['js/core/util.js', 'js/core/registry.js', 'js/core/engine.js', 'js/core/validate.js', 'content/catalog.js', 'content/resources.js'].forEach((f) => require(path.join(root, f)));
  fs.readdirSync(path.join(root, 'content/modules'))
    .filter((f) => f.endsWith('.js') && (!only || f === only + '.js'))
    .forEach((f) => require(path.join(root, 'content/modules', f)));
  return globalThis.ML;
}

function accurate(q) {
  if ((q.type || 'single') === 'match') {
    const matches = {};
    q.items.forEach((it) => (matches[it.id] = it.answer));
    return { matches };
  }
  return { selected: q.options.filter((o) => o.correct).map((o) => o.id) };
}

function inaccurate(q) {
  if ((q.type || 'single') === 'match') {
    const matches = {};
    q.items.forEach((it) => (matches[it.id] = q.targets.find((t) => t.id !== it.answer).id));
    return { matches };
  }
  const wrong = q.options.find((o) => o.misconception) || q.options.find((o) => o.inaccurate) || q.options.find((o) => !o.correct && !o.unsure && !o.clarify);
  return { selected: [wrong.id] };
}

/* Drives one simulated student to the report. `policy(kind, question)` returns a response. */
function runStudent(ML, mod, policy, rand) {
  const E = ML.engine;
  const s = E.createState(mod);
  E.start(s, mod, { confidence: 2 });
  let guard = 0;
  while (s.stage !== 'report') {
    if (++guard > 500) throw new Error(`${mod.id}: student got stuck at stage ${s.stage}`);
    if (!E.isConsistent(s, mod)) throw new Error(`${mod.id}: state became inconsistent at ${s.stage}`);
    const t = E.task(s, mod);
    switch (t.type) {
      case 'pre':
      case 'followup':
        E.answer(s, mod, policy('check', t.question));
        break;
      case 'clarify': {
        const st = t.question.statements;
        const picked = rand ? st.filter(() => rand() < 0.4).map((x) => x.id) : [];
        E.answer(s, mod, { selected: picked.length ? picked : [st[st.length - 1].id] });
        break;
      }
      case 'challenge':
        E.answer(s, mod, { selected: [t.challenge.options[0].id] });
        break;
      case 'practice':
      case 'transfer':
        E.answer(s, mod, policy(t.type, t.question));
        break;
      default:
        E.next(s, mod);
    }
    if (s.stage === 'reflect') E.reflect(s, mod, { confidence: 3, helpful: 3 });
  }
  mod.concepts.forEach((c) => {
    const rec = s.transfer.records[c.id];
    if (!rec || !rec.t1) throw new Error(`${mod.id}: concept ${c.id} has no first transfer attempt`);
  });
  return s;
}

function checkModule(ML, mod) {
  const E = ML.engine;
  const problems = [];
  const notes = [];
  const fail = (m) => problems.push(m);

  // Validation
  const v = ML.validate.module(mod);
  v.errors.forEach((e) => fail('validation error: ' + e));
  v.warnings.forEach((w) => notes.push('validation warning: ' + w));

  // Minimum amounts from the brief
  if (mod.concepts.length < 3) fail('needs at least 3 concepts');
  if (mod.misconceptions.length < 3) fail('needs at least 3 misconceptions');
  if (mod.preAssessment.length < 2) fail('needs 2 check-in scenarios');
  if (mod.followUps.length < 3) fail('needs at least 3 follow-ups');
  mod.concepts.forEach((c) => {
    if (mod.transfer.filter((t) => t.concept === c.id).length < 2) fail(c.id + ' needs two transfer situations');
    [1, 2, 3].forEach((lvl) => {
      if (!mod.practice.some((p) => p.concept === c.id && p.level === lvl)) fail(`${c.id} needs a level ${lvl} practice item`);
    });
    if (mod.followUps.filter((f) => f.concept === c.id).length < 2) notes.push(c.id + ' has fewer than 2 follow-ups');
    const lesson = mod.lessons[c.id];
    if (!lesson) fail(c.id + ' has no lesson');
    else {
      if (!lesson.challenge) fail(c.id + ' lesson has no challenge');
      if (!(lesson.cards || []).some((k) => k.core)) fail(c.id + ' lesson needs at least one core card');
      if ((lesson.support || []).length < 2) fail(c.id + ' lesson needs two support activities');
    }
  });

  // Every catalogued misconception is reachable from the check-in or follow-ups
  mod.misconceptions.forEach((m) => {
    const used = mod.preAssessment.concat(mod.followUps).some((q) => q.options.some((o) => o.misconception === m.id || (o.evidence || []).some((e) => e.misconception === m.id)));
    if (!used) fail(`misconception ${m.id} never appears in the check-in or follow-ups`);
  });

  // Transfer characters should be new to the student
  const names = (q) => {
    const sc = q.scenario || {};
    return (sc.characters || []).concat(sc.compare || []).map((p) => p.name);
  };
  const elsewhere = new Set();
  mod.preAssessment.concat(mod.followUps, mod.practice).forEach((q) => names(q).forEach((n) => elsewhere.add(n)));
  Object.values(mod.lessons).forEach((l) => l.challenge && names(l.challenge).forEach((n) => elsewhere.add(n)));
  mod.transfer.forEach((q) => names(q).forEach((n) => elsewhere.has(n) && notes.push(`transfer ${q.id} reuses the character ${n}`)));

  // Simulated students
  const policies = {
    accurate: (kind, q) => (kind === 'check' ? { selected: [q.options.find((o) => o.correct).id] } : accurate(q)),
    misconceptions: (kind, q) => (kind === 'check' ? inaccurate(q) : inaccurate(q)),
    unsure: (kind, q) => (kind === 'check' ? { selected: [q.options.find((o) => o.unsure).id] } : accurate(q))
  };
  const paths = {};
  Object.keys(policies).forEach((name) => {
    try {
      const s = runStudent(ML, mod, policies[name]);
      paths[name] = s.path.map((u) => u.concept + ':' + u.mode).join(' ');
    } catch (e) {
      fail(`simulated ${name} student: ${e.message}`);
    }
  });
  if (paths.accurate && paths.misconceptions && paths.accurate === paths.misconceptions) fail('accurate and misconception students got the same path');

  let seed = 11;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const random = (kind, q) => {
    if (kind === 'check') return { selected: [pick(q.options).id] };
    const r = rand();
    if (r < 0.45) return accurate(q);
    if (r < 0.8) return inaccurate(q);
    if ((q.type || 'single') === 'single') return { selected: [pick(q.options).id] };
    return { unsure: true };
  };
  for (let run = 0; run < 200; run++) {
    try {
      runStudent(ML, mod, random, rand);
    } catch (e) {
      fail(`random student ${run}: ${e.message}`);
      break;
    }
  }

  // Orders concepts without errors
  try {
    E.orderedConcepts(mod);
  } catch (e) {
    fail('concept order: ' + e.message);
  }

  return { problems, notes, paths };
}

module.exports = { load, checkModule, accurate, inaccurate, runStudent };

if (require.main === module) {
  const wanted = process.argv[2];
  const ML = load(wanted);
  const mods = ML.content.modules().filter((m) => m.available && (!wanted || m.id === wanted));
  if (!mods.length) {
    console.error(wanted ? `No module "${wanted}" is registered. Check its id and that the file is in content/modules/.` : 'No modules registered.');
    process.exit(1);
  }
  let failed = false;
  mods.forEach((meta) => {
    const mod = ML.content.module(meta.id);
    const r = checkModule(ML, mod);
    console.log(`\n${mod.id}: ${r.problems.length ? 'FAIL' : 'PASS'}`);
    Object.keys(r.paths).forEach((k) => console.log(`  ${k} student path: ${r.paths[k]}`));
    r.problems.forEach((p) => console.log('  ✗ ' + p));
    r.notes.forEach((n) => console.log('  · ' + n));
    if (r.problems.length) failed = true;
  });
  process.exit(failed ? 1 : 0);
}
