// input.js — mouse + keyboard: walk up to a hotspot and use the answer
// at once. The cursor readout always says what answers back.
(function (global) {
  'use strict';
  const RP = global.RP;
  const L = RP.scene.LAYOUT;

  function inRect(x, y, r) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  }
  function inCircle(x, y, c) {
    const dx = x - c.x, dy = y - c.y;
    return dx * dx + dy * dy <= c.r * c.r;
  }

  // What is under the cursor? Returns a hover id or null.
  function hoverAt(state, x, y) {
    if (state.paletteOpen) {
      for (const id of Object.keys(L.ingredients)) {
        if (inRect(x, y, L.ingredients[id])) return 'ingredient:' + id;
      }
      const o = L.paletteOverlay;
      if (inRect(x, y, { x: o.x + o.w - 110, y: o.y + 12, w: 96, h: 28 })) return 'closePalette';
      return 'paletteOpen';
    }
    // Dialogue choices (start only).
    if (RP.puzzle.paintedCount(state) === 0 && !state.won) {
      for (let i = 0; i < 2; i++) {
        if (inRect(x, y, { x: 960, y: 652 + i * 30, w: 300, h: 26 })) return 'choice:' + i;
      }
    }
    // Panels first (they are the game's heart), then hotspot pills/rings.
    for (const id of ['river', 'sun', 'ferry']) {
      if (inRect(x, y, L.panels[id])) return 'panel:' + id;
    }
    for (const key of ['panel', 'palette', 'boatman']) {
      const h = L.hotspots[key];
      if (inRect(x, y, h.pill) || inCircle(x, y, h.ring)) return key;
    }
    if (inRect(x, y, L.paletteTable)) return 'palette';
    if (inRect(x, y, L.bram) || inRect(x, y, L.boat)) return 'boatman';
    return null;
  }

  function cursorFor(hover) {
    if (!hover) return 'default';
    if (hover === 'paletteOpen') return 'default';
    return 'pointer';
  }

  // One click. Returns true when the click changed the state.
  function clickAt(state, x, y) {
    const hover = hoverAt(state, x, y);
    if (!hover) return false;
    if (state.paletteOpen) {
      if (hover === 'closePalette') { RP.puzzle.closePalette(state); return true; }
      if (hover.indexOf('ingredient:') === 0) {
        RP.puzzle.selectIngredient(state, hover.slice(11));
        return true;
      }
      return false;
    }
    if (hover.indexOf('choice:') === 0) {
      RP.puzzle.chooseDialogue(state, RP.dialogue.CHOICES[Number(hover.slice(7))].id);
      return true;
    }
    if (hover.indexOf('panel:') === 0) {
      return RP.puzzle.paintPanel(state, hover.slice(6));
    }
    if (hover === 'panel') {
      // The wall as a whole: paint the first unfinished panel with the
      // bottle, or just look when the bottle is empty.
      if (state.bottle && state.bottle !== 'muddy') {
        for (const id of ['river', 'sun', 'ferry']) {
          if (state.panels[id] === 'empty' || state.panels[id] === 'wrong') {
            return RP.puzzle.paintPanel(state, id);
          }
        }
      }
      return false;
    }
    if (hover === 'palette') { RP.puzzle.openPalette(state); return true; }
    if (hover === 'boatman') { RP.puzzle.talkToBoatman(state); return true; }
    return false;
  }

  function keyAction(state, key) {
    if (key === 'Escape' && state.paletteOpen) { RP.puzzle.closePalette(state); return true; }
    if (key === '1') return clickAt(state, L.hotspots.panel.ring.x, L.hotspots.panel.ring.y);
    if (key === '2') return clickAt(state, L.hotspots.palette.ring.x, L.hotspots.palette.ring.y);
    if (key === '3') return clickAt(state, L.hotspots.boatman.ring.x, L.hotspots.boatman.ring.y);
    return false;
  }

  // Map a raw hover id to the id the renderer highlights.
  function highlightOf(hover) {
    if (!hover) return null;
    if (hover.indexOf('panel:') === 0) return 'panel';
    if (hover.indexOf('ingredient:') === 0) return 'palette';
    if (hover.indexOf('choice:') === 0) return 'choice';
    return hover;
  }

  RP.input = { hoverAt, cursorFor, clickAt, keyAction, highlightOf, inRect, inCircle };
})(window);
