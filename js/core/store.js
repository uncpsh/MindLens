/*
 * Progress storage.
 * Saves non-sensitive, structured learning progress in this browser's localStorage.
 * No account, no server. Written reflections are kept in memory only (ML.notes) and
 * disappear when the page is closed or refreshed.
 */
(function (ML) {
  'use strict';

  const KEY = 'mindlens:v1';
  let available = true;
  let data = read();

  function blank() {
    return { version: 1, createdAt: ML.util.now(), modules: {} };
  }

  function read() {
    try {
      const raw = globalThis.localStorage && globalThis.localStorage.getItem(KEY);
      if (!raw) return blank();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1 || typeof parsed.modules !== 'object') return blank();
      return parsed;
    } catch (e) {
      available = false;
      return blank();
    }
  }

  function save() {
    try {
      globalThis.localStorage.setItem(KEY, JSON.stringify(data));
      available = true;
    } catch (e) {
      available = false;
    }
  }

  ML.notes = new Map();

  ML.store = {
    moduleState(id) {
      return data.modules[id] || null;
    },

    ensureModule(mod) {
      if (!data.modules[mod.id]) data.modules[mod.id] = ML.engine.createState(mod);
      return data.modules[mod.id];
    },

    resetModule(id) {
      delete data.modules[id];
      Array.from(ML.notes.keys()).forEach((k) => {
        if (k.indexOf(id + ':') === 0) ML.notes.delete(k);
      });
      save();
    },

    resetAll() {
      data = blank();
      ML.notes.clear();
      try {
        globalThis.localStorage.removeItem(KEY);
      } catch (e) {
        available = false;
      }
    },

    save,

    get persistent() {
      return available;
    }
  };
})((globalThis.ML = globalThis.ML || {}));
