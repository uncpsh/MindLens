/*
 * Inline SVG graphics: interface icons, the learning-status "lens" glyphs and the
 * character illustrations used in scenarios. Characters are drawn from simple shapes,
 * so every scenario can have its own cast without image files.
 */
(function (ML) {
  'use strict';

  const { esc } = ML.util;

  const ICONS = {
    stress:
      '<path d="M3 9.5c1.5-2.4 3-2.4 4.5 0s3 2.4 4.5 0 3-2.4 4.5 0 3 2.4 4.5 0"/><path d="M3 15.5c1.5-2.4 3-2.4 4.5 0s3 2.4 4.5 0 3-2.4 4.5 0 3 2.4 4.5 0" opacity=".55"/>',
    emotions: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    mind: '<path d="M7 18.5h9.6a3.6 3.6 0 0 0 .5-7.2A5.2 5.2 0 0 0 7.2 10 4.3 4.3 0 0 0 7 18.5z"/><path d="M17.5 3.5v1.6M21 6.2l-1.1 1.1M22 10h-1.6"/>',
    identity: '<rect x="5" y="2.5" width="14" height="19" rx="7"/><circle cx="12" cy="10" r="2.6"/><path d="M8.4 17a3.9 3.9 0 0 1 7.2 0"/>',
    relationships: '<circle cx="8.5" cy="8.5" r="3"/><circle cx="16.2" cy="9.6" r="2.5"/><path d="M3 19.5a5.5 5.5 0 0 1 11 0"/><path d="M14 15.2a4.6 4.6 0 0 1 7 4.3"/>',
    help: '<path d="M4 4.5h16v11H10.5L6 19v-3.5H4z"/><path d="M12 12.8s-2.8-1.6-2.8-3.5a1.5 1.5 0 0 1 2.8-.8 1.5 1.5 0 0 1 2.8.8c0 1.9-2.8 3.5-2.8 3.5z"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8 5.4-5.6"/>',
    refresh: '<path d="M20 11.5A8 8 0 1 1 17.6 6"/><path d="M20 4v5h-5"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.1"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    shield: '<path d="M12 3l7 3v5.2c0 4.4-3 8-7 9.8-4-1.8-7-5.4-7-9.8V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    print: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    phone: '<path d="M6 3.5h3l1.6 4.3-2 1.3a11 11 0 0 0 6.3 6.3l1.3-2 4.3 1.6v3a1.8 1.8 0 0 1-1.9 1.8A16.5 16.5 0 0 1 4.2 5.4 1.8 1.8 0 0 1 6 3.5z"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    path: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H16"/>',
    book: '<path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10.5"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    chat: '<path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16H10l-4.5 3.5V16H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5z"/>',
    external: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17.2v.1"/>',
    skip: '<path d="M4 12h11M10.5 7l5 5-5 5"/><path d="M19.5 5v14"/>',
    device: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>'
  };

  function icon(name, size, extraClass) {
    const s = size || 20;
    return `<svg class="icon${extraClass ? ' ' + extraClass : ''}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.info}</svg>`;
  }

  /*
   * Learning status as a lens coming into focus:
   * dashed = not assessed, faint = unclear, double image = an idea worth a closer look,
   * half = developing, solid = demonstrated, filled ring = applied in a new situation.
   */
  const GLYPHS = {
    not_assessed: '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.3 2.5"/>',
    insufficient: '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/><circle cx="10" cy="10" r="1.9" fill="currentColor" opacity=".6"/>',
    potential_misconception:
      '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="8.7" r="3.2" fill="currentColor" opacity=".32"/><circle cx="11.5" cy="11.3" r="3.2" fill="currentColor" opacity=".32"/>',
    needs_learning:
      '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8.4" cy="8.6" r="3.3" fill="currentColor" opacity=".55"/><circle cx="11.6" cy="11.4" r="3.3" fill="currentColor" opacity=".55"/>',
    developing: '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 4.8a5.2 5.2 0 0 0 0 10.4z" fill="currentColor"/>',
    understanding: '<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="4.6" fill="currentColor"/>',
    transfer: '<circle cx="10" cy="10" r="8.4" fill="currentColor"/><circle class="glyph__hole" cx="10" cy="10" r="3.7" fill="none" stroke-width="1.7"/>'
  };

  function glyph(status, size) {
    const s = size || 18;
    return `<svg class="glyph glyph--${esc(status)}" width="${s}" height="${s}" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${GLYPHS[status] || GLYPHS.not_assessed}</svg>`;
  }

  // ------------------------------------------------------------------ characters

  /* Characters are shown by their initial in a small disc: calm and consistent, never a face. */
  function initial(name) {
    const letter = String(name || '').trim().charAt(0).toUpperCase();
    return `<span class="initial" aria-hidden="true">${esc(letter)}</span>`;
  }

  /* The brand mark: a lens with a soft highlight, colored by tokens in CSS. */
  const LOGO =
    '<svg class="brand__mark" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle class="brand__ring" cx="16" cy="16" r="14"/><circle class="brand__lens" cx="16" cy="16" r="7.5"/><path class="brand__shine" d="M12.4 13.6a4.4 4.4 0 0 1 3.8-2.4"/></svg>';

  ML.graphics = { icon, glyph, initial, LOGO };
})((globalThis.ML = globalThis.ML || {}));
