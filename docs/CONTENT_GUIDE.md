# Writing a MindLens module

Everything a student sees in a module comes from one content file. The engine supplies the logic: follow-ups, paths, fading support, transfer and the report. To add a module, write content; no code changes are needed.

`content/modules/stress.js` is the complete reference. Copying it and replacing the content is the fastest way to start.

## Add a module

1. **Check the catalog entry.** All six modules are already listed in `content/catalog.js` with their id, `tone` (the topic color, see DESIGN.md), topics and goal. Modules 2–6 also have `plannedMisconceptions`, the brief’s starting framework. The engine uses only the `misconceptions` in each module’s own file.
2. **Create `content/modules/<id>.js`** and register it. The id must match the catalog:

   ```js
   (function (ML) {
     'use strict';
     ML.content.registerModule({
       id: 'emotions',
       version: '0.1.0',
       reviewStatus: 'draft',
       // ...
     });
   })((globalThis.ML = globalThis.ML || {}));
   ```

   Once registered, the module stops showing “Being written” and can be started.
3. **Load it.** In `index.html`, add `<script src="content/modules/<id>.js"></script>` after the other module files. The tests find every file in `content/modules/` on their own.
4. **Check it.** Run `node tests/check-module.js <id>`. It validates the content, checks the minimum amounts, and sends simulated students through the whole module (accurate, misconceptions, “I’m not sure” and 200 random ones); all of them must reach the report. `node tests/run-tests.js` runs the same checks for every module. The browser console also lists validation errors and warnings when the site loads. Errors break the learning flow and must be fixed. Warnings point to things the brief asks for, such as a missing “I’m not sure” option.
5. **Try it as different students.** Go through the module at least three times: mostly accurate, mostly misconceptions, and “I’m not sure” throughout. Each should get a different path.

## The parts of a module

| Field | What it is |
|---|---|
| `id`, `version` | Module id (matches the catalog) and content version. Increase `version` whenever content changes; downloaded learning records include it. |
| `reviewStatus`, `reviewNote` | `'draft'` until qualified reviewers have checked the content. The note is shown on the module page. |
| `settings` | `maxFollowUps` (3), `maxSupportRounds` (2), `exitLevel` (2). Keep the defaults unless there’s a reason. |
| `objectives` | What a student should be able to do afterwards. Shown on the module page. |
| `concepts` | The key ideas, 3 or more. |
| `misconceptions` | Common inaccurate ideas, each tied to one concept. |
| `preAssessment` | The check-in: 2 scenarios. |
| `followUps` | Targeted follow-up questions, ideally 2 per concept. |
| `conceptClarify` | Statements for “I see it differently” on follow-ups, one set per concept. |
| `lessons` | One lesson per concept: a challenge, idea cards and two support activities. |
| `practice` | Practice questions at three support levels, at least one per level per concept. |
| `transfer` | New situations, at least two per concept. |
| `completion`, `references` | The mastery rule and the sources the content is based on. |

Keep ids stable once students have used a module. If saved progress points to an id that no longer exists, the student is asked to start that module again.

### Concepts and misconceptions

```js
concepts: [
  { id: 'C02-1', title: 'Naming emotions', misconception: 'M02-A', prerequisites: [], summary: '…' }
],
misconceptions: [
  { id: 'M02-A', concept: 'C02-1', statement: 'Emotions are either good or bad.', note: 'Authoring note, not shown.' }
]
```

`prerequisites` sets the teaching order: a concept is taught after the concepts it lists.

### Questions and answer options

Every option needs exactly one mapping. This is how the engine reads an answer:

| Mapping | Meaning |
|---|---|
| `correct: true` | Accurate understanding of the question’s concept |
| `misconception: 'M02-A'` | Evidence of a catalogued misconception |
| `inaccurate: true` | Inaccurate, but not a catalogued misconception |
| `unsure: true` | “I’m not sure.” Counts as not enough information, never as wrong. |
| `clarify: true` | “I have a different interpretation.” Opens the clarifying statements. |
| `evidence: [{ concept, kind, misconception }]` | Optional, for one option that says something about several concepts |

Check-in and follow-up questions should always include an `unsure` and a `clarify` option. A check-in question with a `clarify` option needs its own `clarify: { prompt, statements }`, ending with `{ id: 'none', text: 'None of these', none: true }`.

```js
{
  id: 'E-PRE-1',
  concept: 'C02-1',
  scenario: {
    characters: [{ name: 'Priya' }],
    text: 'Priya got the lead role in the school play. She feels proud, but her stomach is in knots.'
  },
  prompt: 'What’s going on for Priya?',
  options: [
    { id: 'A', text: '…', misconception: 'M02-A' },
    { id: 'B', text: '…', correct: true },
    { id: 'C', text: 'I have a different interpretation.', clarify: true },
    { id: 'D', text: 'I’m not sure.', unsure: true }
  ],
  clarify: { prompt: 'Which of these are closest to what you think?', statements: [ /* … */ ] }
}
```

A scenario can show one or more `characters` with `text`, or two people side by side with `compare: [{ name, …, text }, …]`.

**Characters** aren’t drawn. A scenario shows the story text in a tinted card; when people are compared or can be tapped for more detail, each one is shown by the first letter of their name. The only field the interface uses is `name`. Older appearance fields (`mood`, `hair`, `skin`, `hairColor`, `shirt`) are ignored, so they can stay in existing content.

### Lessons

Each concept has a lesson:

- **`challenge`**: a situation to think about before any explanation. Every option has a `bridge`, the first thing the student reads afterwards, which starts from their own answer.
- **`cards`**: the ideas, shown one at a time. Mark the essential ones `core: true`; shorter paths show only those, so at least one is required. Card kinds:
  - text (no `kind`): `title`, `body`, `points`, `aside`
  - `factors`: `title`, `body`, `factors: [{ label, text }]`, shown as expandable rows
  - `compare-table`: `title`, `columns`, `rows: [{ label, values }]`, `takeaway`
  - `reframe`: `title`, `common` (the misconception), `better` (the more accurate idea), `also`
  - `summary`: `title`, `points`, and optionally `extra: { title, points, note }`
- **`support`**: two activities that explain the idea another way, used after a misconception in practice or a miss in a new situation. Kinds:
  - `analogy`: `title`, `intro`, `body`, `check: { question, answer }`
  - `walkthrough`: `title`, `intro`, `scenario`, `steps: [{ question, answer }]`, `takeaway`
  - `timeline`: `title`, `intro`, `timelines: [{ label, steps }]`, `takeaway`
  - `recap`: `title`, `body`, `cards` (any card kinds)

### Practice

```js
{
  id: 'E-P1-1', concept: 'C02-1', level: 1, type: 'multi',
  scenario: { /* … */ }, prompt: '…',
  options: [ /* … */ ],
  hints: ['…', '…'],
  scaffold: 'A step-by-step nudge shown after “I’m not sure” or a partial answer.',
  partialFeedback: 'Shown when some, but not all, of the answer is there.',
  explanation: 'Why the accurate answer fits. Always shown after answering.'
}
```

- `level`: 1 (two hints), 2 (one hint) or 3 (no hints). Students move up as they answer accurately.
- `type`: `single` (one accurate option), `multi` (choose all that apply) or `match` (`items: [{ id, text, answer }]` and `targets: [{ id, label }]`). Matching can’t be used in the check-in.
- Give every misconception option its own `feedback`, explaining why that idea doesn’t fit this situation.

### New situations (transfer)

Same shape as a single-choice practice question, with no hints. Use situations and characters that don’t appear anywhere else in the module, so the student has to apply the idea rather than recognize it. At least two per concept: the second is used after a refresher.

## Writing rules

These come from the brief’s safety and quality requirements.

- **Educational, never clinical.** Explain ideas and situations. Don’t diagnose, give personal clinical advice, or suggest a student has a condition.
- **Fictional characters only.** Never ask students about their own experiences, symptoms or trauma.
- **A misconception is a common idea, not a problem with the student.** Feedback explains why another idea fits better, without judgment.
- **Feedback explains why.** “Correct” or “Incorrect” alone is never enough.
- **Keep it plain.** Short sentences, everyday words, a 13-year-old as the reader. US English, sentence case, typographic apostrophes (’).
- **Don’t invent sources.** List only references you have checked, in `references`, with what each was used for. Leave `reviewStatus: 'draft'` until reviewers have signed off.
- **Show support, don’t promise it.** Point to the Support and resources page where it fits; never imply that MindLens is watching answers or can help in an emergency.

## Support services

Services are in `content/resources.js`, by region, each with a name, contact methods, hours, audience and official website. Check every number against the service’s own website, update the `checked` date, and add regions your students need.
