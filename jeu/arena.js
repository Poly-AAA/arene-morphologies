/* Arène : nos persos 3D, couche par couche (corps, vêtements, cheveux, arme), au format des planches du jeu.
   Pour chaque combattant, on assemble ses couches en UNE planche par animation, une seule fois :
   le moteur du jeu n'a ensuite qu'une image à dessiner par perso, comme dans le jeu d'origine. */
(function () {
  const BASE = '../sprites2d/L/', V = '?v=3';
  const FW = 128, COLS = 15, ROWDIR = [2, 3, 4, 5, 6, 7, 0, 1];
  const DRAW = ['dessous', 'jambes', 'pieds', 'torse', 'mains', 'torse2', 'robe', 'epaules', 'cheveux', 'tete', 'arme_g', 'arme'];
  const DEFAULTS = { freya: ['freya_jupe', 'freya_bas'], q_homme: ['reb_veste', 'reb_pantalon', 'reb_bottes'], monster: ['mon_casque', 'mon_epaulieres', 'mon_cape'], mecha: [] };
  const ENEMY_BODIES = ['q_homme', 'monster', 'freya', 'q_homme', 'monster', 'mecha'];
  const BASE_ANIMS = ['Idle', 'Walk', 'Run', 'TakeDamage', 'Die', 'Rolling', 'Taunt'];
  const UNARMED = /^(jab|poing|poing_g|crochet|boxe|boxe2|frappe|projection|griffe|ciseau|armada|chapa|chapa2|capoeira2|au|backflip|grand_saut|bd_|pied|pied_g|grenade|magie|magie2|magie_zone|boule_feu|teleport|invoc|blocage|garde_boxe|ginga)/;
  let META = null; const metaP = fetch('../sprites2d/layers.json' + V).then(r => r.json()).then(m => { META = m; }).catch(() => {});

  function hash(s) { let h = 7; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
  const spellAnim = id => { const sp = (window.ARENA_SPELLS || []).find(s => s.id === (id && id.id || id)); return sp ? sp.anim : null; };
  const spellWeapon = {}; (window.ARENA_SPELLS || []).forEach(s => { if (s.weapon) spellWeapon[s.anim] = s.weapon; });

  // Équipement du jeu (dossiers de calques 2D : Head…, Chest…, Legs…) → nos pièces 3D, emplacement par emplacement
  function slotOf(folder) {
    if (/^Head|Hat|Mask/i.test(folder)) return 'tete';
    if (/^Chest|Torso|Armor/i.test(folder)) return 'torse';
    if (/^Legs|Pants/i.test(folder)) return 'jambes';
    if (/^(Shoes|Feet|Boots)/i.test(folder)) return 'pieds';
    if (/^(Gloves|Hands)/i.test(folder)) return 'mains';
    if (/^(Back|Bag|Cape)/i.test(folder)) return 'dos';
    if (/^Melee/i.test(folder)) return 'melee';
    if (/^Ranged/i.test(folder)) return 'distance';
    if (/^(Shield|Offhand)/i.test(folder)) return 'bouclier';
    if (/^Hair/i.test(folder)) return 'cheveux';
    return null;
  }
  const LOOK_KEY = 'arena_tenue_v1';
  let lookCache;   // lu une fois, puis mis à jour quand on valide le mode test (pas de lecture du stockage à chaque image)
  const readLook = () => { if (lookCache === undefined) { try { lookCache = JSON.parse(localStorage.getItem(LOOK_KEY) || 'null'); } catch (e) { lookCache = null; } } return lookCache; };
  function lookFor(ent, isEnemy, raw) {
    const ov = !isEnemy ? readLook() : null;   // mode test : perso et tenue choisis à la main
    if (ov && META && META[ov.body]) {
      const m = META[ov.body], pick = {};
      for (const [s, l] of Object.entries(ov.pick || {})) if (l && m.layers.includes(l)) pick[s] = l;
      if (pick.tete && /casque/.test(pick.tete)) delete pick.cheveux;
      return { body: ov.body, pick, sig: 'T' + ov.body + ':' + Object.keys(pick).sort().map(k => k + '=' + pick[k]).join(',') };
    }
    const body = isEnemy ? ENEMY_BODIES[hash(ent.name) % ENEMY_BODIES.length] : 'freya';
    const m = META && META[body]; if (!m) return null;
    const bySlot = {}; for (const l of m.layers) { const s = m.slots[l]; if (s) (bySlot[s] = bySlot[s] || []).push(l); }
    const hairs = m.layers.filter(l => m.slots[l] === 'cheveux');
    const pick = { };
    for (const L of (raw || [])) {
      const f = L && L.folder; if (!f) continue; const s = slotOf(f); if (!s) continue;
      const h = hash(f);
      if (s === 'melee') { const w = ['arme_epee', 'arme_espadon', 'arme_hache', 'arme_marteau', 'arme_dague', 'arme_couteau', 'arme_hallebarde'].filter(x => m.layers.includes(x)); if (w.length) pick.arme = w[h % w.length]; }
      else if (s === 'distance') { const w = ['arme_pistolet', 'arme_fusil', 'arme_assaut'].filter(x => m.layers.includes(x)); if (w.length) pick.arme = w[h % w.length]; }
      else if (s === 'bouclier') { if (m.layers.includes('arme_bouclier')) pick.arme_g = 'arme_bouclier'; }
      else if (s === 'cheveux') { if (hairs.length) pick.cheveux = hairs[h % hairs.length]; }
      else {   // une panoplie du jeu = une de nos tenues (même famille pour toutes ses pièces)
        const c = (bySlot[s] || []).filter(x => !/^arme/.test(x) && (body === 'freya' || !/^(freya_|md_)/.test(x)));
        if (!c.length) continue;
        const fam = String(f).replace(/^(Head|Hat|Mask|Chest|Torso|Armor|Legs|Pants|Shoes|Feet|Boots|Gloves|Hands|Back|Bag|Cape)/i, '').replace(/\d+/g, '') || f;
        const sets = [...new Set(c.map(x => x.split('_')[0]))], want = sets[hash(fam) % sets.length];
        const inSet = c.filter(x => x.split('_')[0] === want);
        pick[s] = inSet.length ? inSet[hash(f) % inSet.length] : c[h % c.length];
      }
    }
    for (const d of DEFAULTS[body] || []) { const s = m.slots[d]; if (s && !pick[s] && m.layers.includes(d)) pick[s] = d; }
    if (!pick.cheveux && hairs.length) pick.cheveux = hairs[hash(ent.name) % hairs.length];
    if (body === 'mecha' && m.layers.includes('cyborg_katana')) pick.arme = 'cyborg_katana';
    if (pick.tete && /casque/.test(pick.tete)) delete pick.cheveux;
    return { body, pick, sig: body + ':' + Object.keys(pick).sort().map(k => k + '=' + pick[k]).join(',') };
  }
  function layersForAnim(look, anim) {
    const p = Object.assign({}, look.pick), m = META[look.body];
    if (UNARMED.test(anim)) { delete p.arme; delete p.arme_g; }
    const w = spellWeapon[anim];
    if (w) { const ww = look.body === 'mecha' ? 'cyborg_katana' : w; delete p.arme; delete p.arme_g; if (m.layers.includes(ww)) p[m.slots[ww] || 'arme'] = ww; }
    return p;
  }

  // Assemblage : une planche par animation et par combattant
  const put = (k, im) => window.__arenaSheets && window.__arenaSheets.put(k, im);
  const loadPng = url => new Promise(res => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im)); im.onerror = () => res(null); im.src = url; });
  let seq = 0; const looks = new Map(); const jobs = []; let running = false;
  // Anciens noms d'animation du jeu 2D (améliorations, IA…) → nos animations
  const ALIAS = { Attack1: 'jab', Attack2: 'crochet', Attack3: 'epee1h', Attack4: 'boxe2', Attack5: 'frappe', Attack6: 'armada', Kick: 'pied', Special1: 'magie', Slide: 'bd_footwork1', AttackRun: 'charge_epee', AttackRun2: 'charge_bouclier', Jump: 'grand_saut', Cast: 'magie', Shoot: 'pistolet_tir' };
  async function build(entry, key) {
    const m = META[entry.look.body]; const anim = m.anims.includes(key) ? key : ALIAS[key]; if (!anim || !m.anims.includes(anim)) return;
    const p = layersForAnim(entry.look, anim);
    const names = ['corps', ...DRAW.map(s => p[s]).filter(Boolean)], dos = p.dos;
    const urls = [...names, ...(dos ? [dos] : [])].map(l => BASE + entry.look.body + '/' + l + '/' + anim + '.png' + V);
    const ims = await Promise.all(urls.map(loadPng));
    const cv = document.createElement('canvas'); cv.width = FW * COLS; cv.height = FW * 8;
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    const imOf = {}; [...names, ...(dos ? [dos] : [])].forEach((l, i) => { imOf[l] = ims[i]; });
    for (let r = 0; r < 8; r++) {
      const dir = (12 - ROWDIR[r]) % 8, d = dir >= 5 ? 8 - dir : dir, back = d >= 3;
      const order = dos ? (back ? [...names, dos] : [dos, ...names]) : names;
      for (const l of order) { const im = imOf[l]; if (im) g.drawImage(im, 0, r * FW, FW * COLS, FW, 0, r * FW, FW * COLS, FW); }
    }
    put(entry.folder + '/' + key, cv);
  }
  async function pump() {
    if (running) return; running = true;
    while (jobs.length) { const [entry, anim] = jobs.shift(); try { await build(entry, anim); } catch (e) {} await new Promise(r => setTimeout(r, 0)); }
    running = false;
  }
  function animsFor(ent, isEnemy) {
    const out = BASE_ANIMS.slice(0, 4);
    const G = window.__careerBridge && window.__careerBridge.G;
    const ids = !isEnemy && G && G.rogueliteBar ? G.rogueliteBar.map(s => s.spellId) : (ent.spells || []);
    for (const id of ids) { const a = spellAnim(id); if (a && !out.includes(a)) out.push(a); }
    for (const a of BASE_ANIMS.slice(4)) out.push(a);
    return out;
  }
  window.arenaLayers = function (ent, isEnemy, raw) {
    if (!META) return [{ folder: 'M0', tint: null, alpha: 1 }];
    const look = lookFor(ent, isEnemy, (ent.gearLayers && ent.gearLayers.length) ? ent.gearLayers : raw);
    if (!look) return [{ folder: 'M0', tint: null, alpha: 1 }];
    let entry = ent._arena;
    if (!entry || entry.look.sig !== look.sig) {
      entry = looks.get(look.sig);
      if (!entry) { entry = { look, folder: 'M' + (++seq), anims: new Set() }; looks.set(look.sig, entry); byFolder.set(entry.folder, entry); }
      ent._arena = entry;
    }
    for (const a of animsFor(ent, isEnemy)) if (!entry.anims.has(a)) { entry.anims.add(a); jobs.push([entry, a]); }
    pump();
    return [{ folder: entry.folder, tint: null, alpha: 1 }];
  };
  const byFolder = new Map();
  window.arenaNeed = function (folder, anim) {
    const entry = byFolder.get(folder); if (!entry || entry.anims.has(anim)) return;
    entry.anims.add(anim); jobs.unshift([entry, anim]); pump();
  };
  window.arenaAnims = [];
  metaP.then(() => { try { Object.assign(window.ANIM_CALIBRATION || {}, window.ARENA_CAL || {}); } catch (e) {} });
  try { if (window.ANIM_CALIBRATION) Object.assign(window.ANIM_CALIBRATION, window.ARENA_CAL || {}); } catch (e) {}

  // Choix des sorts emportés en combat (6 au maximum), gardé sur le téléphone
  const KEY = 'arena_sorts_v1';
  const readPick = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  window.arenaPickedSpells = function () {
    const ids = readPick() || ['punch', 'coup_de_pied', 'roulade', 'ar_armada', 'ar_pistolet', 'ar_boule_feu'];
    const all = window.ARENA_SPELLS || [];
    return ids.map(id => all.find(s => s.id === id)).filter(Boolean).map(s => JSON.parse(JSON.stringify(s)));
  };
  function openPicker() {
    const all = window.ARENA_SPELLS || [], groups = window.ARENA_GROUPS || [];
    let sel = (readPick() || window.arenaPickedSpells().map(s => s.id)).slice(0, 6);
    const ov = document.createElement('div'); ov.id = 'arenaPicker';
    ov.innerHTML = '<style>#arenaPicker{position:fixed;inset:0;z-index:9999;background:#f6f1e8;display:flex;flex-direction:column;font:600 14px system-ui;color:#1d1b19}'
      + '#arenaPicker header{flex:none;padding:14px 16px 10px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #e3dccf}#arenaPicker header b{flex:1;font-size:17px}'
      + '#arenaPicker .sel{flex:none;display:flex;gap:6px;flex-wrap:wrap;padding:8px 16px;min-height:40px;border-bottom:1px solid #e3dccf}#arenaPicker .sel span{background:#ea7020;color:#fff;border-radius:999px;padding:4px 10px;font-size:12px}'
      + '#arenaPicker .list{flex:1;overflow-y:auto;padding:0 16px 24px;-webkit-overflow-scrolling:touch}#arenaPicker h4{margin:16px 0 6px;font-size:12px;color:#8a8070;text-transform:uppercase;letter-spacing:.04em}'
      + '#arenaPicker .row{display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;background:#fff;margin-bottom:6px;border:2px solid transparent}#arenaPicker .row.on{border-color:#ea7020;background:#fff4ea}'
      + '#arenaPicker .row i{font-style:normal;font-size:22px;width:30px;text-align:center}#arenaPicker .row div{flex:1}#arenaPicker .row small{display:block;color:#8a8070;font-weight:500;font-size:12px}'
      + '#arenaPicker button.ok{border:0;background:#ea7020;color:#fff;font:700 15px system-ui;border-radius:12px;padding:10px 16px}'
      + '#arenaPicker .tabs{flex:none;display:flex;gap:6px;padding:8px 16px}#arenaPicker .tabs button{flex:1;border:0;border-radius:10px;padding:9px;font:700 13px system-ui;background:#e9e2d6;color:#1d1b19}#arenaPicker .tabs button.on{background:#2b2a28;color:#fff}'
      + '#arenaPicker .prev{flex:none;display:flex;justify-content:center;padding:4px 0;background:#2a2433}#arenaPicker .prev canvas{image-rendering:pixelated;width:192px;height:192px}'
      + '#arenaPicker .chips{display:flex;flex-wrap:wrap;gap:6px}#arenaPicker .chips span{background:#fff;border:2px solid #e3dccf;border-radius:999px;padding:6px 10px;font-size:13px}#arenaPicker .chips span.on{border-color:#ea7020;background:#fff4ea}</style>'
      + '<header><b>Mode test</b><button class="ok">OK</button></header><div class="tabs"><button data-t="sorts" class="on">Sorts</button><button data-t="tenue">Perso et tenue</button></div><div class="prev" hidden><canvas width="128" height="128"></canvas></div><div class="sel"></div><div class="list"></div>';
    document.body.appendChild(ov);
    const list = ov.querySelector('.list'), selBox = ov.querySelector('.sel');
    const icon = s => (window.arenaSpellIcon ? window.arenaSpellIcon(s.name, '✦') : '✦');
    function draw() {
      selBox.innerHTML = sel.length ? '' : '<small style="color:#8a8070">Touche jusqu’à 6 sorts</small>';
      sel.forEach(id => { const s = all.find(x => x.id === id); if (s) { const e = document.createElement('span'); e.textContent = s.name; selBox.appendChild(e); } });
      list.innerHTML = '';
      for (const [title, ids] of groups) {
        const h = document.createElement('h4'); h.textContent = title; list.appendChild(h);
        for (const id of ids) { const s = all.find(x => x.id === id); if (!s) continue;
          const row = document.createElement('div'); row.className = 'row' + (sel.includes(id) ? ' on' : '');
          const ic = document.createElement('i'); ic.textContent = icon(s);
          const tx = document.createElement('div'); tx.textContent = s.name;
          const sm = document.createElement('small'); sm.textContent = s.cost + ' PA · portée ' + (s.range || 'soi') + (s.dmg && s.dmg[1] ? ' · ' + s.dmg[0] + '-' + s.dmg[1] + ' dégâts' + (s.hits > 1 ? ' ×' + s.hits : '') : '') + (s.aoe ? ' · zone' : '') + (s.weapon ? ' · arme en main' : '');
          tx.appendChild(sm); row.append(ic, tx);
          row.onclick = () => { const i = sel.indexOf(id); if (i >= 0) sel.splice(i, 1); else if (sel.length < 6) sel.push(id); draw(); };
          list.appendChild(row); } }
    }
    // Onglet « Perso et tenue » : corps, puis une pièce par emplacement, avec l'aperçu du perso
    const BODY_NAMES = { freya: 'Freya', q_homme: 'Quaternius homme', monster: 'Monstre', mecha: 'Mécha' };
    const SLOT_NAMES = { cheveux: 'Cheveux', tete: 'Tête', torse: 'Haut', torse2: 'Plastron', robe: 'Robe', dessous: 'Dessous', epaules: 'Épaules', mains: 'Mains', dos: 'Dos', jambes: 'Bas', pieds: 'Pieds', arme: 'Arme', arme_g: 'Main gauche' };
    const pretty = l => l.replace(/^(sw|reb|cyber|med|mon|bloc|free|md|freya|arme|cheveux|cyborg)_/, (m, p) => ({ sw: 'Streetwear ', reb: 'Rebelle ', cyber: 'Cyber ', med: 'Médiéval ', mon: 'Monstre ', bloc: 'Bloc ', free: 'Free ', md: '', freya: 'Freya ', arme: '', cheveux: 'Coupe ', cyborg: 'Cyborg ' }[p] || '')).replace(/_/g, ' ');
    let look = readLook() || { body: 'freya', pick: {} }, tab = 'sorts', touched = false;
    const prevBox = ov.querySelector('.prev'), pcv = prevBox.querySelector('canvas'), pg = pcv.getContext('2d'); pg.imageSmoothingEnabled = false;
    let prevTok = 0;
    async function preview() {
      const m = META && META[look.body]; if (!m) return; const tok = ++prevTok;
      const order = ['corps', ...DRAW.map(sl => look.pick[sl]).filter(l => l && m.layers.includes(l))];
      const ims = await Promise.all(order.map(l => loadPng(BASE + look.body + '/' + l + '/Idle.png' + V)));
      if (tok !== prevTok) return; pg.clearRect(0, 0, 128, 128);
      const back = look.pick.dos && m.layers.includes(look.pick.dos) ? await loadPng(BASE + look.body + '/' + look.pick.dos + '/Idle.png' + V) : null;
      if (back) pg.drawImage(back, 24, FW + 14, 80, 80, 0, 0, FW, FW);
      for (const im of ims) if (im) pg.drawImage(im, 24, FW + 14, 80, 80, 0, 0, FW, FW);   // ligne 2 : de face, cadré sur le perso
    }
    function drawTenue() {
      selBox.innerHTML = ''; list.innerHTML = ''; const m = META && META[look.body];
      const chips = (title, items, isOn, onPick) => { const h = document.createElement('h4'); h.textContent = title; list.appendChild(h);
        const box = document.createElement('div'); box.className = 'chips';
        for (const [val, label] of items) { const c = document.createElement('span'); c.textContent = label; if (isOn(val)) c.className = 'on'; c.onclick = () => { touched = true; onPick(val); drawTenue(); preview(); }; box.appendChild(c); }
        list.appendChild(box); };
      chips('Perso', Object.keys(BODY_NAMES).filter(b => META && META[b]).map(b => [b, BODY_NAMES[b]]), v => v === look.body, v => { look = { body: v, pick: {} }; });
      if (!m) return;
      const bySlot = {}; for (const l of m.layers) { const sl = m.slots[l]; if (sl) (bySlot[sl] = bySlot[sl] || []).push(l); }
      for (const sl of Object.keys(SLOT_NAMES)) { const opts = bySlot[sl]; if (!opts) continue;
        chips(SLOT_NAMES[sl], [['', 'Aucun'], ...opts.map(l => [l, pretty(l)])], v => (look.pick[sl] || '') === v, v => { if (v) look.pick[sl] = v; else delete look.pick[sl]; }); }
      const h = document.createElement('h4'); h.textContent = 'Revenir à l’équipement du jeu'; list.appendChild(h);
      const r = document.createElement('div'); r.className = 'chips'; const c = document.createElement('span'); c.textContent = 'Utiliser l’équipement porté en jeu'; c.onclick = () => { look = null; lookCache = null; try { localStorage.removeItem(LOOK_KEY); } catch (e) {} ov.remove(); }; r.appendChild(c); list.appendChild(r);
    }
    ov.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; ov.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); prevBox.hidden = tab !== 'tenue'; if (tab === 'tenue') { drawTenue(); preview(); } else draw(); });
    draw();
    ov.querySelector('.ok').onclick = () => { try { localStorage.setItem(KEY, JSON.stringify(sel)); if (touched && look) { localStorage.setItem(LOOK_KEY, JSON.stringify(look)); lookCache = look; } } catch (e) {} ov.remove(); };
  }
  window.arenaOpenPicker = openPicker;
  // Bouton « Mes sorts » dans le camp, à côté de « Lancer le prochain combat »
  setInterval(() => {   // en combat aussi : petit bouton rond (les changements comptent dès le combat suivant)
    if (!document.getElementById('arenaPickFab') && document.body) {
      const fb = document.createElement('button'); fb.id = 'arenaPickFab'; fb.type = 'button'; fb.textContent = '🧪'; fb.title = 'Mode test';
      fb.style.cssText = 'position:fixed;right:14px;bottom:250px;z-index:60;width:46px;height:46px;border-radius:50%;border:0;background:#2b2a28;color:#fff;font-size:22px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
      fb.onclick = openPicker; document.body.appendChild(fb);
    }
    const f = document.getElementById('campFight');
    if (f && !document.getElementById('arenaPickBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'arenaPickBtn'; b.textContent = '🧪 Mode test : sorts, perso, tenue';
      b.style.cssText = 'margin-bottom:8px;width:100%;background:#2b2a28;color:#fff;border:0;border-radius:14px;padding:12px;font:700 15px system-ui';
      b.onclick = openPicker; f.parentNode.insertBefore(b, f);
    }
  }, 500);
})();
/* Améliorations de nos sorts : l'arbre d'évolution du jeu (2 paliers, 3 choix), avec nos animations.
   Chaque palier peut passer à une animation plus forte de la même famille (jab → crochet → enchaînement…). */
(function () {
  const FAM = [['jab', 'poing', 'crochet', 'boxe', 'boxe2', 'frappe'], ['pied', 'pied_g', 'ciseau', 'armada', 'chapa', 'chapa2', 'capoeira2'],
    ['bd_swipes', 'bd_flair', 'bd_1990', 'bd_final'], ['epee1h', 'sabre', 'combo_epee', 'epee2h', 'epee_lourde', 'tranche'],
    ['pistolet_tir', 'fusil_tir', 'assaut_tir'], ['magie', 'magie2', 'magie_zone', 'boule_feu'], ['bouclier', 'charge_bouclier'], ['hallebarde', 'lance'], ['griffe', 'projection']];
  const add = (f, n) => st => { st.evo = st.evo || {}; st.evo[f] = (st.evo[f] || 0) + n; };
  function next(anim, k) { const f = FAM.find(x => x.includes(anim)); if (!f) return anim; return f[Math.min(f.length - 1, f.indexOf(anim) + k)]; }
  function install() {
    const FB = window.FantasyBridge; if (!FB || !FB.EVO_TREE) return false;
    for (const s of window.ARENA_SPELLS || []) {
      if (!s.dmg || !s.dmg[1]) continue;
      const a1 = next(s.anim, 1), a2 = next(s.anim, 2);
      FB.EVO_TREE[s.id] = {
        1: [{ name: 'Puissant', d: '+4 dégâts.', anim: s.anim, fx: null, apply: add('dmg', 4) },
            { name: 'Rapide', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) },
            s.range >= 2 ? { name: 'Longue portée', d: '+1 portée.', anim: s.anim, fx: null, apply: add('range', 1) }
                         : { name: 'Percutant', d: 'Repousse +1.', anim: a1, fx: null, apply: add('push', 1) }],
        2: [{ name: 'Double frappe', d: 'Frappe 2 fois.', anim: a1, fx: null, apply: add('hits', 1) },
            { name: 'Perforant', d: 'Ignore 50 % des résistances.', anim: s.anim, fx: null, apply: add('pierce', 0.5) },
            { name: 'Finisseur', d: '+7 dégâts, animation plus forte.', anim: a2, fx: null, apply: add('dmg', 7) }],
      };
    }
    return true;
  }
  if (!install()) { const t = setInterval(() => { if (install()) clearInterval(t); }, 300); }
})();
