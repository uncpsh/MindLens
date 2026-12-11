/*
 * Content registry.
 * Course content lives in /content and is kept apart from the code. Content files call
 * ML.content.registerCatalog(), registerModule() and registerResources(); the engine and
 * pages only read from here.
 */
(function (ML) {
  'use strict';

  const modules = new Map();
  const order = [];
  let resources = null;

  function put(entry, extra) {
    if (!modules.has(entry.id)) order.push(entry.id);
    modules.set(entry.id, Object.assign({}, modules.get(entry.id) || {}, entry, extra || {}));
  }

  ML.content = {
    /* Short descriptions of every module, shown on the dashboard. */
    registerCatalog(list) {
      list.forEach((entry) => {
        const existing = modules.get(entry.id);
        put(entry, { available: existing ? !!existing.available : false });
      });
    },

    /* Full learning content for one module. Marks the module as available. */
    registerModule(data) {
      put(data, { available: true });
    },

    module(id) {
      return modules.get(id) || null;
    },

    modules() {
      return order.map((id) => modules.get(id));
    },

    registerResources(data) {
      resources = data;
    },

    resources() {
      return resources;
    }
  };
})((globalThis.ML = globalThis.ML || {}));
