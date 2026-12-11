# MindLens

A scenario-based, adaptive learning platform that helps teenagers (13–18) explore mental health ideas: it finds out what a student already thinks, notices common misconceptions, builds a personal learning path, fades support as understanding grows, and checks understanding in situations the student hasn’t seen before.

> MindLens is an educational learning platform, not a diagnostic tool or a substitute for professional mental health support.

## Status

Prototype, covering phases 1–3 of the product brief:

- Every page in the brief works: home, My learning (dashboard), module list, module overview, check-in, follow-up questions, learning path, lessons, guided practice, new situations (transfer), learning report, concept review, another scenario, About, Support and resources.
- The adaptive engine is complete and rule-based (no AI service).
- **All six modules have full content**, each with 3 key ideas, a check-in, follow-ups, lessons, 12 practice items and 6 new situations:

  | Module | Key ideas |
  |---|---|
  | 1. Stress & Academic Pressure | How stress affects us · Same situation, different reactions · Everyday stress or something more? |
  | 2. Emotional Awareness & Regulation | What emotions do · Same event, different feelings · Managing isn’t hiding |
  | 3. Understanding Anxiety & Depression | Everyday worry or something more? · More than sadness · Not always visible |
  | 4. Self-Identity & Self-Esteem | Worth has many parts · What feeds show · Confident and still unsure |
  | 5. Relationships & Social Belonging | Belonging without agreeing · Lonely in a crowd · Boundaries and closeness |
  | 6. Mental Health Literacy & Help-Seeking | You don’t need a diagnosis · Reaching out takes strength · You don’t need the right words |

- All content is a **draft**. It needs literature verification and review by qualified mental health educators before it is used with young people. Each module lists its sources in `references`; [docs/REVIEW_NOTES.md](docs/REVIEW_NOTES.md) lists what reviewers should look at first. To add or change a module, see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Run it

No build step and no dependencies. Either:

- open `index.html` in a browser, or
- serve the folder, which is closer to how it will be hosted:

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>. Any static host (GitHub Pages, Netlify, a school web server) works the same way: upload the folder as it is.

## Test it

The engine and content tests need Node 18 or later:

```bash
node tests/run-tests.js
```

They simulate students who answer in different ways and check the follow-ups, learning paths, feedback branches, transfer results and report data, including 300 random students who must all reach a consistent report. Every module in `content/modules/` also gets generic checks: validation, the brief’s minimum amounts, and accurate, misconception, “I’m not sure” and 200 random students who must all reach the report. To check one module while writing it:

```bash
node tests/check-module.js emotions
```

## How a module works

1. **Check-in.** Two everyday scenarios with fictional characters. Every question offers “I’m not sure” and “I have a different interpretation” (which opens a few statements to choose from).
2. **Follow-up questions** (up to 3). Asked when an answer suggests a misconception, answers conflict, the student is unsure, or an idea wasn’t covered yet. A single answer only marks a *potential* misconception; a follow-up checks it before anything is decided.
3. **Learning path.** Each key idea gets a mode from what the student showed:

   | What the check-in showed | Mode | What happens |
   |---|---|---|
   | A confirmed or likely misconception | Look closer | Think about a situation first, then rebuild the idea, then practice from full support |
   | Mixed or partly accurate answers | Strengthen | A situation to think about, the core ideas only, then practice from some support |
   | Not enough information | Explore together | Build the idea step by step, then practice |
   | Clear understanding | Go deeper | Straight to a harder situation, no hints |

4. **Practice with fading support.** Level 1 has two hints, level 2 has one, level 3 has none. Accurate answers move up a level. A misconception leads to the idea explained another way, in a new situation, at most twice; after that MindLens suggests pausing and marks the idea for review.
5. **New situations (transfer).** One new situation per idea, without hints. A miss gets a short refresher and a second, different situation. First tries and tries after a refresher are recorded separately.
6. **Learning report.** What the student explored, their path, the status of each idea, before-learning versus first-try-in-new-situations (only for ideas assessed at both points; otherwise “Not assessed”, never zero), confidence shown separately from demonstrated understanding, and next steps.

Finishing pages never counts as mastery: an idea is only “Demonstrated transfer” after an accurate first try in a new situation.

## Privacy and safety

- No account, no server, no analytics. Progress is saved in this browser’s `localStorage` under one key, `mindlens:v1`.
- Nothing a student writes is saved. Optional “explain your thinking” notes stay in memory for the open tab and disappear on refresh. They aren’t scored, used for the path, or included in downloads.
- No names, contact details or other personal information are asked for.
- Students can skip any optional question, pause and come back, or clear everything with **Reset my learning** on the My learning page.
- MindLens doesn’t diagnose, give personal clinical advice, or monitor answers for risk, and says so. The Support and resources page lists free, confidential services for several regions and the emergency number to call.

## Research data

The report’s **Download my learning record** button saves a JSON file with the module version, the learning path, each idea’s status, every answer’s choice and result, and the evaluation measures from the brief: initial accuracy, misconceptions before learning, follow-up questions, first-attempt transfer, transfer after support, learning activities, hints used, support rounds, confidence before and after, perceived change, helpfulness and completion. Free text is never included.

## Project structure

```
index.html              Page shell, navigation and script order
css/styles.css          All styles: tokens, components, responsive, print, reduced motion
fonts/                  Figtree and Source Serif 4 (self-hosted woff2, SIL Open Font License)
js/core/                Logic with no DOM, also loaded by the tests
  util.js                 Small helpers
  registry.js             Content registry (catalog, modules, resources)
  engine.js               Adaptive engine: evidence, statuses, paths, practice, transfer, report
  validate.js             Content checks, logged to the browser console
  store.js                localStorage progress and memory-only notes
js/ui/                  Interface
  graphics.js             Icons, status glyphs, character initials and the logo (SVG)
  components.js           Shared components: questions, feedback, lesson cards
  motion.js               Scroll and motion effects, reset on every route (see DESIGN.md, Motion)
  pages/*.js              One file per group of pages
js/app.js               Hash router, flow guard, focus management
content/
  catalog.js              The six modules shown on the dashboard
  modules/*.js            Learning content, one file per module
  resources.js            Support services by region (checked December 2026)
tests/run-tests.js      Engine and content tests
tests/check-module.js   Generic checks for any module (also run by run-tests.js)
docs/REVIEW_NOTES.md    What content reviewers should check first
docs/CONTENT_GUIDE.md   How to write or add a module
docs/restyle/           Before/after screenshots of the visual redesign
DESIGN.md               Design system: color roles, type, spacing, components, accessibility rules
```

The look is defined in `DESIGN.md`; components use the tokens on `:root` in `css/styles.css`, never raw colors. Fonts are served from `fonts/`, so the site makes no requests to other sites.

## Before using with students

- Have the module content reviewed by qualified mental health educators, then change `reviewStatus` from `'draft'`.
- Re-check the support services in `content/resources.js` for the regions you serve, and update `checked`.
- Run an accessibility review with real assistive technology (the prototype supports keyboard use, visible focus, reduced motion and screen-reader labels, but hasn’t been audited).
- Pilot with a small group of students and collect the UX feedback the brief describes.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. If a browser blocks storage, MindLens still works but says that progress will be lost when the page closes.
