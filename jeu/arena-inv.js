/* Arène : INVENTAIRE façon Dofus.
   Ton perso au milieu (avec ce qu'il porte), tes emplacements autour, tes caractéristiques,
   puis ton sac filtré par catégorie. Toucher un objet = sa fiche (comparée à ce que tu portes) + Équiper.
   Seule la liste du sac défile ; le perso reste visible. */
(function () {
  const KEY = 'roguelite.career';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const R = () => window.Roguelite;
  const LEFT = ['coiffe', 'amulette', 'cape', 'torse', 'ceinture', 'gants'], RIGHT = ['arme', 'bouclier', 'anneauG', 'anneauD', 'jambes', 'bottes'];
  const ICON = { coiffe: '🎩', amulette: '📿', cape: '🧣', torse: '🥋', ceinture: '🎗️', gants: '🧤', arme: '🗡️', bouclier: '🛡️', anneauG: '💍', anneauD: '💍', jambes: '👖', bottes: '🥾' };
  const CATS = [['tout', 'Tout'], ['arme', 'Armes', ['arme', 'bouclier']], ['tete', 'Tête', ['coiffe']], ['haut', 'Haut', ['cape', 'torse', 'gants']], ['bas', 'Bas', ['ceinture', 'jambes', 'bottes']], ['bijou', 'Bijoux', ['amulette', 'anneauG', 'anneauD', 'anneau']]];
  const STAT_IC = { vit: '❤️', force: '🟫', intel: '🔥', chance: '💧', agi: '🌪️', sage: '📘', ini: '⚡', pa: '🔵', pm: '🟢', po: '🎯' };
  let cat = 'tout', sel = null;   // sel = { id } (sac) ou { slot } (porté)

  function apply(st) {
    save(st); try { localStorage.removeItem('arena_tenue_v1'); } catch (e) {}   // l'équipement porté redevient la tenue visible
    try { window.CombatCareer.load(); window.CombatCareer.render(); } catch (e) {}
  }
  const label = s => (R().SLOT_LABEL && R().SLOT_LABEL[s]) || s;
  const statLab = k => (R().STAT_LABEL && R().STAT_LABEL[k]) || k;
  const lines = it => (it.lines || []).map(ln => ({ k: ln.stat, v: ln.value | 0 }));
  function thumb(it, size) {
    const cv = document.createElement('canvas'); cv.width = 40; cv.height = 40; cv.style.cssText = 'width:' + size + 'px;height:' + size + 'px;image-rendering:pixelated';
    const look = it && R().lookOf ? R().lookOf(it) : null; if (look && look.folder) cv.setAttribute('data-arfolder', look.folder);
    return cv;
  }

  function open() {
    const st0 = load(); if (!st0 || !st0.hero) return;
    let ov = document.getElementById('arInv'); if (ov) ov.remove();
    ov = document.createElement('div'); ov.id = 'arInv';
    ov.innerHTML = '<style>#arInv{position:fixed;inset:0;z-index:10015;background:#14101a;color:#f6f1e8;display:flex;flex-direction:column;font:600 14px system-ui}'
      + '#arInv header{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px 6px}#arInv header b{flex:1;font:900 20px "Pixelify Sans",system-ui}'
      + '#arInv .top{flex:none;display:grid;grid-template-columns:52px 1fr 52px;gap:6px;padding:0 12px;align-items:center}'
      + '#arInv .col{display:flex;flex-direction:column;gap:5px}#arInv .sl{width:52px;height:52px;border-radius:10px;background:#221c2b;border:2px solid #3b3346;display:flex;align-items:center;justify-content:center;position:relative;font-size:20px;padding:0}'
      + '#arInv .sl.on{border-color:#ea7020;background:#2f2238}#arInv .sl.full{border-color:#6b5a7d}#arInv .sl.full .em{position:absolute;right:2px;top:1px;font-size:10px;opacity:.7}'
      + '#arInv .mid{display:flex;flex-direction:column;align-items:center;justify-content:center}#arInv .mid canvas.ar-portrait{width:150px;height:180px;image-rendering:pixelated}'
      + '#arInv .vit{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:4px;font:800 12px system-ui}#arInv .vit span{background:#2a2233;border-radius:999px;padding:3px 8px}'
      + '#arInv .stats{flex:none;display:flex;gap:4px;flex-wrap:wrap;justify-content:center;padding:6px 12px;font:700 11px system-ui;color:#c9bfd8}#arInv .stats span{background:#1d1824;border-radius:8px;padding:2px 6px}'
      + '#arInv .tabs{flex:none;display:flex;gap:6px;overflow-x:auto;padding:6px 12px}#arInv .tabs button{flex:none;border:0;border-radius:999px;padding:7px 12px;background:#2b2433;color:#f6f1e8;font:700 13px system-ui}#arInv .tabs button.on{background:#ea7020}'
      + '#arInv .list{flex:1;overflow-y:auto;padding:4px 12px 12px;-webkit-overflow-scrolling:touch}'
      + '#arInv .it{display:flex;gap:10px;align-items:center;background:#221c2b;border-radius:12px;padding:8px;margin-bottom:6px;border:2px solid transparent}#arInv .it.on{border-color:#ea7020}'
      + '#arInv .it div{flex:1;min-width:0}#arInv .it small{display:block;color:#a99fb8;font-weight:500;font-size:12px}#arInv .it .ln{color:#e9d5ff;font-size:12px;font-weight:600}'
      + '#arInv .sheet{flex:none;background:#2a2233;border-top:2px solid #ea7020;padding:10px 12px 14px}#arInv .sheet h3{margin:0 0 4px;font:800 16px system-ui}#arInv .sheet .cmp{font-size:13px;line-height:1.6}'
      + '#arInv .up{color:#4ade80}#arInv .down{color:#f87171}#arInv .act{display:flex;gap:8px;margin-top:8px}#arInv .act button{flex:1;border:0;border-radius:12px;padding:11px;font:800 15px system-ui}'
      + '</style><header><b>🎒 Inventaire</b><button class="cl" style="border:0;border-radius:10px;padding:9px 12px;background:#2b2433;color:#f6f1e8;font:800 14px system-ui">Fermer</button></header>'
      + '<div class="top"><div class="col l"></div><div class="mid"></div><div class="col r"></div></div><div class="stats"></div><div class="tabs"></div><div class="list"></div><div class="sheet" hidden></div>';
    document.body.appendChild(ov);
    ov.querySelector('.cl').onclick = () => ov.remove();
    sel = null; draw();

    function draw() {
      const st = load(), h = st.hero, eq = h.equipped || {}, bag = h.inventory || [];
      try { R().recomputeVitals(h); } catch (e) {}
      // emplacements
      [['l', LEFT], ['r', RIGHT]].forEach(([c, slots]) => {
        const col = ov.querySelector('.col.' + c); col.innerHTML = '';
        slots.forEach(s => { const it = eq[s], b = document.createElement('button'); b.className = 'sl' + (it ? ' full' : '') + (sel && sel.slot === s ? ' on' : ''); b.setAttribute('aria-label', label(s));
          if (it) { b.appendChild(thumb(it, 40)); const e = document.createElement('span'); e.className = 'em'; e.textContent = ICON[s] || ''; b.appendChild(e); } else b.textContent = ICON[s] || '·';
          b.style.opacity = it ? '1' : '.55';
          b.onclick = () => { sel = it ? { slot: s } : null; cat = (CATS.find(x => x[2] && x[2].includes(s)) || ['tout'])[0]; draw(); };
          col.appendChild(b); });
      });
      // perso au milieu
      const mid = ov.querySelector('.mid'); mid.innerHTML = '';
      const look = window.arenaHeroLook ? window.arenaHeroLook(h) : null;
      if (look && window.arenaPortrait) mid.appendChild(window.arenaPortrait(look.body, look.pieces));
      const nm = document.createElement('div'); nm.style.cssText = 'font:900 16px "Pixelify Sans",system-ui;margin-top:2px'; nm.textContent = h.name + ' · niv. ' + h.level; mid.appendChild(nm);
      const v = document.createElement('div'); v.className = 'vit'; v.innerHTML = '<span>❤️ ' + h.pvMax + ' PV</span><span>🔵 ' + h.paMax + ' PA</span><span>🟢 ' + h.pmMax + ' PM</span>'; mid.appendChild(v);
      const e = h.eff || R().effectiveStats(h);
      ov.querySelector('.stats').innerHTML = ['vit', 'force', 'intel', 'chance', 'agi', 'sage', 'ini'].map(k => '<span>' + STAT_IC[k] + ' ' + statLab(k) + ' ' + (e[k] | 0) + '</span>').join('');
      // catégories
      const tabs = ov.querySelector('.tabs'); tabs.innerHTML = '';
      CATS.forEach(([id, lab, slots]) => { const n = id === 'tout' ? bag.length : bag.filter(it => slots.includes(it.slot)).length;
        const b = document.createElement('button'); b.textContent = lab + ' ' + n; if (id === cat) b.className = 'on'; b.onclick = () => { cat = id; sel = null; draw(); }; tabs.appendChild(b); });
      // sac
      const list = ov.querySelector('.list'); list.innerHTML = '';
      const want = (CATS.find(x => x[0] === cat) || [])[2];
      const shown = bag.filter(it => !want || want.includes(it.slot)).sort((a, b) => (b.level | 0) - (a.level | 0));
      if (!shown.length) { const p = document.createElement('div'); p.style.cssText = 'color:#a99fb8;padding:16px;text-align:center'; p.textContent = bag.length ? 'Rien dans cette catégorie.' : 'Sac vide : gagne des combats pour trouver des objets.'; list.appendChild(p); }
      shown.forEach(it => { const r = document.createElement('div'); r.className = 'it' + (sel && sel.id === it.id ? ' on' : '');
        r.appendChild(thumb(it, 40)); const d = document.createElement('div');
        d.innerHTML = '<b></b><small></small><span class="ln"></span>'; d.querySelector('b').textContent = it.name; d.querySelector('small').textContent = label(it.slot) + ' · niv. ' + (it.level | 0) + (it.set ? ' · panoplie' : '');
        d.querySelector('.ln').textContent = lines(it).map(l => statLab(l.k) + ' ' + (l.v > 0 ? '+' : '') + l.v).join(' · ');
        r.appendChild(d); r.onclick = () => { sel = { id: it.id }; draw(); }; list.appendChild(r); });
      // fiche
      const sh = ov.querySelector('.sheet'); sh.hidden = !sel; sh.innerHTML = '';
      if (sel) {
        const it = sel.slot ? eq[sel.slot] : bag.find(x => x.id === sel.id); if (!it) { sel = null; return draw(); }
        const slotKey = sel.slot || (it.slot === 'anneau' ? (eq.anneauG ? 'anneauD' : 'anneauG') : it.slot), cur = sel.slot ? null : eq[slotKey];
        const sum = (x) => { const o = {}; (x ? lines(x) : []).forEach(l => o[l.k] = (o[l.k] || 0) + l.v); return o; }, a = sum(it), c = sum(cur);
        const keys = [...new Set([...Object.keys(a), ...Object.keys(c)])];
        const h3 = document.createElement('h3'); h3.textContent = it.name + ' · ' + label(it.slot) + ' niv. ' + (it.level | 0); sh.appendChild(h3);
        const cm = document.createElement('div'); cm.className = 'cmp';
        cm.innerHTML = keys.map(k => { const d = (a[k] || 0) - (c[k] || 0); return (STAT_IC[k] || '') + ' ' + statLab(k) + ' ' + (a[k] || 0) + (cur && d ? ' <span class="' + (d > 0 ? 'up' : 'down') + '">(' + (d > 0 ? '+' : '') + d + ')</span>' : ''); }).join(' · ') || 'Aucune caractéristique.';
        if (cur) cm.innerHTML += '<br><small style="color:#a99fb8">Comparé à ce que tu portes : ' + cur.name.replace(/[<>&]/g, '') + '</small>';
        sh.appendChild(cm);
        const act = document.createElement('div'); act.className = 'act';
        const b1 = document.createElement('button'); b1.style.cssText = 'background:#ea7020;color:#fff';
        if (sel.slot) { b1.textContent = 'Retirer'; b1.onclick = () => { const s2 = load(); R().unequip(s2.hero, sel.slot); apply(s2); sel = null; draw(); if (window.arenaToast) window.arenaToast(it.name + ' retiré', '#fbbf24'); }; }
        else { b1.textContent = cur ? 'Équiper (remplace)' : 'Équiper'; b1.onclick = () => { const s2 = load(); const r = R().equip(s2.hero, it.id); if (r && r.ok) { apply(s2); sel = { slot: r.slot }; draw(); if (window.arenaToast) window.arenaToast(it.name + ' équipé', '#4ade80'); } }; }
        const b2 = document.createElement('button'); b2.style.cssText = 'background:#3b3346;color:#fff'; b2.textContent = 'Fermer la fiche'; b2.onclick = () => { sel = null; draw(); };
        act.append(b1, b2); sh.appendChild(act);
      }
    }
  }
  window.arenaInventory = open;
  // Bouton au camp
  setInterval(() => {
    const f = document.getElementById('campFight'); if (!f || document.getElementById('arInvBtn')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'arInvBtn'; b.textContent = '🎒 Inventaire'; b.onclick = open;
    b.style.cssText = 'margin-bottom:8px;width:100%;background:#2b2433;color:#fff;border:0;border-radius:14px;padding:12px;font:800 15px system-ui';
    f.parentNode.insertBefore(b, f.parentNode.firstChild);
  }, 700);
})();
