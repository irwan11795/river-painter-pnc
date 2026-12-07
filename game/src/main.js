// main.js — boot: one canvas, one scene, painted fresh on every change.
// Reads ?shot=<name>&seed=<n> for staged screenshot states.
(function (global) {
  'use strict';
  const RP = global.RP;
  let canvas = null;
  let ctx = null;
  let state = null;
  let hover = null;
  let hoverRaw = null;

  function render() {
    RP.render.render(ctx, state, RP.input.highlightOf(hoverRaw));
  }

  function boot() {
    canvas = document.getElementById('game');
    ctx = canvas.getContext('2d');
    state = RP.puzzle.freshState();
    const params = new URLSearchParams(global.location.search || '');
    const shot = params.get('shot');
    if (shot) RP.shots.applyShot(state, shot);
    // Exposed for the headless playtest: real clicks drive this state.
    global.__game = {
      state: state,
      paintedCount: function () { return RP.puzzle.paintedCount(state); },
      won: function () { return state.won; },
      twist: function () { return state.twist; },
      memory: function () { return state.memory; },
      bottle: function () { return state.bottle; }
    };
    canvas.addEventListener('mousemove', function (ev) {
      const r = canvas.getBoundingClientRect();
      const x = (ev.clientX - r.left) * (canvas.width / r.width);
      const y = (ev.clientY - r.top) * (canvas.height / r.height);
      hoverRaw = RP.input.hoverAt(state, x, y);
      hover = RP.input.highlightOf(hoverRaw);
      canvas.style.cursor = RP.input.cursorFor(hoverRaw);
      render();
    });
    canvas.addEventListener('click', function (ev) {
      const r = canvas.getBoundingClientRect();
      const x = (ev.clientX - r.left) * (canvas.width / r.width);
      const y = (ev.clientY - r.top) * (canvas.height / r.height);
      if (RP.input.clickAt(state, x, y)) render();
    });
    global.addEventListener('keydown', function (ev) {
      if (RP.input.keyAction(state, ev.key)) render();
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  RP.main = { boot };
})(window);
