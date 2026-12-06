/* Arène : HUB CARRIÈRE (étape 3).
   Le contenu de « Ma Carrière » de la version 2D (sponsors, activités, presse, fans) branché sur TON perso :
   - Fans et ultras : montent quand tu gagnes, baissent quand tu perds ; les ultras sont exigeants.
   - Sponsors : ils signent selon ta valeur (fans + niveau) et paient à chaque victoire, tant que leurs conditions tiennent.
   - Équipe : après l'examen, des équipes te recrutent ; tes coéquipiers ont un caractère, tu leur parles
     (une phrase, 3 réponses) et la relation dépend de COMMENT tu leur parles. Combats en équipe avec eux.
   - Activités : 2 actions par jour (entraînement, sorties, presse, repos) ; la fatigue compte.
   - Commerce : acheter et vendre de l'équipement. */
(function () {
  const KEY = 'arena_career_v1', RK = 'roguelite.career';
  const D = () => window.__V378_DATA || window.__V370_DATA || {};
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };
  const rload = () => { try { return JSON.parse(localStorage.getItem(RK) || 'null'); } catch (e) { return null; } };
  const rsave = st => { try { localStorage.setItem(RK, JSON.stringify(st)); window.CombatCareer && window.CombatCareer.load(); } catch (e) {} };
  const say = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function state() { let c = load(); if (!c) { c = { fans: 10, ultras: 0, fatigue: 0, day: 1, actions: 2, team: null, offers: [], sponsors: [], scandal: 0, log: [], shop: null, talked: {} }; save(c); } return c; }
  const passed = () => !!(window.arenaExamPassed && window.arenaExamPassed());
  const hero = () => { const st = rload(); return st && st.hero; };
  const value = c => Math.round(c.fans + c.ultras * 6 + ((hero() || {}).level | 0) * 12);

  // ---------- Coéquipiers : caractères et dialogues ----------
  const TRAITS = {
    fier: { lab: 'Fier', likes: { franc: 1, humble: -1, gentil: 0, moqueur: -3, provoc: 2 } },
    chaleureux: { lab: 'Chaleureux', likes: { franc: 0, humble: 2, gentil: 3, moqueur: -2, provoc: -2 } },
    sarcastique: { lab: 'Sarcastique', likes: { franc: 1, humble: -1, gentil: -1, moqueur: 3, provoc: 1 } },
    loyal: { lab: 'Loyal', likes: { franc: 2, humble: 1, gentil: 1, moqueur: -2, provoc: -1 } },
    ambitieux: { lab: 'Ambitieux', likes: { franc: 2, humble: -2, gentil: 0, moqueur: 0, provoc: 2 } },
    anxieux: { lab: 'Anxieux', likes: { franc: -1, humble: 1, gentil: 3, moqueur: -3, provoc: -3 } },
  };
  const TALKS = [
    ['On a perdu des points hier. C’est ma faute ?', [['Oui. Tu dois faire mieux.', 'franc'], ['Non, on perd et on gagne ensemble.', 'gentil'], ['Faute à personne… sauf peut-être à ta coiffure.', 'moqueur']]],
    ['Le coach veut que tu sois capitaine. Ça te plaît ?', [['Je le mérite, c’est tout.', 'provoc'], ['Je ferai de mon mieux pour l’équipe.', 'humble'], ['Toi tu aurais fait un bon capitaine aussi.', 'gentil']]],
    ['Tu crois qu’on peut monter de division cette saison ?', [['Évidemment. Et après on vise le titre.', 'provoc'], ['Si on bosse, oui.', 'franc'], ['Avec ton jeu de jambes ? On verra…', 'moqueur']]],
    ['J’ai pas dormi, je stresse pour le prochain match.', [['Respire. Je suis là, on le fait ensemble.', 'gentil'], ['Le stress, ça se travaille. Entraîne-toi.', 'franc'], ['Moi je dors comme un bébé, dommage pour toi.', 'moqueur']]],
    ['Les ultras t’ont scandé ton nom. Jaloux, moi ? Peut-être.', [['Normal, je suis le meilleur.', 'provoc'], ['Ils scanderont le tien bientôt.', 'gentil'], ['Ils criaient surtout pour la buvette.', 'humble']]],
    ['Un sponsor m’a proposé un contrat. Je signe ?', [['Signe, l’argent ne dort jamais.', 'franc'], ['Fais ce qui te rend heureux.', 'gentil'], ['Un sponsor pour toi ? Ils sont désespérés.', 'moqueur']]],
    ['Tu m’as couvert au dernier combat. Merci.', [['C’est normal, on est une équipe.', 'humble'], ['Tu me dois une bière.', 'moqueur'], ['La prochaine fois, couvre-moi aussi.', 'franc']]],
  ];
  const REPLY = { pos: ['Ça me touche, vraiment.', 'T’es quelqu’un de bien.', 'Ok, on est sur la même longueur d’onde.', 'Ha ! J’aime ta façon de voir.'],
    neu: ['Hm. Ok.', 'Si tu le dis.', 'On verra bien.'], neg: ['Sympa… (il détourne le regard)', 'Tu pouvais t’en passer.', 'Je m’en souviendrai.', 'Garde tes conseils.'] };
  const NAMES = ['Ryo', 'Mila', 'Tank', 'Zéphyr', 'Ines', 'Bobo', 'Kira', 'Volt', 'Nox', 'Lune', 'Rex', 'Sasha'];
  const BODIES = [['freya', ['reb_pantalon', 'reb_bottes', 'reb_veste']], ['q_homme', ['sw_pantalon', 'sw_baskets', 'sw_bomber']], ['monster', ['mon_casque', 'mon_epaulieres']], ['freya', ['cyber_jambieres', 'cyber_bottes', 'cyber_combi']], ['q_homme', ['bloc_pantalon', 'bloc_bottes', 'bloc_veste']]];
  const TEAMS = [['Les Rats du Port', 'low'], ['Néon Club', 'low'], ['Brigade Cendre', 'mid'], ['Ateliers Kintsugi', 'mid'], ['Les Lampions', 'low'], ['Écurie Volt', 'top']];
  function makeMate(rng) { const b = BODIES[Math.floor(rng() * BODIES.length)]; const tk = Object.keys(TRAITS);
    return { id: 'm' + Math.floor(rng() * 1e9), name: NAMES[Math.floor(rng() * NAMES.length)], body: b[0], pieces: b[1], seed: Math.floor(rng() * 1e9) >>> 0, trait: tk[Math.floor(rng() * tk.length)], rel: 0 }; }
  function refreshOffers(c) {
    if (!passed() || c.team) { c.offers = []; return; }
    const v = value(c), rng = Math.random, n = v < 80 ? 1 : v < 200 ? 2 : 3;
    const pool = TEAMS.filter(t => v >= 200 || t[1] !== 'top');
    c.offers = pool.sort(() => rng() - 0.5).slice(0, n).map(t => ({ name: t[0], tier: t[1], wage: (t[1] === 'top' ? 30 : t[1] === 'mid' ? 18 : 10) + Math.floor(v / 40) }));
  }

  // ---------- Résultat des combats : fans, ultras, sponsors, salaire ----------
  const prevAfter = window.arenaLeagueAfter;
  window.arenaLeagueAfter = function (kind, rstate, R) {
    try {
      const c = state(), lv = (rstate && rstate.hero && rstate.hero.level) | 0;
      if (kind === 'win') {
        const gf = 4 + Math.round(lv * 1.5) + (window.__arenaMatch ? 4 : 0); c.fans += gf; if (Math.random() < 0.35) c.ultras += 1;
        let pay = 0; c.sponsors.forEach(s => { if (!s.dropped) { pay += s.perWin; s.left = (s.left | 0) - 1; if (s.left <= 0) s.done = true; } }); c.sponsors = c.sponsors.filter(s => !s.done);
        if (c.team) pay += c.team.wage;
        if (pay && rstate) rstate.gold = (rstate.gold | 0) + pay;
        c.log.unshift('Victoire : +' + gf + ' fans' + (pay ? ', +' + pay + ' ¥ (sponsors/salaire)' : ''));
      } else if (kind === 'lose') {
        c.fans = Math.max(0, c.fans - 3); if (c.ultras > 0 && Math.random() < 0.3) { c.ultras--; c.log.unshift('Défaite : un ultra déçu s’en va'); } else c.log.unshift('Défaite : −3 fans');
      }
      c.day++; c.actions = 2; c.fatigue = clamp(c.fatigue - 10, 0, 100); c.talked = {}; c.shop = null; refreshOffers(c); c.log = c.log.slice(0, 20); save(c);
      if (window.__arenaTeamFight) window.__arenaTeamFight = null;
    } catch (e) {}
    if (prevAfter) return prevAfter.apply(this, arguments);
  };

  // ---------- Combat en équipe ----------
  window.arenaTeamEncounter = function (st) {
    const tf = window.__arenaTeamFight; if (!tf) return null;
    const c = state(); if (!c.team) return null;
    const R = window.Roguelite, cat = R.prepareCatalog(window.ARENA_SPELLS || []), lv = st.hero.level | 0;
    const mk = (seed, name, l) => { const h = R.createHero(seed >>> 0, cat); let g = 60; while (h.level < l && g-- > 0) R.gainXp(h, R.xpNeed(h.level)); h.name = name; R.recomputeVitals(h); h.pv = h.pvMax; return h; };
    const allies = c.team.mates.map(m => { const h = mk(m.seed, m.name, Math.max(1, lv + (m.rel >= 5 ? 1 : 0))); h.arenaBody = m.body; return h; });
    const foes = allies.concat([0]).map((_, i) => mk((Date.now() ^ (i * 7919)) >>> 0, ['Gang du Canal', 'Les Fusibles', 'Crocs Gris'][i % 3] + ' ' + (i + 1), Math.max(1, lv + (i === 0 ? 1 : 0))));
    return { size: foes.length, mode: foes.length + 'v' + foes.length, allies, foes, levelSum: lv * foes.length };
  };

  // ---------- Interface ----------
  function open(tab) {
    const c = state(); refreshOffers(c); save(c);
    let ov = document.getElementById('arCar'); if (ov) ov.remove();
    ov = document.createElement('div'); ov.id = 'arCar';
    ov.innerHTML = '<style>#arCar{position:fixed;inset:0;z-index:10015;background:#14101a;color:#f6f1e8;display:flex;flex-direction:column;font:600 14px system-ui}'
      + '#arCar header{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px 4px}#arCar header b{flex:1;font:900 20px "Pixelify Sans",system-ui}'
      + '#arCar .bars{flex:none;padding:4px 14px 6px;display:grid;grid-template-columns:1fr 1fr;gap:6px}#arCar .bar{background:#221c2b;border-radius:10px;padding:6px 8px;font:700 12px system-ui}'
      + '#arCar .bar i{display:block;height:7px;border-radius:4px;background:#3b3346;margin-top:4px;overflow:hidden}#arCar .bar i b{display:block;height:100%;border-radius:4px}'
      + '#arCar .tabs{flex:none;display:flex;gap:6px;overflow-x:auto;padding:4px 14px 8px}#arCar .tabs button{flex:none;border:0;border-radius:999px;padding:8px 12px;background:#2b2433;color:#f6f1e8;font:700 13px system-ui}#arCar .tabs button.on{background:#ea7020}'
      + '#arCar .list{flex:1;overflow-y:auto;padding:0 14px 16px}#arCar .card{background:#221c2b;border-radius:12px;padding:10px;margin-bottom:8px}#arCar .card h4{margin:0 0 4px;font:800 15px system-ui}'
      + '#arCar .card small{display:block;color:#a99fb8;font-weight:500;font-size:12px;line-height:1.45}#arCar .go{border:0;border-radius:10px;padding:9px 12px;background:#ea7020;color:#fff;font:800 13px system-ui;margin-top:6px}#arCar .go:disabled{background:#3b3346;color:#7c7189}'
      + '#arCar .row{display:flex;gap:10px;align-items:center}#arCar .row canvas{width:56px;height:67px;image-rendering:pixelated;flex:none}#arCar .ans{display:block;width:100%;text-align:left;border:0;border-radius:10px;padding:10px;margin-top:6px;background:#2f2638;color:#f6f1e8;font:600 14px system-ui}'
      + '</style><header><b>🏟️ Carrière</b><button class="cl" style="border:0;border-radius:10px;padding:9px 12px;background:#2b2433;color:#f6f1e8;font:800 14px system-ui">Fermer</button></header>'
      + '<div class="bars"></div><div class="tabs"></div><div class="list"></div>';
    document.body.appendChild(ov); ov.querySelector('.cl').onclick = () => ov.remove();
    let cur = tab || 'resume';
    const TABS = [['resume', '📋 Résumé'], ['equipe', '👥 Équipe'], ['sponsors', '💼 Sponsors'], ['activites', '🗓️ Activités'], ['commerce', '🛒 Commerce']];
    draw();
    function bar(lab, v, max, col) { return '<div class="bar">' + lab + ' <b style="float:right">' + v + '</b><i><b style="width:' + Math.max(3, Math.min(100, 100 * v / max)) + '%;background:' + col + '"></b></i></div>'; }
    function draw() {
      const c = state(), h = hero() || {}, st = rload() || {};
      ov.querySelector('.bars').innerHTML = bar('📣 Fans', c.fans, 500, '#f59e0b') + bar('🔥 Ultras', c.ultras, 20, '#ef4444') + bar('😮‍💨 Fatigue', c.fatigue, 100, '#a78bfa') + bar('💰 Or', st.gold | 0, 500, '#fde047');
      const tabs = ov.querySelector('.tabs'); tabs.innerHTML = '';
      TABS.forEach(([id, lab]) => { const b = document.createElement('button'); b.textContent = lab; if (id === cur) b.className = 'on'; b.onclick = () => { cur = id; draw(); }; tabs.appendChild(b); });
      const L = ov.querySelector('.list'); L.innerHTML = '';
      const card = (title, text, btn, fn, dis) => { const d = document.createElement('div'); d.className = 'card'; d.innerHTML = '<h4></h4><small></small>'; d.querySelector('h4').textContent = title; d.querySelector('small').textContent = text;
        if (btn) { const b = document.createElement('button'); b.className = 'go'; b.textContent = btn; b.disabled = !!dis; b.onclick = fn; d.appendChild(b); } L.appendChild(d); return d; };
      if (cur === 'resume') {
        card('Jour ' + c.day + ' · ' + (h.name || '') + ' niv. ' + (h.level | 0), 'Valeur sur le marché : ' + value(c) + '. Actions restantes aujourd’hui : ' + c.actions + '/2 (un combat fait passer au jour suivant).');
        card('Équipe', c.team ? c.team.name + ' · salaire ' + c.team.wage + ' ¥ par victoire · coéquipiers : ' + c.team.mates.map(m => m.name).join(', ') : (passed() ? 'Aucune. Va voir l’onglet Équipe : des recruteurs te regardent.' : 'Les équipes recrutent après l’Examen d’entrée.'));
        card('Sponsors', c.sponsors.length ? c.sponsors.map(s => s.name + ' (' + s.perWin + ' ¥/victoire, ' + s.left + ' victoires restantes)').join(' · ') : 'Aucun contrat. Monte tes fans pour attirer les marques.');
        card('Dernières nouvelles', c.log.slice(0, 6).join('\n') || 'Rien encore. Gagne des combats !');
      }
      if (cur === 'equipe') {
        if (!passed()) card('Recrutement', 'Les équipes ne regardent que les candidats admis à la Ligue. Réussis l’Examen d’entrée d’abord.');
        else if (!c.team) {
          if (!c.offers.length) card('Recrutement', 'Pas d’offre pour l’instant. Gagne des combats pour faire monter ta valeur (' + value(c) + ').');
          c.offers.forEach(o => card('📝 Offre : ' + o.name, 'Niveau de l’équipe : ' + ({ low: 'modeste', mid: 'solide', top: 'élite' })[o.tier] + ' · salaire ' + o.wage + ' ¥ par victoire. 2 coéquipiers t’attendent.', 'Signer', () => {
            const c2 = state(), rng = Math.random; c2.team = { name: o.name, tier: o.tier, wage: o.wage, mates: [makeMate(rng), makeMate(rng)] }; c2.offers = []; c2.log.unshift('Tu signes chez ' + o.name + ' !'); save(c2);
            if (window.arenaHost) window.arenaHost('Transfert ! ' + (h.name || 'Le candidat') + ' rejoint ' + o.name + ' !'); draw(); }));
        } else {
          card(c.team.name, 'Salaire ' + c.team.wage + ' ¥ par victoire. Parle à tes coéquipiers : chacun a son caractère, et ta façon de parler change la relation. Une bonne relation les rend plus forts en combat ; trop mauvaise, ils quittent l’équipe.', '⚔️ Combat en équipe (' + (c.team.mates.length + 1) + ' contre ' + (c.team.mates.length + 1) + ')', () => {
            window.__arenaTeamFight = { at: Date.now() }; ov.remove(); const cf = document.getElementById('campFight'); if (cf) cf.click(); else if (window.CombatCareer) window.CombatCareer.launch(); });
          c.team.mates.forEach(m => {
            const d = card(m.name + ' · ' + TRAITS[m.trait].lab, 'Relation : ' + (m.rel > 0 ? '+' : '') + m.rel + (m.rel >= 5 ? ' (complices : +1 niveau en combat)' : m.rel <= -3 ? ' (tendu…)' : ''), c.talked[m.id] ? 'Déjà parlé aujourd’hui' : '💬 Parler', () => talk(m), !!c.talked[m.id]);
            if (window.arenaPortrait) { const row = document.createElement('div'); row.className = 'row'; row.appendChild(window.arenaPortrait(m.body, m.pieces)); while (d.firstChild) row.appendChild(d.firstChild); d.appendChild(row); }
          });
        }
      }
      if (cur === 'sponsors') {
        const v = value(c), have = new Set(c.sponsors.map(s => s.id));
        card('Ta valeur : ' + v, 'Les marques regardent tes fans, tes ultras et ton niveau. Un sponsor paie à chaque victoire pendant la durée du contrat.');
        (D().sponsors || []).forEach(sp => {
          const ok = v >= sp.minValue && c.ultras >= (sp.needUltras | 0), wins = Math.max(4, Math.round(sp.days / 2)), perWin = sp.perDay * 2;
          card((have.has(sp.id) ? '✅ ' : '') + sp.name, perWin + ' ¥ par victoire pendant ' + wins + ' victoires. Valeur demandée : ' + sp.minValue + (sp.needUltras ? ', ' + sp.needUltras + ' ultras' : '') + '. Condition : ' + sp.conditions,
            have.has(sp.id) ? 'Sous contrat' : 'Signer', () => { const c2 = state(); c2.sponsors.push({ id: sp.id, name: sp.name, perWin, left: wins, hateScandal: sp.hateScandal }); c2.log.unshift('Contrat signé avec ' + sp.name); save(c2); draw(); }, have.has(sp.id) || !ok);
        });
      }
      if (cur === 'activites') {
        card('Aujourd’hui : ' + c.actions + ' action' + (c.actions > 1 ? 's' : '') + ' restante' + (c.actions > 1 ? 's' : ''), 'La fatigue au-dessus de 70 te fait commencer les combats avec moins de PV. Les sorties et le repos la font baisser.');
        const acts = (D().dailyActivities || []).filter((a, i) => (i + c.day) % 3 !== 0).slice(0, 8);
        acts.forEach(a => { const e = a.effects || {}; const eff = [];
          if (e.fatigue) eff.push((e.fatigue > 0 ? '+' : '') + e.fatigue + ' fatigue'); const fans = (e.fan_fans || 0) * 3 + (e.fan_supporters || 0) * 2 + (e.fan_curieux || 0) + (e.buzz || 0); if (fans) eff.push('+' + fans + ' fans'); if (e.fan_ultras) eff.push('+' + e.fan_ultras + ' ultra'); if (e.allyRel || e.teamRel) eff.push('relations +'); if (a.kind === 'train') eff.push('+XP');
          card(a.title, a.text + '\n→ ' + eff.join(', '), 'Y aller', () => {
            const c2 = state(); if (c2.actions <= 0) return; c2.actions--; c2.fatigue = clamp(c2.fatigue + (e.fatigue | 0), 0, 100); c2.fans += fans; c2.ultras += e.fan_ultras | 0;
            if (c2.team && (e.allyRel || e.teamRel)) c2.team.mates.forEach(m => m.rel = clamp(m.rel + Math.ceil(((e.allyRel | 0) + (e.teamRel | 0)) / 3), -10, 10));
            if (a.kind === 'train') { const st2 = rload(); if (st2 && window.Roguelite) { window.Roguelite.gainXp(st2.hero, 10 + (st2.hero.level | 0) * 3); rsave(st2); } }
            if (e.heal) { const st2 = rload(); if (st2) { st2.hero.pv = st2.hero.pvMax; rsave(st2); } }
            c2.log.unshift(a.title + (fans ? ' : +' + fans + ' fans' : '')); save(c2); if (window.arenaToast) window.arenaToast(a.title + ' ✔', '#4ade80'); draw(); }, c.actions <= 0);
        });
      }
      if (cur === 'commerce') {
        const st = rload(); if (!st) return; const lv = st.hero.level | 0;
        if (!c.shop) { const rng = window.Roguelite.mulberry32((Date.now() ^ c.day) >>> 0); c.shop = []; for (let i = 0; i < 6; i++) { try { c.shop.push(window.Roguelite.createItem(rng, { level: Math.max(1, lv + Math.floor(rng() * 3) - 1), quality: 0.8 + rng() * 0.6 })); } catch (e) {} } save(c); }
        const price = it => 15 + (it.level | 0) * 9 + (it.lines || []).reduce((a, l) => a + Math.abs(l.value | 0), 0) * 2;
        card('Boutique du jour · ' + (st.gold | 0) + ' ¥', 'Nouveaux objets après chaque combat. Tu peux aussi vendre (un tiers du prix).');
        c.shop.forEach((it, i) => { const p = price(it); card(it.name + ' · niv. ' + it.level, (it.lines || []).map(l => ((window.Roguelite.STAT_LABEL || {})[l.stat] || l.stat) + ' +' + l.value).join(' · '), 'Acheter ' + p + ' ¥', () => {
          const s2 = rload(), c2 = state(); if ((s2.gold | 0) < p) return; s2.gold -= p; s2.hero.inventory.push(c2.shop[i]); c2.shop.splice(i, 1); rsave(s2); save(c2); if (window.arenaToast) window.arenaToast(it.name + ' acheté (dans ton inventaire)', '#4ade80'); draw(); }, (st.gold | 0) < p); });
        (st.hero.inventory || []).slice(0, 12).forEach(it => { const p = Math.max(3, Math.round(price(it) / 3)); card('Vendre : ' + it.name, 'niv. ' + it.level, 'Vendre ' + p + ' ¥', () => {
          const s2 = rload(); const k = s2.hero.inventory.findIndex(x => x.id === it.id); if (k < 0) return; s2.hero.inventory.splice(k, 1); s2.gold = (s2.gold | 0) + p; rsave(s2); draw(); }); });
      }
    }
    function talk(m) {
      const c = state(); const T = TALKS[(c.day + m.name.length) % TALKS.length];
      const L = ov.querySelector('.list'); L.innerHTML = '';
      const d = document.createElement('div'); d.className = 'card'; const row = document.createElement('div'); row.className = 'row';
      if (window.arenaPortrait) row.appendChild(window.arenaPortrait(m.body, m.pieces));
      const tx = document.createElement('div'); tx.innerHTML = '<h4></h4><small></small>'; tx.querySelector('h4').textContent = m.name + ' (' + TRAITS[m.trait].lab + ')'; tx.querySelector('small').textContent = '« ' + T[0] + ' »'; row.appendChild(tx); d.appendChild(row);
      T[1].forEach(([t, tone]) => { const b = document.createElement('button'); b.className = 'ans'; b.textContent = t; b.onclick = () => {
        const c2 = state(), mm = c2.team.mates.find(x => x.id === m.id); const dv = TRAITS[mm.trait].likes[tone] || 0; mm.rel = clamp(mm.rel + dv, -10, 10); c2.talked[mm.id] = 1;
        let gone = false; if (mm.rel <= -6) { c2.team.mates = c2.team.mates.filter(x => x.id !== mm.id); c2.log.unshift(mm.name + ' quitte l’équipe après votre dispute.'); gone = true; }
        save(c2);
        tx.querySelector('small').textContent = '« ' + say(dv > 0 ? REPLY.pos : dv < 0 ? REPLY.neg : REPLY.neu) + ' »  ' + (dv > 0 ? '❤️ relation +' + dv : dv < 0 ? '💔 relation ' + dv : 'relation inchangée') + (gone ? ' — ' + mm.name + ' quitte l’équipe !' : '');
        d.querySelectorAll('.ans').forEach(x => x.remove()); const back = document.createElement('button'); back.className = 'go'; back.textContent = 'Retour'; back.onclick = () => draw(); d.appendChild(back); };
        d.appendChild(b); });
      L.appendChild(d);
    }
  }
  window.arenaCareerHub = open;
  // Fatigue : au-dessus de 70, on commence les combats avec moins de PV
  window.arenaFatigueMul = () => { const c = load(); return c && c.fatigue > 70 ? 0.85 : 1; };
  // Bouton au camp
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f || document.getElementById('arCarBtn')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'arCarBtn'; b.textContent = '🏟️ Carrière : équipe, sponsors, fans, activités, commerce'; b.onclick = () => open();
    b.style.cssText = 'margin-bottom:8px;width:100%;background:#7c2d12;color:#fff;border:0;border-radius:14px;padding:12px;font:800 14px system-ui';
    f.parentNode.insertBefore(b, f.parentNode.firstChild);
  }, 700);
})();
