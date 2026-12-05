/* Arène : nos effets de combat (ceux du banc d'essai v0.38-0.40), dessinés par-dessus les persos.
   Étincelles et coups sourds au corps à corps, éclair de bouche + traçante pour les armes à feu,
   projectiles et impacts par élément pour la magie, secousse et flash blanc sur les gros coups. */
(function () {
  const ITEMS = [], TR = []; let shake = 0, last = performance.now();
  const RAMP = { feu: ['#4a1712', '#8a1f17', '#c9281f', '#f2561d', '#ff8a2a', '#ffc23d', '#ffe26b', '#fff3a6', '#ffffff'],
    eau: ['#0b1a3a', '#12306a', '#1f4fc0', '#2f7fe0', '#4ab4ff', '#7fd0ff', '#b8e8ff', '#e2f8ff', '#ffffff'],
    air: ['#0f2a1c', '#1a4a30', '#2a7a4c', '#3cc884', '#6ee0a8', '#a0f0c8', '#c4ffe0', '#e8fff2', '#ffffff'],
    terre: ['#2a1a0e', '#4a2e18', '#6a4222', '#8a5a2e', '#b07a42', '#d0a060', '#e8c88a', '#f6e4c0', '#ffffff'] };
  const IMPACT = { feu: 'manaBurst', eau: 'splash', air: 'zapHit', terre: 'dirtExplosion', neutre: 'manaBurst' };
  const HEAVY = /frappe|chapa|capoeira|bd_final|bd_1990|armada|epee2h|epee_lourde|tranche|hallebarde|charge|projection|boxe2|ciseau/;
  const BLADE = /epee|sabre|tranche|combo_epee|hallebarde|lance|charge_epee|griffe/;
  const PS = 1;

  function pfx(name, x, y, o) {
    o = o || {}; const P = window.PFX; if (!P || !P.FX[name]) return null;
    const mod = P.FX[name], m = mod.meta, rot = o.angle != null;
    const side = rot ? Math.ceil(Math.max(...m.size) * 1.6) : 0, w = rot ? side : m.size[0], h = rot ? side : m.size[1];
    const ox = rot ? side / 2 : m.origin[0], oy = rot ? side / 2 : m.origin[1];
    const opts = { x: ox, y: oy, seed: Math.random() * 1e6 | 0 };
    if (o.angle != null) opts.angle = o.angle; if (o.flip) opts.flip = true; if (o.palette) opts.palette = o.palette; if (o.height) opts.height = o.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const it = { sc: o.scale || PS, fx: P.createFx(mod, opts), frame: P.createFrame(w, h), c, cx: c.getContext('2d'), img: new ImageData(w, h), w, h, ox, oy, x, y, t: 0, life: o.life, move: o.move, onArrive: o.onArrive };
    ITEMS.push(it); return it;
  }
  const chest = e => { const h = e && e._hb; return h ? [(h[0] + h[2]) / 2, h[1] + (h[3] - h[1]) * 0.42] : null; };
  const feet = e => { const h = e && e._hb; return h ? [(h[0] + h[2]) / 2, h[3] - 4] : null; };

  window.arenaFxAt = function (name, c, r) { const ts = window.__arToScreen; if (!ts) return; const p = ts(c, r); pfx(name, p.x, p.y - 6, { life: 1 }); };
  window.arenaOnHit = function (caster, target, sp, dmg) {
    if (!sp || !caster || !target) return;
    if (dmg > 0 && window.arenaGroundHit) { try { window.arenaGroundHit(caster, target, sp); } catch (e) {} }
    if (sp.id === 'ar_huile') { const F0 = feet(target); if (F0) pfx('splash', F0[0], F0[1], { palette: ['#000000', '#120e1a', '#2a2433', '#4a4068', '#7a70a0', '#b8b0d8', '#e8e4f8', '#ffffff', '#ffffff'] }); return; }
    const a = sp.anim || '', A = chest(caster), B = chest(target), F = feet(target); if (!A || !B) return;
    const el = RAMP[sp.element] ? sp.element : 'feu', flip = B[0] < A[0], an = Math.atan2(B[1] - A[1], Math.abs(B[0] - A[0]));
    if (dmg > 0) target.flash = performance.now() + 110;       // flash blanc (silhouette blanche du moteur)
    if (/pistolet_tir|fusil_tir|assaut_tir/.test(a)) {
      pfx(a === 'assaut_tir' ? 'muzzleSmg' : 'muzzlePistol', A[0] + (flip ? -8 : 8), A[1] - 2, { flip, life: 0.3 });
      TR.push({ x0: A[0], y0: A[1] - 2, x1: B[0] + (dmg > 0 ? 0 : (flip ? -18 : 18)), y1: B[1] + (dmg > 0 ? 0 : 10), t: 0, life: 0.09 });
      if (dmg > 0) pfx('hitSpark', B[0], B[1], { flip, angle: 0 });
      shake = Math.max(shake, a === 'fusil_tir' ? 3 : 1.5); return;
    }
    if (/grenade/.test(a)) { pfx('smallExplosion', F[0], F[1]); shake = 6; return; }
    if (/boule_feu/.test(a)) { pfx('fireball', A[0], A[1], { flip, angle: flip ? -an : an, move: { x0: A[0], y0: A[1], x1: B[0], y1: B[1], dur: 0.22 }, onArrive: () => { pfx('smallExplosion', F[0], F[1]); shake = 5; } }); return; }
    if (/magie_zone/.test(a)) { pfx({ feu: 'fireRing', eau: 'geyser', air: 'tornado', terre: 'earthSpike' }[el] || 'frostNova', F[0], F[1], { palette: el === 'feu' ? undefined : RAMP[el], life: 0.9 }); shake = 4; return; }
    if (/magie2/.test(a)) { pfx('lightningStrike', F[0], F[1], { palette: el === 'air' ? undefined : RAMP[el] }); shake = 4; return; }
    if (/^magie$/.test(a)) { pfx('plasmaShot', A[0], A[1], { flip, angle: flip ? -an : an, palette: RAMP[el], move: { x0: A[0], y0: A[1], x1: B[0], y1: B[1], dur: 0.18 }, onArrive: () => pfx(IMPACT[el], B[0], el === 'terre' ? F[1] : B[1], { palette: el === 'eau' ? undefined : RAMP[el] }) }); return; }
    if (/lance|lancer/.test(a)) { pfx('critHit', B[0], B[1], { flip, angle: 0 }); shake = 3; return; }
    if (dmg <= 0) return;
    if (BLADE.test(a)) pfx(HEAVY.test(a) ? 'heavyCleave' : 'swordSlash', B[0], B[1], { flip });
    if (HEAVY.test(a)) { pfx('bluntHit', B[0], B[1], { flip, angle: 0 }); shake = Math.max(shake, 5); }
    else pfx('hitSpark', B[0], B[1], { flip, angle: 0 });
  };

  window.arenaFxDraw = function (ctx) {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!ITEMS.length && !TR.length && shake < 0.2) return;
    const P = window.PFX;
    for (let i = ITEMS.length - 1; i >= 0; i--) {
      const it = ITEMS[i]; it.t += dt; it.fx.update(dt);
      if (it.move) { const m = it.move, k = Math.min(1, it.t / m.dur); it.x = m.x0 + (m.x1 - m.x0) * k; it.y = m.y0 + (m.y1 - m.y0) * k;
        if (k >= 1) { it.move = null; it.fx.stop(); it.dead = true; if (it.onArrive) it.onArrive(); } }
      if (it.life && it.t >= it.life) it.fx.stop();
      if (it.dead || it.fx.done() || it.t > 3) { ITEMS.splice(i, 1); continue; }
      P.clearFrame(it.frame); it.fx.draw(it.frame); P.composite(it.frame, it.img.data, null);
      it.cx.putImageData(it.img, 0, 0);
      ctx.drawImage(it.c, Math.round(it.x - it.ox * it.sc), Math.round(it.y - it.oy * it.sc), it.w * it.sc, it.h * it.sc);
    }
    for (let i = TR.length - 1; i >= 0; i--) {     // traçantes de balles
      const t = TR[i]; t.t += dt; if (t.t > t.life) { TR.splice(i, 1); continue; }
      ctx.save(); ctx.strokeStyle = '#ffe26b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(t.x0, t.y0); ctx.lineTo(t.x1, t.y1); ctx.stroke(); ctx.restore();
    }
    const cv = document.getElementById('arena');
    if (shake > 0.2 && cv) { const c = cv; { c.style.transform = 'translate(' + ((Math.random() - 0.5) * shake).toFixed(1) + 'px,' + ((Math.random() - 0.5) * shake).toFixed(1) + 'px)'; } shake *= 0.82; if (shake <= 0.2) c.style.transform = ''; }
  };
})();
