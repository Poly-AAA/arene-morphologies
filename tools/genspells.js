// Génère jeu/arena-spells.js : nos sorts (animations 3D converties) + le calage des animations pour le moteur du jeu
const fs = require('fs');
const R = '/home/claude/arene-morphologies/';
const eng = fs.readFileSync(R + 'sprites-engine.js', 'utf8'), bench = fs.readFileSync(R + 'index.html', 'utf8');
const FPS = eval('(' + eng.match(/const FPS = (\{[^\n]*\});/)[1] + ')');
const HIT_AT = eval('(' + bench.match(/const HIT_AT = (\{[\s\S]*?\} \});/)[1].replace(/^\{ \.\.\.\{\},/, '{') + ')');
const d = JSON.parse(fs.readFileSync(R + 'sprites/freya.json'));
const base = { Idle: 'idle_f', Walk: 'marche_f', Run: 'course_f', TakeDamage: 'touche', Die: 'mort', Rolling: 'roulade', Taunt: 'idle_combat' };
const CAL = {};
const names = [...Object.keys(base), ...Object.keys(d.anims)];
for (const name of names) {
  const ours = base[name] || name, a = d.anims[ours]; if (!a) continue;
  const n = a.frames || a.n || 10, fps0 = FPS[ours] || 12;
  const fps = Math.max(6, Math.round(15 * fps0 / n)), dur = 15 / fps;
  const h = HIT_AT[ours] != null ? HIT_AT[ours] : 0.5;
  CAL[name] = { fps, frameStart: 0, frameEnd: 14, impactCol: Math.round(h * 14), hitDelay: Math.round(h * dur * 1000) };
}
for (const [k, v] of Object.entries({ Attack1: 'jab', Attack2: 'crochet', Attack3: 'epee1h', Attack4: 'boxe2', Attack5: 'frappe', Attack6: 'armada', Kick: 'pied', Special1: 'magie', Slide: 'bd_footwork1', AttackRun: 'charge_epee', AttackRun2: 'charge_bouclier' })) CAL[k] = CAL[v];   // anciens noms du jeu 2D
// [id, nom, anim, PA, portée, dégâts, élément, type/effet, extra]
const S = [
  ['punch', 'Jab', 'jab', 2, 1, [9, 13], 'terre'],
  ['coup_de_pied', 'Pied droit', 'pied', 3, 1, [13, 18], 'terre', { effect: 'push', push: 1 }],
  ['roulade', 'Roulade', 'Rolling', 2, 2, null, 'air', { type: 'buff', effect: 'roulade', minRange: 0, los: false, role: 'mobility' }],
  ['ar_pied_g', 'Pied gauche', 'pied_g', 3, 1, [13, 18], 'terre', { effect: 'push', push: 1 }],
  ['ar_crochet', 'Crochet', 'crochet', 3, 1, [12, 17], 'terre'],
  ['ar_direct', 'Direct', 'poing', 2, 1, [10, 14], 'terre'],
  ['ar_boxe', 'Enchaînement boxe', 'boxe', 4, 1, [16, 22], 'terre', { hits: 2 }],
  ['ar_boxe2', 'Rafale de coups', 'boxe2', 5, 1, [19, 26], 'terre', { hits: 3 }],
  ['ar_frappe', 'Frappe puissante', 'frappe', 4, 1, [17, 23], 'terre', { effect: 'push', push: 2 }],
  ['ar_projection', 'Projection', 'projection', 4, 1, [14, 19], 'terre', { effect: 'push', push: 2 }],
  ['ar_griffe', 'Griffe', 'griffe', 3, 1, [12, 16], 'air'],
  ['ar_ciseau', 'Retourné', 'ciseau', 4, 1, [16, 22], 'air'],
  ['ar_armada', 'Armada', 'armada', 4, 1, [16, 22], 'air', { aoe: 1 }],
  ['ar_chapa', 'Chapa giratória', 'chapa', 4, 1, [17, 23], 'air', { effect: 'push', push: 2 }],
  ['ar_chapa2', 'Chapa sautée', 'chapa2', 5, 1, [19, 25], 'air', { effect: 'push', push: 1 }],
  ['ar_capoeira', 'Capoeira', 'capoeira2', 5, 1, [20, 27], 'air', { aoe: 1 }],
  ['ar_au', 'Aú', 'au', 2, 2, null, 'air', { type: 'buff', effect: 'roulade', minRange: 0, los: false, role: 'mobility' }],
  ['ar_backflip', 'Backflip', 'backflip', 2, 2, null, 'air', { type: 'buff', effect: 'roulade', minRange: 0, los: false, role: 'mobility' }],
  ['ar_grand_saut', 'Grand saut', 'grand_saut', 3, 3, null, 'air', { type: 'buff', effect: 'roulade', minRange: 0, los: false, role: 'mobility' }],
  ['ar_bd_swipes', 'Swipes', 'bd_swipes', 4, 1, [13, 17], 'air', { aoe: 1 }],
  ['ar_bd_flair', 'Flair', 'bd_flair', 5, 1, [16, 21], 'air', { aoe: 1 }],
  ['ar_bd_1990', '1990', 'bd_1990', 5, 1, [18, 24], 'air'],
  ['ar_bd_final', 'Final breakdance', 'bd_final', 6, 1, [24, 32], 'air', { effect: 'push', push: 2 }],
  ['ar_bd_freeze', 'Freeze', 'bd_freeze1', 3, 0, null, 'terre', { type: 'shield', heal: [6, 9], shieldPct: 0.12, role: 'shield' }],
  ['ar_epee', 'Coup d\'épée', 'epee1h', 3, 1, [14, 19], 'terre'],
  ['ar_epee2h', 'Taille à deux mains', 'epee2h', 4, 1, [18, 24], 'terre'],
  ['ar_combo_epee', 'Enchaînement d\'épée', 'combo_epee', 5, 1, [20, 27], 'terre', { hits: 3 }],
  ['ar_epee_lourde', 'Combo lourd', 'epee_lourde', 5, 1, [22, 29], 'terre', { hits: 2 }],
  ['ar_tranche', 'Taille lourde', 'tranche', 4, 1, [19, 25], 'terre'],
  ['ar_sabre', 'Coup de sabre', 'sabre', 3, 1, [15, 20], 'air'],
  ['ar_charge_epee', 'Charge épée', 'charge_epee', 4, 3, [16, 22], 'terre', { effect: 'glissade', slideTiles: 3, role: 'mobility' }],
  ['ar_hallebarde', 'Coup de hallebarde', 'hallebarde', 4, 2, [16, 22], 'terre'],
  ['ar_lance', 'Lancer de lance', 'lance', 4, 5, [14, 19], 'air'],
  ['ar_lancer', 'Lancer de hache', 'lancer', 3, 4, [12, 17], 'air'],
  ['ar_bouclier', 'Coup de bouclier', 'bouclier', 3, 1, [11, 15], 'terre', { effect: 'push', push: 2 }],
  ['ar_charge_bouclier', 'Charge bouclier', 'charge_bouclier', 4, 3, [14, 19], 'terre', { effect: 'glissade', slideTiles: 3, role: 'mobility' }],
  ['ar_parade', 'Parade', 'parade', 2, 0, null, 'terre', { type: 'shield', heal: [5, 8], shieldPct: 0.15, role: 'shield' }],
  ['ar_pistolet', 'Tir au pistolet', 'pistolet_tir', 3, 5, [9, 13], 'feu', { prec: 75 }],
  ['ar_fusil', 'Tir au fusil', 'fusil_tir', 4, 7, [12, 17], 'feu', { prec: 72 }],
  ['ar_rafale', 'Rafale', 'assaut_tir', 5, 4, [5, 8], 'feu', { hits: 3, prec: 58, cooldown: 1 }],
  ['ar_fusil_vise', 'Tir visé', 'fusil_tir', 5, 8, [16, 21], 'feu', { prec: 85, cooldown: 1 }],
  ['ar_tir_assaut', 'Tir au coup par coup', 'assaut_tir', 3, 5, [8, 11], 'feu', { prec: 70 }],
  ['ar_marteau', 'Coup de marteau', 'epee2h', 4, 1, [19, 26], 'terre', { effect: 'push', push: 1 }],
  ['ar_dague', 'Coup de dague', 'sabre', 2, 1, [10, 14], 'air'],
  // attaque physique de l'arme (en plus de ses sorts)
  ['ar_atk_epee', 'Frappe à l\'épée', 'epee1h', 3, 1, [12, 16], 'terre'],
  ['ar_atk_espadon', 'Frappe à l\'espadon', 'epee2h', 4, 1, [15, 20], 'terre'],
  ['ar_atk_katana', 'Frappe au katana', 'sabre', 3, 1, [12, 17], 'air'],
  ['ar_atk_hache', 'Frappe à la hache', 'epee1h', 3, 1, [13, 17], 'terre'],
  ['ar_atk_marteau', 'Frappe au marteau', 'epee2h', 4, 1, [16, 21], 'terre'],
  ['ar_atk_dague', 'Coup de lame', 'sabre', 2, 1, [8, 12], 'air'],
  ['ar_atk_hallebarde', 'Frappe à la hallebarde', 'hallebarde', 4, 2, [13, 18], 'terre'],
  ['ar_atk_crosse', 'Coup de crosse', 'epee1h', 3, 1, [9, 13], 'terre'],
  ['ar_atk_bouclier', 'Frappe au bouclier', 'bouclier', 2, 1, [7, 10], 'terre'],
  ['ar_grenade', 'Grenade', 'grenade', 4, 4, [14, 20], 'feu', { aoe: 1, los: false }],
  ['ar_sort', 'Sort direct', 'magie', 3, 5, [12, 17], 'eau'],
  ['ar_eclair', 'Éclair', 'magie2', 4, 5, [14, 20], 'air'],
  ['ar_zone', 'Sort de zone', 'magie_zone', 4, 4, [11, 16], 'eau', { aoe: 1 }],
  ['ar_boule_feu', 'Boule de feu', 'boule_feu', 4, 5, [15, 21], 'feu'],
  ['ar_teleport', 'Téléportation', 'teleport', 3, 4, null, 'air', { type: 'buff', effect: 'roulade', minRange: 0, los: false, role: 'mobility' }],
  ['ar_huile', 'Huile au sol', 'grenade', 2, 4, [2, 4], 'terre', { aoe: 1, los: false, desc: 'Répand de l’huile sous la cible et autour. Le feu dessus : embrasement.' }],
  // soutien : soins, boucliers, buffs
  ['ar_soin', 'Soin', 'magie', 3, 0, null, 'eau', { type: 'heal', heal: [16, 22], role: 'heal' }],
  ['ar_regen', 'Régénération', 'magie_zone', 2, 0, null, 'eau', { type: 'heal', heal: [9, 13], role: 'heal' }],
  ['ar_bouclier_nrj', 'Bouclier d\'énergie', 'magie', 3, 0, null, 'feu', { type: 'shield', heal: [14, 20], role: 'shield' }],
  ['ar_armure', 'Armure de pierre', 'Taunt', 2, 0, null, 'terre', { type: 'shield', heal: [9, 13], role: 'shield' }],
  ['ar_cri', 'Cri de guerre', 'Taunt', 2, 0, null, 'terre', { type: 'buff', arenaBuff: 'dmg', role: 'buff', desc: '+25 % de dégâts pendant 2 tours' }],
  ['ar_acceleration', 'Accélération', 'ginga', 2, 0, null, 'air', { type: 'buff', arenaBuff: 'pm', role: 'buff', desc: '+2 PM ce tour' }],
  ['ar_invoc', 'Invocation d\'un drone', 'invoc', 5, 0, null, 'eau', { type: 'summon', effect: 'summon' }],
];
const W = { epee1h: 'arme_epee', combo_epee: 'arme_epee', sabre: 'arme_epee', charge_epee: 'arme_epee', epee2h: 'arme_espadon', epee_lourde: 'arme_espadon', tranche: 'arme_espadon',
  hallebarde: 'arme_hallebarde', lance: 'arme_hallebarde', lancer: 'arme_hache', bouclier: 'arme_bouclier', charge_bouclier: 'arme_bouclier', parade: 'arme_bouclier',
  pistolet_tir: 'arme_pistolet', fusil_tir: 'arme_fusil', assaut_tir: 'arme_assaut' };
// Sorts donnés par l'arme équipée : 1 par main, 2 pour une arme à deux mains
const WEAPON_SPELLS = { arme_pistolet: ['ar_atk_crosse', 'ar_pistolet'], arme_fusil: ['ar_atk_crosse', 'ar_fusil', 'ar_fusil_vise'], arme_assaut: ['ar_atk_crosse', 'ar_rafale', 'ar_tir_assaut'],
  arme_epee: ['ar_atk_epee', 'ar_epee'], arme_espadon: ['ar_atk_espadon', 'ar_epee2h', 'ar_epee_lourde'], cyborg_katana: ['ar_atk_katana', 'ar_sabre', 'ar_combo_epee'], arme_hache: ['ar_atk_hache', 'ar_lancer'],
  arme_marteau: ['ar_atk_marteau', 'ar_marteau', 'ar_charge_epee'], arme_dague: ['ar_atk_dague', 'ar_dague'], arme_couteau: ['ar_atk_dague', 'ar_dague'], arme_hallebarde: ['ar_atk_hallebarde', 'ar_hallebarde', 'ar_lance'], arme_bouclier: ['ar_atk_bouclier', 'ar_bouclier'] };
// [rendement, écart] choisis à la main pour les sorts emblématiques
const PROFILE = { punch: [0.85, 0.12], ar_direct: [0.95, 0.15], ar_crochet: [1.0, 0.25], ar_frappe: [1.15, 0.45], ar_projection: [1.0, 0.2], ar_boxe: [1.05, 0.2], ar_boxe2: [1.1, 0.35],
  coup_de_pied: [0.95, 0.2], ar_pied_g: [0.95, 0.25], ar_ciseau: [1.2, 0.5], ar_armada: [1.05, 0.4], ar_chapa: [1.15, 0.45], ar_capoeira: [1.0, 0.55],
  ar_bd_swipes: [1.0, 0.5], ar_bd_flair: [1.1, 0.5], ar_bd_1990: [1.2, 0.55], ar_bd_final: [1.25, 0.55], ar_tranche: [1.2, 0.35], ar_charge_bouclier: [1.0, 0.2], ar_grenade: [1.1, 0.5],
  ar_sort: [0.9, 0.1], ar_eclair: [1.15, 0.55], ar_zone: [0.9, 0.3], ar_boule_feu: [1.1, 0.3],
  ar_pistolet: [1.0, 0.15], ar_fusil: [1.2, 0.2], ar_rafale: [0.9, 0.45], ar_dague: [0.85, 0.1], ar_epee_lourde: [1.25, 0.4], ar_marteau: [1.2, 0.45], ar_lance: [1.0, 0.25] };
// Équilibrage : même rendement (dégâts moyens par PA) pour la magie, le physique et les armes.
// Cible = 4,4 dégâts par PA au corps à corps, un peu moins quand la portée augmente ; zone −15 %, recul −5 %, charge −10 %.
// La précision des armes à feu compte (tir moyen à 4 cases), comme le nombre de coups.
for (const row of S) {
  const [id, name, anim, cost, range, dmg, element, x] = row; if (!dmg || id === 'ar_huile') continue; const o = x || {};
  const hits = o.hits || 1, prec = o.prec ? Math.max(10, Math.min(90, o.prec - 5 * Math.max(0, Math.min(range, 4) - 1))) / 100 : 1;
  const exp = (dmg[0] + dmg[1]) / 2 * hits * prec;
  const target = cost * (4.4 - 0.12 * (range - 1)) * (o.aoe ? 0.85 : 1) * (o.effect === 'push' ? 0.95 : 1) * (o.effect === 'glissade' ? 0.9 : 1) * (o.cooldown ? 1.1 : 1) * (o.prec ? 0.8 : 1);   // armes à feu : −20 % (demande de Sou, elles étaient trop fortes)
  const f = target / exp; row[5] = [Math.max(1, Math.round(dmg[0] * f)), Math.max(2, Math.round(dmg[1] * f))];
  // Identité de chaque sort (demande de Sou : « toutes les actions sont à peu près pareilles ») :
  // rendement ×0,8 à ×1,25 et écart min-max de ±10 % (fiable) à ±55 % (aléatoire), propres à chaque sort.
  const P = PROFILE[id] || (() => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return [0.85 + (h % 40) / 100, 0.12 + ((h >>> 8) % 40) / 100]; })();
  const mean = (row[5][0] + row[5][1]) / 2 * P[0];
  row[5] = [Math.max(1, Math.round(mean * (1 - P[1]))), Math.max(2, Math.round(mean * (1 + P[1])))];
}
// PA minimum : une amélioration « −1 PA » ne descend jamais sous ce plancher
for (const row of S) { const c = row[3] | 0; row[8] = c >= 5 ? c - 2 : c >= 3 ? c - 1 : c; }
const SPELLS = S.map(([id, name, anim, cost, range, dmg, element, x, minCost]) => {
  const c = CAL[anim] || { fps: 15, hitDelay: 300 };
  const sp = { id, name, cost, range, minRange: range ? 1 : 0, line: false, los: true, dmg: dmg || [0, 0], anim, type: dmg ? 'damage' : 'buff', aoe: 0, element, animSeq: [], arena: 1,
    role: range >= 3 ? 'ranged' : 'melee',
    minCost: minCost || 1,
    steps: [{ anim, delay: 0, move: 'Idle', fps: c.fps, slash: 'None', effect: 'None', hitTarget: !!dmg, hitDelay: c.hitDelay, reaction: 'stagger' }], ...(x || {}) };
  if (W[anim]) sp.weapon = W[anim];
  return sp;
});
const GROUPS = [['Mains nues', ['punch', 'ar_direct', 'ar_crochet', 'ar_boxe', 'ar_boxe2', 'ar_frappe', 'ar_projection', 'ar_griffe']],
  ['Coups de pied et capoeira', ['coup_de_pied', 'ar_pied_g', 'ar_ciseau', 'ar_armada', 'ar_chapa', 'ar_chapa2', 'ar_capoeira']],
  ['Breakdance', ['ar_bd_swipes', 'ar_bd_flair', 'ar_bd_1990', 'ar_bd_final', 'ar_bd_freeze']],
  ['Acrobaties et déplacements', ['roulade', 'ar_au', 'ar_backflip', 'ar_grand_saut', 'ar_teleport']],
  ['Défense et charges', ['ar_tranche', 'ar_charge_bouclier', 'ar_parade', 'ar_grenade']],
  ['Soutien', ['ar_soin', 'ar_regen', 'ar_bouclier_nrj', 'ar_armure', 'ar_cri', 'ar_acceleration']],
  ['Magie et éléments', ['ar_sort', 'ar_eclair', 'ar_zone', 'ar_boule_feu', 'ar_huile', 'ar_invoc']]];
fs.writeFileSync(R + 'jeu/arena-spells.js', '/* Généré par tools : nos sorts, faits avec nos animations 3D converties au format du jeu */\nwindow.ARENA_CAL = ' + JSON.stringify(CAL) + ';\nwindow.ARENA_SPELLS = ' + JSON.stringify(SPELLS) + ';\nwindow.ARENA_GROUPS = ' + JSON.stringify(GROUPS) + ';\nwindow.ARENA_WEAPON_SPELLS = ' + JSON.stringify(WEAPON_SPELLS) + ';\n');
console.log(SPELLS.filter(s => s.dmg[1]).map(s => s.id + ' ' + s.cost + 'PA r' + s.range + ' ' + s.dmg.join('-') + (s.hits > 1 ? ' x' + s.hits : '')).join(' | '));
console.log(SPELLS.length, Object.keys(CAL).length, JSON.stringify(CAL.armada), JSON.stringify(CAL.Idle));
