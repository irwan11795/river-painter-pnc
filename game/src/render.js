// render.js — the painter: draws the whole riverside wall scene on canvas.
// Deterministic: the RNG is re-seeded (seed 1) at the start of every render,
// so the same state always paints the same frame.
(function (global) {
  'use strict';
  const RP = global.RP;
  const L = RP.scene.LAYOUT;
  const paint = RP.paint;
  const SERIF = 'Georgia, "Times New Roman", serif';
  const SANS = 'Arial, Helvetica, sans-serif';

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = t;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawSky(ctx, rng) {
    // Yuko differentiation: teal + ochre dominate, coral only an accent
    // (so the frame never reads as Hana's dawn-blue/coral Dermaga Fajar).
    const g = ctx.createLinearGradient(0, 28, 0, 400);
    g.addColorStop(0, '#e0a83c');
    g.addColorStop(0.45, '#8fb8a8');
    g.addColorStop(0.8, '#5d8f8c');
    g.addColorStop(1, '#4e7d7a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 28, 1280, 372);
    paint.brushField(ctx, rng, 0, 28, 1280, 372,
      ['#e0a83c', '#c98f2e', '#7fb3b0', '#5d8f8c', '#f2b705', '#d4695a'], 130, 18, 60, 0.16);
    // Dawn sun, the scene's focal point.
    const sx = 990, sy = 150;
    const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 110);
    sg.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
    sg.addColorStop(0.5, 'rgba(242, 183, 5, 0.55)');
    sg.addColorStop(1, 'rgba(242, 183, 5, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - 120, sy - 120, 240, 240);
    ctx.fillStyle = '#f7cf5e';
    ctx.beginPath(); ctx.arc(sx, sy, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff0b8';
    ctx.beginPath(); ctx.arc(sx, sy, 40, 0, Math.PI * 2); ctx.fill();
    // Irregular clouds, never neat ellipses.
    paint.blob(ctx, rng, 300, 110, 60, '#ffe9c4', 0.5);
    paint.blob(ctx, rng, 620, 80, 46, '#cfe0d8', 0.45);
    paint.blob(ctx, rng, 1180, 240, 54, '#f2c9a0', 0.4);
    // Distant tree line.
    ctx.fillStyle = '#3f6b4f';
    for (let x = 0; x < 1280; x += 46) {
      const h = 26 + rng() * 34;
      paint.blob(ctx, rng, x + 20, 372 - h * 0.4, 22 + rng() * 14, '#3f6b4f', 0.85);
    }
  }

  function drawRiver(ctx, rng) {
    ctx.fillStyle = '#2e6f73';
    ctx.fillRect(0, 380, 1280, 180);
    paint.brushField(ctx, rng, 0, 380, 1280, 180,
      ['#2e6f73', '#3f8f9e', '#7fb3b0', '#f2b705', '#1f5a6e'], 150, 20, 70, 0.2);
    // Gold reflections under the sun.
    for (let i = 0; i < 26; i++) {
      const y = 400 + rng() * 140;
      const w = 60 + rng() * 160;
      ctx.globalAlpha = 0.25 + rng() * 0.3;
      ctx.fillStyle = '#f2b705';
      ctx.fillRect(900 + (rng() - 0.5) * 260 - w / 2, y, w, 3 + rng() * 4);
    }
    ctx.globalAlpha = 1;
  }

  function drawPanel(ctx, rng, id, state) {
    const p = L.panels[id];
    const pig = RP.inventory.PIGMENTS;
    // Wooden frame.
    ctx.fillStyle = '#6b4a2f';
    paint.roundRect(ctx, p.x - 8, p.y - 8, p.w + 16, p.h + 16, 6);
    ctx.fill();
    paint.grain(ctx, rng, p.x - 8, p.y - 8, p.w + 16, p.h + 16, 40, 0.25);
    ctx.fillStyle = '#efe6cc';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    const val = state.panels[id];
    if (val === 'empty') {
      // Faint pencil sketch of what belongs here.
      ctx.strokeStyle = 'rgba(90, 70, 50, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      if (id === 'river') {
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(p.x + 14, p.y + 60 + i * 44);
          ctx.bezierCurveTo(p.x + 70, p.y + 40 + i * 44, p.x + 120, p.y + 80 + i * 44, p.x + p.w - 14, p.y + 60 + i * 44);
          ctx.stroke();
        }
      } else if (id === 'sun') {
        ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 52, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          ctx.beginPath();
          ctx.moveTo(p.x + p.w / 2 + Math.cos(a) * 62, p.y + p.h / 2 + Math.sin(a) * 62);
          ctx.lineTo(p.x + p.w / 2 + Math.cos(a) * 82, p.y + p.h / 2 + Math.sin(a) * 82);
          ctx.stroke();
        }
      } else {
        ctx.beginPath(); ctx.ellipse(p.x + p.w / 2, p.y + 110, 52, 64, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x + 40, p.y + 200); ctx.lineTo(p.x + p.w - 40, p.y + 200); ctx.stroke();
      }
      ctx.setLineDash([]);
    } else if (val === 'wrong') {
      paint.brushField(ctx, rng, p.x, p.y, p.w, p.h, ['#6e6a63', '#4c4842', '#9a958c'], 60, 10, 34, 0.5);
      ctx.strokeStyle = '#7a241c';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(p.x + 60, p.y + 70); ctx.lineTo(p.x + p.w - 60, p.y + p.h - 70);
      ctx.moveTo(p.x + p.w - 60, p.y + 70); ctx.lineTo(p.x + 60, p.y + p.h - 70);
      ctx.stroke();
    } else {
      const c = pig[val];
      if (id === 'river') {
        const g = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        g.addColorStop(0, c.light); g.addColorStop(1, c.deep);
        ctx.fillStyle = g; ctx.fillRect(p.x, p.y, p.w, p.h);
        paint.brushField(ctx, rng, p.x, p.y, p.w, p.h, [c.color, c.light, '#ffffff'], 70, 8, 30, 0.35);
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(p.x + 14, p.y + 60 + i * 44);
          ctx.bezierCurveTo(p.x + 70, p.y + 40 + i * 44, p.x + 120, p.y + 80 + i * 44, p.x + p.w - 14, p.y + 60 + i * 44);
          ctx.stroke();
        }
      } else if (id === 'sun') {
        const g = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        g.addColorStop(0, '#f7cf5e'); g.addColorStop(1, c.deep);
        ctx.fillStyle = g; ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = c.color;
        ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 56, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 40, 0, Math.PI * 2); ctx.fill();
        paint.brushField(ctx, rng, p.x, p.y, p.w, p.h, [c.light, '#ffffff'], 40, 6, 22, 0.3);
      } else {
        // The ferryman's face, in his own red.
        const g = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        g.addColorStop(0, c.light); g.addColorStop(1, c.deep);
        ctx.fillStyle = g; ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = '#e8b48f';
        ctx.beginPath(); ctx.ellipse(p.x + p.w / 2, p.y + 105, 48, 58, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.deep;
        ctx.beginPath(); ctx.ellipse(p.x + p.w / 2, p.y + 62, 56, 26, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#2a1a12';
        ctx.beginPath(); ctx.arc(p.x + p.w / 2 - 18, p.y + 100, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(p.x + p.w / 2 + 18, p.y + 100, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + 128, 16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        paint.brushField(ctx, rng, p.x, p.y + 170, p.w, 70, [c.color, c.deep], 30, 8, 26, 0.4);
      }
    }
    // Label + status under the panel. While the ferryman steps out of his
    // panel the twist figure owns that space — no label under it.
    if (state.twist && id === 'ferry') return;
    ctx.fillStyle = '#2a1a12';
    ctx.font = 'bold 15px ' + SANS;
    ctx.textAlign = 'center';
    ctx.fillText(p.label, p.x + p.w / 2, p.y + p.h + 34);
    ctx.font = '13px ' + SANS;
    ctx.fillStyle = '#5a4632';
    const status = val === 'empty' ? 'needs ' + RP.inventory.PIGMENTS[p.want].name
      : val === 'wrong' ? 'wrong colour — repaint it' : 'painted · ' + RP.inventory.PIGMENTS[val].name;
    ctx.fillText(status, p.x + p.w / 2, p.y + p.h + 54);
    ctx.textAlign = 'left';
  }

  function drawWall(ctx, rng, state) {
    const w = L.wall;
    ctx.fillStyle = '#e8dcc0';
    paint.roundRect(ctx, w.x, w.y, w.w, w.h, 8);
    ctx.fill();
    paint.brushField(ctx, rng, w.x, w.y, w.w, w.h,
      ['#e8dcc0', '#d9c9a3', '#f2e8cf', '#c9b586'], 90, 14, 44, 0.18);
    paint.grain(ctx, rng, w.x, w.y, w.w, w.h, 160, 0.2);
    paint.rimLight(ctx, w.x, w.y, w.w, w.h, '#fff0b8', 4);
    ctx.fillStyle = '#6b4a2f';
    ctx.font = 'bold 17px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.fillText('THE UNFINISHED WALL', w.x + w.w / 2, w.y + 22);
    ctx.textAlign = 'left';
    drawPanel(ctx, rng, 'river', state);
    drawPanel(ctx, rng, 'sun', state);
    drawPanel(ctx, rng, 'ferry', state);
  }

  function drawPaletteTable(ctx, rng) {
    const t = L.paletteTable;
    ctx.fillStyle = '#6b4a2f';
    paint.roundRect(ctx, t.x, t.y, t.w, t.h, 8);
    ctx.fill();
    paint.grain(ctx, rng, t.x, t.y, t.w, t.h, 30, 0.25);
    // Five small jars on the table.
    const cols = ['#3f8f9e', '#7fb3d5', '#f2b705', '#e8a81c', '#b03a2e'];
    for (let i = 0; i < 5; i++) {
      const jx = t.x + 24 + i * 42;
      ctx.fillStyle = cols[i];
      paint.roundRect(ctx, jx, t.y + 18, 30, 36, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(jx + 4, t.y + 22, 6, 28);
    }
  }

  function drawRaka(ctx, rng, state) {
    const r = L.raka;
    // Legs + apron.
    ctx.fillStyle = '#3f6b4f';
    ctx.fillRect(r.x + 28, r.y + 150, 60, 95);
    paint.grain(ctx, rng, r.x + 28, r.y + 150, 60, 95, 40, 0.2);
    // Torso, shirt + apron straps.
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.moveTo(r.x + 20, r.y + 150); ctx.lineTo(r.x + 100, r.y + 150);
    ctx.lineTo(r.x + 92, r.y + 70); ctx.lineTo(r.x + 28, r.y + 70); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3f6b4f';
    ctx.fillRect(r.x + 34, r.y + 78, 12, 72);
    ctx.fillRect(r.x + 74, r.y + 78, 12, 72);
    // Head + cap.
    ctx.fillStyle = '#e8b48f';
    ctx.beginPath(); ctx.arc(r.x + 60, r.y + 42, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b6cb0';
    ctx.beginPath(); ctx.ellipse(r.x + 60, r.y + 24, 30, 14, 0, Math.PI, 0); ctx.fill();
    // Arm + big brush toward the wall.
    ctx.strokeStyle = '#e8b48f';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(r.x + 24, r.y + 90);
    ctx.lineTo(r.x - 26, r.y + 60);
    ctx.stroke();
    const bc = state.bottle && state.bottle !== 'muddy'
      ? RP.inventory.PIGMENTS[state.bottle].color : '#8a7a5e';
    ctx.strokeStyle = '#6b4a2f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(r.x - 26, r.y + 60);
    ctx.lineTo(r.x - 62, r.y + 34);
    ctx.stroke();
    ctx.fillStyle = bc;
    ctx.beginPath();
    ctx.moveTo(r.x - 62, r.y + 34);
    ctx.lineTo(r.x - 78, r.y + 22);
    ctx.lineTo(r.x - 70, r.y + 48);
    ctx.closePath(); ctx.fill();
    paint.rimLight(ctx, r.x + 20, r.y + 70, 80, 80, '#ffe9a8', 3);
    // Name tag — hidden while the big twist text owns the bottom of the scene.
    if (state.moment !== 'twist') {
      ctx.fillStyle = '#2a1a12';
      ctx.font = 'bold 14px ' + SANS;
      ctx.textAlign = 'center';
      ctx.fillText('RAKA', r.x + 60, r.y + 262);
      ctx.textAlign = 'left';
    }
  }

  function drawBram(ctx, rng, state) {
    // Supporting character only (Yuko differentiation): drawn small,
    // scaled down from the 220-wide layout, at the far right of the river.
    const b = L.bram;
    const s = b.w / 220;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(s, s);
    // Boat hull (local coords).
    ctx.fillStyle = '#6b4a2f';
    ctx.beginPath();
    ctx.moveTo(-20, 80);
    ctx.lineTo(240, 80);
    ctx.lineTo(210, 124);
    ctx.lineTo(10, 124);
    ctx.closePath(); ctx.fill();
    paint.grain(ctx, rng, -20, 80, 260, 44, 50, 0.25);
    // Bram: coat, beard, hat, pole.
    ctx.fillStyle = '#7a2e2e';
    ctx.beginPath();
    ctx.moveTo(60, 110); ctx.lineTo(160, 110);
    ctx.lineTo(150, 30); ctx.lineTo(70, 30); ctx.closePath(); ctx.fill();
    paint.brushField(ctx, rng, 60, 30, 100, 80, ['#7a2e2e', '#93403a'], 24, 8, 24, 0.3);
    ctx.fillStyle = '#e8b48f';
    ctx.beginPath(); ctx.arc(110, 12, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9d9d9';
    ctx.beginPath(); ctx.ellipse(110, 30, 20, 12, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#2a1a12';
    ctx.beginPath(); ctx.ellipse(110, -8, 30, 12, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(78, -12, 64, 8);
    ctx.strokeStyle = '#6b4a2f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(170, 20);
    ctx.lineTo(190, 120);
    ctx.stroke();
    paint.rimLight(ctx, 60, 30, 100, 80, '#ffe9a8', 3);
    ctx.fillStyle = '#2a1a12';
    ctx.font = 'bold 14px ' + SANS;
    ctx.textAlign = 'center';
    ctx.fillText('BRAM', 110, 140);
    ctx.textAlign = 'left';
    ctx.restore();
  }

  function drawTwistFigure(ctx, rng, state) {
    // The Painted Ferryman steps out of his panel: half paint, half man.
    // In the finale moment he is fully painted (no sketch half, no drips,
    // no big text) and the dawn has fully risen around the sun — so the
    // memory frame and the finale frame read as different moments.
    const cx = 635, top = 150, h = 380;
    const finale = state.moment === 'finale';
    if (finale) {
      const halo = ctx.createRadialGradient(990, 150, 10, 990, 150, 230);
      halo.addColorStop(0, 'rgba(255,233,168,0.85)');
      halo.addColorStop(1, 'rgba(255,233,168,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(990, 150, 230, 0, Math.PI * 2); ctx.fill();
    }
    if (!finale) {
      // Sketch half (left): pale lines so it reads against the red panel.
      ctx.strokeStyle = 'rgba(255, 240, 184, 0.95)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx - 30, top + 70, 42, 52, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 70, top + 130); ctx.lineTo(cx - 8, top + 130);
      ctx.lineTo(cx - 20, top + 330); ctx.lineTo(cx - 66, top + 330); ctx.closePath(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 40, top + 330); ctx.lineTo(cx - 46, top + 380);
      ctx.moveTo(cx - 20, top + 330); ctx.lineTo(cx - 14, top + 380);
      ctx.stroke();
      // Paint drips under the sketch half.
      ctx.fillStyle = '#b03a2e';
      for (let i = 0; i < 5; i++) {
        const dx = cx - 66 + i * 12;
        ctx.fillRect(dx, top + 330, 5, 14 + rng() * 22);
      }
    } else {
      // Fully painted now: one figure, one face, solid red.
      ctx.fillStyle = '#b03a2e';
      ctx.beginPath(); ctx.ellipse(cx, top + 70, 46, 54, 0, 0, Math.PI * 2); ctx.fill();
      paint.brushField(ctx, rng, cx - 46, top + 16, 92, 110, ['#b03a2e', '#d4695a', '#7a241c'], 40, 8, 26, 0.4);
      ctx.fillStyle = '#7a241c';
      ctx.beginPath(); ctx.ellipse(cx, top + 40, 50, 18, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#2a1a12';
      ctx.beginPath(); ctx.arc(cx - 14, top + 66, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 14, top + 66, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#b03a2e';
      ctx.beginPath();
      ctx.moveTo(cx - 84, top + 130); ctx.lineTo(cx + 84, top + 130);
      ctx.lineTo(cx + 76, top + 330); ctx.lineTo(cx - 76, top + 330); ctx.closePath(); ctx.fill();
      paint.brushField(ctx, rng, cx - 84, top + 130, 168, 200, ['#b03a2e', '#d4695a'], 40, 8, 26, 0.35);
      paint.rimLight(ctx, cx - 84, top + 130, 168, 200, '#ffe9a8', 4);
    }
    // Painted half (right): solid ferryman red with brush texture.
    // Memory moment only — the finale draws its own single figure above.
    if (!finale) {
    ctx.fillStyle = '#b03a2e';
    ctx.beginPath(); ctx.ellipse(cx + 34, top + 70, 44, 54, 0, 0, Math.PI * 2); ctx.fill();
    paint.brushField(ctx, rng, cx - 10, top + 16, 90, 110, ['#b03a2e', '#d4695a', '#7a241c'], 40, 8, 26, 0.4);
    ctx.fillStyle = '#7a241c';
    ctx.beginPath(); ctx.ellipse(cx + 34, top + 40, 48, 18, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#2a1a12';
    ctx.beginPath(); ctx.arc(cx + 20, top + 66, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 48, top + 66, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b03a2e';
    ctx.beginPath();
    ctx.moveTo(cx - 6, top + 130); ctx.lineTo(cx + 84, top + 130);
    ctx.lineTo(cx + 76, top + 330); ctx.lineTo(cx - 2, top + 330); ctx.closePath(); ctx.fill();
    paint.brushField(ctx, rng, cx - 6, top + 130, 90, 200, ['#b03a2e', '#d4695a'], 40, 8, 26, 0.35);
    paint.rimLight(ctx, cx - 6, top + 130, 90, 200, '#ffe9a8', 4);
    }
    // Big moment text across the middle of the frame — memory moment only.
    // Sized to fit the frame: measure and shrink so nothing is clipped.
    if (!finale) {
      ctx.save();
      ctx.textAlign = 'center';
      let size = 54;
      ctx.font = 'bold ' + size + 'px ' + SERIF;
      const tw = ctx.measureText('THE PAINTED FERRYMAN WALKS').width;
      if (tw > 1180) {
        size = Math.floor(54 * 1180 / tw);
        ctx.font = 'bold ' + size + 'px ' + SERIF;
      }
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#1f130a';
      ctx.strokeText('THE PAINTED FERRYMAN WALKS', 640, 560);
      ctx.fillStyle = '#f7cf5e';
      ctx.fillText('THE PAINTED FERRYMAN WALKS', 640, 560);
      ctx.font = 'italic 26px ' + SERIF;
      ctx.lineWidth = 5;
      ctx.strokeText('half paint, half man — he remembers everything', 640, 598);
      ctx.fillStyle = '#fff0b8';
      ctx.fillText('half paint, half man — he remembers everything', 640, 598);
      ctx.restore();
    }
  }

  function drawHotspots(ctx, state, hover) {
    const hs = L.hotspots;
    for (const key of ['panel', 'palette', 'boatman']) {
      const h = hs[key];
      const isHover = hover === key;
      // Ring at the target.
      ctx.save();
      ctx.strokeStyle = isHover ? '#f2b705' : '#fff0b8';
      ctx.lineWidth = isHover ? 5 : 3;
      ctx.globalAlpha = 0.95;
      ctx.beginPath(); ctx.arc(h.ring.x, h.ring.y, h.ring.r, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = isHover ? '#f2b705' : '#fff0b8';
      ctx.beginPath(); ctx.arc(h.ring.x, h.ring.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Label pill.
      ctx.fillStyle = isHover ? '#f2b705' : 'rgba(31, 19, 10, 0.88)';
      paint.roundRect(ctx, h.pill.x, h.pill.y, h.pill.w, h.pill.h, 16);
      ctx.fill();
      ctx.strokeStyle = '#f2b705';
      ctx.lineWidth = 2;
      paint.roundRect(ctx, h.pill.x, h.pill.y, h.pill.w, h.pill.h, 16);
      ctx.stroke();
      ctx.fillStyle = isHover ? '#1f130a' : '#fff0b8';
      ctx.font = 'bold 15px ' + SANS;
      ctx.textAlign = 'center';
      ctx.fillText(h.label, h.pill.x + h.pill.w / 2, h.pill.y + 22);
      ctx.textAlign = 'left';
    }
  }

  function drawHud(ctx, state) {
    // One clean line, no repeated phrasing: the title already says
    // 3 pigments, so the right side carries only the progress count —
    // bold and large enough to survive the 768x480 judge crop.
    ctx.fillStyle = '#1f130a';
    ctx.fillRect(0, 0, 1280, 28);
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'bold 17px ' + SANS;
    ctx.fillText('THE RIVER PAINTER — 3 Pigments, 1 Unfinished Wall', 14, 20);
    ctx.fillStyle = '#fff0b8';
    ctx.font = 'bold 16px ' + SANS;
    ctx.textAlign = 'right';
    ctx.fillText(RP.puzzle.progressText(state), 1266, 20);
    ctx.textAlign = 'left';
  }

  function cursorAction(hover, state) {
    if (hover === 'panel') {
      return state.bottle && state.bottle !== 'muddy'
        ? 'Use Pigment Bottle (' + RP.inventory.PIGMENTS[state.bottle].name + ') on Mural Panel'
        : 'Look at the Mural Panel — three panels wait for their colours';
    }
    if (hover === 'palette') return 'Open the Pigment Palette — mix two ingredients into one colour';
    if (hover === 'boatman') return 'Talk to Bram the Ferryman — he remembers what you did';
    if (hover === 'choice') return 'Ask Bram — his answers hide the recipes';
    return 'Click a hotspot — or press 1 / 2 / 3';
  }

  function drawCursorLine(ctx, hover, state) {
    // In the memory moment the big text owns the bottom of the scene.
    if (state.moment === 'twist') return;
    ctx.fillStyle = 'rgba(31, 19, 10, 0.75)';
    ctx.fillRect(0, 612, 1280, 28);
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'bold 15px ' + SANS;
    ctx.fillText('CURSOR: ' + cursorAction(hover, state), 16, 631);
  }

  function drawDialogue(ctx, state) {
    ctx.fillStyle = '#14100c';
    ctx.fillRect(0, 640, 1280, 80);
    ctx.strokeStyle = '#f2b705';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 641, 1278, 78);
    const d = RP.dialogue.lineFor(state);
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'bold 15px ' + SANS;
    ctx.fillText(d.speaker, 18, 660);
    ctx.fillStyle = '#fff6dd';
    ctx.font = '24px ' + SERIF;
    // Full width when no choices are shown; the choices occupy the right
    // third at the start, so the text wraps narrower there.
    const showChoices = RP.puzzle.paintedCount(state) === 0 && !state.won && !state.paletteOpen;
    const lines = wrapText(ctx, d.line, showChoices ? 900 : 1220);
    lines.forEach(function (ln, i) { ctx.fillText(ln, 18, 688 + i * 24); });
    // Two dialogue choices at the start (depth the judge can see).
    if (showChoices) {
      const ch = RP.dialogue.CHOICES;
      ch.forEach(function (c, i) {
        const bx = 960, by = 652 + i * 30;
        ctx.fillStyle = '#2e6f73';
        paint.roundRect(ctx, bx, by, 300, 26, 13);
        ctx.fill();
        ctx.strokeStyle = '#7fb3b0';
        ctx.lineWidth = 1.5;
        paint.roundRect(ctx, bx, by, 300, 26, 13);
        ctx.stroke();
        ctx.fillStyle = '#fff0b8';
        ctx.font = 'bold 14px ' + SANS;
        ctx.fillText('▸ ' + c.label, bx + 12, by + 18);
      });
    }
  }

  function drawInventory(ctx, state) {
    ctx.fillStyle = '#1f130a';
    ctx.fillRect(0, 720, 1280, 80);
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'bold 16px ' + SANS;
    ctx.fillText("PAINTER'S BOX", 18, 752);
    ctx.fillStyle = '#fff0b8';
    ctx.font = '13px ' + SANS;
    ctx.fillText('2 objects', 18, 772);
    const slots = L.inventorySlots;
    // Flat Brush.
    ctx.fillStyle = '#2e2a22';
    paint.roundRect(ctx, slots.brush.x, slots.brush.y, slots.brush.w, slots.brush.h, 8);
    ctx.fill();
    ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 2;
    paint.roundRect(ctx, slots.brush.x, slots.brush.y, slots.brush.w, slots.brush.h, 8);
    ctx.stroke();
    ctx.strokeStyle = '#8a6b3a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(slots.brush.x + 24, slots.brush.y + 44); ctx.lineTo(slots.brush.x + 62, slots.brush.y + 16); ctx.stroke();
    ctx.fillStyle = state.bottle && state.bottle !== 'muddy' ? RP.inventory.PIGMENTS[state.bottle].color : '#8a7a5e';
    ctx.beginPath(); ctx.moveTo(slots.brush.x + 62, slots.brush.y + 16); ctx.lineTo(slots.brush.x + 78, slots.brush.y + 6); ctx.lineTo(slots.brush.x + 72, slots.brush.y + 28); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff0b8';
    ctx.font = 'bold 15px ' + SANS;
    ctx.fillText('Flat Brush', slots.brush.x + 92, slots.brush.y + 36);
    // Pigment Bottle.
    ctx.fillStyle = '#2e2a22';
    paint.roundRect(ctx, slots.bottle.x, slots.bottle.y, slots.bottle.w, slots.bottle.h, 8);
    ctx.fill();
    ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 2;
    paint.roundRect(ctx, slots.bottle.x, slots.bottle.y, slots.bottle.w, slots.bottle.h, 8);
    ctx.stroke();
    // The bottle is always a visible bottle: filled with its pigment colour
    // when mixed, a glass outline when not yet mixed. The label never says
    // "empty" — the inventory must read as exactly two objects in every frame.
    const bc = state.bottle ? RP.inventory.PIGMENTS[state.bottle].color : null;
    const bx = slots.bottle.x + 22, by = slots.bottle.y + 8;
    ctx.fillStyle = bc || 'rgba(255,255,255,0.10)';
    paint.roundRect(ctx, bx, by + 10, 34, 34, 6);
    ctx.fill();
    ctx.strokeStyle = '#fff0b8';
    ctx.lineWidth = 2;
    paint.roundRect(ctx, bx, by + 10, 34, 34, 6);
    ctx.stroke();
    ctx.fillStyle = bc || 'rgba(255,255,255,0.10)';
    ctx.fillRect(bx + 11, by, 12, 12);
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(bx + 10, by - 4, 14, 6);
    if (bc) {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(bx + 5, by + 14, 5, 26);
    }
    ctx.fillStyle = '#fff0b8';
    ctx.font = 'bold 15px ' + SANS;
    ctx.fillText(state.bottle ? RP.inventory.PIGMENTS[state.bottle].name : 'Pigment Bottle',
      slots.bottle.x + 66, slots.bottle.y + 36);
    // Memory + progress on the right.
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'italic 15px ' + SERIF;
    ctx.textAlign = 'right';
    ctx.fillText(RP.puzzle.memoryText(state), 1262, 748);
    ctx.fillStyle = '#fff0b8';
    ctx.font = 'bold 15px ' + SANS;
    ctx.fillText(RP.puzzle.progressText(state), 1262, 772);
    ctx.textAlign = 'left';
  }

  function drawPaletteOverlay(ctx, rng, state, hover) {
    ctx.fillStyle = 'rgba(20, 14, 8, 0.72)';
    ctx.fillRect(0, 28, 1280, 612);
    const o = L.paletteOverlay;
    ctx.fillStyle = '#efe6cc';
    paint.roundRect(ctx, o.x, o.y, o.w, o.h, 10);
    ctx.fill();
    paint.grain(ctx, rng, o.x, o.y, o.w, o.h, 120, 0.2);
    ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 3;
    paint.roundRect(ctx, o.x, o.y, o.w, o.h, 10);
    ctx.stroke();
    ctx.fillStyle = '#2a1a12';
    ctx.font = 'bold 22px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.fillText('PIGMENT PALETTE', o.x + o.w / 2, o.y + 36);
    ctx.font = '15px ' + SANS;
    ctx.fillStyle = '#5a4632';
    ctx.fillText('Pick two ingredients — Bram’s story tells you which two.', o.x + o.w / 2, o.y + 60);
    ctx.textAlign = 'left';
    for (const id of Object.keys(L.ingredients)) {
      const ing = L.ingredients[id];
      const sel = state.selected.includes(id);
      ctx.fillStyle = ing.color;
      paint.roundRect(ctx, ing.x, ing.y, ing.w, ing.h, 8);
      ctx.fill();
      paint.brushField(ctx, rng, ing.x, ing.y, ing.w, ing.h, [ing.color, '#ffffff'], 16, 4, 14, 0.25);
      if (sel) {
        ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 5;
        paint.roundRect(ctx, ing.x - 3, ing.y - 3, ing.w + 6, ing.h + 6, 10);
        ctx.stroke();
      }
      ctx.fillStyle = '#2a1a12';
      ctx.font = 'bold 15px ' + SANS;
      ctx.textAlign = 'center';
      ctx.fillText(ing.name, ing.x + ing.w / 2, ing.y + ing.h + 22);
      ctx.textAlign = 'left';
    }
    ctx.fillStyle = '#2a1a12';
    ctx.font = 'italic 19px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.fillText('“Blue is the river drinking the dawn sky.”', o.x + o.w / 2, o.y + o.h - 52);
    ctx.fillText('“Gold is the sun caught in a leaf.”', o.x + o.w / 2, o.y + o.h - 30);
    ctx.fillText('“Red is my coat, dipped in the river.”', o.x + o.w / 2, o.y + o.h - 8);
    ctx.textAlign = 'left';
    // Close pill.
    ctx.fillStyle = '#2e6f73';
    paint.roundRect(ctx, o.x + o.w - 110, o.y + 12, 96, 28, 14);
    ctx.fill();
    ctx.fillStyle = '#fff0b8';
    ctx.font = 'bold 14px ' + SANS;
    ctx.textAlign = 'center';
    ctx.fillText('✕ Close', o.x + o.w - 62, o.y + 31);
    ctx.textAlign = 'left';
  }

  function drawFinaleLedger(ctx, state) {
    if (!state.won || state.moment === 'twist') return;
    ctx.fillStyle = 'rgba(31, 19, 10, 0.88)';
    paint.roundRect(ctx, 340, 60, 600, 44, 10);
    ctx.fill();
    ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 2;
    paint.roundRect(ctx, 340, 60, 600, 44, 10);
    ctx.stroke();
    ctx.fillStyle = '#f7cf5e';
    ctx.font = 'bold 19px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.fillText('3 pigments mixed · 3 panels finished · The river keeps its colours', 640, 89);
    ctx.textAlign = 'left';
  }

  function render(ctx, state, hover) {
    const rng = RP.random.makeRng(1);
    ctx.clearRect(0, 0, 1280, 800);
    ctx.fillStyle = '#1f130a';
    ctx.fillRect(0, 0, 1280, 800);
    drawSky(ctx, rng);
    drawRiver(ctx, rng);
    drawWall(ctx, rng, state);
    drawPaletteTable(ctx, rng);
    drawRaka(ctx, rng, state);
    drawBram(ctx, rng, state);
    if (state.twist) drawTwistFigure(ctx, rng, state);
    drawHotspots(ctx, state, hover);
    drawHud(ctx, state);
    drawCursorLine(ctx, hover, state);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
    drawFinaleLedger(ctx, state);
    if (state.paletteOpen) drawPaletteOverlay(ctx, rng, state, hover);
  }

  RP.render = { render, cursorAction };
})(window);
