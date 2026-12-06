/* Arène : la LIGUE, division 1 « La Rue » (du niveau 1 au niveau 20).
   16 combattants : toi + 15 rivaux IA qui ont un nom, un ADN, un style de cerveau et qui progressent pendant la saison.
   15 journées : chaque journée, un match contre un rival (les autres rivaux jouent entre eux).
   Victoire 3 points, revanche gagnée contre un rival qui t'a battu +1, exploit contre un mieux classé +1.
   À chaque niveau gagné : un nouveau sort à choisir parmi 3. Fin de saison : les 3 premiers montent. */
(function () {
  const KEY = 'arena_ligue_v1', OWN = 'arena_owned_v1', DAYS = 15;
  const NAMES = ['Kaze', 'Rouille', 'Néon-Jo', 'Mara', 'Fusible', 'Dalle', 'Tox', 'Brindille', 'Ozone', 'Silex', 'Vipère', 'Kobalt', 'Ciel-Mort', 'Pixel', 'Grenaille', 'Saphir', 'Mélasse', 'Ferraille', 'Lupa', 'Chrome'];
  const TAUNT = ['Tu vas manger le bitume.', 'Je t’ai vu t’entraîner. Pas impressionné.', 'La Rue, c’est chez moi.', 'Ce soir je te rends ta monnaie.', 'Ton équipement, je le revends demain.', 'On parie ta veste ?'];
  const REVENGE = ['Encore toi ? Tu n’as pas compris la dernière fois ?', 'Tu reviens chercher ta deuxième raclée ?'];
  const RESPECT = ['Ok… tu sais te battre. Revanche à la prochaine saison.', 'Bien joué. Je retiens ta tête.'];
  const R = () => window.Roguelite;
  const cat = () => R().prepareCatalog(window.ARENA_SPELLS || []);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = L => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) {} };
  const BASE_KIT = ['punch', 'coup_de_pied', 'roulade'];
  function owned() { try { const o = JSON.parse(localStorage.getItem(OWN) || 'null'); if (o) return o; } catch (e) {} let k = null; try { k = JSON.parse(localStorage.getItem('arena_sorts_v1') || 'null'); } catch (e) {} return [...new Set([...BASE_KIT, ...(k || [])])]; }
  window.arenaOwnedSpells = owned;

  function newSeason(n) {
    const rng = R().mulberry32((Date.now() ^ (n || 1) * 7919) >>> 0), names = NAMES.slice().sort(() => rng() - 0.5).slice(0, 15);
    const rivals = names.map((name, i) => ({ id: 'r' + i, name, seed: (rng() * 1e9) >>> 0, start: 1 + Math.floor(rng() * 3), skill: 0.85 + rng() * 0.35, pts: 0, w: 0, l: 0, beatMe: false, lostToMe: false }));
    const L = { season: n || 1, division: 'La Rue', day: 0, rivals, me: { pts: 0, w: 0, l: 0 }, order: rivals.map(r => r.id).sort(() => rng() - 0.5), log: [] };
    save(L); return L;
  }
  const rivalLevel = (r, day) => Math.max(1, Math.min(20, Math.round(r.start + (20 - r.start) * (day / DAYS) * r.skill)));
  function table(L, heroName) {
    const rows = L.rivals.map(r => ({ id: r.id, name: r.name, lv: rivalLevel(r, L.day), pts: r.pts, w: r.w, l: r.l }));
    rows.push({ id: 'me', name: heroName || 'Toi', lv: heroLevel(), pts: L.me.pts, w: L.me.w, l: L.me.l, me: true });
    return rows.sort((a, b) => b.pts - a.pts || b.w - a.w || a.name.localeCompare(b.name));
  }
  function simulateOthers(L, skip) {   // les autres rivaux jouent entre eux
    const pool = L.rivals.filter(r => r.id !== skip).sort(() => Math.random() - 0.5);
    for (let i = 0; i + 1 < pool.length; i += 2) {
      const a = pool[i], b = pool[i + 1], pa = rivalLevel(a, L.day) * a.skill, pb = rivalLevel(b, L.day) * b.skill;
      const aw = Math.random() < pa / (pa + pb); const W = aw ? a : b, Lo = aw ? b : a; W.pts += 3; W.w++; Lo.l++;
    }
  }
  function nextRival(L) { return L.rivals.find(r => r.id === L.order[L.day]); }

  // Le rival du jour devient l'adversaire du combat
  window.arenaLeagueEncounter = function (state) {
    if (!window.__arenaMatch) return null;
    const L = load(); if (!L) return null; const r = nextRival(L); if (!r || r.id !== window.__arenaMatch) return null;
    const Rg = R(), lv = rivalLevel(r, L.day), h = Rg.createHero(r.seed, cat());
    let guard = 60; while (h.level < lv && guard-- > 0) Rg.gainXp(h, Rg.xpNeed(h.level));
    const rng = Rg.mulberry32((r.seed ^ (L.day * 131)) >>> 0), n = lv < 6 ? 1 : lv < 12 ? 2 : lv < 17 ? 3 : 4;
    for (let i = 0; i < n; i++) { try { const it = Rg.createItem(rng, { level: Math.max(1, lv - 1), quality: 0.6 + 0.02 * lv, element: h.elements[0] }); h.inventory.push(it); Rg.equip(h, it.id); } catch (e) {} }
    h.name = r.name; Rg.recomputeVitals(h); h.pv = h.pvMax;
    return { size: 1, mode: '1v1', allies: [], foes: [h], levelSum: state.hero.level };
  };

  // Après le combat : points, XP pour suivre la saison jusqu'au niveau 20, nouveaux sorts
  window.arenaLeagueAfter = function (kind, state) {
    if (kind === 'win' || (kind === 'lose' && !window.__arenaExamFight)) {   // un vrai moment de victoire (ou de défaite) avant les défis et récompenses
      const v = document.createElement('div'); v.textContent = kind === 'win' ? 'VICTOIRE !' : 'DÉFAITE…';
      v.style.cssText = 'position:fixed;left:0;right:0;top:12%;z-index:10020;text-align:center;font:900 54px "Pixelify Sans",system-ui;color:' + (kind === 'win' ? '#fbbf24' : '#f87171') + ';text-shadow:0 4px 0 #450a0a,0 0 24px rgba(0,0,0,.6);pointer-events:none;transition:opacity .4s,transform .4s;transform:scale(.6)';
      document.body.appendChild(v); requestAnimationFrame(() => { v.style.transform = 'scale(1)'; }); setTimeout(() => { v.style.opacity = '0'; }, 1500); setTimeout(() => v.remove(), 2000);
    }
    const id = window.__arenaMatch; window.__arenaMatch = null;
    if (!id) { setTimeout(() => window.arenaOpenEvoQueue && window.arenaOpenEvoQueue(), 1200); if (window.arenaExamAfter) window.arenaExamAfter(kind, state); return; }
    const L = load(); if (!L) return; const r = nextRival(L); if (!r || r.id !== id) return;
    const win = kind === 'win', ranked = table(L, state.hero.name), myRank = ranked.findIndex(x => x.me), rRank = ranked.findIndex(x => x.id === r.id);
    let pts = 0, note = '';
    if (win) { pts = 3; if (r.beatMe) { pts++; note = 'Revanche ! +1'; } else if (rRank < myRank && r.pts > L.me.pts) { pts++; note = 'Exploit contre un mieux classé ! +1'; } L.me.w++; r.l++; r.lostToMe = true; }
    else { L.me.l++; r.w++; r.pts += 3; r.beatMe = true; }
    L.me.pts += pts; simulateOthers(L, r.id);
    L.log.unshift({ day: L.day + 1, vs: r.name, win, pts, note }); L.day++;
    // XP : la saison doit t'amener vers le niveau 20 en 15 journées
    const hero = state.hero, target = Math.min(20, 1 + Math.ceil(19 * L.day / DAYS) - (win ? 0 : 1)), before = hero.level, Rg = R();
    let guard = 40; while (hero.level < target && guard-- > 0) Rg.gainXp(hero, Rg.xpNeed(hero.level) - (hero.xp | 0) + 1);
    save(L);
    const gained = Math.max(0, hero.level - before);
    window.__arenaLeagueResult = { win, pts, note, vs: r.name, gained, line: win ? RESPECT[Math.floor(Math.random() * RESPECT.length)] : (r.beatMe ? '« Reviens quand tu seras prêt. »' : '') };
    setTimeout(() => showResult(gained), 900);
  };

  // Nouveau sort à chaque niveau : 1 parmi 3
  function spellChoice(left, done) {
    if (left <= 0) { done && done(); return; }
    const all = (window.ARENA_SPELLS || []).filter(s => !(new Set(Object.values(window.ARENA_WEAPON_SPELLS || {}).flat())).has(s.id));
    const have = new Set(owned()), pool = all.filter(s => !have.has(s.id)).sort(() => Math.random() - 0.5).slice(0, 3);
    if (!pool.length) { done && done(); return; }
    const ov = modal('Niveau gagné ! Choisis un nouveau sort');
    pool.forEach(s => { const b = row(s.name, s.cost + ' PA · portée ' + (s.range || 'soi') + (s.dmg && s.dmg[1] ? ' · ' + s.dmg[0] + '-' + s.dmg[1] + ' dégâts' : '') + (s.aoe ? ' · zone' : ''), window.arenaSpellIcon ? window.arenaSpellIcon(s.name, '✦') : '✦');
      b.onclick = () => { const o = owned(); o.push(s.id); try { localStorage.setItem(OWN, JSON.stringify(o)); const bar = JSON.parse(localStorage.getItem('arena_sorts_v1') || '[]'); if (bar.length < 6) { bar.push(s.id); localStorage.setItem('arena_sorts_v1', JSON.stringify(bar)); } } catch (e) {} ov.remove(); spellChoice(left - 1, done); };
      ov.list.appendChild(b); });
  }
  // À chaque niveau gagné : une amélioration de sort, choisie par le joueur (quel sort, puis quelle amélioration parmi 3)
  function evoChoice(left, done) {
    const FB = window.FantasyBridge, br = window.__careerBridge;
    if (left <= 0 || !FB || !br || !br.offerEvo) { done && done(); return; }
    const evoSt = (() => { try { return JSON.parse(localStorage.getItem('neuro.fantasySpellEvo') || '{}'); } catch (e) { return {}; } })();
    let bar = []; try { bar = JSON.parse(localStorage.getItem('arena_sorts_v1') || '[]'); } catch (e) {}
    const G = br.G, ids = [...new Set([...(G && G.rogueliteBar ? G.rogueliteBar.map(x => x.spellId) : []), ...bar])];
    const cands = ids.map(id => (window.ARENA_SPELLS || []).find(s => s.id === id)).filter(s => s && FB.EVO_TREE[s.id] && FB.nextEvoTier(evoSt[s.id] || { tiersTaken: 0 }, s.id) != null);
    if (!cands.length) { done && done(); return; }
    const ov = modal('Niveau gagné ! Quel sort améliorer ? (' + left + ')');
    cands.forEach(s => { const t = FB.nextEvoTier(evoSt[s.id] || { tiersTaken: 0 }, s.id);
      const opts = (FB.evoChoicesFor(s.id, t) || []).map(c => c.name).join(' · ');
      const r = row(s.name + ' → palier ' + t, opts, window.arenaSpellIcon ? window.arenaSpellIcon(s.name, '✦') : '✦');
      r.onclick = () => { ov.remove(); br.offerEvo(s.id, false);
        const wait = setInterval(() => { const e = document.getElementById('evoOv'); if (e && e.classList.contains('on')) return; clearInterval(wait); evoChoice(left - 1, done); }, 300); };
      ov.list.appendChild(r); });
  }
  function showResult(gained) {
    const res = window.__arenaLeagueResult; if (!res) return; window.__arenaLeagueResult = null;
    const ov = modal(res.win ? '🏆 Victoire contre ' + res.vs : 'Défaite contre ' + res.vs);
    const p = document.createElement('div'); p.className = 'al-txt';
    p.textContent = (res.win ? '+' + res.pts + ' points' + (res.note ? ' (' + res.note + ')' : '') : '0 point') + (res.line ? '  ' + res.vs + ' : ' + res.line : '') + (gained ? '  Niveau +' + gained + ' !' : '');
    ov.list.appendChild(p);
    const b = document.createElement('button'); b.className = 'al-go'; let nq = 0; try { nq = (JSON.parse(localStorage.getItem('arena_evoqueue_v1') || '[]') || []).length; } catch (e) {}
    b.textContent = nq ? 'Choisir mes améliorations (' + nq + ')' : 'Voir le classement';
    b.onclick = () => { ov.remove(); (window.arenaOpenEvoQueue || (f => f()))(open); }; ov.list.appendChild(b);
  }

  // Interface
  function css() {
    if (document.getElementById('alCss')) return; const st = document.createElement('style'); st.id = 'alCss';
    st.textContent = '.al-ov{position:fixed;inset:0;z-index:10001;background:#14101a;color:#f2eee6;display:flex;flex-direction:column;font:600 14px system-ui}'
      + '.al-ov header{flex:none;display:flex;align-items:center;gap:8px;padding:14px 16px 10px;border-bottom:1px solid #2a2433}.al-ov header b{flex:1;font-size:17px}'
      + '.al-ov header button{border:0;background:#2b2433;color:#f2eee6;border-radius:10px;padding:8px 12px;font:700 14px system-ui}'
      + '.al-list{flex:1;overflow-y:auto;padding:10px 16px 20px;-webkit-overflow-scrolling:touch}.al-card{background:#221c2b;border-radius:14px;padding:12px;margin-bottom:10px}'
      + '.al-card h3{margin:0 0 4px;font-size:16px}.al-card small{color:#a99fb8;font-weight:500}.al-q{font-style:italic;color:#e8c97a;margin:8px 0}'
      + '.al-go{width:100%;border:0;border-radius:12px;padding:13px;font:800 15px system-ui;background:#ea7020;color:#fff;margin-top:6px}'
      + '.al-t{width:100%;border-collapse:collapse;font-size:13px}.al-t td{padding:6px 4px;border-bottom:1px solid #2a2433}.al-t tr.me td{color:#fbbf24}.al-t tr.up td:first-child{color:#4ade80}.al-t tr.down td:first-child{color:#f87171}'
      + '.al-row{display:flex;gap:10px;align-items:center;background:#221c2b;border-radius:12px;padding:12px;margin-bottom:8px;border:2px solid transparent}.al-row i{font-style:normal;font-size:24px}.al-row div{flex:1}.al-row small{display:block;color:#a99fb8;font-weight:500}'
      + '.al-txt{background:#221c2b;border-radius:12px;padding:12px;line-height:1.5}#evoOv{z-index:10005!important}';
    document.head.appendChild(st);
  }
  function modal(title) {
    css(); const ov = document.createElement('div'); ov.className = 'al-ov';
    const h = document.createElement('header'); const b = document.createElement('b'); b.textContent = title; h.appendChild(b);
    const x = document.createElement('button'); x.textContent = 'Fermer'; x.onclick = () => ov.remove(); h.appendChild(x);
    const list = document.createElement('div'); list.className = 'al-list'; ov.append(h, list); ov.list = list; document.body.appendChild(ov); return ov;
  }
  function row(t, sub, ic) { const d = document.createElement('div'); d.className = 'al-row'; const i = document.createElement('i'); i.textContent = ic || ''; const tx = document.createElement('div'); tx.textContent = t; const sm = document.createElement('small'); sm.textContent = sub; tx.appendChild(sm); d.append(i, tx); return d; }
  function heroLevel() { try { return JSON.parse(localStorage.getItem('roguelite.career')).hero.level; } catch (e) { return null; } }
  function heroName() { try { return JSON.parse(localStorage.getItem('roguelite.career')).hero.name; } catch (e) { return 'Toi'; } }
  function open() {
    let L = load(); if (!L) L = newSeason(1);
    const ov = modal('🏆 Ligue · Division ' + L.division + ' · saison ' + L.season);
    const card = document.createElement('div'); card.className = 'al-card';
    if (L.day < DAYS) {
      const r = nextRival(L), lv = rivalLevel(r, L.day);
      const h = document.createElement('h3'); h.textContent = 'Journée ' + (L.day + 1) + '/' + DAYS + ' : contre ' + r.name;
      const sm = document.createElement('small'); sm.textContent = 'Niveau ' + lv + ' · ' + r.w + ' V / ' + r.l + ' D · ' + r.pts + ' pts';
      const q = document.createElement('div'); q.className = 'al-q'; q.textContent = '« ' + (r.beatMe ? REVENGE : TAUNT)[Math.floor(Math.random() * (r.beatMe ? REVENGE : TAUNT).length)] + ' »';
      const go = document.createElement('button'); go.className = 'al-go'; go.textContent = '⚔️ Jouer le match';
      go.onclick = () => { window.__arenaMatch = r.id; ov.remove(); const f = document.getElementById('campFight'); if (f) f.click(); };
      card.append(h, sm, q, go);
    } else {
      const rank = table(L, heroName()).findIndex(x => x.me) + 1;
      const h = document.createElement('h3'); h.textContent = rank <= 3 ? '🎉 Fin de saison : ' + rank + 'e, tu montes en division Les Docks !' : 'Fin de saison : ' + rank + 'e sur 16';
      const sm = document.createElement('small'); sm.textContent = rank <= 3 ? 'La division Les Docks arrive bientôt. En attendant, tu peux rejouer une saison de La Rue.' : 'Les 3 premiers montent. Nouvelle saison ?';
      const go = document.createElement('button'); go.className = 'al-go'; go.textContent = 'Nouvelle saison';
      go.onclick = () => { newSeason(L.season + 1); ov.remove(); open(); };
      card.append(h, sm, go);
    }
    ov.list.appendChild(card);
    const t = document.createElement('table'); t.className = 'al-t'; const rows = table(L, heroName());
    rows.forEach((x, i) => { const tr = document.createElement('tr'); if (x.me) tr.className = 'me'; else if (i < 3) tr.className = 'up'; else if (i >= rows.length - 3) tr.className = 'down';
      [String(i + 1), x.name + (x.me ? ' (toi)' : ''), x.lv ? 'niv. ' + x.lv : '', x.w + 'V ' + x.l + 'D', x.pts + ' pts'].forEach(v => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); }); t.appendChild(tr); });
    const tc = document.createElement('div'); tc.className = 'al-card'; const th = document.createElement('h3'); th.textContent = 'Classement'; const ts = document.createElement('small'); ts.textContent = 'Les 3 premiers montent, les 3 derniers descendent.'; tc.append(th, ts, t); ov.list.appendChild(tc);
    if (L.log.length) { const lc = document.createElement('div'); lc.className = 'al-card'; const lh = document.createElement('h3'); lh.textContent = 'Tes matchs'; lc.appendChild(lh);
      L.log.slice(0, 15).forEach(g => { const d = document.createElement('div'); d.style.cssText = 'padding:4px 0;color:' + (g.win ? '#4ade80' : '#f87171'); d.textContent = 'J' + g.day + ' · ' + (g.win ? 'Victoire' : 'Défaite') + ' contre ' + g.vs + (g.pts ? ' (+' + g.pts + ')' : '') + (g.note ? ' · ' + g.note : ''); lc.appendChild(d); }); ov.list.appendChild(lc); }
  }
  window.arenaLeague = open;
  // Bouton dans le camp, au-dessus de « Mode test »
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f || document.getElementById('alBtn')) return;
    const L = load(); const b = document.createElement('button'); b.type = 'button'; b.id = 'alBtn';
    b.textContent = '🏆 Ligue · La Rue' + (L ? ' · journée ' + Math.min(DAYS, L.day + 1) + '/' + DAYS : '');
    b.style.cssText = 'margin-bottom:8px;width:100%;background:#ea7020;color:#fff;border:0;border-radius:14px;padding:13px;font:800 16px system-ui';
    if (window.arenaExamPassed && !window.arenaExamPassed()) b.style.display = 'none';   // la Ligue n'apparaît qu'après l'examen
    b.onclick = open; f.parentNode.insertBefore(b, f.parentNode.firstChild);
  }, 500);
})();
/* Nouvelle aventure : nouveau tirage (perso, ADN, 13 sorts), ligue remise à zéro */
(function () {
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f || document.getElementById('alNew')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'alNew'; b.textContent = '🔄 Nouvelle aventure (nouveau perso)';
    b.style.cssText = 'margin-top:8px;width:100%;background:transparent;color:#8a8070;border:2px dashed #cfc6b6;border-radius:14px;padding:11px;font:700 14px system-ui';
    b.onclick = () => {
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Touche encore pour confirmer : ton perso actuel et ta saison seront effacés'; b.style.color = '#c2410c'; return; }
      try { ['arena_tirage_v1', 'arena_ligue_v1', 'arena_owned_v1', 'arena_sorts_v1', 'arena_tenue_v1', 'arena_body_v1', 'neuro.fantasySpellEvo', 'roguelite.career', 'arena_exam_v1', 'arena_spellxp_v1', 'arena_evoqueue_v1'].forEach(k => localStorage.removeItem(k)); } catch (e) {}
      location.reload();
    };
    f.parentNode.appendChild(b);
  }, 500);
})();
