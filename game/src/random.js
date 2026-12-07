// random.js — deterministic seeded random for the painted renderer.
// Every render re-seeds, so the same state always paints the same frame.
(function (global) {
  'use strict';
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeRng(seed) { return mulberry32(seed); }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  global.RP = global.RP || {};
  global.RP.random = { mulberry32, makeRng, pick };
})(window);
