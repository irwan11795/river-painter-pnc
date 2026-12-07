// inventory.js — the painter's box: exactly two objects, and the pigment
// mixing the whole puzzle turns on. Recipes come from Bram's story, never
// from trying every combination.
(function (global) {
  'use strict';
  const RP = global.RP;
  const INGREDIENTS = {
    water: { id: 'water', name: 'River Water', color: '#3f8f9e' },
    sky: { id: 'sky', name: 'Dawn Sky', color: '#7fb3d5' },
    sunpetal: { id: 'sunpetal', name: 'Sun Petal', color: '#f2b705' },
    goldleaf: { id: 'goldleaf', name: 'Gold Leaf', color: '#e8a81c' },
    coat: { id: 'coat', name: "Ferryman's Coat", color: '#b03a2e' }
  };
  const PIGMENTS = {
    blue: { id: 'blue', name: 'River Blue', color: '#2f7fc1', deep: '#1f5a8a', light: '#7fb3d5' },
    gold: { id: 'gold', name: 'Dawn Gold', color: '#e8a81c', deep: '#b97f0e', light: '#f7cf5e' },
    red: { id: 'red', name: 'Ferryman Red', color: '#b03a2e', deep: '#7a241c', light: '#d4695a' },
    muddy: { id: 'muddy', name: 'Muddy Grey', color: '#6e6a63', deep: '#4c4842', light: '#9a958c' }
  };
  // The three true recipes, each told in Bram's dialogue.
  const RECIPES = [
    { pair: ['water', 'sky'], result: 'blue' },
    { pair: ['sunpetal', 'goldleaf'], result: 'gold' },
    { pair: ['coat', 'water'], result: 'red' }
  ];
  function mixPair(a, b) {
    const key = [a, b].sort().join('+');
    for (const r of RECIPES) {
      if (r.pair.slice().sort().join('+') === key) return r.result;
    }
    return 'muddy';
  }
  RP.inventory = { INGREDIENTS, PIGMENTS, RECIPES, mixPair };
})(window);
