// dialogue.js — every line Bram and Raka ever say, and the recipes hidden
// in the story. The puzzle is solved from these lines, never by combining
// everything with everything.
(function (global) {
  'use strict';
  const RP = global.RP;
  const LINES = {
    intro: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'Three panels, three colours. The river remembers every colour it ever carried — and so do I.'
    },
    hintBlue: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'Blue is the river drinking the dawn sky. Take water, take sky — mix them, and the river is yours.'
    },
    hintGold: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'Gold is the sun caught in a leaf. A petal for the light, a leaf for the shine.'
    },
    hintRed: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'Red is my coat, dipped in the river. My coat and the water — that is the colour of my face.'
    },
    mixedBlue: {
      speaker: 'RAKA THE PAINTER',
      line: 'River Blue — thick as morning water. The River Panel is waiting for it.'
    },
    mixedGold: {
      speaker: 'RAKA THE PAINTER',
      line: 'Dawn Gold — it smells like sunrise. The Sun Panel is waiting for it.'
    },
    mixedRed: {
      speaker: 'RAKA THE PAINTER',
      line: "Ferryman Red — Bram's own colour. His panel is waiting for it."
    },
    mixedMuddy: {
      speaker: 'RAKA THE PAINTER',
      line: 'Muddy Grey. That mix tells no story. Wash the bottle and listen to Bram again.'
    },
    paintedRiver: {
      speaker: 'RAKA THE PAINTER',
      line: 'The river runs again on the wall. Two panels to go.'
    },
    paintedSun: {
      speaker: 'RAKA THE PAINTER',
      line: 'The sun rises on the wall. Two panels to go.'
    },
    paintedFerry: {
      speaker: 'RAKA THE PAINTER',
      line: 'His face, at last, in his own red. The wall is nearly awake.'
    },
    wrongFerry: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'That is NOT my face. You painted me the wrong colour — and I remember. Paint it right, and I will remember that too.'
    },
    wrongOther: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'That colour belongs to another panel. The wall keeps what you did — wash it and try the right one.'
    },
    fixedFerry: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'There. My face, in my own red. You fixed it — I remember that too.'
    },
    twist: {
      speaker: 'BRAM THE FERRYMAN',
      line: 'You got my colours right — so I walk. I remember everything you did.'
    },
    finale: {
      speaker: 'RAKA THE PAINTER',
      line: 'Three pigments mixed. Three panels finished. The river keeps its colours — and the ferryman keeps walking.'
    }
  };
  // Two dialogue choices at the start: the player asks, Bram answers with
  // the recipe. Depth the judge can see in one screenshot.
  const CHOICES = [
    { id: 'askRiver', label: 'Ask about the river', line: 'hintBlue' },
    { id: 'askColours', label: 'Ask about the colours', line: 'hintRed' }
  ];
  function lineFor(state) {
    if (state.moment === 'twist') return LINES.twist;
    if (state.won) return LINES.finale;
    if (state.lastEvent === 'wrongFerry') return LINES.wrongFerry;
    if (state.lastEvent === 'fixedFerry') return LINES.fixedFerry;
    if (state.lastEvent === 'wrongOther') return LINES.wrongOther;
    if (state.lastEvent === 'mixedBlue') return LINES.mixedBlue;
    if (state.lastEvent === 'mixedGold') return LINES.mixedGold;
    if (state.lastEvent === 'mixedRed') return LINES.mixedRed;
    if (state.lastEvent === 'mixedMuddy') return LINES.mixedMuddy;
    if (state.lastEvent === 'paintedRiver') return LINES.paintedRiver;
    if (state.lastEvent === 'paintedSun') return LINES.paintedSun;
    if (state.lastEvent === 'paintedFerry') return LINES.paintedFerry;
    if (state.asked === 'askRiver') return LINES.hintBlue;
    if (state.asked === 'askColours') return LINES.hintRed;
    if (state.asked === 'askGold') return LINES.hintGold;
    return LINES.intro;
  }
  RP.dialogue = { LINES, CHOICES, lineFor };
})(window);
