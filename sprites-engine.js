// Moteur de sprites de l'Arène des Morphologies, extrait de index.html pour être branché dans le jeu 2D.
(function () {
const BASE = (window.ARENA_SPRITES_BASE || '');
const BODY_LABEL = { freya: 'Freya', free: 'Free', monster: 'Monstre', cyber: 'Cyber', cyborg: 'Cyborg', mecha: 'Mécha (invocation)', q_homme: 'Quaternius H', q_femme: 'Quaternius F', bete_spider: 'Araignée', bete_frog: 'Grenouille', bete_snake: 'Serpent', bete_wasp: 'Guêpe', bete_rat: 'Rat' };
const SKIN_PRESETS = [['', 'Origine'], ['#f3d6c4', 'Porcelaine'], ['#e8b896', 'Claire'], ['#d19a6a', 'Dorée'], ['#b07a4f', 'Mate'], ['#8a5634', 'Brune'], ['#5e3a24', 'Foncée'], ['#3b2418', 'Ébène'], ['#b9b4c4', 'Cendre'], ['#6f9a52', 'Orc'], ['#5a7fc0', 'Bleue'], ['#b5413a', 'Démon']];
const HAIR_PRESETS = [['Origine', []], ['Noir', ['#1c1a1f']], ['Châtain', ['#5a3a24']], ['Blond', ['#e6c271']], ['Roux', ['#b4462a']], ['Platine', ['#ece6dc']], ['Rose', ['#e870b0']],
  ['Coucher de soleil', ['#ffd34a', '#ff6a3a', '#b8235a']], ['Océan', ['#7ff0e6', '#2a7fd4']], ['Galaxie', ['#c58cff', '#5a2fc0', '#1a1440']], ['Toxique', ['#c8ff4a', '#2fb36a']], ['Feu', ['#ffe27a', '#e23c1c']], ['Glace', ['#ffffff', '#8fd0ff']]];
const EQ_PRESETS = [['', 'Origine'], ['#1d1c22', 'Noir'], ['#e8e4dc', 'Blanc'], ['#8a8f99', 'Acier'], ['#d4a63a', 'Or'], ['#a8432f', 'Rouge'], ['#2f5fa8', 'Bleu'], ['#3f7a3a', 'Vert'], ['#6a3f9a', 'Violet'], ['#c8a878', 'Sable'], ['#4b5a34', 'Kaki'], ['#e870b0', 'Rose'], ['#35d0e0', 'Néon cyan']];
// panoplies : pièces + couleurs enregistrées (« c » : peinture d'une couleur, « h » : décalage de teinte en degrés)
const SETS = [
  ['Bastion de fer', { med_haut: { c: '#8a8f99' }, med_pantalon: { c: '#5a5e66' }, med_bottes: { c: '#4a4d55' }, mon_epaulieres: { c: '#9aa0aa' }, casque_soldat: { c: '#8a8f99' } }],
  ["Bastion d'or", { med_haut: { c: '#d4a63a' }, med_pantalon: { c: '#7a5a22' }, med_bottes: { c: '#6a4a1a' }, mon_epaulieres: { c: '#e0b44a' }, mon_cape: { c: '#8a2a2a' } }],
  ['Ombre', { reb_veste: { c: '#1d1c22' }, reb_pantalon: { c: '#1d1c22' }, reb_bottes: { c: '#141318' }, reb_gants: { c: '#141318' }, reb_cagoule: { c: '#1d1c22' } }],
  ['Désert', { reb_veste: { c: '#c8a878' }, reb_pantalon: { c: '#a88a5a' }, reb_bottes: { c: '#6a5236' }, reb_gants: { c: '#6a5236' } }],
  ['Arctique', { bloc_veste: { c: '#e8e4dc' }, bloc_pantalon: { c: '#d8d6d0' }, bloc_bottes: { c: '#8a8f99' }, bloc_gants: { c: '#e8e4dc' } }],
  ['Néon', { cyber_combi: { h: 160 }, cyber_plastron: { h: 160 }, cyber_jambieres: { h: 160 }, cyber_gants: { h: 160 }, cyber_bottes: { h: 160 } }],
  ['Street rouge', { sw_bomber: { c: '#a8432f' }, sw_pantalon: { c: '#1d1c22' }, sw_baskets: { c: '#e8e4dc' } }],
  ['Commando', { sw_tshirt: { c: '#4b5a34' }, reb_pantalon: { c: '#4b5a34' }, reb_bottes: { c: '#1d1c22' }, casque_soldat: { c: '#4b5a34' } }],
  ['Prêtresse', { med_haut: { c: '#6a3f9a' }, md_robe: { c: '#1d1c22' }, med_bottes: { c: '#1d1c22' }, mon_cape: { c: '#6a3f9a' } }],
  ['Exo', { cyber_combi: { c: '#1d1c22' }, exo_robot: { c: '#8a8f99' }, cyber_gants: { c: '#8a8f99' }, cyber_bottes: { c: '#1d1c22' } }],
  ['Bête', { mon_casque: { c: '#5a3a24' }, mon_epaulieres: { c: '#8a8f99' }, mon_cape: { c: '#a8432f' }, mon_pantalon: { c: '#3b2418' }, mon_bottes: { c: '#3b2418' } }],
  ['Golem', { bloc_veste: { c: '#8a8f99' }, bloc_pantalon: { c: '#5a5e66' }, bloc_bottes: { c: '#4a4d55' }, bloc_gants: { c: '#8a8f99' }, bloc_tete: { c: '#8a8f99' } }],
  ['Rayures', { free_pull: {}, free_bas: {}, free_bonnet: { c: '#a8432f' } }],
  ['Ronin', { med_haut: { c: '#1d1c22' }, med_pantalon: { c: '#1d1c22' }, med_bottes: { c: '#1d1c22' }, mon_cape: { c: '#a8432f' }, cyborg_katana: {} }],
  ['Sport', { sw_tshirt: { c: '#2f5fa8' }, sw_pantalon: { c: '#1d1c22' }, sw_baskets: { c: '#e8e4dc' } }],
  ["Bastion d'Airain", { casque_soldat: { c: '#A3B6D6' }, med_haut: { c: '#A3B6D6' }, mon_epaulieres: { c: '#A3B6D6' }, med_pantalon: { c: '#4C5A88' }, med_bottes: { c: '#4C5A88' }, bloc_gants: { c: '#A3B6D6' }, mon_cape: { c: '#C22A45' } }],
  ['Sylve Errante', { med_haut: { c: '#A86A3C' }, med_pantalon: { c: '#5E3628' }, reb_gants: { c: '#A86A3C' }, reb_bottes: { c: '#5E3628' }, mon_cape: { c: '#36BFAE' } }],
  ['Astre Veilleur', { med_haut: { c: '#5040B8' }, md_robe: { c: '#5040B8' }, med_pantalon: { c: '#E2D4BC' }, reb_gants: { c: '#5040B8' }, med_bottes: { c: '#E2D4BC' } }],
  ['Vagabond Kintsugi', { med_haut: { c: '#222870' }, med_pantalon: { c: '#8E2E3E' }, med_bottes: { c: '#441216' }, mon_cape: { c: '#D42E44' } }],
  ['Aube Pourpre', { med_haut: { c: '#8A3E95' }, med_pantalon: { c: '#8A3E95' }, reb_gants: { c: '#34B3A0' } }],
  ['Fuchsia Nocturne', { med_haut: { c: '#38344C' }, med_pantalon: { c: '#38344C' }, reb_gants: { c: '#38344C' }, med_bottes: { c: '#E62C9E' } }],
  ['Lagon Givré', { med_haut: { c: '#24C2D2' }, med_pantalon: { c: '#24C2D2' }, reb_gants: { c: '#24C2D2' }, med_bottes: { c: '#24C2D2' } }],
  ["Sacre d'Onyx", { casque_soldat: { c: '#302C3E' }, med_haut: { c: '#302C3E' }, mon_epaulieres: { c: '#302C3E' }, med_pantalon: { c: '#302C3E' }, bloc_gants: { c: '#302C3E' }, med_bottes: { c: '#302C3E' } }],
  ['Aube Azurée', { med_haut: { c: '#7C90E8' }, med_pantalon: { c: '#E4E8F4' }, bloc_gants: { c: '#9096AA' }, med_bottes: { c: '#E4E8F4' } }],
  ['Encre & Papier', { med_haut: { c: '#262430' }, med_pantalon: { c: '#EEE2C2' }, reb_gants: { c: '#262430' }, med_bottes: { c: '#262430' } }],
  ['Sauge Sacrieur', { med_haut: { c: '#8EAE6E' }, md_robe: { c: '#3E5E36' }, med_pantalon: { c: '#8EAE6E' }, reb_gants: { c: '#E4DEC6' }, med_bottes: { c: '#8EAE6E' } }],
  // Streetwear
  ['Beige', { sw_bomber: { c: '#c8a878' }, sw_pantalon: { c: '#e8e4dc' }, sw_baskets: { c: '#1d1c22' } }],
  ['Campus', { sw_bomber: { c: '#2f5fa8' }, sw_pantalon: { c: '#e8e4dc' }, sw_baskets: { c: '#e8e4dc' } }],
  ['Techwear', { sw_bomber: { c: '#1d1c22' }, sw_pantalon: { c: '#1d1c22' }, sw_baskets: { c: '#8a8f99' }, free_bonnet: { c: '#1d1c22' } }],
  ['Gorp', { sw_bomber: { c: '#4b5a34' }, sw_pantalon: { c: '#4b5a34' }, sw_baskets: { c: '#c8a878' } }],
  ['Y2K', { sw_bomber: { c: '#e870b0' }, sw_pantalon: { c: '#1d1c22' }, sw_baskets: { c: '#e8e4dc' } }],
  ['Chiné', { sw_tshirt: { c: '#8a8f99' }, sw_pantalon: { c: '#5a5e66' }, sw_baskets: { c: '#e8e4dc' }, free_bonnet: { c: '#1d1c22' } }],
  // Sci-fi
  ['Void', { cyber_combi: { c: '#1d1c22' }, cyber_plastron: {}, cyber_gants: { c: '#1d1c22' }, cyber_bottes: {} }],
  ['Chrome', { cyber_combi: { c: '#8a8f99' }, cyber_plastron: { c: '#c4cad4' }, cyber_gants: { c: '#8a8f99' }, cyber_bottes: { c: '#8a8f99' } }],
  ['Hazard', { cyber_combi: { c: '#d4651a' }, exo_robot: {}, cyber_gants: { c: '#1d1c22' }, cyber_bottes: { c: '#1d1c22' } }],
  ['Médic', { cyber_combi: { c: '#e8e4dc' }, cyber_plastron: { c: '#35d0e0' }, cyber_gants: { c: '#e8e4dc' }, cyber_bottes: { c: '#8a8f99' } }],
  ['Cyber street', { sw_bomber: { c: '#1d1c22' }, cyber_plastron: {}, sw_pantalon: { c: '#1d1c22' }, cyber_gants: { c: '#1d1c22' }, cyber_bottes: {} }],
  ['Forge', { cyber_combi: { c: '#1d1c22' }, exo_robot: {}, cyber_gants: { c: '#8a8f99' }, cyber_bottes: { c: '#1d1c22' } }],
];
const loadMySets = () => { try { return JSON.parse(localStorage.getItem('arena-sets') || '[]'); } catch (e) { return []; } };
const saveMySets = v => { try { localStorage.setItem('arena-sets', JSON.stringify(v)); } catch (e) {} };
const SLOT_LABEL = { arme: 'Arme (main droite)', arme_g: 'Main gauche', cheveux: 'Cheveux', tete: 'Tête', epaules: 'Épaules', torse: 'Haut', torse2: 'Plastron', dessous: 'Dessous', robe: 'Robe', mains: 'Gants', dos: 'Dos', jambes: 'Bas', pieds: 'Pieds' };
const SLOT_ORDER = ['arme', 'arme_g', 'cheveux', 'tete', 'epaules', 'torse', 'torse2', 'robe', 'dessous', 'mains', 'dos', 'jambes', 'pieds'];
// ordre de dessin (du dessous vers le dessus) ; la cape passe devant ou derrière selon la direction
const DRAW = ['dessous', 'jambes', 'pieds', 'torse', 'mains', 'torse2', 'robe', 'epaules', 'cheveux', 'tete', 'arme_g', 'arme'];
const isSkin = l => l === 'base' || l.startsWith('peau_');
const hidesHair = id => /casque/.test(id);                 // un casque cache les cheveux ; le bonnet se pose dessus
const DEFAULTS = {
  freya: ['freya_haut', 'freya_jupe', 'freya_bas', 'freya_cheveux'], free: ['free_pull', 'free_bas', 'free_bonnet'],
  monster: ['mon_casque', 'mon_epaulieres', 'mon_cape'], cyber: ['cyber_combi', 'cyber_plastron', 'cyber_jambieres', 'cyber_gants', 'cyber_bottes', 'cyber_cheveux'],
  cyborg: ['cyborg_katana'], mecha: [], q_homme: ['cheveux_h2', 'reb_veste', 'reb_pantalon', 'reb_bottes'], q_femme: ['cheveux_f1', 'sw_tshirt', 'sw_pantalon', 'sw_baskets'], bete_spider: [], bete_frog: [], bete_snake: [], bete_wasp: [], bete_rat: [],
};
const FPS = { pistolet_vise: 8, pistolet_tir: 10, pistolet_recharge: 9, fusil_vise: 8, fusil_tir: 10, fusil_recharge: 9, assaut_vise: 8, assaut_tir: 10, assaut_recharge: 9, idle: 8, idle_f: 8, idle_mil: 8, grenade: 11, touche2: 9, mort2: 8, mort3: 8, marche: 12, course: 14, marche_f: 12, course_f: 14, epee: 10, jab: 11, poing: 10, poing_g: 10, pied: 10, pied_g: 10, roulade: 11, touche: 9, mort: 8, epee1h: 11, epee2h: 11, hallebarde: 11, bouclier: 11, magie: 11, magie2: 11, magie_zone: 11, invoc: 11, lance: 13, lancer: 12, idle_combat: 7, idle_magie: 7, idle_epee: 7, idle_zombie: 7, idle_f2: 8, crochet: 13, combo_epee: 8, epee_lourde: 8, charge_epee: 10, charge_bouclier: 11, griffe: 10, ciseau: 8, pied_face: 12, pied_saute: 12, frappe: 10, projection: 10, tranche: 9, boule_feu: 10, teleport: 10, parade: 9, sabre: 9, armada: 7, chapa: 5, chapa2: 5, capoeira2: 5, au: 5, backflip: 7, grand_saut: 6, boxe: 7, boxe2: 5, blocage: 5, garde_boxe: 5, ginga: 5, bd_pret: 7, bd_uprock: 6, bd_brooklyn: 5, bd_uprock2: 5, bd_descente: 8, bd_footwork1: 5, bd_footwork2: 6, bd_footwork3: 5, bd_vers_freeze: 5, bd_freeze1: 5, bd_freeze2: 5, bd_crossleg: 6, bd_flair: 5, bd_1990: 5, bd_swipes: 5, bd_final: 5 };
const LOOP = { idle: 1, idle_f: 1, idle_mil: 1, marche: 1, course: 1, marche_f: 1, course_f: 1, idle_combat: 1, idle_magie: 1, idle_epee: 1, idle_zombie: 1, idle_f2: 1, garde_boxe: 1, ginga: 1, bd_pret: 1 };
const HIT_AT = { ...{}, pistolet_recharge: .4, fusil_recharge: .4, assaut_recharge: .4, pistolet_tir: .25, fusil_tir: .25, assaut_tir: .15, armada: 0.5, chapa: 0.5, chapa2: 0.5, capoeira2: 0.5, boxe: 0.35, boxe2: 0.35, crochet: .5, combo_epee: .3, epee_lourde: .4, charge_epee: .6, charge_bouclier: .6, griffe: .5, ciseau: .55, pied_face: .5, pied_saute: .6, frappe: .55, projection: .6, tranche: .5, boule_feu: .6, sabre: .5, epee1h: .5, epee2h: .55, hallebarde: .5, bouclier: .45, lancer: .6, lance: .6, magie: .55, magie2: .55, magie_zone: .55, epee: .5, jab: .45, poing: .45, poing_g: .45, pied: .5, pied_g: .5,
  ...{ tranche: .62, epee2h: .54, epee1h: .45, hallebarde: .48, pied: .56, pied_g: .56, crochet: .6, ciseau: .6, frappe: .46, armada: .42, jab: .28, poing: .32, boxe: .32, charge_epee: .55 } };
const defaultIdle = b => (b === 'freya' || b === 'free' || b === 'cyber' || b === 'q_femme') ? 'idle_f' : (b === 'rebel' || b === 'rebel_bloc' ? 'idle_mil' : 'idle');
const defaultGait = b => (b === 'freya' || b === 'free' || b === 'cyber' || b === 'q_femme') ? 'f' : 'm';
const IDX = {}, IMG = {};
// une partie des planches est rangée dans le stockage de fichiers de la page : sprites/assets.json donne leur adresse
let ASSETS = null;
async function loadAssets() {
  if (ASSETS) return;
  try { ASSETS = await (await fetch(BASE + 'sprites/assets.json')).json(); } catch (e) { ASSETS = {}; }
}
const spriteUrl = f => (ASSETS && ASSETS[f]) || BASE + 'sprites/' + f;
async function loadBody(b) {
  if (!IDX[b]) {
    await loadAssets();
    const ix = await (await fetch(spriteUrl(b + '.json'))).json();
    if (ix.nrect) {                                   // rectangles en binaire : int16 rangés par colonnes, compressés
      const raw = ix.bin64 ? new Blob([Uint8Array.from(atob(ix.bin64), c => c.charCodeAt(0))]) : await (await fetch(spriteUrl(b + '.bin'))).blob();
      const st = raw.stream().pipeThrough(new DecompressionStream('deflate'));
      ix.R = new Int16Array(await new Response(st).arrayBuffer());
    }
    IDX[b] = ix;
  }
  return IDX[b];
}
function rectOf(ix, l, an, d, f) {                    // [x, y, w, h, dx, dy(, planche)] ou null
  const pa = ix.patch && ix.patch[an];                 // animations refaites après coup : rangées dans des planches à part
  if (pa && pa[l]) { const D = pa[l]; return (D[d] && D[d][f]) || null; }
  const L = ix.layers[l]; if (!L || L[an] == null) return null;
  if (!ix.R) { const A = L[an][d]; return (A && A[f]) || null; }
  const i = L[an] + d * ix.anims[an].frames + f, n = ix.nrect, R = ix.R;
  return R[2 * n + i] ? [R[i], R[n + i], R[2 * n + i], R[3 * n + i], R[4 * n + i], R[5 * n + i]] : null;
}
function sheetImg(b, s) {
  const k = b + '__' + s;
  if (!IMG[k]) { const im = new Image(); im.src = spriteUrl(k + '.png'); IMG[k] = im; }
  return IMG[k];
}
function layerImg(b, l) {
  const s = IDX[b] && IDX[b].src && IDX[b].src[l];   // petits calques regroupés dans une planche commune
  const k = b + '__' + (s || l);
  if (!IMG[k]) { const im = new Image(); im.src = spriteUrl(k + '.png'); IMG[k] = im; }
  return IMG[k];
}
async function preload(a) {
  const ix = await loadBody(a.body);
  const ims = [...Object.keys(ix.layers).filter(isSkin), ...a.pieces].filter(l => ix.layers[l]).map(l => layerImg(a.body, l));
  const all = window.ARENA_PRELOAD_ALL;                // jeu : toutes les planches chargées ET décodées pendant l'écran de chargement
  for (const s of ix.patchFiles || []) if (all || s.startsWith('pk')) ims.push(sheetImg(a.body, s));
  if (all) for (const g of new Set(Object.values(ix.src || {}))) ims.push(sheetImg(a.body, g));
  await Promise.all([...new Set(ims)].map(im => (im.complete ? Promise.resolve() : new Promise(r => { im.addEventListener('load', r); im.addEventListener('error', r); })).then(() => all && im.naturalWidth && im.decode ? im.decode().catch(() => {}) : 0)));
}

// ---------- plateau iso
function resolve(body, anim) {
  const has = x => IDX[body] && IDX[body].anims[x];
  if (!IDX[body] || has(anim)) return anim;
  const tries = LOOP[anim] ? (anim.startsWith('course') ? ['course', 'marche', 'idle'] : anim.startsWith('marche') ? ['marche', 'idle'] : ['idle'])
    : anim.startsWith('mort') ? ['mort', 'roulade', 'jab'] : anim.startsWith('touche') ? ['touche', 'jab'] : ['jab', 'idle'];
  return tries.find(has) || anim;
}
function play(a, anim, onEnd) { a.anim = resolve(a.body, anim); a.t = 0; a.onEnd = onEnd || null; a.hitDone = false; warm(a); }
const frames = a => (IDX[a.body] && IDX[a.body].anims[a.anim] || { frames: 1 }).frames;
const comp = document.createElement('canvas'), cg = comp.getContext('2d');
const tint = document.createElement('canvas'), tg = tint.getContext('2d');
const HAIRCOL = {};
function hairColor(b, h) {                                  // couleur moyenne des pixels de la coupe (calculée une fois)
  const k = b + '__' + h; if (HAIRCOL[k]) return HAIRCOL[k];
  const pre = IDX[b] && IDX[b].haircol && IDX[b].haircol[h]; if (pre) return (HAIRCOL[k] = pre);
  const im = layerImg(b, h); if (!im.complete || !im.naturalWidth) return '#3a2a20';
  const c = document.createElement('canvas'); c.width = Math.min(256, im.naturalWidth); c.height = Math.min(256, im.naturalHeight);
  const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data;
  let R = 0, G = 0, B = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
  return (HAIRCOL[k] = n ? `rgb(${R / n * 0.8 | 0},${G / n * 0.8 | 0},${B / n * 0.8 | 0})` : '#3a2a20');
}
const sil = document.createElement('canvas'), sg = sil.getContext('2d');
// Recoloration : la luminosité de chaque pixel (rapportée à la luminosité moyenne de la peau ou de la coupe)
// module la couleur choisie ; plus sombre que la moyenne -> ombre, plus clair -> reflet vers le blanc.
const rc = document.createElement('canvas'), rg = rc.getContext('2d', { willReadFrequently: true });
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = (r, g, b) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const SKINREF = {};
function skinRef(b) {                                  // luminosité moyenne de la peau du corps (une fois, sur l'image d'attente)
  if (SKINREF[b]) return SKINREF[b];
  const ix = IDX[b]; const l = ['peau_torse', 'peau_tete', 'peau_bras', 'peau_corps', 'base'].find(l => ix.layers[l]); if (!l) return 0.6;
  const an = ix.anims.idle_f ? 'idle_f' : 'idle', r = rectOf(ix, l, an, 0, 0), im = r && (r[6] ? sheetImg(b, r[6]) : layerImg(b, l));
  if (!r || !im.complete || !im.naturalWidth) return 0.6;
  rc.width = r[2]; rc.height = r[3]; rg.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
  const d = rg.getImageData(0, 0, r[2], r[3]).data; let s = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { s += lum(d[i], d[i + 1], d[i + 2]); n++; }
  return (SKINREF[b] = n ? s / n : 0.6);
}
const LREF = {};
function layerRef(b, l) {                              // luminosité moyenne d'une pièce (sur quelques images d'attente)
  const k = b + '__' + l; if (LREF[k]) return LREF[k];
  const ix = IDX[b], an = ix.anims.idle_f ? 'idle_f' : 'idle'; let s = 0, n = 0, ok = true;
  for (const d of [0, 2, 4]) {
    const r = rectOf(ix, l, an, d, 0); if (!r) continue;
    const im = r[6] ? sheetImg(b, r[6]) : layerImg(b, l); if (!im.complete || !im.naturalWidth) { ok = false; continue; }
    rc.width = r[2]; rc.height = r[3]; rg.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
    const dd = rg.getImageData(0, 0, r[2], r[3]).data;
    for (let i = 0; i < dd.length; i += 4) if (dd[i + 3] > 128) { s += lum(dd[i], dd[i + 1], dd[i + 2]); n++; }
  }
  const v = n ? Math.max(0.06, s / n) : 0.5; if (ok && n) LREF[k] = v; return v;
}
function hueShifted(im, r, deg) {                    // rotation des teintes (les gris restent gris)
  rc.width = r[2]; rc.height = r[3]; rg.clearRect(0, 0, r[2], r[3]); rg.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
  const id = rg.getImageData(0, 0, r[2], r[3]), d = id.data, t = deg * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
  const m = [.213 + c * .787 - sn * .213, .715 - c * .715 - sn * .715, .072 - c * .072 + sn * .928,
             .213 - c * .213 + sn * .143, .715 + c * .285 + sn * .140, .072 - c * .072 - sn * .283,
             .213 - c * .213 - sn * .787, .715 - c * .715 + sn * .715, .072 + c * .928 + sn * .072];
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const R = d[i], G = d[i + 1], B = d[i + 2];
    d[i] = m[0] * R + m[1] * G + m[2] * B; d[i + 1] = m[3] * R + m[4] * G + m[5] * B; d[i + 2] = m[6] * R + m[7] * G + m[8] * B; }
  rg.putImageData(id, 0, 0); return rc;
}
function hairRef(b, h) { const c = hairColor(b, h); const m = /^#/.test(c) ? hex(c) : (c.match(/\d+/g) || [90, 60, 40]).map(Number); return Math.max(0.08, lum(...m) / 0.8); }
function recolored(im, r, cols, ref) {               // -> canevas recolorié du morceau r ; cols : 1 couleur ou dégradé de haut en bas
  rc.width = r[2]; rc.height = r[3]; rg.clearRect(0, 0, r[2], r[3]); rg.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
  const id = rg.getImageData(0, 0, r[2], r[3]), d = id.data, C = cols.map(hex), H = r[3];
  for (let y = 0; y < H; y++) {
    let T = C[0];
    if (C.length > 1) { const t = H > 1 ? y / (H - 1) * (C.length - 1) : 0, k = Math.min(C.length - 2, Math.floor(t)), u = t - k; T = [0, 1, 2].map(j => C[k][j] + (C[k + 1][j] - C[k][j]) * u); }
    for (let x = 0; x < r[2]; x++) {
      const i = (y * r[2] + x) * 4; if (!d[i + 3]) continue;
      const s = lum(d[i], d[i + 1], d[i + 2]) / ref;
      for (let j = 0; j < 3; j++) d[i + j] = s <= 1 ? T[j] * s : T[j] + (255 - T[j]) * Math.min(1, (s - 1) * 0.7);
    }
  }
  rg.putImageData(id, 0, 0); return rc;
}
// Les images assemblées sont gardées en cache : sur téléphone, redessiner chaque image depuis les grandes planches
// à chaque affichage forçait le navigateur à les redécoder sans arrêt (animations au ralenti).
const FCACHE = new Map(), FCACHE_MAX = window.ARENA_FCACHE_MAX || 220;
let OUTLINE = null;
// Mouvements au sol (capoeira, breakdance) : les clips d'origine font monter ou descendre le corps entier,
// le perso semblait marcher dans les airs ou s'enfoncer. Image par image, on pose le point le plus bas au sol.
const GROUNDED = /^(bd_|ginga$|capoeira2$|au$|chapa$|chapa2$)/, GOFF = new Map();
function groundOff(ix, an, d, f) {
  if (!GROUNDED.test(an)) return 0;
  const k = ix.cell + '|' + an + '|' + d + '|' + f; if (GOFF.has(k)) return GOFF.get(k);
  const skin = Object.keys(ix.layers).filter(l => l.startsWith('peau_'));
  const low = (a, dd, ff) => { let m = -1; for (const l of skin) { const r = rectOf(ix, l, a, dd, ff); if (r) m = Math.max(m, r[5] + r[3]); } return m; };
  const ref = ix._gref ??= low(ix.anims.idle_f ? 'idle_f' : 'idle', 0, 0), lo = low(an, d, f);
  const v = lo < 0 || ref < 0 ? 0 : ref - lo; GOFF.set(k, v); return v;
}
function composite(a, fOverride) {
  const ix = IDX[a.body]; if (!ix) return null;
  const [cw, ch] = ix.cell;
  const mirror = a.dir >= 5, d = mirror ? 8 - a.dir : a.dir;      // directions 5-7 = miroir de 3-1
  const f = fOverride ?? Math.min(frames(a) - 1, Math.floor(a.t));
  const key = [a.body, a.pieces.join(','), a.shoesUnder ? 1 : 0, a.anim, d, f, mirror ? 1 : 0, a.skin || '', (a.hairCols || []).join(','), JSON.stringify(a.colors || {})].join('|');
  const ax = (mirror ? cw - ix.anchor[0] : ix.anchor[0]) + 1, ay = ix.anchor[1] + 1 - groundOff(ix, a.anim, d, f);
  const hit = FCACHE.get(key);
  if (hit) { FCACHE.delete(key); FCACHE.set(key, hit); return { canvas: hit, ax, ay }; }
  if (comp.width !== cw + 2 || comp.height !== ch + 2) { comp.width = cw + 2; comp.height = ch + 2; }
  let complete = true;
  const back = d >= 3;                                           // perso vu de dos : la cape passe devant
  const bySlot = {}; for (const p of a.pieces) { const s = ix.catalog[p] && ix.catalog[p].slot; if (s) (bySlot[s] ??= []).push(p); }
  // morceaux de peau recouverts par une pièce portée : cachés (sauf le crâne, peint de la couleur des cheveux)
  const hidden = new Set(a.pieces.flatMap(p => (ix.catalog[p] && ix.catalog[p].slot !== 'cheveux' && ix.catalog[p].covers) || []));
  if ((bySlot.tete || []).some(hidesHair)) delete bySlot.cheveux;
  const hair = (bySlot.cheveux || [])[0];
  const skin = Object.keys(ix.layers).filter(l => isSkin(l) && !hidden.has(l.slice(5)));
  const draw = a.shoesUnder ? DRAW.map(s => s === 'jambes' ? 'pieds' : s === 'pieds' ? 'jambes' : s) : DRAW;
  const order = [...(back ? [] : bySlot.dos || []), ...skin, ...draw.flatMap(s => bySlot[s] || []), ...(back ? bySlot.dos || [] : [])];
  cg.clearRect(0, 0, comp.width, comp.height);
  cg.save(); if (mirror) { cg.translate(comp.width, 0); cg.scale(-1, 1); }
  for (const l of order) {
    const r = rectOf(ix, l, a.anim, d, f);
    const im = r && r[6] ? sheetImg(a.body, r[6]) : layerImg(a.body, l);
    if (!r) continue;
    if (!im.complete || !im.naturalWidth) { complete = false; continue; }
    const hcols = a.hairCols && a.hairCols.length ? a.hairCols : null;
    if (l === 'peau_crane' && hair) {                     // crâne sous les cheveux : rempli de leur couleur
      tint.width = r[2]; tint.height = r[3]; tg.globalCompositeOperation = 'source-over';
      tg.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
      if (hcols) { const c = hex(hcols[0]).map(v => v * 0.8 | 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = `rgb(${c})`; }
      else { tg.globalCompositeOperation = 'source-in'; tg.fillStyle = hairColor(a.body, hair); }
      tg.fillRect(0, 0, r[2], r[3]);
      cg.drawImage(tint, 1 + r[4], 1 + r[5]); continue;
    }
    if (a.skin && isSkin(l)) { cg.drawImage(recolored(im, r, [a.skin], skinRef(a.body)), 1 + r[4], 1 + r[5]); continue; }
    if (hcols && l === hair) { cg.drawImage(recolored(im, r, hcols, hairRef(a.body, hair)), 1 + r[4], 1 + r[5]); continue; }
    const ec = a.colors && a.colors[l];
    if (ec && ec.c) { cg.drawImage(recolored(im, r, [ec.c], layerRef(a.body, l)), 1 + r[4], 1 + r[5]); continue; }
    if (ec && ec.h) { cg.drawImage(hueShifted(im, r, ec.h), 1 + r[4], 1 + r[5]); continue; }
    if (l === 'cyborg_katana') {                          // lame de 1 px : épaissie (acier sombre) + fil brillant, sinon on dirait un bâton
      cg.save(); cg.filter = 'brightness(0.55) saturate(0.6)';
      for (const [ox, oy] of [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [2, 1], [1, 2]]) cg.drawImage(im, r[0], r[1], r[2], r[3], 1 + r[4] + ox, 1 + r[5] + oy, r[2], r[3]);
      cg.filter = 'brightness(1.5)'; cg.drawImage(im, r[0], r[1], r[2], r[3], 1 + r[4], 1 + r[5], r[2], r[3]); cg.restore(); continue;
    }
    cg.drawImage(im, r[0], r[1], r[2], r[3], 1 + r[4], 1 + r[5], r[2], r[3]);
  }
  cg.restore();
  // contour sombre de 1 px autour du perso assemblé
  const out = complete ? document.createElement('canvas') : sil, og = complete ? out.getContext('2d') : sg;
  if (out.width !== cw + 2 || out.height !== ch + 2) { out.width = cw + 2; out.height = ch + 2; }
  og.clearRect(0, 0, out.width, out.height);
  og.globalCompositeOperation = 'source-over';
  for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) og.drawImage(comp, ox, oy);
  OUTLINE = OUTLINE || '#120e1a';
  og.globalCompositeOperation = 'source-in'; og.fillStyle = OUTLINE; og.fillRect(0, 0, out.width, out.height);
  og.globalCompositeOperation = 'source-over'; og.drawImage(comp, 0, 0);
  if (complete) { FCACHE.set(key, out); while (FCACHE.size > FCACHE_MAX) FCACHE.delete(FCACHE.keys().next().value); }
  return { canvas: out, ax, ay };
}
// au lancement d'une animation, toutes ses images sont assemblées d'un coup (un seul décodage des planches)
function warm(a) {
  if (!IDX[a.body]) return;
  for (let f = 0; f < frames(a); f++) composite(a, f);
}
window.ArenaSprites = { IDX, loadBody, preload, composite, warm, resolve, frames, LOOP, FPS, DEFAULTS, defaultIdle, defaultGait, SETS };
})();
