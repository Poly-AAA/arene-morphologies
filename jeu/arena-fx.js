/* Arène : nos effets de combat (banc d'essai v0.38-0.40), dessinés par-dessus les persos.
   - Projectiles (balles, boule de feu, sort direct, lance, hache, grenade, huile) lancés au moment où la main est tendue,
     visibles en vol ; s'ils ratent ou si la cible esquive, ils passent à côté et retombent.
   - Niveau du sort (il monte avec l'usage, sans limite) : projectile plus gros et plus rapide.
   - Étincelles, entailles, coups sourds, flash blanc, secousse. Esquive : petit saut de côté. */
(function () {
  const ITEMS = [], PROJ = [], SPARK = []; let shake = 0, last = performance.now();
  const RAMP = { feu: ['#4a1712', '#8a1f17', '#c9281f', '#f2561d', '#ff8a2a', '#ffc23d', '#ffe26b', '#fff3a6', '#ffffff'],
    eau: ['#0b1a3a', '#12306a', '#1f4fc0', '#2f7fe0', '#4ab4ff', '#7fd0ff', '#b8e8ff', '#e2f8ff', '#ffffff'],
    air: ['#0f2a1c', '#1a4a30', '#2a7a4c', '#3cc884', '#6ee0a8', '#a0f0c8', '#c4ffe0', '#e8fff2', '#ffffff'],
    terre: ['#2a1a0e', '#4a2e18', '#6a4222', '#8a5a2e', '#b07a42', '#d0a060', '#e8c88a', '#f6e4c0', '#ffffff'] };
  const OIL = ['#000000', '#120e1a', '#2a2433', '#4a4068', '#7a70a0', '#b8b0d8', '#e8e4f8', '#ffffff', '#ffffff'];
  const IMPACT = { feu: 'manaBurst', eau: 'splash', air: 'zapHit', terre: 'dirtExplosion', neutre: 'manaBurst' };
  const HEAVY = /frappe|chapa|capoeira|bd_final|bd_1990|armada|epee2h|epee_lourde|tranche|hallebarde|charge|projection|boxe2|ciseau/;
  const BLADE = /epee|sabre|tranche|combo_epee|hallebarde|charge_epee|griffe/;
  // projectiles : temps de vol de base (ms) au niveau 1
  const FLY = { boule_feu: 520, magie: 380, pistolet_tir: 150, fusil_tir: 130, assaut_tir: 120, lance: 340, lancer: 360, grenade: 520 };

  function pfx(name, x, y, o) {
    o = o || {}; const P = window.PFX; if (!P || !P.FX[name]) return null;
    const mod = P.FX[name], m = mod.meta, rot = o.angle != null;
    const side = rot ? Math.ceil(Math.max(...m.size) * 1.6) : 0, w = rot ? side : m.size[0], h = rot ? side : m.size[1];
    const ox = rot ? side / 2 : m.origin[0], oy = rot ? side / 2 : m.origin[1];
    const opts = { x: ox, y: oy, seed: Math.random() * 1e6 | 0 };
    if (o.angle != null) opts.angle = o.angle; if (o.flip) opts.flip = true; if (o.palette) opts.palette = o.palette; if (o.height) opts.height = o.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const it = { sc: o.scale || 1, fx: P.createFx(mod, opts), frame: P.createFrame(w, h), c, cx: c.getContext('2d'), img: new ImageData(w, h), w, h, ox, oy, x, y, t: 0, life: o.life };
    ITEMS.push(it); return it;
  }
  const chest = e => { const h = e && e._hb; return h ? [(h[0] + h[2]) / 2, h[1] + (h[3] - h[1]) * 0.42] : null; };
  const feet = e => { const h = e && e._hb; return h ? [(h[0] + h[2]) / 2, h[3] - 4] : null; };
  const G = () => window.__careerBridge && window.__careerBridge.G;
  const spellByAnim = anim => (window.ARENA_SPELLS || []).find(s => s.anim === anim);
  function level(sp) { if (sp && window.arenaSpellLevel) return window.arenaSpellLevel(sp.id).lv; return 1; }   // niveau du sort = XP gardée d'un combat à l'autre
  const flyMs = (anim, lv) => (FLY[anim] || 300) * Math.max(0.4, 1 - 0.12 * (lv - 1));
  const sizeOf = lv => Math.min(3, 1 + 0.22 * (lv - 1));
  // le coup tombe quand le projectile arrive : instant du coup = main tendue + vol
  function retime(sp) {
    if (!sp || !FLY[sp.anim] || !sp.steps || !sp.steps[0]) return;
    const rel = (window.ARENA_CAL && window.ARENA_CAL[sp.anim] && window.ARENA_CAL[sp.anim].hitDelay) || 300;
    sp.steps[0].hitDelay = Math.round(rel + flyMs(sp.anim, level(sp)) - 40);
  }
  (window.ARENA_SPELLS || []).forEach(retime);

  // Lancement : on surveille le début de chaque animation à projectile, et on lance au moment de la main tendue
  function watch(now) {
    const g = G(); if (!g) return;
    const units = [g.player, g.enemy, ...(g.roster || [])].filter((u, i, a) => u && u.alive && a.indexOf(u) === i);
    for (const u of units) {
      if (u._arA === u.anim) continue; u._arA = u.anim;
      if (!FLY[u.anim]) continue;
      const isPlayer = u === g.player;
      const target = isPlayer ? ((g.aim && g.aim.ref) || g.lastHit || g.enemy) : g.player;
      const sp = spellByAnim(u.anim);
      const lv = level(sp), rel = (window.ARENA_CAL && window.ARENA_CAL[u.anim] && window.ARENA_CAL[u.anim].hitDelay) || 300;
      PROJ.push({ caster: u, target, anim: u.anim, sp, lv, at: now + rel, dur: flyMs(u.anim, lv), started: false });
    }
  }
  function launch(p, now) {
    const A = chest(p.caster), B = chest(p.target); if (!A || !B) return false;
    const flip = B[0] < A[0]; p.x0 = A[0] + (flip ? -10 : 10); p.y0 = A[1] - 3; p.x1 = B[0]; p.y1 = B[1]; p.t0 = now; p.started = true; p.flip = flip;
    if (/tir/.test(p.anim)) { pfx(p.anim === 'assaut_tir' ? 'muzzleSmg' : 'muzzlePistol', p.x0, p.y0 + 2, { flip, life: 0.3 }); shake = Math.max(shake, p.anim === 'fusil_tir' ? 3 : 1.5); }
    const el = p.sp && RAMP[p.sp.element] ? p.sp.element : 'feu', an = Math.atan2(p.y1 - p.y0, Math.abs(p.x1 - p.x0)), sc = sizeOf(p.lv);
    if (p.anim === 'boule_feu') p.fx = pfx('fireball', p.x0, p.y0, { flip, angle: flip ? -an : an, scale: 1.5 * sc });
    if (p.anim === 'magie') p.fx = pfx('plasmaShot', p.x0, p.y0, { flip, angle: flip ? -an : an, palette: RAMP[el], scale: 1.3 * sc });
    return true;
  }
  function arrive(p) {
    const out = p.target && p.target._arOut && performance.now() - p.target._arOut.t < 900 ? p.target._arOut.k : 'hit';
    if (p.fx) { p.fx.fx.stop(); p.fx.dead = true; }
    const F = feet(p.target) || [p.x1, p.y1 + 20], el = p.sp && RAMP[p.sp.element] ? p.sp.element : 'feu', sc = sizeOf(p.lv);
    if (out !== 'hit') {     // raté ou esquivé : le projectile continue, passe à côté et retombe au sol
      const dx = (p.x1 - p.x0), dy = (p.y1 - p.y0), L = Math.hypot(dx, dy) || 1;
      SPARK.push({ x: p.x1, y: p.y1 - 6, vx: dx / L * 260, vy: dy / L * 260 - 40, t: 0, life: 0.5, kind: p.anim, sc, flip: p.flip, gy: F[1] + 10 });
      return;
    }
    if (p.anim === 'boule_feu') { pfx('smallExplosion', F[0], F[1], { scale: sc }); shake = 5 + p.lv; }
    else if (p.anim === 'magie') pfx(IMPACT[el], p.x1, el === 'terre' ? F[1] : p.y1, { palette: el === 'eau' ? undefined : RAMP[el], scale: sc });
    else if (p.anim === 'grenade') { if (p.sp && p.sp.id === 'ar_huile') pfx('splash', F[0], F[1], { palette: OIL, scale: sc }); else { pfx('smallExplosion', F[0], F[1], { scale: sc }); shake = 6; } }
    else if (/tir/.test(p.anim)) pfx('hitSpark', p.x1, p.y1, { flip: p.flip, angle: 0 });
    else pfx('critHit', p.x1, p.y1, { flip: p.flip, angle: 0 });
  }
  function drawProj(ctx, p, k) {
    const x = p.x0 + (p.x1 - p.x0) * k, arc = /grenade/.test(p.anim) ? Math.sin(k * Math.PI) * 34 : (/lance|lancer/.test(p.anim) ? Math.sin(k * Math.PI) * 10 : 0);
    const y = p.y0 + (p.y1 - p.y0) * k - arc, sc = sizeOf(p.lv);
    if (p.fx) { p.fx.x = x; p.fx.y = y; return; }
    ctx.save();
    if (/tir/.test(p.anim)) {      // balle : point blanc-jaune avec traînée
      const ang = Math.atan2(p.y1 - p.y0, p.x1 - p.x0), L = 10 * sc;
      ctx.strokeStyle = 'rgba(255,200,80,0.6)'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.moveTo(x - Math.cos(ang) * L, y - Math.sin(ang) * L); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = '#fffbe0'; ctx.fillRect(Math.round(x - 1.5 * sc), Math.round(y - 1.5 * sc), Math.ceil(3 * sc), Math.ceil(3 * sc));
    } else if (/lance|lancer/.test(p.anim)) {   // lance (droite) ou hache (qui tourne)
      ctx.translate(x, y); ctx.rotate(p.anim === 'lancer' ? k * 14 : Math.atan2(p.y1 - p.y0, p.x1 - p.x0));
      ctx.fillStyle = '#6a4222'; ctx.fillRect(-9 * sc, -1, 18 * sc, 2); ctx.fillStyle = '#d8dce4'; ctx.fillRect(7 * sc, -2.5 * sc, 4 * sc, 5 * sc);
    } else {                       // grenade / huile
      ctx.fillStyle = p.sp && p.sp.id === 'ar_huile' ? '#1a1424' : '#3a4030'; ctx.beginPath(); ctx.arc(x, y, 3 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe27a'; ctx.fillRect(Math.round(x), Math.round(y - 4 * sc), 1, 1);
    }
    ctx.restore();
  }

  window.arenaFxAt = function (name, c, r) { const ts = window.__arToScreen; if (!ts) return; const p = ts(c, r); pfx(name, p.x, p.y - 6, { life: 1 }); };
  // appelé quand un coup tombe (dmg > 0), rate (0) ou est esquivé (-2)
  window.arenaOnHit = function (caster, target, sp, dmg) {
    if (!sp || !caster || !target) return;
    target._arOut = { k: dmg > 0 ? 'hit' : (dmg === -2 ? 'dodge' : 'miss'), t: performance.now() };
    if ((window.__arenaExamFight || window.__arenaMatch) && window.arenaHostEvent) {   // le présentateur commente (examen et ligue)
      const gg = G(); const pl = gg && gg.player;
      if (dmg === -2) window.arenaHostEvent('dodge'); else if (dmg === 0) window.arenaHostEvent('miss'); else if (dmg >= 20) window.arenaHostEvent('crit');
      else if (pl && pl.alive && pl.pv / Math.max(1, pl.pvMax) < 0.3) window.arenaHostEvent('low');
    }
    if (dmg === -2) target._arDodge = { t0: performance.now(), side: Math.random() < 0.5 ? -1 : 1 };
    if (dmg > 0 && window.arenaGroundHit) { try { window.arenaGroundHit(caster, target, sp); } catch (e) {} }
    setTimeout(() => retime(sp), 0);                  // le prochain lancer suit le niveau du sort
    const a = sp.anim || '';
    if (FLY[a]) { if (dmg > 0) target.flash = performance.now() + 90; return; }   // l'impact vient du projectile
    const B = chest(target), F = feet(target), A = chest(caster); if (!B || !A || dmg <= 0) return;
    const el = RAMP[sp.element] ? sp.element : 'feu', flip = B[0] < A[0], sc = sizeOf(level(sp));
    target.flash = performance.now() + 90;
    if (/magie_zone/.test(a)) { pfx({ feu: 'fireRing', eau: 'geyser', air: 'tornado', terre: 'earthSpike' }[el] || 'frostNova', F[0], F[1], { palette: el === 'feu' ? undefined : RAMP[el], life: 0.9, scale: sc }); shake = 4; return; }
    if (/magie2/.test(a)) { pfx('lightningStrike', F[0], F[1], { palette: el === 'air' ? undefined : RAMP[el], scale: sc }); shake = 4; return; }
    if (BLADE.test(a)) pfx(HEAVY.test(a) ? 'heavyCleave' : 'swordSlash', B[0], B[1], { flip, scale: sc });
    if (HEAVY.test(a)) { pfx('bluntHit', B[0], B[1], { flip, angle: 0, scale: sc }); shake = Math.max(shake, 5); }
    else pfx('hitSpark', B[0], B[1], { flip, angle: 0, scale: sc });
  };
  // Esquive : petit saut de côté, puis retour (décalage appliqué au dessin du perso)
  // + au contact : les deux persos s'écartent un peu pour qu'on voie toujours les deux
  window.arenaDrawOffset = function (ent) {
    let x = 0, y = 0; const d = ent && ent._arDodge;
    if (d) { const u = (performance.now() - d.t0) / 380; if (u >= 1) ent._arDodge = null; else { const k = Math.sin(u * Math.PI); x += d.side * 16 * k; y += -6 * k; } }
    const g = G();
    if (g && ent && ent.alive) for (const o of [g.player, g.enemy, ...(g.roster || [])]) {
      if (!o || o === ent || !o.alive) continue;
      const dc = ent.c - o.c, dr = ent.r - o.r; if (Math.abs(dc) + Math.abs(dr) > 2) continue;
      const sx = (dc - dr) || (ent === g.player ? -1 : 1);   // en iso, l'écart horizontal vaut (c − r)
      x += (sx > 0 ? 1 : -1) * (Math.abs(dc - dr) <= 1 ? 7 : 4);
    }
    return x || y ? { x, y } : null;
  };

  window.arenaFxDraw = function (ctx) {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    watch(now);
    for (let i = PROJ.length - 1; i >= 0; i--) {
      const p = PROJ[i];
      if (!p.started) { if (now < p.at) continue; if (!launch(p, now)) { PROJ.splice(i, 1); continue; } }
      const k = Math.min(1, (now - p.t0) / p.dur);
      drawProj(ctx, p, k);
      if (k >= 1) { arrive(p); PROJ.splice(i, 1); }
    }
    for (let i = SPARK.length - 1; i >= 0; i--) {   // projectiles ratés qui filent et retombent
      const s = SPARK[i]; s.t += dt; s.vy += 900 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.y >= s.gy || s.t > s.life) { pfx(/boule_feu|magie/.test(s.kind) ? 'smallExplosion' : 'hitSpark', s.x, Math.min(s.y, s.gy), { scale: 0.6 * s.sc, angle: 0, flip: s.flip }); SPARK.splice(i, 1); continue; }
      ctx.save(); ctx.fillStyle = /boule_feu/.test(s.kind) ? '#ff9a2a' : '#fffbe0'; ctx.fillRect(Math.round(s.x - 2 * s.sc), Math.round(s.y - 2 * s.sc), Math.ceil(4 * s.sc), Math.ceil(4 * s.sc)); ctx.restore();
    }
    if (ITEMS.length) {
      const P = window.PFX;
      for (let i = ITEMS.length - 1; i >= 0; i--) {
        const it = ITEMS[i]; it.t += dt; it.fx.update(dt);
        if (it.life && it.t >= it.life) it.fx.stop();
        if (it.dead || it.fx.done() || it.t > 3) { ITEMS.splice(i, 1); continue; }
        P.clearFrame(it.frame); it.fx.draw(it.frame); P.composite(it.frame, it.img.data, null);
        it.cx.putImageData(it.img, 0, 0);
        ctx.drawImage(it.c, Math.round(it.x - it.ox * it.sc), Math.round(it.y - it.oy * it.sc), it.w * it.sc, it.h * it.sc);
      }
    }
    // dégâts prévus au-dessus de l'ennemi visé (avant de lancer)
    const g = G();
    if (g && g.armed && g.turn === 'player') {
      const sp = (window.ARENA_SPELLS || []).find(x => x.id === g.armed);
      if (sp && sp.dmg && sp.dmg[1]) for (const f of [g.enemy, ...(g.roster || [])]) {
        if (!f || !f.alive || f === g.player || f.side === 'a' || !f._hb) continue;
        const inRange = !g.targets || !g.targets.has || g.targets.has(f.c + ',' + f.r);
        const dd = Math.abs(f.c - g.player.c) + Math.abs(f.r - g.player.r);
        const txt = (inRange ? '' : '✕ ' + dd + ' case' + (dd > 1 ? 's' : '') + ' · ') + '≈' + sp.dmg[0] + '-' + sp.dmg[1] + ((sp.hits | 0) > 1 ? ' ×' + sp.hits : '') + (sp.prec ? ' · ' + sp.prec + ' %' : '');
        ctx.save(); ctx.font = '800 15px "Pixelify Sans", system-ui'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,16,24,.9)'; ctx.fillStyle = inRange ? '#ffe27a' : '#f87171';
        const tw = ctx.measureText(txt).width, cw = ctx.canvas.width / (ctx.getTransform().a || 1), m = ctx.getTransform(); const tx0 = (f._hb[0] + f._hb[2]) / 2, ty = f._hb[1] - 20; const sx = m.a * tx0 + m.e, half = tw * (m.a || 1) / 2; const shift = sx + half > ctx.canvas.width - 6 ? (ctx.canvas.width - 6 - half - sx) / (m.a || 1) : (sx - half < 6 ? (6 + half - sx) / (m.a || 1) : 0); const tx = tx0 + shift; ctx.strokeText(txt, tx, ty); ctx.fillText(txt, tx, ty); ctx.restore();
      }
    }
    const cv = document.getElementById('arena');
    if (cv && shake > 0.2) { cv.style.transform = 'translate(' + ((Math.random() - 0.5) * shake).toFixed(1) + 'px,' + ((Math.random() - 0.5) * shake).toFixed(1) + 'px)'; shake *= 0.82; if (shake <= 0.2) cv.style.transform = ''; }
  };
})();
