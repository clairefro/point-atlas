import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mount } from '../tsubo-atlas.js';

test('exports the widget without requiring a browser during import', () => {
  assert.equal(typeof mount, 'function');
});

test('rejects invalid containers and point options', () => {
  const original = globalThis.HTMLElement;
  globalThis.HTMLElement = class HTMLElement {};
  try {
    assert.throws(() => mount({}), /Expected an HTML element/);
    assert.throws(() => mount(new HTMLElement(), { points: 42 }), /points must be a string/);
  } finally {
    if (original === undefined) delete globalThis.HTMLElement;
    else globalThis.HTMLElement = original;
  }
});
