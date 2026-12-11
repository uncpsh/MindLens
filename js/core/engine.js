/*
 * MindLens adaptive learning engine (rule-based, no AI).
 *
 * One engine serves every module. It reads a module's content (concepts, misconceptions,
 * questions with answer-to-concept mappings, lessons) and keeps a per-module learning
 * state as plain JSON, so it can be saved in localStorage and tested in Node.
 *
 * Stages of a module:
 *   intro -> pre (check-in, with optional "different interpretation" clarify step)
 *         -> followup (targeted follow-up questions, only when needed)
 *         -> path (personalized learning path is shown)
 *         -> learn (one unit per concept: challenge, reconstruct, practice, support)
 *         -> transfer (independent transfer test in new situations)
 *         -> reflect (confidence after learning) -> report
 *
 * Every answer becomes evidence about a concept: pos (accurate understanding),
 * mis (an inaccurate idea, usually a catalogued misconception), ins (not enough
 * information) or partial. Concept status is always derived from that evidence.
 */
(function (ML) {
  'use strict';

  const { byId, now } = ML.util;

  const STATUSES = [
    'not_assessed',
    'insufficient',
    'potential_misconception',
    'needs_learning',
    'developing',
    'understanding',
    'transfer'
  ];

  const STATUS_LABELS = {
    not_assessed: 'Not assessed',
    insufficient: 'Insufficient evidence',
    potential_misconception: 'Potential misconception',
    needs_learning: 'Needs targeted learning',
    developing: 'Developing understanding',
    understanding: 'Demonstrated understanding',
    transfer: 'Demonstrated transfer'
  };

  // How the check-in result shapes each unit of the learning path.
  const MODE_FOR_STATUS = {
    needs_learning: 'full', // Case A: repeated evidence of a misconception
    potential_misconception: 'full', // single unconfirmed signal (follow-ups ran out)
    developing: 'light', // Case B: conflicting evidence
    understanding: 'advanced', // Case C: accurate understanding, skip the basics
    insufficient: 'explore', // Case E: still uncertain after follow-ups
    not_assessed: 'explore' // Case F: not covered by the check-in
  };

  const MODES = {
    full: { stages: ['challenge', 'reconstruct', 'practice'], cards: 'all', startLevel: 1 },
    light: { stages: ['challenge', 'reconstruct', 'practice'], cards: 'core', startLevel: 2 },
    explore: { stages: ['reconstruct', 'practice'], cards: 'all', startLevel: 1 },
    advanced: { stages: ['practice'], cards: 'none', startLevel: 3 }
  };

  const DEFAULT_SETTINGS = {
    maxFollowUps: 3, // follow-up questions after the two check-in scenarios
    maxSupportRounds: 2, // rounds of extra teaching per concept before pausing it
    exitLevel: 2 // an accurate answer at this support level or above completes a unit
  };

  // ---------------------------------------------------------------- content helpers

  function settings(mod) {
    return Object.assign({}, DEFAULT_SETTINGS, mod.settings || {});
  }

  function concept(mod, id) {
    return byId(mod.concepts, id);
  }

  function misconception(mod, id) {
    return byId(mod.misconceptions, id);
  }

  function questions(mod) {
    return [].concat(mod.preAssessment || [], mod.followUps || [], mod.practice || [], mod.transfer || []);
  }

  function question(mod, id) {
    return byId(questions(mod), id);
  }

  function transferItems(mod, cid) {
    return (mod.transfer || []).filter((q) => q.concept === cid);
  }

  function lessonFor(mod, cid) {
    return (mod.lessons || {})[cid] || null;
  }

  function clarifySpec(mod, q) {
    if (!q) return null;
    return q.clarify || (mod.conceptClarify || {})[q.concept] || null;
  }

  /* Concepts in teaching order: prerequisites first, otherwise in the order authored. */
  function orderedConcepts(mod) {
    const result = [];
    const done = new Set();
    const visiting = new Set();
    const visit = (c) => {
      if (done.has(c.id)) return;
      if (visiting.has(c.id)) throw new Error('Concept prerequisites form a loop at ' + c.id);
      visiting.add(c.id);
      (c.prerequisites || []).forEach((p) => {
        const pc = concept(mod, p);
        if (pc) visit(pc);
      });
      visiting.delete(c.id);
      done.add(c.id);
      result.push(c);
    };
    (mod.concepts || []).forEach(visit);
    return result;
  }

  // ---------------------------------------------------------------- state

  function createState(mod) {
    return {
      version: 1,
      moduleId: mod.id,
      contentVersion: mod.version || null,
      stage: 'intro',
      startedAt: null,
      updatedAt: now(),
      completedAt: null,
      confidence: { before: null, after: null },
      feedback: { helpfulness: null },
      pre: { index: 0 },
      clarify: null,
      followUp: { asked: [], current: null },
      answers: [],
      evidence: [],
      log: [],
      path: [],
      unitIndex: 0,
      transfer: null,
      pending: null,
      retry: null,
      metrics: { hints: 0 }
    };
  }

  function touch(state) {
    state.updatedAt = now();
  }

  function log(state, entry) {
    state.log.push(Object.assign({ at: now() }, entry));
  }

  function recordAnswer(state, entry) {
    state.answers.push(Object.assign({ at: now() }, entry));
  }

  /* Evidence from one submission. Duplicate signals within the same submission count once. */
  function addEvidence(state, list, meta) {
    const seen = new Set();
    list.forEach((e) => {
      const key = e.concept + '|' + e.kind + '|' + (e.misconception || '');
      if (seen.has(key)) return;
      seen.add(key);
      state.evidence.push(
        Object.assign({ at: now() }, meta, {
          concept: e.concept,
          kind: e.kind,
          misconception: e.misconception || null
        })
      );
    });
  }

  // ---------------------------------------------------------------- answer mapping

  /*
   * Diagnostic questions (check-in and follow-ups) map each option to evidence. A
   * misconception counts towards the concept it belongs to, so one question can give
   * evidence about several concepts.
   */
  function diagnosticEvidence(mod, q, opt) {
    if (opt.evidence) {
      return opt.evidence.map((e) => ({ concept: e.concept, kind: e.kind, misconception: e.misconception || null }));
    }
    if (opt.correct) return [{ concept: opt.concept || q.concept, kind: 'pos' }];
    if (opt.misconception) {
      const m = misconception(mod, opt.misconception);
      return [{ concept: m ? m.concept : q.concept, kind: 'mis', misconception: opt.misconception }];
    }
    if (opt.inaccurate) return [{ concept: opt.concept || q.concept, kind: 'mis', misconception: null }];
    if (opt.unsure || opt.none) return [{ concept: q.concept, kind: 'ins' }];
    return [];
  }

  /* For the answer log: what a check-in or follow-up answer showed about the question's own idea. */
  function diagnosticResult(mod, q, opt) {
    if (opt.clarify) return null;
    const ev = diagnosticEvidence(mod, q, opt);
    const own = ev.find((e) => e.concept === q.concept) || ev[0];
    return own ? own.kind : null;
  }

  /* Practice, transfer and retry questions are scored against the question's own concept. */
  function evaluate(q, res) {
    if (res && res.unsure) return { result: 'ins' };
    const type = q.type || 'single';

    if (type === 'single') {
      const opt = byId(q.options, res && res.selected && res.selected[0]);
      if (!opt) throw new Error('No answer selected');
      if (opt.correct) return { result: 'pos', chosen: opt.id };
      if (opt.misconception) return { result: 'mis', misconception: opt.misconception, chosen: opt.id };
      if (opt.inaccurate) return { result: 'mis', misconception: null, chosen: opt.id };
      return { result: 'ins', chosen: opt.id };
    }

    if (type === 'multi') {
      const selected = new Set((res && res.selected) || []);
      if (!selected.size) throw new Error('No answer selected');
      const wrong = q.options.filter((o) => !o.correct && selected.has(o.id));
      const missing = q.options.filter((o) => o.correct && !selected.has(o.id)).map((o) => o.id);
      if (!wrong.length && !missing.length) return { result: 'pos' };
      if (wrong.length) {
        const mapped = wrong.find((o) => o.misconception);
        return {
          result: 'mis',
          misconception: mapped ? mapped.misconception : null,
          wrong: wrong.map((o) => o.id),
          missing
        };
      }
      return { result: 'partial', missing };
    }

    if (type === 'match') {
      const matches = (res && res.matches) || {};
      const wrong = [];
      let mis = null;
      q.items.forEach((item) => {
        if (matches[item.id] === item.answer) return;
        wrong.push(item.id);
        const mapped = item.misconceptions && item.misconceptions[matches[item.id]];
        if (mapped && !mis) mis = mapped;
      });
      if (!wrong.length) return { result: 'pos' };
      if (mis) return { result: 'mis', misconception: mis, wrong };
      if ((q.items.length - wrong.length) * 2 >= q.items.length) return { result: 'partial', wrong };
      return { result: 'mis', misconception: null, wrong };
    }

    throw new Error('Unknown question type: ' + type);
  }

  // ---------------------------------------------------------------- status

  function conceptEvidence(state, cid, phase) {
    return state.evidence.filter((e) => e.concept === cid && (!phase || e.phase === phase));
  }

  function last(list) {
    return list.length ? list[list.length - 1] : null;
  }

  function diagnosticCounts(state, cid) {
    const counts = { pos: 0, mis: 0, ins: 0, total: 0, confidentMis: false };
    conceptEvidence(state, cid, 'diagnostic').forEach((e) => {
      if (counts[e.kind] != null) counts[e.kind]++;
      counts.total++;
      if (e.kind === 'mis' && e.confidence >= 3) counts.confidentMis = true;
    });
    return counts;
  }

  /* Status from the check-in and follow-ups only (rules from section 10.4 of the brief). */
  function diagnosticStatus(state, cid) {
    const k = diagnosticCounts(state, cid);
    if (!k.total) return 'not_assessed';
    if (!k.mis && !k.pos) return 'insufficient';
    if (!k.mis) return 'understanding';
    if (!k.pos) return k.mis >= 2 ? 'needs_learning' : 'potential_misconception';
    return k.mis > k.pos ? 'needs_learning' : 'developing';
  }

  /*
   * Current status of a concept, from the strongest evidence available:
   * transfer test, then practice, then check-in. Finishing pages never marks a concept
   * as mastered; only an accurate first answer in a new situation gives "Demonstrated transfer".
   */
  function conceptStatus(state, cid) {
    const t1 = last(conceptEvidence(state, cid, 'transfer1'));
    if (t1) {
      if (t1.kind === 'pos') return 'transfer';
      const t2 = last(conceptEvidence(state, cid, 'transfer2'));
      const retry = last(conceptEvidence(state, cid, 'retry'));
      if ((t2 && t2.kind === 'pos') || (retry && retry.kind === 'pos')) return 'understanding';
      return 'needs_learning';
    }
    const practice = last(conceptEvidence(state, cid, 'practice'));
    if (practice) {
      if (practice.kind === 'pos') return practice.attempt === 1 && !practice.hinted ? 'understanding' : 'developing';
      if (practice.kind === 'mis') return 'needs_learning';
      return 'developing';
    }
    return diagnosticStatus(state, cid);
  }

  function statusLabel(status, afterTransfer) {
    if (status === 'needs_learning' && afterTransfer) return 'Needs further review';
    return STATUS_LABELS[status] || status;
  }

  /*
   * What the check-in showed about a concept before any learning. By default only the
   * check-in scenarios count, which every student answers, so research comparisons stay
   * fair. With includeFollowUps, targeted follow-up questions count too; the student's
   * report uses that fuller picture.
   */
  function initialResult(state, cid, includeFollowUps) {
    const ev = conceptEvidence(state, cid, 'diagnostic').filter((e) => includeFollowUps || e.source === 'pre');
    if (!ev.length) return 'not_assessed';
    const mis = ev.some((e) => e.kind === 'mis');
    const pos = ev.some((e) => e.kind === 'pos');
    if (mis && pos) return 'mixed';
    if (mis) return 'misconception';
    if (pos) return 'accurate';
    return 'unsure';
  }

  // ---------------------------------------------------------------- check-in and follow-ups

  function start(state, mod, res) {
    state.stage = 'pre';
    state.startedAt = state.startedAt || now();
    state.pre.index = 0;
    state.confidence.before = res && res.confidence != null ? res.confidence : null;
    log(state, { type: 'start' });
    touch(state);
  }

  function answerPre(state, mod, res) {
    const q = mod.preAssessment[state.pre.index];
    const opt = byId(q.options, res.selected && res.selected[0]);
    if (!opt) throw new Error('Choose an answer to continue');
    const confidence = res.confidence != null ? res.confidence : null;
    recordAnswer(state, { qid: q.id, phase: 'pre', selected: [opt.id], unsure: !!opt.unsure, result: diagnosticResult(mod, q, opt), confidence });
    if (opt.clarify) {
      state.clarify = { qid: q.id, from: 'pre', confidence };
      return;
    }
    addEvidence(state, diagnosticEvidence(mod, q, opt), { phase: 'diagnostic', source: 'pre', qid: q.id, confidence });
    advancePre(state, mod);
  }

  function answerClarify(state, mod, res) {
    const ctx = state.clarify;
    const parent = question(mod, ctx.qid);
    const spec = clarifySpec(mod, parent);
    const chosen = (res.selected || []).map((id) => byId(spec.statements, id)).filter(Boolean);
    if (!chosen.length) throw new Error('Choose at least one statement');
    const none = chosen.some((s) => s.none);
    const evidence = none
      ? [{ concept: parent.concept, kind: 'ins' }]
      : chosen.reduce((all, s) => all.concat(diagnosticEvidence(mod, parent, s)), []);
    recordAnswer(state, {
      qid: parent.id + ':clarify',
      phase: ctx.from === 'pre' ? 'pre-clarify' : 'followup-clarify',
      selected: none ? chosen.filter((s) => s.none).map((s) => s.id) : chosen.map((s) => s.id),
      result: none ? 'ins' : null
    });
    addEvidence(state, evidence, { phase: 'diagnostic', source: ctx.from, qid: parent.id, confidence: ctx.confidence });
    log(state, { type: 'clarify', qid: parent.id });
    state.clarify = null;
    if (ctx.from === 'pre') advancePre(state, mod);
    else queueFollowUp(state, mod);
  }

  function advancePre(state, mod) {
    state.pre.index++;
    if (state.pre.index < mod.preAssessment.length) return;
    log(state, { type: 'check-in-complete' });
    queueFollowUp(state, mod);
  }

  /*
   * Picks the next follow-up question, or null when the evidence is clear enough.
   * Concepts that have not had a follow-up yet come first, so the limited number of
   * follow-ups is spread across concepts. Then, by reason: confirm a possible
   * misconception (confident answers first), resolve conflicting answers, clarify
   * uncertain answers, and finally probe concepts the check-in did not cover.
   */
  function pickFollowUp(state, mod) {
    const s = settings(mod);
    if (state.followUp.asked.length >= s.maxFollowUps) return null;
    const asked = new Set(state.followUp.asked.map((a) => a.qid));
    const askedFor = (cid) => state.followUp.asked.filter((a) => a.concept === cid).length;
    let best = null;
    (mod.concepts || []).forEach((c, order) => {
      const k = diagnosticCounts(state, c.id);
      let reason = null;
      let priority = 99;
      if (k.mis === 1 && k.pos === 0) {
        reason = 'confirm';
        priority = k.confidentMis ? 0 : 1;
      } else if (k.mis > 0 && k.pos > 0 && k.mis === k.pos) {
        reason = 'resolve';
        priority = 2;
      } else if (!k.mis && !k.pos && k.ins > 0) {
        reason = 'clarify';
        priority = 3;
      } else if (!k.total) {
        reason = 'probe';
        priority = 4;
      }
      if (!reason) return;
      const q = (mod.followUps || []).find((f) => f.concept === c.id && !asked.has(f.id));
      if (!q) return;
      const candidate = { qid: q.id, concept: c.id, reason, priority, order, spread: askedFor(c.id) };
      if (
        !best ||
        candidate.spread < best.spread ||
        (candidate.spread === best.spread && (priority < best.priority || (priority === best.priority && order < best.order)))
      ) {
        best = candidate;
      }
    });
    return best ? { qid: best.qid, concept: best.concept, reason: best.reason } : null;
  }

  function queueFollowUp(state, mod) {
    const next = pickFollowUp(state, mod);
    if (next) {
      state.stage = 'followup';
      state.followUp.current = next;
      return;
    }
    state.followUp.current = null;
    buildPath(state, mod);
  }

  function answerFollowUp(state, mod, res) {
    const current = state.followUp.current;
    const q = question(mod, current.qid);
    const opt = byId(q.options, res.selected && res.selected[0]);
    if (!opt) throw new Error('Choose an answer to continue');
    const confidence = res.confidence != null ? res.confidence : null;
    recordAnswer(state, { qid: q.id, phase: 'followup', selected: [opt.id], unsure: !!opt.unsure, result: diagnosticResult(mod, q, opt), confidence, reason: current.reason });
    state.followUp.asked.push({ qid: q.id, concept: q.concept, reason: current.reason });
    log(state, { type: 'follow-up', qid: q.id, concept: q.concept, reason: current.reason });
    if (opt.clarify) {
      state.clarify = { qid: q.id, from: 'followup', confidence };
      return;
    }
    addEvidence(state, diagnosticEvidence(mod, q, opt), { phase: 'diagnostic', source: 'followup', qid: q.id, confidence });
    queueFollowUp(state, mod);
  }

  // ---------------------------------------------------------------- learning path

  function buildPath(state, mod) {
    state.path = orderedConcepts(mod).map((c) => {
      const basis = diagnosticStatus(state, c.id);
      const mode = MODE_FOR_STATUS[basis] || 'explore';
      const cfg = MODES[mode];
      return {
        concept: c.id,
        basis,
        mode,
        stages: cfg.stages.slice(),
        stageIndex: 0,
        stage: null,
        card: 0,
        cardsSeen: 0,
        level: cfg.startLevel,
        item: null,
        attempt: 1,
        used: [],
        supportRounds: 0,
        support: null,
        pause: false,
        challengeChoice: null,
        done: false,
        outcome: null
      };
    });
    state.unitIndex = 0;
    state.stage = 'path';
    log(state, {
      type: 'path-built',
      path: state.path.map((u) => ({ concept: u.concept, basis: u.basis, mode: u.mode }))
    });
  }

  function currentUnit(state) {
    return state.path[state.unitIndex] || null;
  }

  function lessonCards(mod, unit) {
    const lesson = lessonFor(mod, unit.concept);
    if (!lesson || !lesson.cards) return [];
    const cfg = MODES[unit.mode] || MODES.full;
    if (cfg.cards === 'none') return [];
    if (cfg.cards === 'core') return lesson.cards.filter((c) => c.core);
    return lesson.cards.slice();
  }

  /* Support content for a round; falls back to a recap of the core ideas. */
  function supportContent(mod, cid, index) {
    const lesson = lessonFor(mod, cid) || {};
    const list = lesson.support || [];
    if (list[index]) return list[index];
    const c = concept(mod, cid);
    return {
      id: cid + '-recap',
      kind: 'recap',
      title: 'A quick recap',
      intro: 'Here are the key ideas again, in short.',
      body: c ? c.summary : '',
      cards: (lesson.cards || []).filter((card) => card.core)
    };
  }

  function beginLearning(state, mod) {
    state.stage = 'learn';
    state.unitIndex = 0;
    log(state, { type: 'learning-start' });
    if (!state.path.length) return beginTransfer(state, mod);
    startUnit(state, mod, state.path[0]);
  }

  function startUnit(state, mod, unit) {
    unit.stageIndex = 0;
    log(state, { type: 'unit-start', concept: unit.concept, mode: unit.mode });
    enterStage(state, mod, unit);
  }

  function enterStage(state, mod, unit) {
    if (unit.stageIndex >= unit.stages.length) return finishUnit(state, mod, unit);
    unit.stage = unit.stages[unit.stageIndex];
    unit.card = 0;
    const lesson = lessonFor(mod, unit.concept) || {};
    if ((unit.stage === 'challenge' && !lesson.challenge) || (unit.stage === 'reconstruct' && !lessonCards(mod, unit).length)) {
      unit.stageIndex++;
      return enterStage(state, mod, unit);
    }
    if (unit.stage === 'practice') return nextPracticeItem(state, mod, unit);
  }

  /* Prefers an unused item at the unit's support level, then the nearest level (lower first). */
  function pickPractice(mod, unit) {
    const pool = (mod.practice || []).filter((p) => p.concept === unit.concept && unit.used.indexOf(p.id) < 0);
    if (!pool.length) return null;
    const target = unit.level;
    pool.sort((a, b) => Math.abs((a.level || 1) - target) - Math.abs((b.level || 1) - target) || (a.level || 1) - (b.level || 1));
    return pool[0];
  }

  function nextPracticeItem(state, mod, unit) {
    const item = pickPractice(mod, unit);
    if (!item) return finishUnit(state, mod, unit);
    unit.item = item.id;
    unit.level = item.level || 1;
    unit.attempt = 1;
  }

  function finishUnit(state, mod, unit, outcome) {
    unit.done = true;
    unit.stage = 'done';
    unit.item = null;
    unit.support = null;
    unit.pause = false;
    unit.outcome = outcome || conceptStatus(state, unit.concept);
    log(state, { type: 'unit-complete', concept: unit.concept, outcome: unit.outcome });
    state.unitIndex++;
    if (state.unitIndex >= state.path.length) return beginTransfer(state, mod);
    startUnit(state, mod, state.path[state.unitIndex]);
  }

  function answerChallenge(state, mod, res) {
    const unit = currentUnit(state);
    const lesson = lessonFor(mod, unit.concept);
    const opt = byId(lesson.challenge.options, res.selected && res.selected[0]);
    if (!opt) throw new Error('Choose an answer to continue');
    unit.challengeChoice = opt.id;
    recordAnswer(state, { qid: lesson.challenge.id, phase: 'challenge', selected: [opt.id] });
    log(state, { type: 'challenge', concept: unit.concept, choice: opt.id });
    unit.stageIndex++;
    enterStage(state, mod, unit);
  }

  function nextCard(state, mod) {
    const unit = currentUnit(state);
    const cards = lessonCards(mod, unit);
    unit.cardsSeen = Math.max(unit.cardsSeen || 0, unit.card + 1);
    if (unit.card < cards.length - 1) {
      unit.card++;
      return;
    }
    log(state, { type: 'ideas-complete', concept: unit.concept, cards: cards.length });
    unit.stageIndex++;
    enterStage(state, mod, unit);
  }

  function previousCard(state) {
    const unit = currentUnit(state);
    if (unit && unit.card > 0) unit.card--;
  }

  /*
   * Adaptive feedback rules for practice (sections 12 and 13 of the brief):
   * - accurate: explain why; move up a support level, or finish once the student is
   *   working with limited support (exitLevel);
   * - unsure or partly right on a first attempt: scaffold and let them try again once;
   * - an inaccurate idea, or a second miss: targeted explanation, then teach again
   *   through a different situation (at most maxSupportRounds times), then pause.
   */
  function answerPractice(state, mod, res) {
    const unit = currentUnit(state);
    const q = question(mod, unit.item);
    const r = evaluate(q, res);
    const hints = res.hintsUsed || 0;
    state.metrics.hints += hints;
    recordAnswer(state, {
      qid: q.id,
      phase: 'practice',
      selected: res.selected || null,
      matches: res.matches || null,
      unsure: !!res.unsure,
      result: r.result,
      attempt: unit.attempt,
      level: unit.level,
      hints
    });
    addEvidence(state, [{ concept: unit.concept, kind: r.result, misconception: r.misconception || null }], {
      phase: 'practice',
      qid: q.id,
      attempt: unit.attempt,
      level: unit.level,
      hinted: hints > 0
    });
    const s = settings(mod);
    let next;
    if (r.result === 'pos') next = unit.level >= s.exitLevel ? 'complete' : 'level-up';
    else if ((r.result === 'ins' || r.result === 'partial') && unit.attempt === 1) next = 'retry';
    else next = unit.supportRounds >= s.maxSupportRounds ? 'pause' : 'support';
    state.pending = {
      kind: 'practice',
      qid: q.id,
      result: r.result,
      misconception: r.misconception || null,
      detail: r,
      selected: res.selected || null,
      matches: res.matches || null,
      unsure: !!res.unsure,
      attempt: unit.attempt,
      level: unit.level,
      next
    };
    log(state, { type: 'practice', concept: unit.concept, qid: q.id, level: unit.level, attempt: unit.attempt, result: r.result, hints });
  }

  function continuePractice(state, mod) {
    const p = state.pending;
    const unit = currentUnit(state);
    state.pending = null;
    if (p.next === 'retry') {
      unit.attempt = 2;
      return;
    }
    if (unit.used.indexOf(p.qid) < 0) unit.used.push(p.qid);
    unit.item = null;
    if (p.next === 'complete') return finishUnit(state, mod, unit);
    if (p.next === 'level-up') {
      unit.level = p.level + 1;
      return nextPracticeItem(state, mod, unit);
    }
    if (p.next === 'pause') {
      unit.pause = true;
      log(state, { type: 'unit-paused', concept: unit.concept });
      return;
    }
    unit.supportRounds++;
    unit.support = unit.supportRounds - 1;
    unit.level = Math.max(1, p.level - 1);
    log(state, { type: 'support', concept: unit.concept, round: unit.supportRounds });
  }

  function finishSupport(state, mod) {
    const unit = currentUnit(state);
    unit.support = null;
    nextPracticeItem(state, mod, unit);
  }

  function leavePause(state, mod) {
    finishUnit(state, mod, currentUnit(state), 'needs_learning');
  }

  // ---------------------------------------------------------------- transfer test

  function beginTransfer(state, mod) {
    state.stage = 'transfer';
    state.transfer = {
      step: 'intro',
      index: 0,
      order: orderedConcepts(mod).map((c) => c.id),
      current: null,
      records: {},
      support: null
    };
    log(state, { type: 'transfer-start' });
  }

  function openTransferConcept(state, mod) {
    const t = state.transfer;
    while (t.index < t.order.length) {
      const items = transferItems(mod, t.order[t.index]);
      if (items.length) {
        t.step = 't1';
        t.current = items[0].id;
        return;
      }
      t.index++;
    }
    t.step = 'done';
    t.current = null;
    state.stage = 'reflect';
    log(state, { type: 'transfer-complete' });
  }

  function beginTransferItems(state, mod) {
    state.transfer.index = 0;
    openTransferConcept(state, mod);
  }

  function answerTransfer(state, mod, res) {
    const t = state.transfer;
    const q = question(mod, t.current);
    const attempt = t.step === 't2' ? 2 : 1;
    const r = evaluate(q, res);
    recordAnswer(state, {
      qid: q.id,
      phase: 'transfer',
      attempt,
      selected: res.selected || null,
      matches: res.matches || null,
      unsure: !!res.unsure,
      result: r.result
    });
    addEvidence(state, [{ concept: q.concept, kind: r.result, misconception: r.misconception || null }], {
      phase: attempt === 1 ? 'transfer1' : 'transfer2',
      qid: q.id
    });
    const record = t.records[q.concept] || (t.records[q.concept] = {});
    record[attempt === 1 ? 't1' : 't2'] = { qid: q.id, result: r.result, misconception: r.misconception || null };
    const hasAnother = transferItems(mod, q.concept).length > 1;
    const next = r.result === 'pos' ? 'next' : attempt === 1 && hasAnother ? 'support' : 'next';
    state.pending = {
      kind: 'transfer',
      qid: q.id,
      result: r.result,
      misconception: r.misconception || null,
      detail: r,
      selected: res.selected || null,
      matches: res.matches || null,
      unsure: !!res.unsure,
      attempt,
      next
    };
    log(state, { type: 'transfer', concept: q.concept, qid: q.id, attempt, result: r.result });
  }

  function continueTransfer(state, mod) {
    const p = state.pending;
    const t = state.transfer;
    state.pending = null;
    if (p.next === 'support') {
      const cid = t.order[t.index];
      const unit = state.path.find((u) => u.concept === cid);
      t.step = 'support';
      t.support = unit ? unit.supportRounds : 0; // the next support the student has not seen yet
      log(state, { type: 'transfer-support', concept: cid });
      return;
    }
    t.index++;
    openTransferConcept(state, mod);
  }

  function finishTransferSupport(state, mod) {
    const t = state.transfer;
    const items = transferItems(mod, t.order[t.index]);
    t.step = 't2';
    t.current = items[1].id;
    t.support = null;
  }

  function reflect(state, mod, res) {
    state.confidence.after = res && res.confidence != null ? res.confidence : null;
    state.feedback.helpfulness = res && res.helpfulness != null ? res.helpfulness : null;
    state.stage = 'report';
    state.completedAt = state.completedAt || now();
    log(state, { type: 'module-complete' });
    touch(state);
  }

  // ---------------------------------------------------------------- "Try another scenario"

  function startRetry(state, mod, cid) {
    if (state.pending && state.pending.kind === 'retry') state.pending = null; // its answer is already recorded
    const seen = new Set(state.answers.map((a) => a.qid));
    const candidates = orderedConcepts(mod)
      .map((c, i) => ({ id: c.id, rank: STATUSES.indexOf(conceptStatus(state, c.id)), i }))
      .filter((c) => !cid || c.id === cid)
      .sort((a, b) => a.rank - b.rank || a.i - b.i);
    for (const c of candidates) {
      const pool = transferItems(mod, c.id).concat(
        (mod.practice || []).filter((p) => p.concept === c.id).sort((a, b) => (b.level || 1) - (a.level || 1))
      );
      const q = pool.find((item) => !seen.has(item.id));
      if (q) {
        state.retry = { concept: c.id, qid: q.id };
        log(state, { type: 'retry-start', concept: c.id, qid: q.id });
        touch(state);
        return true;
      }
    }
    return false;
  }

  function answerRetry(state, mod, res) {
    const q = question(mod, state.retry.qid);
    const r = evaluate(q, res);
    recordAnswer(state, { qid: q.id, phase: 'retry', selected: res.selected || null, matches: res.matches || null, unsure: !!res.unsure, result: r.result });
    addEvidence(state, [{ concept: q.concept, kind: r.result, misconception: r.misconception || null }], { phase: 'retry', qid: q.id });
    state.pending = {
      kind: 'retry',
      qid: q.id,
      result: r.result,
      misconception: r.misconception || null,
      detail: r,
      selected: res.selected || null,
      matches: res.matches || null,
      unsure: !!res.unsure,
      attempt: 1,
      next: 'report'
    };
    log(state, { type: 'retry', concept: q.concept, qid: q.id, result: r.result });
  }

  function continueRetry(state) {
    state.pending = null;
    state.retry = null;
  }

  // ---------------------------------------------------------------- what to show now

  function clarifyTask(state, mod) {
    const parent = question(mod, state.clarify.qid);
    const spec = clarifySpec(mod, parent);
    return {
      type: 'clarify',
      route: state.clarify.from === 'pre' ? 'check-in' : 'follow-up',
      from: state.clarify.from,
      parent,
      question: Object.assign({ id: parent.id + ':clarify', concept: parent.concept, type: 'statements' }, spec)
    };
  }

  function learnTask(state, mod) {
    const unit = currentUnit(state);
    if (!unit) return { type: 'path', route: 'path' };
    const base = {
      unit,
      unitIndex: state.unitIndex,
      units: state.path.length,
      concept: concept(mod, unit.concept),
      lesson: lessonFor(mod, unit.concept)
    };
    if (state.pending && state.pending.kind === 'practice') {
      return Object.assign(base, { type: 'practice-feedback', route: 'practice', pending: state.pending, question: question(mod, state.pending.qid) });
    }
    if (unit.pause) return Object.assign(base, { type: 'unit-pause', route: 'practice' });
    if (unit.support != null) {
      return Object.assign(base, {
        type: 'support',
        route: 'lesson',
        support: supportContent(mod, unit.concept, unit.support),
        round: unit.supportRounds
      });
    }
    if (unit.stage === 'challenge') return Object.assign(base, { type: 'challenge', route: 'lesson', challenge: base.lesson.challenge });
    if (unit.stage === 'reconstruct') {
      const cards = lessonCards(mod, unit);
      return Object.assign(base, { type: 'reconstruct', route: 'lesson', cards, card: cards[unit.card], cardIndex: unit.card });
    }
    return Object.assign(base, {
      type: 'practice',
      route: 'practice',
      question: question(mod, unit.item),
      attempt: unit.attempt,
      level: unit.level
    });
  }

  function transferTask(state, mod) {
    const t = state.transfer;
    const base = { index: t.index, total: t.order.length };
    if (state.pending && state.pending.kind === 'transfer') {
      return Object.assign(base, {
        type: 'transfer-feedback',
        route: 'transfer',
        pending: state.pending,
        question: question(mod, state.pending.qid),
        concept: concept(mod, question(mod, state.pending.qid).concept)
      });
    }
    if (t.step === 'intro') return Object.assign(base, { type: 'transfer-intro', route: 'transfer' });
    const cid = t.order[t.index];
    if (t.step === 'support') {
      return Object.assign(base, { type: 'transfer-support', route: 'transfer', concept: concept(mod, cid), support: supportContent(mod, cid, t.support) });
    }
    return Object.assign(base, {
      type: 'transfer',
      route: 'transfer',
      question: question(mod, t.current),
      attempt: t.step === 't2' ? 2 : 1,
      concept: concept(mod, cid)
    });
  }

  function task(state, mod) {
    switch (state.stage) {
      case 'intro':
        return { type: 'intro', route: 'overview' };
      case 'pre':
        if (state.clarify) return clarifyTask(state, mod);
        return {
          type: 'pre',
          route: 'check-in',
          question: mod.preAssessment[state.pre.index],
          index: state.pre.index,
          total: mod.preAssessment.length
        };
      case 'followup':
        if (state.clarify) return clarifyTask(state, mod);
        return {
          type: 'followup',
          route: 'follow-up',
          question: question(mod, state.followUp.current.qid),
          reason: state.followUp.current.reason,
          index: state.followUp.asked.length
        };
      case 'path':
        return { type: 'path', route: 'path' };
      case 'learn':
        return learnTask(state, mod);
      case 'transfer':
        return transferTask(state, mod);
      case 'reflect':
        return { type: 'reflect', route: 'report' };
      case 'report':
        if (state.retry) {
          if (state.pending && state.pending.kind === 'retry') {
            const answered = question(mod, state.pending.qid);
            return { type: 'retry-feedback', route: 'scenario', pending: state.pending, question: answered, concept: concept(mod, answered.concept) };
          }
          const q = question(mod, state.retry.qid);
          return { type: 'retry', route: 'scenario', question: q, concept: concept(mod, q.concept) };
        }
        return { type: 'report', route: 'report' };
      default:
        throw new Error('Unknown stage: ' + state.stage);
    }
  }

  /* Checks that a saved state still matches the module content it was created with. */
  function isConsistent(state, mod) {
    try {
      const t = task(state, mod);
      if (t.question === null) return false;
      if ((t.type === 'pre' || t.type === 'followup' || t.type === 'practice' || t.type === 'transfer') && !t.question) return false;
      if (state.path.some((u) => !concept(mod, u.concept))) return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  // ---------------------------------------------------------------- dispatch

  function answer(state, mod, res) {
    const t = task(state, mod);
    switch (t.type) {
      case 'pre':
        answerPre(state, mod, res);
        break;
      case 'clarify':
        answerClarify(state, mod, res);
        break;
      case 'followup':
        answerFollowUp(state, mod, res);
        break;
      case 'challenge':
        answerChallenge(state, mod, res);
        break;
      case 'practice':
        answerPractice(state, mod, res);
        break;
      case 'transfer':
        answerTransfer(state, mod, res);
        break;
      case 'retry':
        answerRetry(state, mod, res);
        break;
      default:
        throw new Error('There is no question to answer at step: ' + t.type);
    }
    touch(state);
  }

  function next(state, mod) {
    const t = task(state, mod);
    switch (t.type) {
      case 'path':
        beginLearning(state, mod);
        break;
      case 'reconstruct':
        nextCard(state, mod);
        break;
      case 'practice-feedback':
        continuePractice(state, mod);
        break;
      case 'support':
        finishSupport(state, mod);
        break;
      case 'unit-pause':
        leavePause(state, mod);
        break;
      case 'transfer-intro':
        beginTransferItems(state, mod);
        break;
      case 'transfer-feedback':
        continueTransfer(state, mod);
        break;
      case 'transfer-support':
        finishTransferSupport(state, mod);
        break;
      case 'retry-feedback':
        continueRetry(state);
        break;
      default:
        throw new Error('There is nothing to continue at step: ' + t.type);
    }
    touch(state);
  }

  function back(state, mod) {
    if (task(state, mod).type === 'reconstruct') previousCard(state);
    touch(state);
  }

  // ---------------------------------------------------------------- reporting

  function report(state, mod) {
    const records = (state.transfer && state.transfer.records) || {};
    const concepts = orderedConcepts(mod).map((c) => {
      const status = conceptStatus(state, c.id);
      const unit = state.path.find((u) => u.concept === c.id) || null;
      const rec = records[c.id] || {};
      const practice = conceptEvidence(state, c.id, 'practice');
      const retry = last(conceptEvidence(state, c.id, 'retry'));
      return {
        id: c.id,
        concept: c,
        status,
        label: statusLabel(status, !!rec.t1),
        initial: initialResult(state, c.id),
        beforeLearning: initialResult(state, c.id, true),
        basis: unit ? unit.basis : null,
        mode: unit ? unit.mode : null,
        thought: !!(unit && unit.challengeChoice),
        ideas: unit ? unit.cardsSeen || 0 : 0,
        practiced: practice.length,
        practiceItems: new Set(practice.map((e) => e.qid)).size,
        practicedAccurate: practice.filter((e) => e.kind === 'pos').length,
        supportRounds: unit ? unit.supportRounds : 0,
        paused: !!(unit && unit.outcome === 'needs_learning' && unit.supportRounds >= settings(mod).maxSupportRounds),
        transfer1: rec.t1 ? rec.t1.result : null,
        transfer2: rec.t2 ? rec.t2.result : null,
        retry: retry ? retry.kind : null
      };
    });
    return {
      concepts,
      confidence: Object.assign({}, state.confidence),
      firstTry: concepts.filter((c) => c.transfer1 === 'pos').length,
      total: concepts.length,
      followUps: state.followUp.asked.slice(),
      checkInCount: mod.preAssessment.length,
      clarified: state.answers.filter((a) => a.phase === 'pre-clarify' || a.phase === 'followup-clarify').length,
      metrics: metrics(state, mod)
    };
  }

  /* Non-clinical learning measures for later learning-design evaluation (section 22). */
  function metrics(state, mod) {
    const records = (state.transfer && state.transfer.records) || {};
    const ids = (mod.concepts || []).map((c) => c.id);
    const initial = ids.map((id) => initialResult(state, id));
    const t1 = ids.map((id) => records[id] && records[id].t1).filter(Boolean);
    const t2 = ids.map((id) => records[id] && records[id].t2).filter(Boolean);
    const misconceptions = Array.from(
      new Set(state.evidence.filter((e) => e.phase === 'diagnostic' && e.kind === 'mis' && e.misconception).map((e) => e.misconception))
    );
    const transferSupports = state.log.filter((l) => l.type === 'transfer-support').length;
    const unitSupports = state.path.reduce((n, u) => n + u.supportRounds, 0);
    const activities =
      state.answers.filter((a) => ['challenge', 'practice', 'transfer', 'retry'].indexOf(a.phase) >= 0).length +
      state.path.reduce((n, u) => n + (u.cardsSeen || 0), 0) +
      unitSupports +
      transferSupports;
    const before = state.confidence.before;
    const after = state.confidence.after;
    let minutes = null;
    if (state.startedAt && state.completedAt) {
      minutes = Math.max(1, Math.round((Date.parse(state.completedAt) - Date.parse(state.startedAt)) / 60000));
    }
    return {
      initialAccuracy: { accurate: initial.filter((r) => r === 'accurate').length, assessed: initial.filter((r) => r !== 'not_assessed').length },
      misconceptionsBeforeLearning: misconceptions,
      followUpQuestions: state.followUp.asked.length,
      firstAttemptTransfer: { accurate: t1.filter((r) => r.result === 'pos').length, attempted: t1.length },
      transferAfterSupport: { accurate: t2.filter((r) => r.result === 'pos').length, attempted: t2.length },
      learningActivities: activities,
      hintsUsed: state.metrics.hints,
      supportRounds: unitSupports + transferSupports,
      confidenceBefore: before,
      confidenceAfter: after,
      perceivedChange: before != null && after != null ? after - before : null,
      helpfulness: state.feedback.helpfulness,
      completed: state.stage === 'report',
      minutes
    };
  }

  /* Structured, non-identifying data a student can download. Free-text answers are never included. */
  function exportData(state, mod) {
    return {
      format: 'mindlens-learning-record',
      formatVersion: 1,
      exportedAt: now(),
      module: { id: mod.id, title: mod.title, contentVersion: mod.version || null, reviewStatus: mod.reviewStatus || null },
      condition: 'adaptive',
      startedAt: state.startedAt,
      completedAt: state.completedAt,
      metrics: metrics(state, mod),
      concepts: orderedConcepts(mod).map((c) => ({
        id: c.id,
        initial: initialResult(state, c.id),
        beforeLearning: initialResult(state, c.id, true),
        status: conceptStatus(state, c.id),
        pathMode: (state.path.find((u) => u.concept === c.id) || {}).mode || null,
        transfer: ((state.transfer && state.transfer.records) || {})[c.id] || null
      })),
      answers: state.answers.map((a) => ({
        qid: a.qid,
        phase: a.phase,
        selected: a.selected || null,
        matches: a.matches || null,
        unsure: !!a.unsure,
        result: a.result || null,
        attempt: a.attempt || null,
        level: a.level || null,
        hints: a.hints || 0,
        confidence: a.confidence != null ? a.confidence : null,
        at: a.at
      }))
    };
  }

  function progress(state, mod) {
    if (!state || state.stage === 'intro') return 0;
    switch (state.stage) {
      case 'pre':
        return Math.round(5 + (15 * state.pre.index) / Math.max(1, mod.preAssessment.length));
      case 'followup':
        return 22;
      case 'path':
        return 28;
      case 'learn':
        return Math.round(30 + (40 * state.unitIndex) / Math.max(1, state.path.length));
      case 'transfer':
        return Math.round(72 + (20 * state.transfer.index) / Math.max(1, state.transfer.order.length));
      case 'reflect':
        return 95;
      case 'report':
        return 100;
      default:
        return 0;
    }
  }

  function stageLabel(state) {
    if (!state || state.stage === 'intro') return 'Not started';
    return (
      {
        pre: 'Check-in',
        followup: 'Check-in',
        path: 'Path ready',
        learn: 'Learning and practice',
        transfer: 'New situations',
        reflect: 'Almost done',
        report: 'Completed'
      }[state.stage] || ''
    );
  }

  ML.engine = {
    STATUSES,
    STATUS_LABELS,
    MODES,
    MODE_FOR_STATUS,
    DEFAULT_SETTINGS,
    settings,
    orderedConcepts,
    question,
    clarifySpec,
    evaluate,
    createState,
    task,
    isConsistent,
    start,
    answer,
    next,
    back,
    reflect,
    startRetry,
    pickFollowUp,
    conceptStatus,
    diagnosticStatus,
    initialResult,
    statusLabel,
    lessonCards,
    supportContent,
    report,
    metrics,
    exportData,
    progress,
    stageLabel
  };
})((globalThis.ML = globalThis.ML || {}));
