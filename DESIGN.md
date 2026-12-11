# MindLens design system

MindLens is for students who may already be anxious about exams. The interface should feel warm, quiet and unhurried, never clinical and never childish.

- **Warmth** comes from cream pages, warm near-black text, big rounded corners, pill buttons and one bright apricot accent.
- **Calm** comes from lots of whitespace, medium-weight headlines, and very light tinted blocks in place of borders.
- **Avoid:** hospital coldness, grey-green everywhere, purple anywhere, gradients, glassmorphism, emoji as icons, and heavy 800-weight headlines.

All tokens live on `:root` in `css/styles.css`. Pages and components use token names only. The three exceptions are listed under [Implementation](#implementation).

## Color

Every text/background pair below meets WCAG AA (4.5:1 for text, 3:1 for UI parts). Ratios were measured with the WCAG formula.

### Surfaces and text

| Token | Value | Role |
|---|---|---|
| `--cream` | #FAF6F1 | Page background |
| `--paper` | #FFFFFF | Surfaces: cards, answer options, inputs. Also text on `--ink` and `--green`. |
| `--ink` | #2B2724 | Body text and headings (13.8:1 on cream), primary buttons, focus rings, the border of a selected answer |
| `--ink-hover` | #48413B | Primary button hover |
| `--muted` | #6B625A | Secondary text, meta, unselected radio and checkbox outlines. At least 4.9:1 on cream, paper and every tint. |
| `--line` | #ECE5DC | Dividers, quiet outlines, progress tracks |
| `--line-strong` | #958A80 | Borders of text fields and selects (3.4:1 on paper), hover outlines |

### Accent

| Token | Value | Role |
|---|---|---|
| `--apricot` | #F2A36B | The one bright accent, for highlights and small illustrations only. It's used for the brand mark, step numbers, list bullets, link underlines and the empty-state sun. **Never text.** Ink text on apricot is 7.2:1. |
| `--apricot-deep` | #9A4A16 | Apricot as text, when text must carry the accent (5.8:1 on cream). Also the text color of misconception status tags. |
| `--highlight` | #FDEBDD | The apricot wash behind a selected answer or scale option |

### Progress and completed states

Green means progress or done, nothing else.

| Token | Value | Role |
|---|---|---|
| `--green` | #4E7F6A | Progress fills, finished steps, the Demonstrated transfer tag. Paper text on it is 4.6:1. |
| `--green-deep` | #3F6B59 | Text and icons for completed states (5.6:1 on cream). `--green` itself is only 4.3:1 on cream, so it is never used for text. |

### Topic tints

One flat tint per module, with a deep variant for the module's icon and any text on the tint. Pages and cards pick a tone with `data-tone`, which sets `--tint` and `--tint-deep`.

| Module | Tint | Deep | Deep on tint |
|---|---|---|---|
| Stress & Academic Pressure | `--peach` #FDEBDD | `--peach-deep` #9A4A16 | 5.4:1 |
| Emotional Awareness & Regulation | `--butter` #FBF1D0 | `--butter-deep` #755400 | 6.2:1 |
| Understanding Anxiety & Depression | `--sky` #E3EEF8 | `--sky-deep` #2B5A85 | 6.2:1 |
| Self-Identity & Self-Esteem | `--sand` #F1EAE0 | `--sand-deep` #6A5640 | 5.8:1 |
| Relationships & Social Belonging | `--rose` #F8E4E8 | `--rose-deep` #963A55 | 5.7:1 |
| Mental Health Literacy & Help-Seeking | `--mint` #E2F1EA | `--mint-deep` #1F6A5E | 5.5:1 |

The tints have a few fixed meanings outside their topics, so a color reads the same everywhere:

| Tint | Also used for |
|---|---|
| `--sand` | Neutral callouts: notices, the content note, “what you chose” bridges, “common idea” blocks |
| `--butter` | Hints and “let’s think it through” feedback |
| `--sky` | Informational feedback, such as a pause |
| `--peach` | Misconception status tags and “look at it another way” feedback |
| `--mint` | Good feedback and the Demonstrated understanding tag |
| `--rose` | The emergency banner on Support and resources, and form errors (text in `--rose-deep`) |

### Learning status

Status is never shown by color alone: every tag has a lens glyph and a label.

| Status | Background | Text and glyph |
|---|---|---|
| Not assessed | none, 1px `--line-strong` outline | `--muted` |
| Insufficient evidence | `--sand` | `--sand-deep` |
| Potential misconception, Needs targeted learning | `--peach` | `--apricot-deep` |
| Developing understanding | `--butter` | `--butter-deep` |
| Demonstrated understanding | `--mint` | `--green-deep` |
| Demonstrated transfer | `--green` | `--paper` |

### Home bands

The home page is a run of bands. As each section reaches the middle of the screen, the page background changes to its band (`body[data-bg]`, see [Motion](#motion)). Every band color is defined with `light-dark()`. The site is light-only for now: `color-scheme` isn't set, so the light value is the one in use, and the dark values are ready for a site-wide dark mode.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--band-cream` | `--cream` | #1E1A17 | The hero, Try a scenario, and what MindLens is and isn’t. Also the page background on every other page. |
| `--band-butter` | `--butter` | #2A2414 | Made for exam weeks |
| `--band-sky` | `--sky` | #16222E | How a topic works |
| `--band-mint` | `--mint` | #13261F | The breathing pause |
| `--band-peach` | `--peach` | #2E1F17 | The topic carousel |
| `--band-night` | #2A201B | #120E0C | The closing band, a deep warm night. The footer continues it on the home page. |
| `--on-band` | `--ink` | #F3ECE4 | Text on the light bands |
| `--on-band-muted` | `--muted` | #C7BBAE | Secondary text on the light bands (5.1:1 on sky, the lowest) |
| `--on-night` | #F7EFE6 | #F7EFE6 | Text on the night band (14.0:1) |
| `--on-night-muted` | #D9CCBF | #D6C9BC | Secondary text on the night band (10.1:1) |
| `--on-night-line` | #5A4A40 | #3F332C | Rules on the night band: the horizon under the sun and the line above the footer. Decoration only. |
| `--on-night-pill` | #44362E | #2E2420 | The current and hovered nav link in the header over the night band (10:1 with `--on-night`) |

`body[data-bg]` sets the band in use:
- `--page-bg`, plus `--band-ink` and `--band-muted` for text.
- `--band-btn-bg`, `--band-btn-ink` and `--band-btn-shadow` for the primary button. It is ink with an apricot hover shadow on the light bands. On the night band it turns `--apricot` with `--ink` text (7.2:1), and its hover shadow is `--on-night`.
- The `--header-*` values below, so the header turns dark over the night band.

Cards, the phone mock-up and the scenario demo keep their own colors on every band.

| Token | Value | Role |
|---|---|---|
| `--header-solid` | `--paper` at 94% (`color-mix`); `--band-night` at 97% over the night band | The header background after 24px of scroll |
| `--header-ink`, `--header-line`, `--header-pill`, `--header-chip` | `--ink`, `--line`, `--sand`, `--paper`; over the night band `--on-night`, `--on-night-line`, `--on-night-pill`, transparent | The header’s text, bottom line, current-link pill, and the Resources and Menu buttons. The open mobile menu always uses the light values. |
| `--shape-cloud`, `--shape-cloud-deep` | #CFE0F0, #A9C5DF | The cloud in the hero art and the line under it. Shapes are decoration only, **never text** and never behind text. |
| `--shape-leaf` | #8DBFA6 | The leaf in the hero art (with a `--green` midrib), the ring around the breathing circle, and the middle bar of “Support fades as you go” in the phone |
| `--shape-pebble`, `--shape-pebble-deep` | #DCCDBA, #BFAD96 | The stacked stones in the hero art |
| `--shape-sun-light` | #F6BB90 | The light spot on the hero sun |

The sun in the hero and the closing band is `--apricot`, and it is always flat.

## Typography

- **Figtree** for the interface, self-hosted from `fonts/` as a variable font (weights 400–700).
- **Source Serif 4** for scenario and story text only, so situations read like short stories.
- Both are loaded with `@font-face` and `font-display: swap`. No font or other resource is ever fetched from another site.

| Token | Size | Use |
|---|---|---|
| `--text-h1` | clamp(2.5rem, 5vw, 3.75rem), weight 600, letter-spacing −0.02em, line-height 1.08 | Page titles |
| `--text-h1-task` | clamp(1.875rem, 1.25rem + 2vw, 2.5rem), weight 600 | Page titles inside a learning step. See the note below. |
| `--text-h2` | clamp(1.625rem, 1.25rem + 1.2vw, 2rem), weight 600 | Section titles |
| `--text-h2-home` | clamp(2rem, 1.25rem + 2.4vw, 3rem), weight 600, letter-spacing −0.02em, line-height 1.08 | Section titles on the home page, and the step titles in How a topic works |
| `--text-h3-home` | 1.375rem, weight 600 | The three reasons in Made for exam weeks |
| `--text-h3` | 1.25rem, weight 600 | Card titles, question prompts |
| `--text-lg` | 1.1875rem | Ledes, lesson body |
| `--text-md` | 1.0625rem (17px), line-height 1.6 | Body |
| `--text-sm` | 0.9375rem | Secondary text, buttons in tight places |
| `--text-xs` | 0.875rem | Tags, captions (the smallest size used) |
| `--text-story` | 1.25rem, line-height 1.65 | Scenario text, in Source Serif 4 |

- Lines are kept under about 70 characters with `--measure: 65ch`.
- Headings never go above weight 600.
- Labels are in sentence case. There are no all-caps eyebrows.

**Note on task titles.** Pages inside the learning flow (check-in, lessons, practice, new situations, report) use `--text-h1-task`. It keeps the heading a real h1 but makes it smaller, so the scenario stays in view on a laptop or phone. Every other page title uses `--text-h1`.

## Space, shape and depth

- **Spacing** follows an 8px scale: `--space-8`, `-16`, `-24`, `-32`, `-40`, `-48`, `-64`, `-80`, `-96` and `-128`. A `--space-4` half-step is used only for hairline adjustments.
- **Sections** are separated by `--section-gap`, clamp(64px, 8vw, 128px).
- **Radius:** `--radius-card` 24px for cards; `--radius-inner` 16px for blocks inside cards; `--radius-input` 14px for answer options, inputs and selects; `--radius-pill` for buttons, tags and nav links.
- **Shadow:** none by default. `--shadow-raised` is a single soft shadow, used only for raised cards: the featured module, the continue card, the empty state, the module start panel, the home scenario demo and the mobile menu. `--shadow-phone` is a flat offset shadow (1.1em down and right, no blur, ink at 7%) behind the phone mock-ups, in the same flat language as the primary button’s hover shadow.
- **Header height:** `--header-h` (68px) at the top of the page and `--header-h-solid` (60px) once it turns solid. Anything sticky sits under `--header-h-solid`.
- **Layout:** pages are up to `--page-max` (1120px) wide, plus `--gutter`. The home page is wider, up to `--home-max` (1280px), and the header and footer follow it there. Learning steps and reading pages are a centered `--column` (720px). Everything is left-aligned within its column.

## Components

| Component | Spec |
|---|---|
| Primary button | `--ink` pill with `--paper` text, weight 600, min height 48px (56px large). On hover it lifts by (−2px, −2px) and leaves a flat 4px `--apricot` offset shadow. On the home page’s night band it is an `--apricot` pill with `--ink` text and an `--on-night` shadow. |
| Secondary button | `--paper` pill with a 1px `--line` border and `--ink` text |
| Quiet button | Text with an apricot underline, sand pill on hover |
| Links | `--ink` text with a 2px `--apricot` underline. On hover an ink underline slides in over it from the left (`background-size` 0 → 100%). Both lines are solid-color background images, not visible gradients. Navigation links and links with their own look (buttons, cards) have no underline. |
| Header | Transparent at the top of the page. After 24px of scroll it gets `.solid`: a `--header-solid` layer, a 1px bottom line, and 8px less height. Over the home page’s night band it turns dark with light text (the `--header-*` values). |
| Phone mock-up | A small copy of a real MindLens screen with the Stress module’s own text and button labels, sized in `em` from `--ph`. An ink frame with a notch, a `--paper` screen, the five steps of a topic as dashes at the top (done and current in `--apricot`), and `--shadow-phone`. In the hero it tilts −4°. It’s decoration (`aria-hidden`); the text beside it carries the content. |
| Topic carousel | A native horizontal scroller with mandatory snap points and a hidden scrollbar. 48px Previous and Next buttons, the Left and Right arrow keys on the focused track, and a “1 of 6” counter (`aria-live="polite"`). Cards not fully in view sit at opacity .5 and scale .96. Ready topics link to where the student is in them; “Coming soon” cards aren’t links. |
| Topic card (home) | A `--paper` card with an 8px frame around a `--tint` panel holding the topic’s icon and a paper disc (50% opacity) in the corner. The frame keeps a card visible on a band of the same tint. Below: title, description, time, and the student’s status (“Ready to explore”, “In progress” or “Completed” in `--green-deep`, or “Coming soon” in `--ink`). |
| Reasons list (home) | Made for exam weeks: the time a topic takes as a large `--apricot-deep` figure, and three reasons, each with a 48px `--paper` icon circle, separated by 1px `--line-strong` rules. |
| Closing band (home) | The suggested next topic (one in progress, else one not started) with its button and a link to all topics, beside a flat sun on a horizon line. The footer below continues the night band. |
| Cards | `--paper`, 24px radius, no border, no shadow (unless raised) |
| Tinted blocks | `--tint` or one of the fixed-meaning tints, 16–24px radius, no border |
| Answer options | `--paper`, 14px radius, 1px `--line` border. Selected: 2px `--ink` border and `--highlight` background. “I’m not sure” and similar options have a dashed border. |
| Scenarios | A calm tinted card (`--tint`) with serif story text. When people are compared, each person gets a white inner block with their name. There are no character illustrations. |
| Progress | An 8px `--line` track with a `--green` fill and a text label beside it |
| Status tags | Pills with a lens glyph. See [Learning status](#learning-status). |

## Motion

Many students arrive anxious, so motion is slow and calm. It shows how the page is built and answers what the student does. It never competes with reading.

### Rules

- **Animate `transform` and `opacity` only.** The brief makes three exceptions: the home page background color between bands, the primary button’s offset shadow, and the link underline’s `background-size`. Buttons and options also keep their 150ms color change.
- **Scroll-linked effects** run in `requestAnimationFrame` from passive scroll listeners, and only while their section is near the viewport (an IntersectionObserver switches them on and off).
- **Scripts own `transform`.** Anything a script moves is centered with the CSS `translate` property, so the two never fight.
- **One motion scope per route.** The app is a hash-routed single page. Each render calls `ML.motion.begin()` (`js/app.js`), and starting a new scope ends the old one: its observers are disconnected and its listeners removed. Leaving the home page also resets the background at once, without a fade.
- **Nothing is hidden without scripts.** Reveal styles apply only when `<html>` has `.js`. A small script in `index.html` removes `.js` after 2.5s if motion never started.
- **Reduced motion.** Under `prefers-reduced-motion: reduce`, nothing moves and everything is shown in its final state: the headline lines are in place, nothing is hidden waiting to reveal, all steps and cards are at full strength, the shapes stay put, the closing sun is already up, and the breathing section is a short static circle that says “Take one slow breath”. All animation and transitions are off, so bands change color at once.

### Tokens

| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(.165, .84, .44, 1) | Entrances, the header, the link underline, the button lift |
| `--ease-inout` | cubic-bezier(.645, .045, .355, 1) | Reveals, background fades, step and card dimming, the phone crossfade |
| `--fast` | 150ms | Color changes on buttons, options and icons |
| `--dur-line` | 1.15s | Each headline line rising from `translateY(108%)` |
| `--dur-enter` | .9s | The hero lede, buttons and note fading up |
| `--rise` | 16px | How far the hero lede, buttons and note travel |
| `--dur-header` | 350ms | The header turning solid |
| `--dur-bg` | .9s | The page background changing between bands |
| `--band-flip` | half of `--dur-bg` | When text on a band switches color (see below) |
| `--dur-reveal-fade` | .55s | A reveal’s opacity |
| `--dur-reveal-move` | .75s | A reveal’s movement |
| `--reveal-shift` | 18px | How far a reveal travels |
| `--dur-step` | .5s | Step dimming, and the phone crossfading between screens |
| `--dur-card` | .45s | Carousel cards stepping back, and the disc on a topic card growing on hover |
| `--dur-link` | .4s | The link underline sliding in |
| `--dur-lift` | 200ms | The primary button lift and shadow |

### Where motion is used

| Effect | Behavior |
|---|---|
| Hero entrance (home) | The headline is split into its two lines, each in an `overflow: hidden` span. Each line rises over `--dur-line` with `--ease-out`; line 2 starts .12s later. The headline is sized from its column so each line fits on one row. The lede, buttons and note then fade up `--rise` at .4s, .55s and .7s. |
| Header | Turns `.solid` after 24px of scroll, over `--dur-header`. The paper layer and line fade in and slide up 8px, and the content moves up 4px. Over the night band its colors switch at `--band-flip`, with the band text. |
| Hero parallax | While the hero is in view, each `[data-speed]` element moves by `scrollY × speed`: the phone −0.12, the sun 0.32, the cloud 0.22, the leaf 0.16, the stones 0.1. Faster shapes sit near the top, so none drift into the next section. The phone’s tilt uses the `rotate` property, so the script’s `transform` doesn’t undo it. |
| Background bands (home) | An IntersectionObserver with rootMargin `-46% 0px -50% 0px` sets `body[data-bg]` from the section crossing the middle of the screen. The background fades over `--dur-bg`. Text on the band switches color halfway through the fade instead of fading with it, so a heading is never a mid-tone on a mid-tone (at least 3.5:1 during the fade, and 5:1 or more once it settles). |
| Reveal on scroll | `.rv` starts at opacity 0 and `translateY(--reveal-shift)`. An IntersectionObserver (rootMargin `0px 0px -10% 0px`) adds `.in` once. Siblings are staggered with `--d` (0, .1s, .2s). Used sparingly, on the home page only. |
| How a topic works | A sticky phone beside four steps, each about 72vh tall. The step whose heading is closest to the middle of the screen (72% down on screens ≤ 860px) is at full strength; the others are at .4. The phone crossfades to the matching screen. On narrow screens the phone sticks under the header on a strip the color of the page. |
| Breathing pause | A 230vh section with a 100svh sticky inner. Scroll progress *p* (0–1) scales a paper circle to .5 + .5·sin(π*p*), inside a fixed `--shape-leaf` ring that marks the full breath. The label reads “Scroll to breathe in”, then “Breathe in” (*p* < .5), “Breathe out”, and “Ready when you are”. |
| Topic carousel | Native scrolling and snapping. Cards not fully in view step back to opacity .5 and scale .96 over `--dur-card`. On hover, the paper disc on a ready card grows to scale 1.25. |
| Closing sun | A flat `--apricot` sun rises from `translateY(18%)` to `translateY(−22%)` as the night band scrolls in. It is cut off at a horizon line (`clip-path` on its scene), with a second line behind it. |
| Buttons and links | See [Components](#components). |

## Accessibility rules

- Text contrast is at least 4.5:1 everywhere. UI boundaries that identify a control are at least 3:1.
- **Keyboard focus:** a 2px `--ink` outline with a 3px offset, on `:focus-visible` only.
- When the app moves focus to a page or feedback heading (`tabindex="-1"`), no outline is drawn. Screen readers still announce the heading.
- Color never carries meaning alone: statuses have glyphs and labels, selected answers get a thicker border, done steps get a check.
- No horizontal scrolling from 320px up. Tables turn into labeled rows on phones.

## Implementation

- **Motion** lives in `js/ui/motion.js` (scopes, the header, reveals). Each page’s own scroll effects are wired in its `mount()`, through the scope it’s given as `ctx.motion`, so they end with the page.
- **Topic tones:** each module in `content/catalog.js` has a `tone` (`peach`, `butter`, `sky`, `sand`, `rose`, `mint`). `ui.tone(mod)` writes `data-tone`, and CSS maps it to `--tint` and `--tint-deep`.
- **Icons and illustrations** are inline SVG drawn with `currentColor` or token-styled classes. No emoji are used as icons.
- **Raw color values** appear only in these three places:
  - `:root`, including its fallback block for browsers without `light-dark()`
  - the favicon data URI and the `theme-color` meta tag in `index.html`, which can’t read CSS variables
  - the `rgb()` values inside `--shadow-raised`, which are defined once in `:root`
- **Fonts** are in `fonts/` with their SIL Open Font License files.
