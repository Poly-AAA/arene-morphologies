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
  const MY_BODY = (() => { try { return localStorage.getItem('arena_body_v1') || 'freya'; } catch (e) { return 'freya'; } })();   // perso choisi au tirage
  let lookCache;   // lu une fois, puis mis à jour quand on valide le mode test (pas de lecture du stockage à chaque image)
  const readLook = () => { if (lookCache === undefined) { try { lookCache = JSON.parse(localStorage.getItem(LOOK_KEY) || 'null'); } catch (e) { lookCache = null; } } return lookCache; };
  // Une pièce du jeu 2D (son dossier de calques) → notre pièce 3D. Chaque panoplie du jeu = une de nos tenues.
  const SET_OF = { kintsugi: 'reb', feminine: 'freya', bandelettes: 'med', vannier: 'free', bastion: 'bloc', sylve: 'med', astre: 'cyber', aube: 'sw', sauge: 'free', onyx: 'cyber', lagon: 'sw', fuchsia: 'sw', encre: 'mon', meraki: 'cyber' };
  const WEAPON_OF = { melee26: 'arme_hallebarde', melee27: 'arme_hallebarde', melee28: 'arme_marteau', melee29: 'arme_dague', melee30: 'arme_epee', meleekintsugi: 'arme_epee' };
  function pieceFor(m, body, f, ent) {
    const s = slotOf(f); if (!s) return null; const h = hash(f), low = String(f).toLowerCase();
    if (s === 'melee') { if (WEAPON_OF[low] && m.layers.includes(WEAPON_OF[low])) return ['arme', WEAPON_OF[low]]; const w = ['arme_epee', 'arme_espadon', 'arme_hache', 'arme_marteau', 'arme_dague', 'arme_couteau', 'arme_hallebarde'].filter(x => m.layers.includes(x)); return w.length ? ['arme', w[h % w.length]] : null; }
    if (s === 'distance') { const w = ['arme_pistolet', 'arme_fusil', 'arme_assaut'].filter(x => m.layers.includes(x)); return w.length ? ['arme', w[h % w.length]] : null; }
    if (s === 'bouclier') return m.layers.includes('arme_bouclier') ? ['arme_g', 'arme_bouclier'] : null;
    const hairs = m.layers.filter(l => m.slots[l] === 'cheveux');
    if (s === 'cheveux') return hairs.length ? ['cheveux', hairs[h % hairs.length]] : null;
    const c = m.layers.filter(x => m.slots[x] === s && !/^arme/.test(x) && (body === 'freya' || !/^(freya_|md_)/.test(x)));
    if (!c.length) return null;
    const fam = low.replace(/^(head|hat|mask|chest|torso|armor|legs|pants|shoes|feet|boots|gloves|hands|back|bag|cape)/, '').replace(/\d+/g, '');
    const sets = [...new Set(c.map(x => x.split('_')[0]))];
    const want = SET_OF[fam] && sets.includes(SET_OF[fam]) ? SET_OF[fam] : sets[hash(fam || f) % sets.length];
    const inSet = c.filter(x => x.split('_')[0] === want);
    return [s, inSet.length ? inSet[h % inSet.length] : c[h % c.length]];
  }
  window.arenaPlayerLook = function () { const G = window.__careerBridge && window.__careerBridge.G; const p = (G && G.player) || {}; const l = lookFor(p, false, p.gearLayers || p.layers); if (!l) return null; const DR = ['dessous', 'jambes', 'pieds', 'torse', 'mains', 'torse2', 'robe', 'epaules', 'cheveux', 'tete']; return { body: l.body, pieces: DR.map(s => l.pick[s]).filter(Boolean) }; };
  // Look du perso d'après son équipement actuel (hors combat) : pour l'inventaire
  window.arenaHeroLook = function (hero) {
    try { const u = window.Roguelite.unitsFromEncounter(hero, { size: 1, mode: '1v1', allies: [], foes: [], levelSum: hero.level }); const f = u.allies[0];
      const l = lookFor({}, false, f.gearLayers || f.layers); if (!l) return null; const DR = ['dessous', 'jambes', 'pieds', 'torse', 'mains', 'torse2', 'robe', 'epaules', 'cheveux', 'tete', 'arme', 'arme_g'];
      return { body: l.body, pieces: DR.map(k => l.pick[k]).filter(Boolean) }; } catch (e) { return window.arenaPlayerLook ? window.arenaPlayerLook() : null; }
  };
  window.arenaPieceFor = function (folder, body) { const m = META && META[body || 'freya']; return m ? pieceFor(m, body || 'freya', folder) : null; };
  function lookFor(ent, isEnemy, raw) {
    const ov = !isEnemy && !ent.arenaBody ? readLook() : null;   // mode test : perso et tenue choisis à la main (pas pour les invocations)
    if (ov && META && META[ov.body]) {
      const m = META[ov.body], pick = {};
      for (const [s, l] of Object.entries(ov.pick || {})) if (l && m.layers.includes(l)) pick[s] = l;
      if (pick.tete && /casque/.test(pick.tete)) delete pick.cheveux;
      return { body: ov.body, pick, sig: 'T' + ov.body + ':' + Object.keys(pick).sort().map(k => k + '=' + pick[k]).join(',') };
    }
    const body = ent.arenaBody || (isEnemy ? ENEMY_BODIES[hash(ent.name) % ENEMY_BODIES.length] : MY_BODY);
    const m = META && META[body]; if (!m) return null;
    const bySlot = {}; for (const l of m.layers) { const s = m.slots[l]; if (s) (bySlot[s] = bySlot[s] || []).push(l); }
    const hairs = m.layers.filter(l => m.slots[l] === 'cheveux');
    const pick = { };
    for (const L of (raw || [])) {
      const f = L && L.folder; if (!f) continue; const r = pieceFor(m, body, f, ent); if (r) pick[r[0]] = r[1];
    }
    for (const d of DEFAULTS[body] || []) { const s = m.slots[d]; if (s && !pick[s] && m.layers.includes(d)) pick[s] = d; }
    if (!pick.cheveux && hairs.length) pick.cheveux = hairs[hash(ent.name) % hairs.length];
    if (body === 'mecha' && m.layers.includes('cyborg_katana')) pick.arme = 'cyborg_katana';
    if (pick.tete && /casque/.test(pick.tete)) delete pick.cheveux;
    return { body, pick, sig: body + ':' + Object.keys(pick).sort().map(k => k + '=' + pick[k]).join(',') };
  }
  const WS2 = () => window.ARENA_WEAPON_SPELLS || {};
  function layersForAnim(look, anim) {
    const p = Object.assign({}, look.pick), m = META[look.body];
    if (UNARMED.test(anim)) { delete p.arme; delete p.arme_g; }
    const w = spellWeapon[anim];
    const fromWeapon = Object.entries(WS2()).some(([wp, ids]) => (look.pick.arme === wp || look.pick.arme_g === wp) && ids.some(id => ((window.ARENA_SPELLS || []).find(x => x.id === id) || {}).anim === anim));
    if (w && !fromWeapon) { const ww = look.body === 'mecha' ? 'cyborg_katana' : w; delete p.arme; delete p.arme_g; if (m.layers.includes(ww)) p[m.slots[ww] || 'arme'] = ww; }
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
  // Sorts d'arme : donnés par l'arme équipée (1 par main, 2 pour une arme à deux mains) ; jamais choisis à la main
  const WS = window.ARENA_WEAPON_SPELLS || {};
  const WEAPON_IDS = new Set(Object.values(WS).flat());
  const clone = id => { const s = (window.ARENA_SPELLS || []).find(x => x.id === id); return s ? JSON.parse(JSON.stringify(s)) : null; };
  function weaponSpellIds(look) {
    if (!look) return [];
    const out = []; for (const sl of ['arme', 'arme_g']) for (const id of (WS[look.pick[sl]] || [])) if (!out.includes(id)) out.push(id);
    return out;
  }
  window.arenaWeaponSpellsFor = (ent, isEnemy, raw) => weaponSpellIds(lookFor(ent || {}, !!isEnemy, raw));
  const testAll = () => { try { return localStorage.getItem('arena_testall') === '1'; } catch (e) { return false; } };
  const MAXP = 4;
  // 4 sorts de départ : les 2 meilleures attaques, 1 soutien, la roulade (ou un déplacement)
  window.arenaDefault4 = function (list) {
    const A = window.ARENA_SPELLS || [], get = id => A.find(x => x.id === id) || {};
    const atk = list.filter(id => { const s = get(id); return s.dmg && s.dmg[1] && !['punch', 'coup_de_pied'].includes(id); });
    const sup = list.filter(id => ['heal', 'shield', 'buff'].includes(get(id).role) || ['heal', 'shield'].includes(get(id).type));
    const mob = list.filter(id => id === 'roulade' || get(id).role === 'mobility');
    const out = [...atk.slice(0, 2), ...sup.slice(0, 1), ...(mob.includes('roulade') ? ['roulade'] : mob.slice(0, 1))];
    for (const id of list) if (out.length < MAXP && !out.includes(id)) out.push(id);
    return [...new Set(out)].slice(0, MAXP);
  };
  window.arenaPickedSpells = function (ent, raw) {
    const w = weaponSpellIds(lookFor(ent || {}, false, raw));
    const own = testAll() ? null : new Set(window.arenaOwnedSpells ? window.arenaOwnedSpells() : []);
    let ids = (readPick() || (own && own.size ? window.arenaDefault4([...own]) : ['punch', 'roulade', 'ar_armada', 'ar_boule_feu'])).filter(id => !WEAPON_IDS.has(id) && (!own || own.has(id)));
    if (ids.length > MAXP) ids = window.arenaDefault4(ids);   // 4 sorts choisis maximum (+ ceux de l'arme)
    const list = [...new Set([...w, ...ids])];
    // 10 maximum : si ça déborde (arme à deux mains = 3 sorts), on retire d'abord des attaques, jamais les soutiens ni la base
    const SUP = new Set((window.ARENA_SPELLS || []).filter(s => ['heal', 'shield', 'buff'].includes(s.role)).map(s => s.id));
    for (let i = list.length - 1; list.length > 10 && i >= 0; i--) if (!w.includes(list[i]) && !SUP.has(list[i]) && !['punch', 'coup_de_pied', 'roulade'].includes(list[i])) list.splice(i, 1);
    return list.slice(0, 10).map(clone).filter(Boolean);
  };
  window.arenaFoeSpells = function (f, raw, spells) {
    const keep = (spells || []).filter(s => { const id = s && (s.id || s); return id && !WEAPON_IDS.has(id); });
    const w = weaponSpellIds(lookFor(f, true, raw)).map(clone).filter(Boolean);
    return [...w, ...keep];
  };
  function openPicker() {
    const all = window.ARENA_SPELLS || [], groups = window.ARENA_GROUPS || [];
    let sel = (readPick() || ['punch', 'roulade', 'ar_armada', 'ar_boule_feu']).filter(id => !WEAPON_IDS.has(id)); if (sel.length > MAXP) sel = window.arenaDefault4(sel);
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
      + '<header><b>Mode test</b><button class="tir" style="border:0;background:#2b2a28;color:#fff;font:700 13px system-ui;border-radius:12px;padding:10px 12px">🎲 Nouveau perso</button><button class="ok">OK</button></header><div class="tabs"><button data-t="sorts" class="on">Sorts</button><button data-t="tenue">Perso et tenue</button></div><div class="prev" hidden><canvas width="128" height="128"></canvas></div><div class="sel"></div><div class="list"></div>';
    document.body.appendChild(ov);
    const list = ov.querySelector('.list'), selBox = ov.querySelector('.sel');
    const icon = s => (window.arenaSpellIcon ? window.arenaSpellIcon(s.name, '✦') : '✦');
    function draw() {
      selBox.innerHTML = sel.length ? '' : '<small style="color:#8a8070">Touche jusqu’à 4 sorts (+ ceux de ton arme)</small>';
      sel.forEach(id => { const s = all.find(x => x.id === id); if (s) { const e = document.createElement('span'); e.textContent = s.name; selBox.appendChild(e); } });
      list.innerHTML = '';
      { const G0 = window.__careerBridge && window.__careerBridge.G; const w = G0 ? weaponSpellIds(lookFor(G0.player, false, G0.player.gearLayers)) : [];
        const h = document.createElement('h4'); h.textContent = 'Sorts de ton arme (automatiques)'; list.appendChild(h);
        const n = document.createElement('div'); n.className = 'row'; n.style.opacity = '.75';
        const tx = document.createElement('div'); tx.textContent = w.length ? w.map(id => (clone(id) || {}).name).join(' · ') : 'Aucune arme équipée';
        const sm = document.createElement('small'); sm.textContent = 'Ils viennent de l’arme portée : 1 sort par main, 2 pour une arme à deux mains. Change d’arme dans « Perso et tenue » ou dans l’équipement.';
        tx.appendChild(sm); n.appendChild(tx); list.appendChild(n); }
      { const h = document.createElement('h4'); h.textContent = 'Sorts appris'; list.appendChild(h);
        const r = document.createElement('div'); r.className = 'row' + (testAll() ? ' on' : ''); const tx = document.createElement('div');
        tx.textContent = testAll() ? 'Test : tous les sorts sont débloqués' : 'Seulement les sorts appris (1 nouveau sort par niveau)';
        const sm = document.createElement('small'); sm.textContent = 'Touche pour ' + (testAll() ? 'revenir aux sorts appris' : 'tout débloquer, pour tester'); tx.appendChild(sm); r.appendChild(tx);
        r.onclick = () => { try { localStorage.setItem('arena_testall', testAll() ? '0' : '1'); } catch (e) {} draw(); }; list.appendChild(r); }
      { const h = document.createElement('h4'); h.textContent = 'Combos d’éléments'; list.appendChild(h);
        const r = document.createElement('div'); r.className = 'row'; const tx = document.createElement('div');
        tx.textContent = 'Huile + feu = EMBRASEMENT · Eau + éclair = ARC CONDUCTEUR · Feu puis éclair sur la même cible = PLASMA · Éclair sur du feu = TEMPÊTE DE FEU';
        const sm = document.createElement('small'); sm.textContent = 'Huile au sol, sort de zone (eau), boule de feu, éclair'; tx.appendChild(sm); r.appendChild(tx); list.appendChild(r); }
      const own = testAll() ? null : new Set(window.arenaOwnedSpells ? window.arenaOwnedSpells() : []);
      for (const [title, ids] of groups) {
        const vis = ids.filter(id => !own || own.has(id)); if (!vis.length) continue;
        const h = document.createElement('h4'); h.textContent = title; list.appendChild(h);
        for (const id of vis) { const s = all.find(x => x.id === id); if (!s) continue;
          const row = document.createElement('div'); row.className = 'row' + (sel.includes(id) ? ' on' : '');
          const ic = document.createElement('i'); ic.textContent = icon(s);
          const tx = document.createElement('div'); tx.textContent = s.name;
          const sm = document.createElement('small'); sm.textContent = (window.arenaSpellCost ? window.arenaSpellCost(s.id) || s.cost : s.cost) + ' PA · portée ' + (s.range || 'soi') + (s.dmg && s.dmg[1] ? ' · ' + s.dmg[0] + '-' + s.dmg[1] + ' dégâts' + (s.hits > 1 ? ' ×' + s.hits : '') : '') + (s.aoe ? ' · zone' : '') + (s.weapon ? ' · arme en main' : '') + (window.arenaSpellLevel ? (l => ' · niv. ' + l.lv + ' (XP ' + l.xp + '/' + l.next + ')')(window.arenaSpellLevel(s.id)) : '');
          tx.appendChild(sm); row.append(ic, tx);
          row.onclick = () => { const i = sel.indexOf(id); if (i >= 0) sel.splice(i, 1); else if (sel.length < MAXP) sel.push(id); else if (window.arenaToast) window.arenaToast('4 sorts maximum : retire-en un d’abord', '#fca5a5'); draw(); };
          list.appendChild(row); } }
    }
    // Onglet « Perso et tenue » : corps, puis une pièce par emplacement, avec l'aperçu du perso
    const BODY_NAMES = { freya: 'Freya', q_homme: 'Quaternius homme', monster: 'Monstre', mecha: 'Mécha' };
    const SLOT_NAMES = { cheveux: 'Cheveux', tete: 'Tête', torse: 'Haut', torse2: 'Plastron', robe: 'Robe', dessous: 'Dessous', epaules: 'Épaules', mains: 'Mains', dos: 'Dos', jambes: 'Bas', pieds: 'Pieds', arme: 'Arme', arme_g: 'Main gauche' };
    const pretty = l => l.replace(/^(sw|reb|cyber|med|mon|bloc|free|md|freya|arme|cheveux|cyborg)_/, (m, p) => ({ sw: 'Streetwear ', reb: 'Rebelle ', cyber: 'Cyber ', med: 'Médiéval ', mon: 'Monstre ', bloc: 'Bloc ', free: 'Free ', md: '', freya: 'Freya ', arme: '', cheveux: 'Coupe ', cyborg: 'Cyborg ' }[p] || '')).replace(/_/g, ' ');
    // sans tenue choisie : on part de ce que porte le perso maintenant (changer l'arme ne le déshabille plus)
    const G0 = window.__careerBridge && window.__careerBridge.G, cur = G0 && G0.player && G0.player._arena && G0.player._arena.look;
    let look = readLook() || (cur ? { body: cur.body, pick: Object.assign({}, cur.pick) } : { body: MY_BODY, pick: {} }), tab = 'sorts', touched = false;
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
    ov.querySelector('.tir').onclick = () => { ov.remove(); if (window.arenaTirage) window.arenaTirage(true); };
    ov.querySelector('.ok').onclick = () => { try { localStorage.setItem(KEY, JSON.stringify(sel)); if (touched && look) { localStorage.setItem(LOOK_KEY, JSON.stringify(look)); lookCache = look; } } catch (e) {} ov.remove(); const G1 = window.__careerBridge && window.__careerBridge.G; if (G1 && G1.turn && G1.turn !== 'over' && !document.getElementById('campFight') && window.arenaToast) window.arenaToast('Sorts, perso et tenue : appliqués au prochain combat', '#fbbf24'); };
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
      // Grand choix d'améliorations : chaque sort tire 3 options par palier dans une réserve (toujours les mêmes pour ce sort)
      const canFast = (s.cost | 0) > (s.minCost | 0 || 1);
      const T1 = [{ name: 'Puissant', d: '+4 dégâts.', anim: s.anim, fx: null, apply: add('dmg', 4) },
        canFast && { name: 'Rapide', d: '-1 PA (jamais sous ' + (s.minCost || 1) + ' PA).', anim: s.anim, fx: null, apply: add('cost', -1) },
        s.range >= 2 ? { name: 'Longue portée', d: '+1 portée.', anim: s.anim, fx: null, apply: add('range', 1) } : { name: 'Percutant', d: 'Repousse +1.', anim: a1, fx: null, apply: add('push', 1) },
        { name: 'Précis', d: '+8 % de coups critiques.', anim: s.anim, fx: null, apply: add('crit', 0.08) },
        { name: 'Vampire', d: 'Rend 25 % des dégâts en PV, −2 dégâts.', anim: s.anim, fx: null, apply: st => { add('lifesteal', 0.25)(st); add('dmg', -2)(st); } },
        { name: 'Entrave', d: 'La cible perd 1 PM à son prochain tour.', anim: s.anim, fx: null, apply: add('slow', 1) }].filter(Boolean);
      const T2 = [{ name: s.prec ? 'Double tir' : 'Double frappe', d: (s.prec ? 'Tire' : 'Frappe') + ' 2 fois (animation jouée 2 fois), −3 dégâts par coup.', anim: a1, fx: null, apply: st => { add('hits', 1)(st); add('dmg', -3)(st); } },
        { name: 'Perforant', d: 'Ignore 50 % des résistances.', anim: s.anim, fx: null, apply: add('pierce', 0.5) },
        { name: 'Finisseur', d: '+7 dégâts, animation plus forte.', anim: a2, fx: null, apply: add('dmg', 7) },
        { name: 'Brûlant', d: 'Brûle la cible : 4 dégâts pendant 2 tours.', anim: s.anim, fx: null, apply: add('burn', 4) },
        { name: 'Étourdissant', d: '25 % de chances que la cible passe son tour.', anim: a1, fx: null, apply: add('stun', 0.25) },
        canFast && { name: 'Fluide', d: '-1 PA (jamais sous ' + (s.minCost || 1) + ' PA).', anim: s.anim, fx: null, apply: add('cost', -1) }].filter(Boolean);
      const T3 = [{ name: s.prec ? 'Triple tir' : 'Triple frappe', d: '+1 coup de plus (animation rejouée), −2 dégâts par coup.', anim: a2, fx: null, apply: st => { add('hits', 1)(st); add('dmg', -2)(st); } },
        s.prec ? { name: 'Rafale ×4', d: '+2 coups (4 tirs en tout), −4 dégâts par coup.', anim: s.anim, fx: null, apply: st => { add('hits', 2)(st); add('dmg', -4)(st); } }
               : { name: 'Enchaînement', d: '+1 coup, la dernière frappe repousse.', anim: a2, fx: null, apply: st => { add('hits', 1)(st); add('push', 1)(st); add('dmg', -3)(st); } },
        { name: 'Ultime', d: '+9 dégâts, animation la plus forte.', anim: next(s.anim, 3), fx: null, apply: add('dmg', 9) },
        { name: 'Assassin', d: '+15 % de coups critiques.', anim: s.anim, fx: null, apply: add('crit', 0.15) },
        { name: 'Glacial', d: 'La cible perd 2 PM à son prochain tour.', anim: s.anim, fx: null, apply: add('slow', 2) },
        { name: 'Sangsue', d: 'Rend 40 % des dégâts en PV.', anim: s.anim, fx: null, apply: add('lifesteal', 0.4) }];
      let hh = 0; for (const ch of s.id) hh = (hh * 33 + ch.charCodeAt(0)) >>> 0;
      const pick3 = (pool, k) => { const p = pool.slice(), out = []; let x = (hh + k * 7919) >>> 0; while (out.length < 3 && p.length) { x = Math.imul(x ^ (x >>> 15), 2246822507) >>> 0; x = Math.imul(x ^ (x >>> 13), 3266489909) >>> 0; x = (x ^ (x >>> 16)) >>> 0; out.push(p.splice(x % p.length, 1)[0]); } return out; };
      FB.EVO_TREE[s.id] = { 1: pick3(T1, 1), 2: pick3(T2, 2), 3: pick3(T3, 3) };
    }
    // Sorts sans dégâts (roulade, déplacements, soins, boucliers, buffs) : améliorations qui gardent LEUR animation
    const own = id => ((window.ARENA_SPELLS || []).find(x => x.id === id) || { id, anim: 'roulade' });
    const extra = (window.ARENA_SPELLS || []).filter(s => !(s.dmg && s.dmg[1])).map(s => s.id);
    if (!extra.includes('roulade')) extra.push('roulade');
    for (const id of extra) {
      const s = own(id), mob = id === 'roulade' || s.role === 'mobility' || s.effect === 'roulade' || s.type === 'move';
      const cf = (s.cost | 0) > (s.minCost | 0 || 1), F = o => cf ? o : null;
      FB.EVO_TREE[id] = mob ? {
        1: [{ name: 'Longue', d: '+1 case de portée.', anim: s.anim, fx: null, apply: add('range', 1) }, F({ name: 'Rapide', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) })].filter(Boolean),
        2: [{ name: 'Très longue', d: '+1 case de portée.', anim: s.anim, fx: null, apply: add('range', 1) }, F({ name: 'Économe', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) })].filter(Boolean),
        3: [{ name: 'Acrobate', d: '+2 cases de portée.', anim: s.anim, fx: null, apply: add('range', 2) }],
      } : {
        1: [F({ name: 'Rapide', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) }), { name: 'Portée', d: '+1 portée.', anim: s.anim, fx: null, apply: add('range', 1) }, { name: 'Généreux', d: '+4 de soin ou de bouclier.', anim: s.anim, fx: null, apply: add('heal', 4) }].filter(Boolean),
        2: [F({ name: 'Économe', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) }), { name: 'Allonge', d: '+2 portée.', anim: s.anim, fx: null, apply: add('range', 2) }, { name: 'Puissant', d: '+6 d’effet (soin, bouclier).', anim: s.anim, fx: null, apply: add('heal', 6) }].filter(Boolean),
        3: [cf ? { name: 'Maîtrise', d: '-1 PA.', anim: s.anim, fx: null, apply: add('cost', -1) } : { name: 'Maîtrise', d: '+2 portée.', anim: s.anim, fx: null, apply: add('range', 2) }],
      };
    }
    return true;
  }
  if (!install()) { const t = setInterval(() => { if (install()) clearInterval(t); }, 300); }
})();
/* Bandeau centré en haut du plateau (sort éveillé, combos…) */
window.arenaToast = function (text, color, ms) {
  const t = document.createElement('div'); t.textContent = text;
  t.style.cssText = 'position:fixed;left:50%;bottom:calc(var(--dpad-y, 250px) + 150px);transform:translateX(-50%);z-index:70;max-width:90vw;text-align:center;padding:6px 14px;border-radius:999px;background:rgba(20,16,24,.85);color:' + (color || '#fbbf24') + ';font:800 15px "Pixelify Sans",system-ui;pointer-events:none;transition:opacity .4s, transform .4s';
  document.body.appendChild(t);
  document.querySelectorAll('.ar-toast').forEach(o => o !== t && o.remove()); t.className = 'ar-toast';   // un seul message à la fois
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(-12px)'; }, ms || 1400);
  setTimeout(() => t.remove(), (ms || 1400) + 500);
};
/* Aperçu de l'équipement : la pièce 3D elle-même, en petit (pas d'icône dessinée) */
(function () {
  const BASE = '../sprites2d/L/', V = '?v=3', cache = {};
  function thumb(body, piece) {
    const k = body + '/' + piece; if (cache[k]) return cache[k];
    cache[k] = new Promise(res => { const im = new Image(); im.onload = () => {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d'); g.drawImage(im, 0, 128, 128, 128, 0, 0, 128, 128);
      const d = g.getImageData(0, 0, 128, 128).data; let x0 = 128, y0 = 128, x1 = -1, y1 = -1;
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) if (d[(y * 128 + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      res(x1 < 0 ? null : { c, box: [x0, y0, x1 - x0 + 1, y1 - y0 + 1] }); }; im.onerror = () => res(null); im.src = BASE + body + '/' + piece + '/Idle.png' + V; });
    return cache[k];
  }
  setInterval(() => {
    document.querySelectorAll('canvas[data-arfolder]:not([data-ardone])').forEach(cv => {
      cv.setAttribute('data-ardone', '1');
      const r = window.arenaPieceFor && window.arenaPieceFor(cv.getAttribute('data-arfolder'), 'freya'); if (!r) return;
      thumb('freya', r[1]).then(t => { if (!t) return; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height);
        const [x, y, w, h] = t.box, k = Math.min(cv.width / w, cv.height / h) * 0.9;
        g.drawImage(t.c, x, y, w, h, Math.round((cv.width - w * k) / 2), Math.round((cv.height - h * k) / 2), Math.round(w * k), Math.round(h * k)); });
    });
  }, 400);
})();
/* Tirage du perso au début (comme dans la version 2D, avec un petit questionnaire) :
   ADN aléatoire (gène, éléments, caractéristiques, PA/PM), orienté par les réponses. On peut relancer. */
(function () {
  const DONE = 'arena_tirage_v1', BODY = 'arena_body_v1';
  const STATS = [['vit', 'Vitalité'], ['force', 'Force (terre)'], ['intel', 'Intelligence (feu)'], ['chance', 'Chance (eau)'], ['agi', 'Agilité (air)'], ['sage', 'Sagesse'], ['ini', 'Initiative']];
  const KIT = { melee: ['punch', 'coup_de_pied', 'roulade', 'ar_crochet', 'ar_armada', 'ar_frappe'], loin: ['punch', 'roulade', 'ar_sort', 'ar_boule_feu', 'ar_eclair', 'ar_zone'], mix: ['punch', 'coup_de_pied', 'roulade', 'ar_boule_feu', 'ar_au', 'ar_eclair'] };
  const Q = [['body', 'Ton perso', [['freya', 'Freya'], ['q_homme', 'Quaternius homme'], ['monster', 'Monstre']]],
    ['el', 'Ton élément', [['terre', 'Terre'], ['feu', 'Feu'], ['eau', 'Eau'], ['air', 'Air'], ['', 'Au hasard']]],
    ['style', 'Ton style de combat', [['melee', 'Corps à corps'], ['loin', 'À distance'], ['mix', 'Un peu des deux']]],
    ['trait', 'Plutôt…', [['solide', 'Solide'], ['rapide', 'Rapide'], ['malin', 'Malin']]]];
  const A = { body: 'freya', el: '', style: 'mix', trait: 'solide' };
  // 13 sorts attribués au tirage : 3 de base + 1 déplacement + 2 soutiens + 7 attaques.
  // Plus une caractéristique est haute, plus les sorts de son élément ont de chances de sortir (tirage pondéré, sans doublon).
  const EL_STAT = { terre: 'force', feu: 'intel', eau: 'chance', air: 'agi' };
  function kit13(hero, style) {
    const WS = new Set(Object.values(window.ARENA_WEAPON_SPELLS || {}).flat());
    const all = (window.ARENA_SPELLS || []).filter(s => !WS.has(s.id) && !['punch', 'coup_de_pied', 'roulade', 'ar_huile'].includes(s.id));
    const b = hero.base || {}, w = s => Math.pow(((b[EL_STAT[s.element]] | 0) + 6), 1.6) * (style === 'melee' && s.range <= 1 ? 1.5 : style === 'loin' && s.range >= 3 ? 1.5 : 1);
    const pickW = (pool, n, out) => { pool = pool.filter(s => !out.includes(s.id)); for (let k = 0; k < n && pool.length; k++) { const tot = pool.reduce((a, s) => a + w(s), 0); let r = Math.random() * tot, i = 0; for (; i < pool.length - 1; i++) { r -= w(pool[i]); if (r <= 0) break; } out.push(pool[i].id); pool.splice(i, 1); } };
    const out = ['punch', 'coup_de_pied', 'roulade'];
    const isMob = s => s.role === 'mobility' && !s.dmg[1], isSup = s => ['heal', 'shield', 'buff'].includes(s.role);
    const atk = all.filter(s => s.dmg && s.dmg[1]);
    pickW(atk, 3, out);                                   // les 3 premières attaques vont dans la barre de départ
    pickW(all.filter(isSup), 2, out);
    pickW(all.filter(isMob), 1, out);
    pickW(atk, 13 - out.length, out);
    if (Math.random() < 0.5 && !out.includes('ar_huile')) out[out.length - 1] = 'ar_huile';   // parfois l'huile, pour les combos
    return out.slice(0, 13);
  }
  window.arenaKit13 = kit13;
  // Ancienne sauvegarde (perso tiré avant les 13 sorts) : on lui attribue ses 13 sorts une fois, d'après ses caractéristiques.
  setTimeout(function migrateKit() {
    try {
      if (localStorage.getItem('arena_owned_v1')) return;
      const st = JSON.parse(localStorage.getItem('roguelite.career') || 'null'), hero = st && st.hero;
      if (!hero || !window.ARENA_SPELLS) return;
      const kit = kit13(hero, 'mix');
      localStorage.setItem('arena_owned_v1', JSON.stringify(kit)); localStorage.setItem('arena_sorts_v1', JSON.stringify(window.arenaDefault4(kit)));
    } catch (e) {}
  }, 0);
  let lastState = null;
  function roll() {
    const R = window.Roguelite; if (!R) return null;
    const cat = R.prepareCatalog(window.ARENA_SPELLS || []);
    let hero = null;   // on tire un état de départ complet (le même que celui du jeu) : la carte montre les vraies valeurs du combat
    for (let i = 0; i < 300; i++) { const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; lastState = R.createState(seed, cat); hero = lastState.hero; if (!A.el || hero.elements[0] === A.el) break; }
    const b = hero.base || {};
    { // PA et PM varient d'un perso à l'autre (5 à 7 PA, 2 à 4 PM) ; compensé par la vitalité pour rester équilibré
      const r = Math.random(), r2 = Math.random();
      const dpa = r < 0.2 ? -1 : r < 0.78 ? 0 : 1, dpm = r2 < 0.18 ? -1 : r2 < 0.75 ? 0 : 1;
      b.pa = (b.pa | 0) + dpa; b.pm = (b.pm | 0) + dpm + (A.trait === 'rapide' && dpm < 1 && Math.random() < 0.4 ? 1 : 0);
      b.vit = Math.max(0, (b.vit | 0) - 8 * dpa - 5 * dpm);
    }
    if (A.trait === 'solide') b.vit = (b.vit | 0) + 5; else if (A.trait === 'rapide') { b.agi = (b.agi | 0) + 3; b.ini = (b.ini | 0) + 3; } else b.sage = (b.sage | 0) + 5;
    try { R.recomputeVitals(hero); hero.pv = hero.pvMax; } catch (e) {}
    return hero;
  }
  function open(force) {
    if (document.getElementById('arenaTirage')) return;
    const ov = document.createElement('div'); ov.id = 'arenaTirage';
    ov.innerHTML = '<style>#arenaTirage{position:fixed;inset:0;z-index:10000;background:#f6f1e8;display:flex;flex-direction:column;font:600 14px system-ui;color:#1d1b19}'
      + '#arenaTirage header{flex:none;padding:14px 16px 8px;font-size:18px;font-weight:800}#arenaTirage .body{flex:1;overflow-y:auto;padding:0 16px 16px}'
      + '#arenaTirage h4{margin:14px 0 6px;font-size:12px;color:#8a8070;text-transform:uppercase;letter-spacing:.04em}#arenaTirage .chips{display:flex;flex-wrap:wrap;gap:6px}'
      + '#arenaTirage .chips span{background:#fff;border:2px solid #e3dccf;border-radius:999px;padding:7px 12px}#arenaTirage .chips span.on{border-color:#ea7020;background:#fff4ea}'
      + '#arenaTirage .card{background:#fff;border-radius:14px;padding:12px;margin-top:12px}#arenaTirage .card b{font-size:17px}#arenaTirage .stat{display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px solid #f0ebe2}'
      + '#arenaTirage footer{flex:none;display:flex;gap:8px;padding:10px 16px 16px}#arenaTirage footer button{flex:1;border:0;border-radius:12px;padding:13px;font:700 15px system-ui}</style>'
      + '<header>🎲 Tirage de ton perso</header><div class="body"></div><footer><button class="re" style="background:#2b2a28;color:#fff">🎲 Tirer</button><button class="ok" style="background:#8a7f70;color:#fff">Tire d’abord un perso</button></footer>';
    document.body.appendChild(ov);
    const body = ov.querySelector('.body'); let hero = null;
    function draw() {
      body.innerHTML = '';
      for (const [k, title, opts] of Q) {
        const h = document.createElement('h4'); h.textContent = title; body.appendChild(h);
        const box = document.createElement('div'); box.className = 'chips';
        for (const [v, l] of opts) { const c = document.createElement('span'); c.textContent = l; if (A[k] === v) c.className = 'on'; c.onclick = () => { A[k] = v; draw(); }; box.appendChild(c); }
        body.appendChild(box);
      }
      if (hero) {
        const card = document.createElement('div'); card.className = 'card';
        const t = document.createElement('div'); t.innerHTML = ''; const nm = document.createElement('b'); nm.textContent = hero.name; t.appendChild(nm);
        const sub = document.createElement('div'); sub.style.cssText = 'color:#8a8070;font-size:13px;margin:2px 0 8px';
        let fpa = hero.paMax | 0, fpm = hero.pmMax | 0, fpv = hero.pvMax | 0;   // valeurs réelles en combat (équipement compris)
        try { const u = window.Roguelite.unitsFromEncounter(hero, { size: 1, mode: '1v1', allies: [], foes: [], levelSum: hero.level }); const f = u && u.allies && u.allies[0]; if (f) { fpa = f.paMax | 0; fpm = f.pmMax | 0; fpv = f.pvMax | 0; } } catch (e) {}
        sub.textContent = 'Gène ' + hero.gene + '/8 (' + (hero.geneLabel || '') + ') · éléments : ' + (hero.elements || []).join(' + ') + ' · en combat : ' + fpa + ' PA · ' + fpm + ' PM · ' + fpv + ' PV';
        t.appendChild(sub); card.appendChild(t);
        for (const [k, l] of STATS) { const r = document.createElement('div'); r.className = 'stat'; const a = document.createElement('span'); a.textContent = l; const b = document.createElement('span'); b.textContent = (hero.base && hero.base[k]) | 0; r.append(a, b); card.appendChild(r); }
        if (hero._kit) { const k = document.createElement('div'); k.style.cssText = 'margin-top:10px;font-size:13px;line-height:1.5';
          const kb = document.createElement('b'); kb.textContent = 'Tes 13 sorts'; k.appendChild(kb);
          const SP = id => (window.ARENA_SPELLS || []).find(x => x.id === id) || {};
          const cat = s => ['punch', 'coup_de_pied', 'roulade'].includes(s.id) ? 'Base' : ['heal', 'shield', 'buff'].includes(s.role) ? 'Soutien' : (s.role === 'mobility' && !(s.dmg && s.dmg[1])) ? 'Déplacement' : 'Attaque';
          const groups = {}; hero._kit.forEach(id => { const s = SP(id); (groups[cat(s)] = groups[cat(s)] || []).push(s.name || id); });
          ['Base', 'Déplacement', 'Soutien', 'Attaque'].forEach(g => { if (!groups[g]) return; const d = document.createElement('div'); const b2 = document.createElement('b'); b2.textContent = g + ' (' + groups[g].length + ') : '; d.appendChild(b2); d.appendChild(document.createTextNode(groups[g].join(', '))); k.appendChild(d); });
          const kn = document.createElement('div'); kn.style.cssText = 'color:#8a8070;font-size:12px'; kn.textContent = 'Tirés selon tes caractéristiques : plus une caractéristique est haute, plus son élément sort souvent. + les sorts de ton arme.'; k.appendChild(kn); card.appendChild(k); }
        body.appendChild(card);
      }
    }
    draw();
    ov.querySelector('.re').onclick = () => { hero = roll(); if (hero) hero._kit = kit13(hero, A.style); const okb = ov.querySelector('.ok'); if (hero) { okb.textContent = 'Garder ce perso'; okb.style.background = '#ea7020'; } ov.querySelector('.re').textContent = '🎲 Relancer'; draw(); body.scrollTop = 1e6; };
    ov.querySelector('.ok').onclick = () => {
      if (!hero) { ov.querySelector('.re').click(); return; }   // pas encore de carte : on tire d'abord
      try {
        const R = window.Roguelite, KEY = 'roguelite.career';
        let st = null; try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
        if (lastState && lastState.hero === hero) st = lastState;   // perso neuf : son propre état de départ
        else if (!st || !st.hero) st = R.createState(hero.seed, R.prepareCatalog(window.ARENA_SPELLS || []));
        try { R.recomputeVitals(hero); } catch (e) {} hero.pv = hero.pvMax;
        hero._manual = true; hero.capital = 0; hero.start = Object.assign({}, hero.base);   // caractéristiques à placer soi-même (menu Caractéristiques)
        delete st._catalog; st.hero = hero; localStorage.setItem(KEY, JSON.stringify(st));
        const kit = hero._kit || kit13(hero, A.style); delete hero._kit;
        localStorage.setItem(BODY, A.body); localStorage.setItem('arena_owned_v1', JSON.stringify(kit)); localStorage.setItem('arena_sorts_v1', JSON.stringify(window.arenaDefault4(kit)));
        localStorage.setItem('arena_testall', '0');
        localStorage.removeItem('arena_tenue_v1'); localStorage.setItem(DONE, '1');
      } catch (e) {}
      location.reload();
    };
  }
  window.arenaTirage = open;
  // premier lancement : tirage obligatoire, avant le premier combat
  const t = setInterval(() => { if (!window.Roguelite || !document.body) return; clearInterval(t); let done = null; try { done = localStorage.getItem(DONE); } catch (e) {} if (!done) open(); }, 600);
})();
/* La barre de sorts a 2 rangées : la croix et le bouton 🧪 se placent au-dessus d'elle */
setInterval(() => {
  const d = document.getElementById('iosBottomDock'); if (!d) return;
  const h = Math.round(d.getBoundingClientRect().height); if (!h) return;
  const want = (h + 6) + 'px'; const r = document.documentElement.style;
  if (r.getPropertyValue('--dpad-y') !== want) r.setProperty('--dpad-y', want);
  if (r.getPropertyValue('--dpad-scale') !== '0.8') r.setProperty('--dpad-scale', '0.8');   // croix plus petite : elle cache moins le plateau
  const fab = document.getElementById('arenaPickFab'); if (fab) fab.style.bottom = (h + 70) + 'px';
}, 500);
/* XP de sort : chaque utilisation rapporte 1 XP (gardée d'un combat à l'autre). Paliers longs à atteindre :
   12, 35 puis 70 utilisations → à chaque palier, TU choisis l'effet parmi 3 (à la fin du combat). Au-delà : maîtrise. */
(function () {
  const KEY = 'arena_spellxp_v1', Q = 'arena_evoqueue_v1', TH = [12, 35, 70];
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const evoTaken = id => { const e = read('neuro.fantasySpellEvo', {}); return (e[id] && e[id].tiersTaken) | 0; };
  window.arenaSpellLevel = id => { const xp = read(KEY, {})[id] | 0; let lv = 1; for (const t of TH) if (xp >= t) lv++; if (xp >= 70) lv += Math.floor((xp - 70) / 40); return { lv, xp, next: TH.find(t => t > xp) || (70 + 40 * (Math.floor((xp - 70) / 40) + 1)) }; };
  window.arenaSpellXp = function (sp) {
    if (!sp || !sp.arena) return;
    const all = read(KEY, {}), xp = (all[sp.id] | 0) + 1; all[sp.id] = xp; write(KEY, all);
    if (!read('arena_xp_hint', 0) && window.arenaToast) { write('arena_xp_hint', 1); window.arenaToast('Chaque sort gagne de l’XP quand tu l’utilises (barre orange sous le bouton) : à 12 lancers, tu choisis une amélioration', '#fbbf24', 4500); }
    const reached = TH.filter(t => xp >= t).length, taken = evoTaken(sp.id), q = read(Q, []);
    const pending = q.filter(x => x === sp.id).length;
    if (reached > taken + pending && window.FantasyBridge && window.FantasyBridge.EVO_TREE[sp.id]) {
      q.push(sp.id); write(Q, q);
      if (window.arenaToast) window.arenaToast(sp.name + ' : palier atteint ! Choix de l’amélioration à la fin du combat', '#fbbf24');
    }
  };
  // Barre d'XP sous chaque bouton de sort : on voit quand la prochaine amélioration arrive (12 / 35 / 70 lancers)
  setInterval(() => {
    const G = window.__careerBridge && window.__careerBridge.G, grid = document.getElementById('iosSpellGrid'); if (!G || !grid) return;
    const SB = (G.spellBar && G.spellBar.length) ? G.spellBar : ((G.player && G.player.spells) || []).map(x => ({ spellId: x && (x.id || x) }));
    grid.querySelectorAll('button').forEach((b, i) => {
      const sl = SB[i], sp = sl && sl.spellId && window.__careerBridge.spellById(sl.spellId);
      let bar = b.querySelector('.ar-xp'); if (!sp || !sp.arena || !(window.FantasyBridge && window.FantasyBridge.EVO_TREE[sp.id])) { if (bar) bar.remove(); const x0 = b.querySelector('.ar-xpn'); if (x0) x0.remove(); return; }
      const L = window.arenaSpellLevel(sp.id), prev = [0, ...TH].filter(t => t <= L.xp).pop() || 0, pct = Math.max(4, Math.min(100, 100 * (L.xp - prev) / Math.max(1, L.next - prev)));
      if (!bar) { bar = document.createElement('i'); bar.className = 'ar-xp'; bar.style.cssText = 'position:absolute;left:3px;right:3px;bottom:2px;height:6px;border-radius:5px;background:rgba(60,40,10,.3);overflow:hidden;pointer-events:none'; bar.innerHTML = '<i style="position:absolute;left:0;top:0;bottom:0;background:#f59e0b;border-radius:5px"></i>'; const xn = document.createElement('i'); xn.className = 'ar-xpn'; xn.style.cssText = 'position:absolute;left:2px;top:2px;font:800 9px system-ui;font-style:normal;color:#b45309;background:rgba(255,255,255,.85);border-radius:5px;padding:0 3px;line-height:12px;pointer-events:none'; b.appendChild(xn); if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.paddingBottom = '8px'; b.appendChild(bar); }
      bar.firstChild.style.width = pct + '%'; bar.title = 'XP du sort : ' + L.xp + '/' + L.next; const ln = b.querySelector('.ar-xpn'); if (ln) ln.textContent = L.xp + '/' + L.next;
    });
  }, 700);
  // fin du combat : on propose les améliorations en attente, une par une
  window.arenaOpenEvoQueue = function (done) {
    const q = read(Q, []); const br = window.__careerBridge;
    if (!q.length || !br || !br.offerEvo) { done && done(); return; }
    const id = q.shift(); write(Q, q);
    br.offerEvo(id, false);
    const wait = setInterval(() => { const e = document.getElementById('evoOv'); if (e && e.classList.contains('on')) return; clearInterval(wait); window.arenaOpenEvoQueue(done); }, 300);
  };
})();

(function(){ const st=document.createElement('style'); st.textContent='#evoOv{z-index:10005!important}'; (document.head||document.documentElement).appendChild(st); })();
/* Portrait d'un perso (pour les cinématiques) : ses couches, de face, sur un canvas */
window.arenaPortrait = function (body, pieces, anim) {
  const cv = document.createElement('canvas'); cv.width = 80; cv.height = 96; cv.className = 'ar-portrait';
  const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  const BASE = '../sprites2d/L/', V = '?v=3', a = anim || 'Idle';
  const order = ['corps', ...(pieces || [])];
  Promise.all(order.map(l => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = BASE + body + '/' + l + '/' + a + '.png' + V; })))
    .then(ims => { ims.forEach(im => { if (im) g.drawImage(im, 24, 128 + 8, 80, 96, 0, 0, 80, 96); }); });
  return cv;
};
