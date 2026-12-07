// puzzle.js — the state machine: mix 3 pigments, paint 3 panels, and the
// ferryman who remembers what you did. One scene, one clear win.
(function (global) {
  'use strict';
  const RP = global.RP;
  function freshState() {
    return {
      panels: { river: 'empty', sun: 'empty', ferry: 'empty' },
      bottle: null, // 'blue' | 'gold' | 'red' | 'muddy' | null
      paletteOpen: false,
      selected: [], // ingredient ids, max 2
      memory: { wrongFerry: false, fixedFerry: false, wrongCount: 0 },
      asked: null,
      lastEvent: null,
      moment: null, // 'twist' | 'finale' | null — staged screenshot moments
      twist: false,
      won: false
    };
  }
  function paintedCount(state) {
    let n = 0;
    for (const k of ['river', 'sun', 'ferry']) {
      if (state.panels[k] !== 'empty' && state.panels[k] !== 'wrong') n++;
    }
    return n;
  }
  function progressText(state) {
    return 'Panels ' + paintedCount(state) + '/3';
  }
  function memoryText(state) {
    if (state.memory.fixedFerry) return 'Bram remembers: you fixed his face.';
    if (state.memory.wrongFerry) return 'Bram remembers: you painted his face wrong.';
    return 'Bram remembers: every colour.';
  }
  function openPalette(state) {
    state.paletteOpen = true;
    state.selected = [];
    state.lastEvent = null;
  }
  function closePalette(state) {
    state.paletteOpen = false;
    state.selected = [];
  }
  function selectIngredient(state, id) {
    if (state.selected.includes(id)) {
      state.selected = state.selected.filter(function (x) { return x !== id; });
      return;
    }
    if (state.selected.length >= 2) state.selected = [state.selected[1]];
    state.selected.push(id);
    if (state.selected.length === 2) {
      const result = RP.inventory.mixPair(state.selected[0], state.selected[1]);
      state.bottle = result;
      state.selected = [];
      state.paletteOpen = false;
      state.lastEvent = result === 'blue' ? 'mixedBlue'
        : result === 'gold' ? 'mixedGold'
        : result === 'red' ? 'mixedRed' : 'mixedMuddy';
    }
  }
  // Paint a panel with the pigment in the bottle. Wrong colour on a panel
  // smears it; wrong colour on the ferryman's face is remembered.
  function paintPanel(state, panelId) {
    if (!state.bottle || state.bottle === 'muddy') return false;
    const want = RP.scene.LAYOUT.panels[panelId].want;
    if (state.bottle === want) {
      state.panels[panelId] = state.bottle;
      state.bottle = null;
      if (panelId === 'ferry' && state.memory.wrongFerry) {
        state.memory.fixedFerry = true;
        state.lastEvent = 'fixedFerry';
      } else {
        state.lastEvent = panelId === 'river' ? 'paintedRiver'
          : panelId === 'sun' ? 'paintedSun' : 'paintedFerry';
      }
      checkWin(state);
      return true;
    }
    state.panels[panelId] = 'wrong';
    state.bottle = null;
    state.memory.wrongCount++;
    if (panelId === 'ferry') {
      state.memory.wrongFerry = true;
      state.lastEvent = 'wrongFerry';
    } else {
      state.lastEvent = 'wrongOther';
    }
    return false;
  }
  function talkToBoatman(state) {
    if (state.memory.wrongFerry && !state.memory.fixedFerry) {
      state.lastEvent = 'wrongFerry';
    } else if (paintedCount(state) === 0) {
      state.lastEvent = null;
      state.asked = state.asked === 'askRiver' ? 'askColours' : 'askRiver';
    } else {
      state.asked = 'askGold';
      state.lastEvent = null;
    }
  }
  function chooseDialogue(state, id) {
    state.asked = id;
    state.lastEvent = null;
  }
  function checkWin(state) {
    if (paintedCount(state) === 3) {
      state.twist = true;
      state.won = true;
      state.lastEvent = null;
    }
  }
  RP.puzzle = {
    freshState, paintedCount, progressText, memoryText,
    openPalette, closePalette, selectIngredient, paintPanel,
    talkToBoatman, chooseDialogue, checkWin
  };
})(window);
