/* Arène : éléments au sol et combos d'éléments (banc d'essai v0.40), dans le vrai combat.
   - Huile : flaque noire. Le feu dessus → EMBRASEMENT : toute la nappe d'huile reliée prend feu.
   - Eau : flaque bleue. L'électricité dessus → ARC CONDUCTEUR : toute l'eau reliée est électrifiée.
   - Feu : brûle qui se tient dessus au début de chaque tour. L'air (éclair, zone d'air) dessus → TEMPÊTE DE FEU : le feu s'étend autour.
   - Cible encore brûlante (touchée par le feu ce tour) + électricité → PLASMA : gros dégâts en plus.
   Les éléments au sol durent quelques tours puis s'évaporent. */
(function () {
  const GROUND = new Map();          // "c,r" → { k: 'huile'|'eau'|'feu'|'elec', turns }
  const K = (c, r) => c + ',' + r;
  const COL = { huile: ['rgba(20,16,24,0.78)', 'rgba(120,100,160,0.55)'], eau: ['rgba(40,120,230,0.50)', 'rgba(170,220,255,0.8)'],
    feu: ['rgba(255,110,30,0.55)', 'rgba(255,230,120,0.9)'], elec: ['rgba(150,130,255,0.55)', 'rgba(255,255,220,0.95)'] };
  const LIFE = { huile: 6, eau: 4, feu: 3, elec: 1 };
  const G = () => window.__careerBridge && window.__careerBridge.G;
  const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function float(ent, text, color) { const g = G(); if (!g || !ent) return; g.floats = g.floats || []; g.floats.push({ c: ent.c, r: ent.r, text, color, kind: 'crit', hit: 0, t0: performance.now() }); }
  function units() { const g = G(); if (!g) return []; return [g.player, g.enemy, ...(g.roster || [])].filter((u, i, a) => u && u.alive && a.indexOf(u) === i); }
  function unitAt(c, r) { return units().find(u => u.c === c && u.r === r); }
  function hurt(u, n, label, color) {   // dégâts d'élément : jamais mortels ici (le coup de grâce reste aux sorts)
    if (!u || !u.alive) return; const d = Math.min(n, Math.max(0, (u.pv | 0) - 1)); if (d <= 0) return;
    u.pv -= d; u.flash = performance.now() + 120; float(u, '-' + d + ' ' + label, color);
  }
  function set(c, r, k) { if (c < 0 || r < 0 || c > 15 || r > 15) return; GROUND.set(K(c, r), { k, turns: LIFE[k] }); }
  function flood(c, r, k) {             // cases reliées du même élément
    const out = [], seen = new Set([K(c, r)]), q = [[c, r]];
    while (q.length) { const [x, y] = q.shift(); const g = GROUND.get(K(x, y)); if (!g || g.k !== k) continue; out.push([x, y]);
      for (const [dx, dy] of N4) { const kk = K(x + dx, y + dy); if (!seen.has(kk)) { seen.add(kk); q.push([x + dx, y + dy]); } } }
    return out;
  }
  const ELEM_OF = sp => {
    const a = sp.anim || '';
    if (sp.id === 'ar_huile') return 'huile';
    if (/boule_feu|grenade/.test(a) || (sp.element === 'feu' && /magie/.test(a))) return 'feu';
    if (/magie2/.test(a) || (sp.element === 'air' && /magie/.test(a))) return 'elec';
    if (sp.element === 'eau' && /magie/.test(a)) return 'eau';
    return null;
  };
  const burning = new WeakMap();        // cible touchée par le feu, et quand

  window.arenaGroundHit = function (caster, target, sp) {
    const e = ELEM_OF(sp); if (!e || !target) return;
    const c = target.c, r = target.r, cells = [[c, r], ...(sp.aoe ? N4.map(([dx, dy]) => [c + dx, r + dy]) : [])];
    const fx = window.arenaFxAt || (() => {});
    if (e === 'huile') { const all = [[c, r], ...N4.map(([dx, dy]) => [c + dx, r + dy])]; all.forEach(([x, y]) => set(x, y, 'huile')); float(target, 'Huile !', '#a78bfa'); return; }
    if (e === 'feu') {
      burning.set(target, performance.now());
      const oil = cells.some(([x, y]) => (GROUND.get(K(x, y)) || {}).k === 'huile');
      if (oil) {                          // EMBRASEMENT
        const nappe = []; cells.forEach(([x, y]) => flood(x, y, 'huile').forEach(p => nappe.push(p)));
        nappe.forEach(([x, y]) => { set(x, y, 'feu'); fx('fireRing', x, y); const u = unitAt(x, y); if (u) hurt(u, 10 + (Math.random() * 6 | 0), 'BRÛLURE', '#fb923c'); });
        float(target, 'EMBRASEMENT !', '#f97316'); if (window.arenaHostEvent) window.arenaHostEvent('combo'); return;
      }
      cells.forEach(([x, y]) => { const g = GROUND.get(K(x, y)); if (g && g.k === 'eau') { GROUND.delete(K(x, y)); fx('splash', x, y); } else set(x, y, 'feu'); });
      return;
    }
    if (e === 'eau') { cells.forEach(([x, y]) => { const g = GROUND.get(K(x, y)); if (g && g.k === 'feu') { GROUND.delete(K(x, y)); fx('splash', x, y); } else set(x, y, 'eau'); }); return; }
    if (e === 'elec') {
      const t0 = burning.get(target);
      if (t0 && performance.now() - t0 < 20000) {   // PLASMA : feu puis électricité sur la même cible
        burning.delete(target); fx('lightningStrike', c, r); fx('smallExplosion', c, r); hurt(target, 16 + (Math.random() * 8 | 0), 'PLASMA', '#c084fc'); float(target, 'PLASMA !', '#c084fc');
      }
      const water = cells.flatMap(([x, y]) => flood(x, y, 'eau'));
      if (water.length) {                 // ARC CONDUCTEUR
        const done = new Set();
        water.forEach(([x, y]) => { if (done.has(K(x, y))) return; done.add(K(x, y)); GROUND.set(K(x, y), { k: 'elec', turns: 1, was: 'eau' }); fx('zapHit', x, y); const u = unitAt(x, y); if (u) hurt(u, 8 + (Math.random() * 6 | 0), 'ARC', '#a5b4fc'); });
        float(target, 'ARC CONDUCTEUR !', '#818cf8');
      }
      const fire = cells.filter(([x, y]) => (GROUND.get(K(x, y)) || {}).k === 'feu');
      if (fire.length && sp.element === 'air') {   // TEMPÊTE DE FEU
        fire.forEach(([x, y]) => N4.forEach(([dx, dy]) => { if (!GROUND.has(K(x + dx, y + dy))) set(x + dx, y + dy, 'feu'); }));
        fx('tornado', c, r); hurt(target, 10, 'TEMPÊTE', '#fb923c'); float(target, 'TEMPÊTE DE FEU !', '#f97316');
      }
    }
  };

  // Début de chaque tour : le feu brûle, les éléments s'usent
  let lastTurn = null, lastFight = null;
  function tick() {
    const g = G(); if (!g) return;
    const fight = g.enemy; if (fight !== lastFight) { GROUND.clear(); lastFight = fight; lastTurn = g.turn; return; }
    if (g.turn === lastTurn) return; lastTurn = g.turn;
    for (const u of units()) { const t = GROUND.get(K(u.c, u.r)); if (t && t.k === 'feu') hurt(u, 6 + (Math.random() * 4 | 0), 'FEU', '#fb923c'); }
    for (const [k, t] of [...GROUND]) { if (--t.turns <= 0) { if (t.was) GROUND.set(k, { k: t.was, turns: 2 }); else GROUND.delete(k); } }
  }

  window.arenaGroundDraw = function (ctx, toScreen, TW, TH) {
    tick();
    const lc = window.__arLosCell;   // case qui bloque la ligne de vue : rouge pendant 1,6 s
    if (lc && performance.now() - lc.t < 1600) { const p = toScreen(lc.c, lc.r), w = TW / 2, h = TH / 2; ctx.save(); ctx.globalAlpha = 0.55 + 0.35 * Math.sin(performance.now() / 90); ctx.fillStyle = 'rgba(239,68,68,0.55)'; ctx.strokeStyle = '#fecaca'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x, p.y - h); ctx.lineTo(p.x + w, p.y); ctx.lineTo(p.x, p.y + h); ctx.lineTo(p.x - w, p.y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (!GROUND.size) return;
    const now = performance.now() / 1000;
    ctx.save();
    for (const [k, t] of GROUND) {
      const [c, r] = k.split(',').map(Number), p = toScreen(c, r), cl = COL[t.k];
      const w = TW / 2 * 0.86, h = TH / 2 * 0.86, pulse = t.k === 'feu' || t.k === 'elec' ? 0.75 + 0.25 * Math.sin(now * 9 + c * 3 + r) : 1;
      ctx.globalAlpha = pulse; ctx.fillStyle = cl[0];
      ctx.beginPath(); ctx.moveTo(p.x, p.y - h); ctx.lineTo(p.x + w, p.y); ctx.lineTo(p.x, p.y + h); ctx.lineTo(p.x - w, p.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = cl[1]; ctx.lineWidth = 1; ctx.stroke();
      if (t.k === 'feu') { ctx.fillStyle = cl[1]; for (let i = 0; i < 3; i++) { const fx = p.x + Math.sin(now * 3 + i * 2 + c) * w * 0.5, fy = p.y - ((now * 20 + i * 7) % 10); ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2); } }
      if (t.k === 'elec') { ctx.strokeStyle = cl[1]; ctx.beginPath(); ctx.moveTo(p.x - w * 0.6, p.y); for (let i = 1; i <= 4; i++) ctx.lineTo(p.x - w * 0.6 + i * w * 0.3, p.y + (Math.random() - 0.5) * h); ctx.stroke(); }
    }
    ctx.restore();
  };
})();
