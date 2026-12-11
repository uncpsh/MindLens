/*
 * Content validator.
 * Checks that a module's data can drive the learning engine: every answer option is
 * mapped to evidence, every id resolves, and each concept has the lessons, practice and
 * transfer items the engine needs. Run it in Node with `node tests/run-tests.js`; the
 * browser also prints any problems to the console when the site loads.
 */
(function (ML) {
  'use strict';

  const MAPPINGS = ['correct', 'misconception', 'inaccurate', 'unsure', 'clarify', 'evidence', 'none'];

  // Minimum content per module suggested in section 20 of the brief.
  const MINIMUMS = { concepts: 3, misconceptions: 3, preAssessment: 2, followUps: 3, practice: 6, transfer: 6 };

  function validateModule(mod) {
    const errors = [];
    const warnings = [];
    const err = (m) => errors.push(m);
    const warn = (m) => warnings.push(m);

    if (!mod || !mod.id) {
      err('Module is missing an id.');
      return { errors, warnings };
    }

    const conceptIds = new Set((mod.concepts || []).map((c) => c.id));
    const misIds = new Set((mod.misconceptions || []).map((m) => m.id));

    ['title', 'description', 'objectives', 'concepts', 'misconceptions', 'preAssessment', 'followUps', 'lessons', 'practice', 'transfer', 'references', 'reviewStatus'].forEach(
      (field) => {
        if (mod[field] == null) err(`Missing field "${field}".`);
      }
    );

    (mod.misconceptions || []).forEach((m) => {
      if (!conceptIds.has(m.concept)) err(`Misconception ${m.id} points to unknown concept ${m.concept}.`);
    });
    (mod.concepts || []).forEach((c) => {
      (c.prerequisites || []).forEach((p) => {
        if (!conceptIds.has(p)) err(`Concept ${c.id} lists unknown prerequisite ${p}.`);
      });
      if (c.misconception && !misIds.has(c.misconception)) err(`Concept ${c.id} lists unknown misconception ${c.misconception}.`);
    });
    try {
      ML.engine.orderedConcepts(mod);
    } catch (e) {
      err(e.message);
    }

    const seen = new Set();
    const groups = [
      ['Check-in question', mod.preAssessment || [], true],
      ['Follow-up question', mod.followUps || [], true],
      ['Practice question', mod.practice || [], false],
      ['Transfer question', mod.transfer || [], false]
    ];
    groups.forEach(([label, list, diagnostic]) => {
      list.forEach((q) => {
        if (!q.id) return err(`${label} without an id.`);
        if (seen.has(q.id)) err(`Duplicate question id ${q.id}.`);
        seen.add(q.id);
        if (!conceptIds.has(q.concept)) err(`${label} ${q.id} has unknown concept ${q.concept}.`);
        if (!q.prompt) err(`${label} ${q.id} has no prompt.`);
        checkQuestion(mod, q, `${label} ${q.id}`, diagnostic, conceptIds, misIds, err, warn);
        if (!diagnostic && !q.explanation) warn(`${label} ${q.id} has no explanation for the accurate answer.`);
        if (!diagnostic && (q.level == null) && label === 'Practice question') err(`${label} ${q.id} needs a support level (1-3).`);
      });
    });

    // Lessons, practice levels and transfer coverage for every concept.
    (mod.concepts || []).forEach((c) => {
      const lesson = (mod.lessons || {})[c.id];
      if (!lesson) {
        err(`Concept ${c.id} has no lesson.`);
      } else {
        if (!lesson.challenge) warn(`Lesson ${c.id} has no challenge scenario.`);
        else {
          (lesson.challenge.options || []).forEach((o) => {
            if (!o.bridge) warn(`Lesson ${c.id} challenge option ${o.id} has no bridge text.`);
          });
        }
        if (!lesson.cards || !lesson.cards.length) err(`Lesson ${c.id} has no idea cards.`);
        else if (!lesson.cards.some((card) => card.core)) err(`Lesson ${c.id} needs at least one core card for shorter paths.`);
        if (!lesson.support || lesson.support.length < 2) warn(`Lesson ${c.id} should have two support activities (it has ${(lesson.support || []).length}).`);
      }
      const practice = (mod.practice || []).filter((p) => p.concept === c.id);
      [1, 2, 3].forEach((level) => {
        if (!practice.some((p) => p.level === level)) warn(`Concept ${c.id} has no level ${level} practice question.`);
      });
      const transfer = (mod.transfer || []).filter((t) => t.concept === c.id);
      if (transfer.length < 2) err(`Concept ${c.id} needs at least two transfer questions (it has ${transfer.length}).`);
      if (!(mod.followUps || []).some((f) => f.concept === c.id)) warn(`Concept ${c.id} has no follow-up question.`);
    });

    Object.keys(MINIMUMS).forEach((key) => {
      const n = (mod[key] || []).length;
      if (n < MINIMUMS[key]) warn(`Only ${n} ${key}; the brief suggests at least ${MINIMUMS[key]}.`);
    });

    if (mod.reviewStatus !== 'reviewed') warn(`Content review status is "${mod.reviewStatus}". It must be reviewed before use with young people.`);

    return { errors, warnings };
  }

  function checkQuestion(mod, q, where, diagnostic, conceptIds, misIds, err, warn) {
    const type = q.type || 'single';
    if (type === 'match') {
      if (diagnostic) err(`${where}: matching questions can't be used for diagnosis.`);
      const targets = new Set((q.targets || []).map((t) => t.id));
      if (!q.items || q.items.length < 2) err(`${where} needs at least two items to match.`);
      (q.items || []).forEach((item) => {
        if (!targets.has(item.answer)) err(`${where} item ${item.id} answer ${item.answer} is not a target.`);
        Object.keys(item.misconceptions || {}).forEach((t) => {
          if (!misIds.has(item.misconceptions[t])) err(`${where} item ${item.id} maps to unknown misconception.`);
        });
      });
      return;
    }
    if (!q.options || q.options.length < 2) return err(`${where} needs at least two options.`);
    const ids = new Set();
    q.options.forEach((o) => {
      if (ids.has(o.id)) err(`${where} has duplicate option id ${o.id}.`);
      ids.add(o.id);
      const tags = MAPPINGS.filter((k) => o[k]);
      if (type === 'single' && tags.length !== 1) err(`${where} option ${o.id} needs exactly one mapping (found: ${tags.join(', ') || 'none'}).`);
      if (o.misconception && !misIds.has(o.misconception)) err(`${where} option ${o.id} maps to unknown misconception ${o.misconception}.`);
      (o.evidence || []).forEach((e) => {
        if (!conceptIds.has(e.concept)) err(`${where} option ${o.id} gives evidence for unknown concept ${e.concept}.`);
        if (e.misconception && !misIds.has(e.misconception)) err(`${where} option ${o.id} maps to unknown misconception ${e.misconception}.`);
      });
      if (o.clarify) {
        const spec = ML.engine.clarifySpec(mod, q);
        if (!spec) err(`${where} option ${o.id} asks for clarification, but there are no clarifying statements.`);
        else checkStatements(spec, where, conceptIds, misIds, err);
      }
      if (!diagnostic && (o.misconception || o.inaccurate) && !o.feedback && type === 'single') {
        warn(`${where} option ${o.id} has no targeted feedback.`);
      }
    });
    if (type === 'single' && !diagnostic && q.options.filter((o) => o.correct).length !== 1) {
      err(`${where} needs exactly one accurate option.`);
    }
    if (type === 'multi' && !q.options.some((o) => o.correct)) err(`${where} needs at least one accurate option.`);
    if (type === 'single' && !q.options.some((o) => o.unsure)) warn(`${where} has no "I'm not sure" option.`);
    if (diagnostic && !q.options.some((o) => o.clarify)) warn(`${where} has no "different interpretation" option.`);
  }

  function checkStatements(spec, where, conceptIds, misIds, err) {
    if (!spec.statements || spec.statements.length < 2) err(`${where} clarifying step needs statements.`);
    if (!(spec.statements || []).some((s) => s.none)) err(`${where} clarifying step needs a "None of these" statement.`);
    (spec.statements || []).forEach((s) => {
      if (s.misconception && !misIds.has(s.misconception)) err(`${where} statement ${s.id} maps to unknown misconception.`);
      if (s.concept && !conceptIds.has(s.concept)) err(`${where} statement ${s.id} has unknown concept.`);
    });
  }

  ML.validate = { module: validateModule };
})((globalThis.ML = globalThis.ML || {}));
