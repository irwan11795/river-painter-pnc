// scene.js — one scene, one layout: the riverside mural wall at dawn.
// Geometry is fixed so every render (and every screenshot) agrees.
(function (global) {
  'use strict';
  const RP = global.RP;
  const W = 1280, H = 800;
  const LAYOUT = {
    width: W, height: H,
    hud: { x: 0, y: 0, w: W, h: 28 },
    scene: { x: 0, y: 28, w: W, h: 612 },
    cursorLine: { x: 16, y: 612, w: W - 32, h: 26 },
    dialogue: { x: 0, y: 640, w: W, h: 80 },
    inventory: { x: 0, y: 720, w: W, h: 80 },
    // The great unfinished wall and its three panels.
    wall: { x: 70, y: 150, w: 690, h: 400 },
    panels: {
      river: { x: 100, y: 190, w: 190, h: 240, label: 'RIVER PANEL', want: 'blue' },
      sun: { x: 315, y: 190, w: 190, h: 240, label: 'SUN PANEL', want: 'gold' },
      ferry: { x: 530, y: 190, w: 190, h: 240, label: 'FERRYMAN PANEL', want: 'red' }
    },
    // The painter Raka, foreground left of the river.
    raka: { x: 830, y: 300, w: 120, h: 250 },
    // Bram the ferryman and his boat on the river, right side — SMALL,
    // supporting only (Yuko differentiation): the wall + painter + palette
    // are the cover heroes, never the pier or the boat.
    bram: { x: 1085, y: 455, w: 160, h: 105 },
    boat: { x: 1065, y: 510, w: 200, h: 40 },
    // The pigment palette table, bottom-left of the scene.
    paletteTable: { x: 90, y: 480, w: 240, h: 70 },
    paletteOverlay: { x: 330, y: 150, w: 620, h: 380 },
    // Hotspot pills (label + ring target).
    hotspots: {
      panel: { pill: { x: 330, y: 120, w: 170, h: 34 }, ring: { x: 425, y: 310, r: 26 }, label: 'Mural Panel' },
      palette: { pill: { x: 90, y: 566, w: 190, h: 34 }, ring: { x: 210, y: 515, r: 24 }, label: 'Pigment Palette' },
      boatman: { pill: { x: 1020, y: 415, w: 170, h: 34 }, ring: { x: 1165, y: 500, r: 22 }, label: 'The Boatman' }
    },
    // The five ingredient jars on the palette overlay.
    ingredients: {
      water: { x: 380, y: 240, w: 150, h: 90, name: 'River Water', color: '#3f8f9e' },
      sky: { x: 560, y: 240, w: 150, h: 90, name: 'Dawn Sky', color: '#7fb3d5' },
      sunpetal: { x: 740, y: 240, w: 150, h: 90, name: 'Sun Petal', color: '#f2b705' },
      goldleaf: { x: 470, y: 360, w: 150, h: 90, name: 'Gold Leaf', color: '#e8a81c' },
      coat: { x: 650, y: 360, w: 150, h: 90, name: "Ferryman's Coat", color: '#b03a2e' }
    },
    inventorySlots: {
      brush: { x: 330, y: 730, w: 220, h: 58, name: 'Flat Brush' },
      bottle: { x: 570, y: 730, w: 220, h: 58, name: 'Pigment Bottle' }
    }
  };
  RP.scene = { W, H, LAYOUT };
})(window);
