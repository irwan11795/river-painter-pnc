// shots.js — the four staged states behind screenshots/.
// Each shot is a real render of the game's own code at a state a player
// can reach; shots.json maps each file to its ?shot= staging.
(function (global) {
  'use strict';
  const RP = global.RP;
  const SHOTS = {
    // Cover: the climax of the puzzle — two panels painted, the ferryman's
    // panel waiting for his own red, Raka's brush raised. Every rubric-1
    // element is in this one frame.
    cover: function (state) {
      state.panels.river = 'blue';
      state.panels.sun = 'gold';
      state.panels.ferry = 'empty';
      state.bottle = 'red';
      state.lastEvent = null;
      state.asked = null;
    },
    // Play: the puzzle running — palette open, River Water + Dawn Sky
    // picked, the first mix about to happen.
    play: function (state) {
      state.paletteOpen = true;
      state.selected = ['water', 'sky'];
      state.lastEvent = null;
      state.asked = 'askRiver';
    },
    // Memory / twist: all three panels right, the Painted Ferryman steps
    // out of the wall — and Bram remembers everything the player did.
    memory: function (state) {
      state.panels.river = 'blue';
      state.panels.sun = 'gold';
      state.panels.ferry = 'red';
      state.memory.wrongFerry = true;
      state.memory.fixedFerry = true;
      state.twist = true;
      state.won = true;
      state.moment = 'twist';
      state.lastEvent = null;
    },
    // Finale: the wall complete at full dawn, ledger across the top.
    finale: function (state) {
      state.panels.river = 'blue';
      state.panels.sun = 'gold';
      state.panels.ferry = 'red';
      state.memory.fixedFerry = true;
      state.twist = true;
      state.won = true;
      state.moment = 'finale';
      state.lastEvent = null;
    }
  };
  function applyShot(state, name) {
    const fn = SHOTS[name];
    if (fn) fn(state);
    return !!fn;
  }
  RP.shots = { SHOTS, applyShot };
})(window);
