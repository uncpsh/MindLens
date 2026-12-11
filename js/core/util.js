/*
 * MindLens shared helpers.
 * Every script registers itself on one global namespace, ML, so the site runs from
 * plain <script> tags (no build step) and the same files load in Node for tests.
 */
(function (ML) {
  'use strict';

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
  }

  function now() {
    return new Date().toISOString();
  }

  function byId(list, id) {
    if (!list || id == null) return null;
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function hash(text) {
    let h = 0;
    const s = String(text || '');
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  ML.util = { esc, now, byId, hash, clone };
})((globalThis.ML = globalThis.ML || {}));
