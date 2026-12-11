/* About MindLens, support resources, and the not-found page. */
(function (ML) {
  'use strict';

  const { esc } = ML.util;
  const G = ML.graphics;
  const ui = ML.ui;
  const E = ML.engine;
  const P = (ML.pages = ML.pages || {});

  ui.DISCLAIMER = 'MindLens is an educational learning platform, not a diagnostic tool or a substitute for professional mental health support.';

  // ------------------------------------------------------------------ about

  const STATUS_TEXT = {
    not_assessed: 'No question has asked about this idea yet.',
    insufficient: 'There isn’t enough information yet, for example after “I’m not sure”.',
    potential_misconception: 'One answer suggested a common misconception. MindLens checks it with a follow-up before deciding anything.',
    needs_learning: 'More than one answer pointed to the same misconception, so the path explores it closely.',
    developing: 'Answers were mixed, partly accurate, or needed hints or a second try.',
    understanding: 'Answers showed the idea clearly.',
    transfer: 'The idea was used accurately in a new situation, on the first try.'
  };

  P.about = {
    title: () => 'About MindLens',

    render() {
      const references = ML.content
        .modules()
        .filter((m) => m.available && m.references)
        .map((m) => ({ mod: m, refs: m.references }));
      return `<div class="view prose-page">
        <header class="page-head">
          <h1 tabindex="-1" data-autofocus>About MindLens</h1>
          <p class="page-head__lede">MindLens helps teenagers notice what they already believe about mental health, test those ideas against everyday situations, and build an understanding they can use in new ones.</p>
        </header>

        <p class="notice notice--strong">${G.icon('shield', 20)}<span>${esc(ui.DISCLAIMER)}</span></p>

        <section class="prose-section">
          <h2>Why it starts with what you already think</h2>
          <p>Most people already have ideas about stress, emotions or getting help, picked up from friends, families, social media and experience. Some of those ideas are accurate, and some are common misconceptions. MindLens is built on a simple design idea: a belief is easier to rethink when you notice it yourself, test it against real situations and see why another idea fits better, than when you’re simply told the right answer.</p>
          <p>So every MindLens module begins with a short check-in built around fictional characters, not questions about you. Your answers show what you already understand and which ideas are worth a closer look.</p>
        </section>

        <section class="prose-section">
          <h2>How your path is chosen</h2>
          <p>MindLens uses fixed, transparent rules written by people. It doesn’t use AI to judge you, and nothing you do is sent anywhere.</p>
          <ol class="mechanism">
            <li><strong>Every answer becomes evidence about an idea.</strong> An answer can show accurate understanding, a common misconception, or not enough information to tell.</li>
            <li><strong>Uncertain results get a follow-up.</strong> One answer isn’t enough to decide that someone holds a misconception, so MindLens asks about the same idea in another situation first.</li>
            <li><strong>Each idea gets the right kind of learning.</strong> A confirmed misconception gets a closer look, mixed answers get a shorter path, uncertainty gets a step-by-step introduction, and ideas you already understand go straight to a harder situation.</li>
            <li><strong>Support fades as you go.</strong> Practice starts with hints, then fewer hints, then none. If something is tricky, MindLens explains it a different way, at most twice, and then suggests pausing instead of repeating itself.</li>
            <li><strong>Understanding is shown in new situations.</strong> Finishing pages never counts as mastery. An idea counts as learned only when you use it accurately in a situation you haven’t seen, on your first try.</li>
          </ol>
        </section>

        <section class="prose-section">
          <h2>How MindLens describes learning</h2>
          <p>These labels describe your understanding of an idea, never you or your mental health.</p>
          <ul class="status-legend">${E.STATUSES.map((s) => `<li>${ui.statusTag(s)}<span>${esc(STATUS_TEXT[s])}</span></li>`).join('')}</ul>
        </section>

        <section class="prose-section">
          <h2>What MindLens doesn’t do</h2>
          <ul class="plain-list">
            <li>It doesn’t diagnose, screen for or measure mental health conditions, and it gives no mental health scores.</li>
            <li>It doesn’t give personal treatment advice.</li>
            <li>It doesn’t ask about your own experiences, and you never need to share them.</li>
            <li>It can’t monitor answers or recognize when someone is in crisis. <a href="#/resources">Support options</a> are always one click away.</li>
          </ul>
        </section>

        <section class="prose-section">
          <h2>Your privacy</h2>
          <ul class="plain-list">
            <li>There are no accounts. MindLens never asks for your name, email or contact details.</li>
            <li>Your progress (which answers you chose and where you are in each module) is saved only in this browser, on this device.</li>
            <li>Anything you write in the optional boxes stays in this browser tab and is never saved.</li>
            <li>You can download your learning record from any report, and clear everything with Reset my learning on <a href="#/my-learning">My learning</a>.</li>
          </ul>
        </section>

        <section class="prose-section">
          <h2>About the content</h2>
          <p>The scenarios and characters are fictional. The learning content is a draft for this prototype. It hasn’t yet been reviewed by qualified mental health educators, and it needs that review, along with privacy, ethics and safety reviews, before MindLens is used with young people.</p>
          <p>Content is based on public information from organizations such as NIMH, WHO, UNICEF and CDC, and on published research.</p>
          ${references
            .map(
              (group) => `<details class="sources">
                <summary>Sources for ${esc(group.mod.title)}</summary>
                <ul>${group.refs
                  .map((ref) => {
                    const text = ref.citation || `${ref.org}. ${ref.title}.`;
                    const link = ref.url ? ` <a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.url.replace(/^https?:\/\//, ''))}<span class="sr-only"> (opens in a new tab)</span></a>` : '';
                    return `<li><p>${esc(text)}${link}</p><p class="small">Used for: ${esc(ref.usedFor)}</p></li>`;
                  })
                  .join('')}</ul>
              </details>`
            )
            .join('')}
        </section>
      </div>`;
    }
  };

  // ------------------------------------------------------------------ resources

  const REGION_BY_LANG = {
    'en-us': 'us',
    'es-us': 'us',
    'en-ca': 'ca',
    'fr-ca': 'ca',
    'en-gb': 'uk',
    'en-au': 'au',
    'zh-hk': 'hk',
    'en-hk': 'hk',
    'zh-cn': 'cn',
    'zh-tw': 'tw',
    'en-sg': 'sg',
    'zh-sg': 'sg'
  };

  function guessRegion(regions) {
    const langs = (navigator.languages || [navigator.language || '']).map((l) => String(l).toLowerCase());
    for (const l of langs) {
      const id = REGION_BY_LANG[l];
      if (id && regions.some((r) => r.id === id)) return id;
    }
    return 'anywhere';
  }

  function contactLine(c) {
    const iconName = c.type === 'Call' ? 'phone' : c.type === 'Text' || c.type === 'WhatsApp' ? 'message' : 'globe';
    const value = c.href ? `<a href="${esc(c.href)}">${esc(c.value)}</a>` : `<span>${esc(c.value)}</span>`;
    return `<li>${G.icon(iconName, 16)}<span class="contact__type">${esc(c.type)}</span>${value}</li>`;
  }

  function regionServices(region) {
    return `<p class="emergency">${G.icon('phone', 20)}<span><strong>In immediate danger?</strong> Call ${esc(region.emergency)} now, or go to the nearest emergency department.</span></p>
      <ul class="services">${region.services
        .map(
          (s) => `<li class="service">
            <h3>${esc(s.name)}</h3>
            <p class="service__for">${esc(s.audience)}</p>
            <ul class="contact">${s.contact.map(contactLine).join('')}</ul>
            <p class="service__hours">${G.icon('clock', 16)}<span>${esc(s.hours)}</span></p>
            ${s.url ? `<a class="service__link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Visit website<span class="sr-only">: ${esc(s.name)} (opens in a new tab)</span>${G.icon('external', 14)}</a>` : ''}
          </li>`
        )
        .join('')}</ul>`;
  }

  P.resources = {
    title: () => 'Support and resources',

    render() {
      const data = ML.content.resources();
      const region = guessRegion(data.regions);
      return `<div class="view prose-page resources">
        <header class="page-head">
          <h1 tabindex="-1" data-autofocus>Support and resources</h1>
          <p class="page-head__lede">If something is on your mind, you don’t have to work it out alone. These services are free and confidential, and they’re there for small worries as well as big ones.</p>
        </header>

        <section class="prose-section" aria-labelledby="support-title">
          <h2 id="support-title">Talk to someone now</h2>
          <div class="region-picker">
            <label for="region">Show services for</label>
            <select id="region" data-region>${data.regions
              .map((r) => `<option value="${esc(r.id)}"${r.id === region ? ' selected' : ''}>${esc(r.name)}</option>`)
              .join('')}</select>
          </div>
          <div data-region-services aria-live="polite">${regionServices(data.regions.find((r) => r.id === region))}</div>
          <p class="small">Checked against each service’s official website in ${esc(data.checked)}. Numbers and opening hours can change, so check the website if a number doesn’t work. Your choice here isn’t saved.</p>
        </section>

        <section class="prose-section">
          <h2>Talking to someone you trust</h2>
          <p>Reaching out can feel hard, but it’s a sign of strength, not weakness. Someone you trust might be a parent or carer, another family member, a teacher, a school counselor, a coach or a doctor.</p>
          <ul class="plain-list">
            <li>You don’t need to have the right words. “Can I talk to you about something?” is a good start.</li>
            <li>You don’t need a diagnosis, or for things to be “bad enough”, to ask for support.</li>
            <li>If the first person you tell doesn’t help, try someone else.</li>
          </ul>
        </section>

        <section class="prose-section">
          <h2>Learn more</h2>
          <ul class="learn-links">${data.learn
            .map(
              (l) => `<li>
                <a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}<span class="sr-only"> (opens in a new tab)</span>${G.icon('external', 14)}</a>
                <p class="small">${esc(l.org)}. ${esc(l.description)}</p>
              </li>`
            )
            .join('')}</ul>
        </section>

        <p class="notice">${G.icon('info', 18)}<span>MindLens can’t monitor answers or recognize when someone needs urgent help. If you’re worried about yourself or someone else, contact one of the services above or an adult you trust.</span></p>
      </div>`;
    },

    mount(root) {
      const data = ML.content.resources();
      const select = root.querySelector('[data-region]');
      const target = root.querySelector('[data-region-services]');
      select.addEventListener('change', () => {
        target.innerHTML = regionServices(data.regions.find((r) => r.id === select.value));
      });
    }
  };

  // ------------------------------------------------------------------ not found

  P.notfound = {
    title: () => 'Page not found',
    render() {
      return `<div class="view prose-page">
        <header class="page-head">
          <h1 tabindex="-1" data-autofocus>We couldn’t find that page</h1>
          <p class="page-head__lede">The link may be out of date. Your learning progress is still saved.</p>
        </header>
        <div class="task__actions"><a class="btn btn-primary" href="#/my-learning">Go to My learning</a><a class="btn btn-secondary" href="#/">Go to the home page</a></div>
      </div>`;
    }
  };
})((globalThis.ML = globalThis.ML || {}));
