/* Arène : menu CARACTÉRISTIQUES façon Dofus.
   - 5 points à chaque niveau (plus de gains automatiques de l'ADN).
   - Coût d'un point : 1, puis 2, 3, 4… par paliers. La longueur d'un palier dépend de ta génération :
     plus ta caractéristique de départ est haute, plus tu montes loin avant que le coût augmente.
   - La Vitalité coûte toujours 1 point.
   - Un point placé ne se retire plus. */
(function () {
  const KEY = 'roguelite.career';
  const STATS = [['vit', 'Vitalité', '❤️', 'PV en plus'], ['force', 'Force', '🟫', 'dégâts Terre'], ['intel', 'Intelligence', '🔥', 'dégâts Feu, soins et boucliers'],
    ['chance', 'Chance', '💧', 'dégâts Eau, coups critiques'], ['agi', 'Agilité', '🌪️', 'dégâts Air, esquive'], ['sage', 'Sagesse', '📘', 'XP gagnée'], ['ini', 'Initiative', '⚡', 'jouer en premier']];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  function ensure(h) {   // ancien perso : on passe au placement manuel à partir de maintenant
    if (!h) return h;
    if (!h._manual) { h._manual = true; h.capital = h.capital | 0; }
    if (!h.start) h.start = Object.assign({}, h.base);
    return h;
  }
  const step = (h, k) => Math.max(5, (h.start && h.start[k]) | 0);   // longueur d'un palier = valeur de départ (5 mini)
  function cost(h, k) { if (k === 'vit') return 1; const done = Math.max(0, ((h.base[k] | 0) - ((h.start && h.start[k]) | 0))); return 1 + Math.floor(done / step(h, k)); }
  window.arenaStatCost = cost;
  function apply(st) { save(st); try { window.CombatCareer && window.CombatCareer.load && window.CombatCareer.load(); window.CombatCareer && window.CombatCareer.render && window.CombatCareer.render(); } catch (e) {} }

  function open() {
    const st = load(); if (!st || !st.hero) return; ensure(st.hero); save(st);
    let ov = document.getElementById('arStats'); if (ov) ov.remove();
    ov = document.createElement('div'); ov.id = 'arStats';
    ov.innerHTML = '<style>#arStats{position:fixed;inset:0;z-index:10015;background:#14101a;color:#f6f1e8;display:flex;flex-direction:column;font:600 15px system-ui}'
      + '#arStats header{flex:none;display:flex;align-items:center;gap:10px;padding:14px 16px 8px}#arStats header b{flex:1;font:900 20px "Pixelify Sans",system-ui}'
      + '#arStats .cap{flex:none;margin:0 16px 8px;padding:10px 12px;border-radius:12px;background:#2a2233;display:flex;justify-content:space-between;align-items:center}'
      + '#arStats .cap span{font:900 22px "Pixelify Sans",system-ui;color:#fbbf24}#arStats .list{flex:1;overflow-y:auto;padding:0 16px 16px}'
      + '#arStats .row{display:flex;align-items:center;gap:10px;background:#221c2b;border-radius:12px;padding:10px;margin-bottom:8px}'
      + '#arStats .row i{font-style:normal;font-size:22px;width:28px;text-align:center}#arStats .row div{flex:1}#arStats .row small{display:block;color:#a99fb8;font-weight:500;font-size:12px}'
      + '#arStats .row .v{font:900 20px "Pixelify Sans",system-ui;min-width:44px;text-align:right}'
      + '#arStats button{border:0;border-radius:10px;font:800 14px system-ui;padding:9px 11px}#arStats .plus{background:#ea7020;color:#fff}#arStats .plus:disabled{background:#3b3346;color:#7c7189}'
      + '#arStats .note{color:#a99fb8;font-size:12px;font-weight:500;line-height:1.5;margin:6px 2px}</style>'
      + '<header><b>📊 Caractéristiques</b><button class="cl" style="background:#2b2433;color:#f6f1e8">Fermer</button></header>'
      + '<div class="cap">Points à placer<span></span></div><div class="list"></div>';
    document.body.appendChild(ov);
    ov.querySelector('.cl').onclick = () => ov.remove();
    draw();
    function draw() {
      const st = load(); const h = ensure(st.hero);
      ov.querySelector('.cap span').textContent = h.capital | 0;
      const list = ov.querySelector('.list'); list.innerHTML = '';
      STATS.forEach(([k, lab, ic, eff]) => {
        const c = cost(h, k), r = document.createElement('div'); r.className = 'row';
        const nextAt = k === 'vit' ? '' : ' · coût ' + c + ' pt' + (c > 1 ? 's' : '') + ' (palier tous les ' + step(h, k) + ')';
        r.innerHTML = '<i>' + ic + '</i><div>' + lab + '<small>' + eff + nextAt + '</small></div><span class="v">' + (h.base[k] | 0) + '</span>';
        [1, 5].forEach(n => {
          const b = document.createElement('button'); b.className = 'plus'; b.textContent = '+' + n;
          let need = 0, v = h.base[k] | 0; { const t = Object.assign({}, h, { base: Object.assign({}, h.base) }); for (let i = 0; i < n; i++) { need += cost(t, k); t.base[k]++; } }
          b.disabled = (h.capital | 0) < need;
          b.onclick = () => { const st2 = load(); const h2 = ensure(st2.hero); let spent = 0;
            for (let i = 0; i < n; i++) { const cc = cost(h2, k); if ((h2.capital | 0) < cc) break; h2.capital -= cc; h2.base[k] = (h2.base[k] | 0) + 1; spent++; }
            try { window.Roguelite.recomputeVitals(h2); } catch (e) {} apply(st2); draw();
            if (spent && window.arenaToast) window.arenaToast(lab + ' +' + spent + ' (définitif)', '#fbbf24'); };
          r.appendChild(b);
        });
        list.appendChild(r);
      });
      const n = document.createElement('div'); n.className = 'note';
      n.textContent = 'Tu gagnes 5 points à chaque niveau. Un point placé ne se retire plus. Le coût d’un point monte par paliers (1, puis 2, puis 3…) ; la longueur d’un palier dépend de ta génération : plus la caractéristique était haute au tirage, plus tu montes loin avant que le coût augmente. La Vitalité coûte toujours 1 point.';
      list.appendChild(n);
    }
  }
  window.arenaStats = open;
  setTimeout(() => { const st = load(); if (st && st.hero && !st.hero._manual) { ensure(st.hero); apply(st); } }, 1500);   // ancienne sauvegarde : passage au placement manuel
  // Bouton au camp, avec le nombre de points à placer
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f) return;
    const st = load(); const cap = st && st.hero ? (st.hero.capital | 0) : 0;
    let b = document.getElementById('arStatBtn');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'arStatBtn'; b.onclick = open;
      b.style.cssText = 'margin-bottom:8px;width:100%;background:#2b2433;color:#fff;border:0;border-radius:14px;padding:12px;font:800 15px system-ui'; f.parentNode.insertBefore(b, f.parentNode.firstChild); }
    const t = '📊 Caractéristiques' + (cap ? ' · ' + cap + ' point' + (cap > 1 ? 's' : '') + ' à placer' : ''); if (b.textContent !== t) b.textContent = t;
    b.style.background = cap ? '#b45309' : '#2b2433';
  }, 700);
})();
