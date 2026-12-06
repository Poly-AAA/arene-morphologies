/* Arène : L'EXAMEN D'ENTRÉE (avant la Ligue), façon examen des Hunters.
   Cinématique d'ouverture (images + bulles), puis 5 épreuves :
     1. La Traversée (sans combat) : atteindre la sortie d'une grille gardée, en un nombre de pas limité.
     2. Les Portes : choix risqués, chance affichée en %.
     3. Le Combat d'admission : un combat difficile.
     4. L'Entretien : dialogue à choix ; ce que tu dis change l'avis de l'examinateur (et le duel final).
     5. Le Duel final contre ton rival.
   Mourir ou échouer pendant l'examen = ÉLIMINATION DÉFINITIVE (le perso est effacé, nouveau tirage).
   Le présentateur Max Volt annonce chaque épreuve et commente les combats. */
(function () {
  const KEY = 'arena_exam_v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const HOST = { name: 'Max Volt', body: 'q_homme', pieces: ['sw_pantalon', 'sw_baskets', 'sw_bomber', 'casque_soldat'] };
  const EXAMINER = { name: 'Examinatrice Nadra', body: 'freya', pieces: ['cyber_jambieres', 'cyber_bottes', 'cyber_combi', 'cyber_gants'] };
  const RIVALS = [['Kaïto', 'monster', ['mon_casque', 'mon_epaulieres', 'mon_cape']], ['Sève', 'freya', ['reb_pantalon', 'reb_bottes', 'reb_veste', 'reb_cagoule']], ['Dranko', 'q_homme', ['bloc_pantalon', 'bloc_bottes', 'bloc_veste', 'bloc_tete']]];
  const STAGES = ['La Traversée', 'Les Portes', 'Le Combat d’admission', 'L’Entretien', 'Le Duel final'];
  function state() { let s = load(); if (!s) { const r = RIVALS[Math.floor(Math.random() * RIVALS.length)]; s = { stage: 0, passed: false, seen: false, rep: 0, rival: { name: r[0], body: r[1], pieces: r[2], seed: (Math.random() * 1e9) >>> 0 }, log: [] }; save(s); } return s; }
  window.arenaExamPassed = () => { const s = load(); return !!(s && s.passed); };
  const me = () => (window.arenaPlayerLook && window.arenaPlayerLook()) || { body: 'freya', pieces: [] };
  const heroName = () => { try { return JSON.parse(localStorage.getItem('roguelite.career')).hero.name; } catch (e) { return 'Candidat'; } };

  // ---------- Cinématique : décors simples, persos mis en scène, bulles ----------
  function css() {
    if (document.getElementById('axCss')) return; const st = document.createElement('style'); st.id = 'axCss';
    st.textContent = '.ax{position:fixed;inset:0;z-index:10010;display:flex;flex-direction:column;font:600 15px system-ui;color:#f6f1e8;overflow:hidden}'
      + '.ax-sky{position:absolute;inset:0;background:linear-gradient(#2a1636,#7a2f3a 55%,#d8743a)}.ax-sky.night{background:linear-gradient(#07060d,#1c1430 60%,#3a2350)}.ax-sky.arena{background:radial-gradient(ellipse at 50% 120%,#f2b45a,#7a2f3a 45%,#14101a 80%)}'
      + '.ax-sky:after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;background:repeating-linear-gradient(90deg,#14101a 0 18px,#1d1626 18px 40px);clip-path:polygon(0 30%,8% 10%,14% 40%,22% 0,30% 35%,40% 15%,48% 45%,58% 5%,66% 38%,76% 12%,84% 42%,92% 8%,100% 30%,100% 100%,0 100%)}'
      + '.ax-stage{position:absolute;left:0;right:0;bottom:30%;height:40%;display:flex;justify-content:space-between;align-items:flex-end;padding:0 6%}'
      + '.ax-stage canvas{width:50vw;max-width:260px;height:auto;image-rendering:pixelated;filter:drop-shadow(0 8px 0 rgba(0,0,0,.35));animation:axBob 1.6s ease-in-out infinite}'
      + '.ax-stage canvas.r{transform:scaleX(-1)}.ax-stage canvas.dim{opacity:.45;filter:grayscale(.6)}@keyframes axBob{50%{translate:0 -6px}}'
      + '.ax-bub{position:absolute;left:16px;right:16px;bottom:22px;background:#f6f1e8;color:#1d1b19;border-radius:16px;padding:14px 16px 16px;box-shadow:0 6px 0 rgba(0,0,0,.3);min-height:96px}'
      + '.ax-bub b{display:block;color:#c2410c;font-size:13px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.ax-bub p{margin:0;line-height:1.45}.ax-bub i{position:absolute;right:14px;bottom:8px;font-style:normal;color:#8a8070;font-size:12px}'
      + '.ax-title{position:absolute;top:12%;left:0;right:0;text-align:center;font:900 30px "Pixelify Sans",system-ui;text-shadow:0 3px 0 #14101a;letter-spacing:.04em}.ax-title small{display:block;font:700 14px system-ui;opacity:.85;margin-top:6px}'
      + '.ax-choices{display:flex;flex-direction:column;gap:8px;margin-top:10px}.ax-choices button{border:0;border-radius:12px;padding:11px 12px;text-align:left;font:700 14px system-ui;background:#2b2a28;color:#fff}.ax-choices button small{display:block;font-weight:500;opacity:.75;margin-top:2px}'
      + '.ax-host{position:fixed;left:8px;bottom:var(--ax-hb,240px);z-index:65;display:flex;align-items:flex-end;gap:6px;pointer-events:none;transition:opacity .3s}.ax-host canvas{width:64px;height:auto;image-rendering:pixelated}'
      + '.ax-host div{background:#f6f1e8;color:#1d1b19;border-radius:12px 12px 12px 2px;padding:8px 10px;font:700 13px system-ui;max-width:64vw;box-shadow:0 3px 0 rgba(0,0,0,.25)}.ax-host div b{color:#c2410c;display:block;font-size:11px}';
    document.head.appendChild(st);
  }
  // scènes : { sky, title, sub, left:{body,pieces}, right:{...}, who:'left'|'right', name, text, choices:[{t,sub,fn}] }
  function cine(scenes, done) {
    css(); const ov = document.createElement('div'); ov.className = 'ax'; document.body.appendChild(ov); let i = 0;
    function show() {
      const sc = scenes[i]; if (!sc) { ov.remove(); done && done(); return; }
      ov.innerHTML = '';
      const sky = document.createElement('div'); sky.className = 'ax-sky ' + (sc.sky || ''); ov.appendChild(sky);
      if (sc.title) { const t = document.createElement('div'); t.className = 'ax-title'; t.textContent = sc.title; if (sc.sub) { const s = document.createElement('small'); s.textContent = sc.sub; t.appendChild(s); } ov.appendChild(t); }
      const stg = document.createElement('div'); stg.className = 'ax-stage';
      for (const side of ['left', 'right']) { const p = sc[side]; if (!p) { stg.appendChild(document.createElement('span')); continue; } const c = window.arenaPortrait(p.body, p.pieces); if (side === 'right') c.classList.add('r'); if (sc.who && sc.who !== side) c.classList.add('dim'); stg.appendChild(c); }
      ov.appendChild(stg);
      if (sc.text) {
        const bub = document.createElement('div'); bub.className = 'ax-bub'; const b = document.createElement('b'); b.textContent = sc.name || ''; const p = document.createElement('p'); p.textContent = sc.text; bub.append(b, p);
        if (sc.choices) { const ch = document.createElement('div'); ch.className = 'ax-choices'; sc.choices.forEach(c => { const bt = document.createElement('button'); bt.textContent = c.t; if (c.sub) { const sm = document.createElement('small'); sm.textContent = c.sub; bt.appendChild(sm); } bt.onclick = e => { e.stopPropagation(); const r = c.fn && c.fn(); if (r === 'stop') { ov.remove(); return; } i++; show(); }; ch.appendChild(bt); }); bub.appendChild(ch); }
        else { const n = document.createElement('i'); n.textContent = 'toucher pour continuer ▸'; bub.appendChild(n); }
        ov.appendChild(bub);
      }
      ov.onclick = () => { if (sc.choices) return; i++; show(); };
    }
    show();
  }
  window.arenaCine = cine;
  // Le présentateur commente pendant les combats (bulle en bas à gauche)
  let hostEl = null, hostT = 0;
  window.arenaHost = function (text) {
    css(); if (!hostEl) { hostEl = document.createElement('div'); hostEl.className = 'ax-host'; hostEl.appendChild(window.arenaPortrait(HOST.body, HOST.pieces)); const d = document.createElement('div'); hostEl.appendChild(d); document.body.appendChild(hostEl); }
    const d = hostEl.querySelector('div'); d.innerHTML = ''; const b = document.createElement('b'); b.textContent = HOST.name; d.append(b, document.createTextNode(text));
    const dock = document.getElementById('iosBottomDock'); if (dock) hostEl.style.setProperty('--ax-hb', (dock.getBoundingClientRect().height + 8) + 'px');
    hostEl.style.opacity = '1'; clearTimeout(hostT); hostT = setTimeout(() => { hostEl.style.opacity = '0'; }, Math.max(2600, text.length * 55));
  };
  const say = arr => arr[Math.floor(Math.random() * arr.length)];
  let lastHost = 0;
  window.arenaHostEvent = function (kind, data) {   // appelé par les effets de combat
    const now = performance.now(); if (now - lastHost < 3500 && kind !== 'ko') return; lastHost = now;
    const L = { crit: ['QUEL COUP ! La foule est debout !', 'Ça, c’est du spectacle !', 'Ouch ! On a entendu ça jusqu’aux tribunes !'],
      miss: ['Raté ! Le public siffle…', 'Dans le vide ! Il va falloir viser, mon grand.', 'Même ma grand-mère touche ça !'],
      dodge: ['Esquive magnifique !', 'Il l’a vu venir à des kilomètres !'],
      low: ['Ça sent le KO… Accroche-toi !', 'Le candidat vacille ! Va-t-il tenir ?'],
      combo: ['UN COMBO ! Les caméras adorent !', 'Le sol s’embrase ! Quelle idée de génie !'],
      ko: ['K.-O. ! Un candidat de moins !', 'Et c’est fini !'] };
    if (L[kind]) window.arenaHost(say(L[kind]));
  };

  // ---------- Épreuve 1 : La Traversée (sans combat) ----------
  function traversee(done) {
    css(); const ov = document.createElement('div'); ov.className = 'ax'; ov.style.background = '#14101a'; document.body.appendChild(ov);
    const W = 7, H = 9, MAXP = 16; let steps = MAXP, px = 3, py = 8, over = false, waits = 3, msg = '';
    const walls = new Set(), guards = [[1, 2, 1], [5, 4, -1], [2, 6, 1]];   // [x, y, sens] : ils patrouillent de gauche à droite
    const exitX = Math.floor(Math.random() * W);
    const reach = () => { const seen = new Set(['3,8']), q = [[3, 8, 0]]; while (q.length) { const [x, y, dd] = q.shift(); if (x === exitX && y === 0) return dd <= 12; /* chemin le plus court ≤ 12 pas (16 permis : marge pour attendre) */ for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + dx) + ',' + (y + dy); if (x + dx < 0 || y + dy < 0 || x + dx >= W || y + dy >= H || walls.has(k) || seen.has(k)) continue; seen.add(k); q.push([x + dx, y + dy, dd + 1]); } } return false; };
    do { walls.clear(); for (let k = 0; k < 9; k++) { const x = Math.floor(Math.random() * W), y = 1 + Math.floor(Math.random() * (H - 2)); if (!(x === 3 && y >= 7) && !guards.some(gd => gd[1] === y)) walls.add(x + ',' + y); /* jamais de mur sur la ligne d'un drone */ } } while (!reach());   // toujours un chemin possible
    const head = document.createElement('div'); head.style.cssText = 'padding:14px 16px 6px;font:800 18px system-ui'; head.textContent = 'Épreuve 1 · La Traversée';
    const info = document.createElement('div'); info.style.cssText = 'padding:0 16px 8px;color:#c9bfd8;font-weight:500;font-size:14px';
    const cv = document.createElement('canvas'); const CS = Math.floor(Math.min((Math.min(innerWidth - 32, 380)) / W, (innerHeight - 440) / H)); cv.width = CS * W; cv.height = CS * H; cv.style.cssText = 'margin:0 auto;display:block;image-rendering:pixelated;border-radius:8px';
    const pad = document.createElement('div'); pad.style.cssText = 'display:grid;grid-template-columns:repeat(3,64px);gap:5px;justify-content:center;margin:8px auto';
    ov.append(head, info, cv, pad);
    const g = cv.getContext('2d'); const meP = me(); const pc = window.arenaPortrait(meP.body, meP.pieces), gc = window.arenaPortrait('mecha', []);
    function draw() {
      info.innerHTML = '<b style="color:#fff;font-size:16px">' + steps + ' pas restants</b> · attentes gratuites : ' + waits + '<br>Atteins la sortie verte. À chaque pas, les drones avancent d’une case (flèche). Toute la zone rouge (la case où le drone sera après ton pas + ses 4 voisines) est mortelle : si tu finis ton pas dedans, tu es ÉLIMINÉ. Attends le bon moment.' + (msg ? '<br><b style="color:#fca5a5">' + msg + '</b>' : '');
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { g.fillStyle = (x + y) & 1 ? '#2a2433' : '#231d2c'; g.fillRect(x * CS, y * CS, CS, CS); }
      g.fillStyle = '#22c55e'; g.fillRect(exitX * CS + 3, 3, CS - 6, CS - 6);
      guards.forEach(([x, y, d0]) => { const d = (x + d0 < 0 || x + d0 >= W || walls.has((x + d0) + ',' + y)) ? -d0 : d0; const nx = (x + d >= 0 && x + d < W && !walls.has((x + d) + ',' + y)) ? x + d : x;   // zone dangereuse = autour de la case où le drone SERA après ton pas
        g.fillStyle = 'rgba(255,40,40,.62)'; g.fillRect((nx - 1) * CS, y * CS, CS * 3, CS); g.fillRect(nx * CS, (y - 1) * CS, CS, CS * 3); g.fillStyle = '#1a1420'; g.fillRect(x * CS + 2, y * CS + 2, CS - 4, CS - 4); g.strokeStyle = '#fecaca'; g.lineWidth = 2; g.setLineDash([4, 3]); g.strokeRect(x * CS + 3, y * CS + 3, CS - 6, CS - 6); g.setLineDash([]); g.drawImage(gc, 0, 0, 80, 96, x * CS, y * CS - CS * 0.2, CS, CS * 1.2);
        const ax = (x + d + 0.5) * CS, ay = (y + 0.5) * CS; g.fillStyle = '#fca5a5'; g.beginPath(); g.moveTo(ax + d * CS * 0.3, ay); g.lineTo(ax - d * CS * 0.1, ay - CS * 0.22); g.lineTo(ax - d * CS * 0.1, ay + CS * 0.22); g.closePath(); g.fill(); });
      g.fillStyle = '#4a4058'; walls.forEach(k => { const [x, y] = k.split(',').map(Number); g.fillRect(x * CS + 2, y * CS + 2, CS - 4, CS - 4); });
      g.drawImage(pc, 0, 0, 80, 96, px * CS, py * CS - CS * 0.2, CS, CS * 1.2);
    }
    function caught() { return guards.some(([x, y]) => Math.abs(x - px) + Math.abs(y - py) <= 1); }
    function end(ok) { over = true; setTimeout(() => { ov.remove(); done(ok); }, 700); }
    function move(dx, dy) {
      if (over) return; const nx = px + dx, ny = py + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || walls.has(nx + ',' + ny)) { msg = 'Bloqué : un mur ou le bord.'; try { navigator.vibrate && navigator.vibrate(40); } catch (e) {} cv.animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 160 }); draw(); return; }
      msg = '';
      if (dx === 0 && dy === 0) { if (waits > 0) waits--; else steps--; } else { px = nx; py = ny; steps--; }
      guards.forEach(gd => { let nx2 = gd[0] + gd[2]; if (nx2 < 0 || nx2 >= W || walls.has(nx2 + ',' + gd[1])) { gd[2] *= -1; nx2 = gd[0] + gd[2]; } if (nx2 >= 0 && nx2 < W && !walls.has(nx2 + ',' + gd[1])) gd[0] = nx2; });
      draw();
      if (py === 0 && px === exitX) return end(true);
      if (caught() || steps <= 0) return end(false);
    }
    [[''], ['▲', 0, -1], [''], ['◀', -1, 0], ['⏸', 0, 0], ['▶', 1, 0], [''], ['▼', 0, 1], ['']].forEach(([t, dx, dy]) => { const b = document.createElement('button'); b.textContent = t === '⏸' ? 'Attendre' : (t || ''); b.style.cssText = 'height:46px;border:0;border-radius:12px;font:800 ' + (t === '⏸' ? '13px' : '22px') + ' system-ui;' + (t ? (t === '⏸' ? 'background:#3b3346;color:#fff' : 'background:#ea7020;color:#fff') : 'background:transparent'); if (t) b.onclick = () => move(dx, dy); pad.appendChild(b); });
    const quit = document.createElement('button'); quit.textContent = 'Quitter l’épreuve (tu la recommenceras)'; quit.style.cssText = 'margin:0 auto 14px;display:block;border:0;border-radius:12px;padding:10px 14px;background:#2b2433;color:#c9bfd8;font:700 13px system-ui';
    quit.onclick = () => { if (over) return; over = true; ov.remove(); open(); }; ov.appendChild(quit);
    draw(); const rd = setInterval(draw, 300); setTimeout(() => clearInterval(rd), 3000);   // les portraits se chargent
  }

  // ---------- Épreuve 2 : Les Portes ----------
  function portes(done) {
    const s = state(); let hp = 100, room = 0; /* s relu à chaque choix */
    const ROOMS = [
      [['Porte rouge', 45, 'Raccourci : saute la salle suivante', -35, 'skip'], ['Porte bleue', 85, 'Rien de spécial', -10, null], ['Porte dorée', 30, '+300 ¥', -30, 'gold']],
      [['Porte de feu', 55, 'Le public t’adore (+réputation)', -30, 'rep'], ['Porte grise', 90, 'Rien', -8, null], ['Porte noire', 15, 'Passe directement l’épreuve', -60, 'pass']],
      [['Porte verte', 70, 'Soins complets', -20, 'heal'], ['Porte violette', 40, 'Un objet rare', -40, 'item'], ['Porte blanche', 95, 'Rien', -12, null]],
    ];
    function next() {
      if (room >= ROOMS.length) { done(true, hp); return; }
      const sc = [{ sky: 'night', title: 'Salle ' + (room + 1) + '/3', sub: 'Endurance : ' + hp + ' %', left: me(), right: HOST, who: 'right', name: HOST.name,
        text: 'Choisis une porte. Le % = chance qu’elle s’ouvre. Ton endurance (' + hp + ' %) sera tes PV au Combat d’admission : risquer, c’est gagner un bonus… ou arriver blessé.',
        choices: ROOMS[room].map(([n, pc, gain, cost, fx]) => ({ t: n + ' · ' + pc + ' %', sub: 'Réussite : ' + gain + ' · Échec : ' + cost + ' % d’endurance', fn: () => {
          const ok = Math.random() * 100 < pc;
          if (ok) { if (fx === 'skip') room++; if (fx === 'pass') room = 99; if (fx === 'heal') hp = 100; if (fx === 'rep') s.rep += 1; if (fx === 'gold' || fx === 'item') s.log.push(fx); save(s); }
          else hp += cost;
          room++;
          setTimeout(() => { hp = Math.max(25, hp); cine([{ sky: 'night', left: me(), right: HOST, who: 'right', name: HOST.name, text: ok ? ('Réussi : ' + n + ' s’ouvre ! ' + (pc >= 80 ? say(['Sans surprise.', 'Le choix prudent.']) : pc >= 50 ? say(['Bien joué !', 'Ça passe !']) : say(['Le coup de poker paie !', 'Chanceux… ou malin ?'])) + (fx ? ' (' + gain + ')' : '') + (fx === 'rep' ? ' ⭐ Réputation +1 auprès de Nadra' : '')) : ('Échec : ' + n + ' reste fermée. ' + (pc >= 80 ? say(['Pas de chance, c’était la porte sûre !', 'Même la porte sûre…']) : say(['Aïe ! Ça pique !', 'Le public grimace…'])) + ' ' + cost + ' % d’endurance (reste ' + Math.max(0, hp) + ' %)') }], next); }, 50);
          return 'stop';
        } })) }];
      cine(sc);
    }
    next();
  }

  // ---------- Épreuve 4 : L'Entretien (dialogue à choix) ----------
  function entretien(done) {
    const s = state(); const E = EXAMINER;
    const Q = [
      ['Pourquoi veux-tu entrer dans la Ligue ?', [['Pour l’argent. Tout le reste, c’est du vent.', -1, 'Franc… mais froid.'], ['Pour prouver que la Rue peut produire des champions.', 2, 'Voilà une réponse qui me plaît.'], ['Parce que je suis le meilleur, c’est tout.', 0, 'On verra ça.']]],
      ['Un candidat est blessé sur ton chemin. Tu fais quoi ?', [['Je l’aide, même si je perds du temps.', 2, 'L’arène a besoin de cœur.'], ['Je l’achève. Un rival de moins.', -2, '…Je note.'], ['Je continue. Chacun sa route.', 0, 'Pragmatique.']]],
      ['Ton rival ' + s.rival.name + ' dit que tu ne passeras pas le duel. Ta réponse ?', [['Qu’il vienne. Je l’attends.', 1, 'Le public va adorer.'], ['Il a peut-être raison… mais je me battrai.', 1, 'L’humilité est rare ici.'], ['Il parle trop. Il ne sait que parler.', 0, 'Les deux, alors.']]],
    ];
    const scenes = [{ sky: 'night', title: 'Épreuve 4', sub: 'L’Entretien', left: me(), right: E, who: 'right', name: E.name, text: 'Assieds-toi. Ici, pas de coups. Je veux savoir qui tu es. Ce que tu diras changera la suite de l’examen.' }];
    Q.forEach(([q, ans]) => scenes.push({ sky: 'night', left: me(), right: E, who: 'right', name: E.name, text: q, choices: ans.map(([t, d, rep]) => ({ t, fn: () => { s.rep += d; save(s); scenes.splice(scenes.indexOf(scenes.find(x => x.text === q)) + 1, 0, { sky: 'night', left: me(), right: E, who: 'right', name: E.name, text: rep + (d ? (d > 0 ? '  ⭐ Réputation +' + d : '  ✖ Réputation ' + d) : '') }); } })) }));
    scenes.push({ sky: 'night', left: me(), right: E, who: 'right', name: E.name, text: () => '' });
    scenes.pop();
    cine(scenes, () => {
      const good = s.rep >= 2;
      cine([{ sky: 'night', left: me(), right: E, who: 'right', name: E.name, text: good ? 'Tu as du caractère. Pour le duel, je t’accorde un avantage : ton rival partira blessé.' : (s.rep < 0 ? 'Je ne t’aime pas. Pour le duel, ton rival recevra mon soutien.' : 'Correct. Rien de plus, rien de moins. Le duel sera équitable.') }], () => done(true));
    });
  }

  // ---------- Combats de l'examen (3 et 5) ----------
  window.arenaExamEncounter = function (st) {
    const f = window.__arenaExamFight; if (!f) return null;
    const R = window.Roguelite, cat = R.prepareCatalog(window.ARENA_SPELLS || []), h = R.createHero(f.seed, cat);
    const lv = Math.max(2, (st.hero.level | 0) + f.plus); let guard = 60; while (h.level < lv && guard-- > 0) R.gainXp(h, R.xpNeed(h.level));
    const rng = R.mulberry32(f.seed >>> 0); for (let i = 0; i < f.items; i++) { try { const it = R.createItem(rng, { level: lv, quality: f.q, element: h.elements[0] }); h.inventory.push(it); R.equip(h, it.id); } catch (e) {} }
    h.name = f.name; R.recomputeVitals(h); h.pv = Math.round(h.pvMax * (f.hpMul || 1));
    return { size: 1, mode: '1v1', allies: [], foes: [h], levelSum: st.hero.level };
  };
  function fight(f, intro) {
    cine(intro, () => { window.__arenaExamFight = f; const b = document.getElementById('campFight'); if (b) b.click(); else if (window.CombatCareer) window.CombatCareer.launch(); setTimeout(() => window.arenaHost(say(['Que le combat commence !', 'Les paris sont ouverts !', 'Candidats, en place !'])), 1500); });
  }
  window.arenaExamAfter = function (kind) {
    const f = window.__arenaExamFight; if (!f) return; window.__arenaExamFight = null; const s = state();
    if (kind === 'win') { s.stage++; s.log.push('win:' + f.name); save(s); setTimeout(() => cine([{ sky: 'arena', title: 'Victoire !', left: me(), right: HOST, who: 'right', name: HOST.name, text: say(['Et le candidat passe l’épreuve ! La foule est en délire !', 'Impressionnant ! On tient peut-être une future star !']) }], s.stage >= STAGES.length ? admitted : open), 1500); }
    else setTimeout(() => eliminated('Tu es tombé au combat contre ' + f.name + '.' + (window.__arLastBlow ? ' Dernier coup reçu : ' + window.__arLastBlow + '.' : '')), 1500);
  };

  // ---------- Élimination / admission ----------
  function wipe() { ['arena_tirage_v1', 'arena_ligue_v1', 'arena_owned_v1', 'arena_sorts_v1', 'arena_tenue_v1', 'arena_body_v1', 'neuro.fantasySpellEvo', 'roguelite.career', 'arena_spellxp_v1', 'arena_evoqueue_v1', KEY].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); }
  function eliminated(why) {
    cine([{ sky: 'night', title: 'ÉLIMINÉ', sub: why, left: me(), right: HOST, who: 'right', name: HOST.name, text: say(['Et un de moins ! L’examen ne pardonne pas.', 'Adieu, candidat. Peut-être dans une autre vie…']) },
      { sky: 'night', name: 'Examen d’entrée', text: 'Ton perso est éliminé définitivement. Un nouveau candidat va être tiré au sort.' }], () => { wipe(); location.reload(); });
  }
  function admitted() {
    const s = state(); s.passed = true; save(s);
    cine([{ sky: 'arena', title: 'ADMIS !', sub: 'Tu entres dans la Ligue · Division La Rue', left: me(), right: HOST, who: 'right', name: HOST.name, text: 'Mesdames et messieurs… ' + heroName() + ' a survécu à l’examen ! Bienvenue dans la LIGUE !' },
      { sky: 'night', left: me(), right: { body: 'q_homme', pieces: ['med_pantalon', 'med_bottes', 'med_haut'] }, who: 'right', name: 'Un agent', text: 'Joli parcours, gamin. Je représente des sponsors de la Rue. Quand tu voudras signer, tu sauras où me trouver.' }], open);
  }

  // ---------- Déroulé ----------
  function intro(done) {
    const s = state(), R = s.rival, OTH = RIVALS.filter(r => r[0] !== R.name);
    cine([
      { sky: '', title: 'ARÈNE DES MORPHOLOGIES', sub: 'Examen d’entrée · saison 1', name: '', text: 'Dans la ville, la Ligue fait et défait les légendes. Chaque année, des milliers de candidats tentent l’examen. Une poignée seulement en ressort.' },
      { sky: 'arena', left: HOST, who: 'left', name: HOST.name, text: 'Bonsoir la Rue !! Ici Max Volt, en direct de l’Examen d’entrée ! Cinq épreuves. Une seule règle : si tu tombes, tu SORS. Pour de bon.' },
      { sky: 'arena', left: me(), right: HOST, who: 'right', name: HOST.name, text: 'Et voici notre candidat : ' + heroName() + ' ! Venu de nulle part, avec un ADN… disons… prometteur !' },
      { sky: 'arena', left: EXAMINER, right: HOST, who: 'left', name: EXAMINER.name, text: 'Je suis l’examinatrice. Je juge tout : vos coups, vos choix, vos paroles. À l’Entretien, je me souviendrai de chacun de vous.' },
      { sky: 'night', left: { body: OTH[0][1], pieces: OTH[0][2] }, right: { body: OTH[1][1], pieces: OTH[1][2] }, who: 'left', name: OTH[0][0], text: OTH[0][0] + ' et ' + OTH[1][0] + ', candidats eux aussi. ' + say(['Ils ne te lâchent pas des yeux.', 'Ils ont l’air de savoir se battre.']) },
      { sky: 'night', left: me(), right: { body: R.body, pieces: R.pieces }, who: 'right', name: R.name + ' (ton rival)', text: say(['Toi ? Tu ne passeras pas la première épreuve.', 'On se retrouvera au duel final. Si tu y arrives.', 'Je vais te faire regretter d’être venu.']) },
      { sky: 'arena', left: HOST, who: 'left', name: HOST.name, text: 'Les épreuves : la Traversée, les Portes, le Combat d’admission, l’Entretien et le Duel final. Que l’examen… COMMENCE !' }], () => { s.seen = true; save(s); done && done(); });
  }
  function runStage() {
    const s = state(), R = s.rival;
    const pre = n => [{ sky: 'arena', title: 'Épreuve ' + (s.stage + 1) + ' sur 5', sub: STAGES[s.stage], left: me(), right: HOST, who: 'right', name: HOST.name, text: n }];
    if (s.stage === 0) cine(pre('La Traversée ! Pas de coups ici : il faut atteindre la sortie sans te faire repérer par les drones de sécurité. En un nombre de pas limité !'), () => traversee(ok => { if (!ok) return eliminated('Repéré par les drones, ou à court de pas.'); const s1 = state(); s1.stage = 1; save(s1); cine([{ sky: 'arena', left: me(), right: HOST, who: 'right', name: HOST.name, text: 'Il est passé ! Épreuve 1 réussie !' }], open); }));
    else if (s.stage === 1) cine(pre('Les Portes ! Trois salles, trois portes. Une porte risquée rapporte un bonus (or, réputation, objet, raccourci), mais un échec te coûte de l’endurance. Ici on ne meurt pas : l’endurance qui te reste = tes PV au début du Combat d’admission.'), () => portes((ok, hp) => { const s1 = state(); s1.stage = 2; s1.endurance = Math.max(25, Math.min(100, hp | 0)); save(s1); cine([{ sky: 'arena', left: me(), right: HOST, who: 'right', name: HOST.name, text: s1.endurance >= 100 ? 'Sorti des Portes en pleine forme ! Épreuve 2 réussie !' : 'Sorti des Portes à ' + s1.endurance + ' % d’endurance. Tu commenceras le Combat d’admission avec ' + s1.endurance + ' % de tes PV !' }], open); }));
    else if (s.stage === 2) fight({ name: 'Garde Ferro', seed: (R.seed ^ 777) >>> 0, plus: 0, items: 2, q: 1.0, brain: 'bruiser', heroHp: (s.endurance || 100) / 100 }, pre('Le Combat d’admission ! Face à toi, le Garde Ferro, un vétéran de l’examen. Il a éliminé quarante candidats cette année !'));
    else if (s.stage === 3) cine(pre('L’Entretien ! L’examinatrice Nadra va te cuisiner. Chaque mot compte…'), () => entretien(() => { const s1 = state(); s1.stage = 4; save(s1); open(); }));
    else if (s.stage === 4) { /* réputation relue (l'Entretien l'a changée) */ const mul = s.rep >= 2 ? 0.75 : (s.rep < 0 ? 1.25 : 1); fight({ name: R.name, seed: R.seed, plus: s.rep < 0 ? 2 : 1, items: 3, q: 1.0, hpMul: mul, brain: 'lunatic' }, pre('LE DUEL FINAL ! ' + heroName() + ' contre ' + R.name + ' ! Le vainqueur entre dans la Ligue, le perdant rentre chez lui… s’il peut encore marcher !')); }
  }
  function open() {
    const s = state(); if (s.passed) { if (window.arenaLeague) window.arenaLeague(); return; }
    if (!s.seen) return intro(open);
    css(); const ov = document.createElement('div'); ov.className = 'ax'; ov.style.background = '#14101a';
    const h = document.createElement('div'); h.style.cssText = 'padding:16px;font:900 22px "Pixelify Sans",system-ui'; h.textContent = '🎫 Examen d’entrée';
    const list = document.createElement('div'); list.style.cssText = 'flex:1;overflow-y:auto;padding:0 16px 16px';
    STAGES.forEach((n, i) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:10px;align-items:center;background:#221c2b;border-radius:12px;padding:12px;margin-bottom:8px;' + (i === s.stage ? 'border:2px solid #ea7020' : 'opacity:' + (i < s.stage ? '.6' : '.85'));
      r.textContent = (i < s.stage ? '✅ ' : i === s.stage ? '▶ ' : '🔒 ') + 'Épreuve ' + (i + 1) + ' · ' + n; list.appendChild(r); });
    const note = document.createElement('div'); note.style.cssText = 'color:#c9bfd8;font-weight:500;font-size:13px;line-height:1.5;margin-top:6px'; note.textContent = 'Mourir ou échouer pendant l’examen = élimination définitive. Réputation auprès de l’examinatrice : ' + (s.rep > 0 ? '+' : '') + s.rep + '. Ton rival : ' + s.rival.name + '.'; list.appendChild(note);
    const go = document.createElement('button'); go.style.cssText = 'margin:0 16px 10px;border:0;border-radius:14px;padding:14px;font:800 16px system-ui;background:#ea7020;color:#fff'; go.textContent = '▶ Épreuve ' + (s.stage + 1) + ' : ' + STAGES[s.stage];
    go.onclick = () => { ov.remove(); runStage(); };
    const cl = document.createElement('button'); cl.style.cssText = 'margin:0 16px 18px;border:0;border-radius:14px;padding:11px;font:700 14px system-ui;background:#2b2433;color:#f6f1e8'; cl.textContent = 'Revenir au camp (s’équiper, s’entraîner)'; cl.onclick = () => { ov.remove(); showCamp(); };
    ov.append(h, list, go, cl); document.body.appendChild(ov);
  }
  window.arenaExam = open;
  function showCamp() { try { if (window.CombatCareer) window.CombatCareer.render(); } catch (e) {} }
  window.arenaShowCamp = showCamp;
  // Camp : bouton de l'examen tant qu'il n'est pas réussi (la Ligue s'ouvre après)
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f) return;
    const passed = window.arenaExamPassed(); const lb = document.getElementById('alBtn');
    if (lb) { lb.style.display = passed ? '' : 'none'; }
    if (!passed && f.textContent.indexOf('entraînement') < 0) f.textContent = '⚔️ Combat d’entraînement (ne compte pas pour l’examen)';
    if (!passed && !document.getElementById('axBtn')) { const s = state(); const b = document.createElement('button'); b.type = 'button'; b.id = 'axBtn'; b.textContent = '🎫 Examen d’entrée · épreuve ' + (s.stage + 1) + '/5';
      b.style.cssText = 'margin-bottom:8px;width:100%;background:#ea7020;color:#fff;border:0;border-radius:14px;padding:13px;font:800 16px system-ui'; b.onclick = open; f.parentNode.insertBefore(b, f.parentNode.firstChild); }
    if (passed) { const b = document.getElementById('axBtn'); if (b) b.remove(); }
  }, 600);
  // Après le tirage d'un nouveau perso : la cinématique d'ouverture se lance toute seule
  { let t = null; try { t = localStorage.getItem('arena_tirage_v1'); } catch (e) {} const s0 = load();
    if (t && (!s0 || !s0.seen)) {   // nouveau candidat : écran noir tout de suite (on ne voit pas de combat derrière), puis la cinématique
      const cover = document.createElement('div'); cover.style.cssText = 'position:fixed;inset:0;z-index:10003;background:#0d0a12';
      const addC = () => document.body ? document.body.appendChild(cover) : setTimeout(addC, 30); addC();
      const wait = setInterval(() => { if (document.getElementById('arenaTirage')) return; if (window.arenaPlayerLook && window.arenaPlayerLook() && window.arenaPortrait) { clearInterval(wait); open(); setTimeout(() => cover.remove(), 400); } }, 200);
    } else if (t) {   // on rouvre le jeu avec une aventure en cours : on arrive au camp (examen ou ligue), pas dans un combat lancé tout seul
      const w2 = setInterval(() => { const G = window.__careerBridge && window.__careerBridge.G; if (!window.CombatCareer || !G || !G.player) return; clearInterval(w2);
        if (!document.getElementById('arenaTirage')) showCamp(); }, 300);
    } }
})();
