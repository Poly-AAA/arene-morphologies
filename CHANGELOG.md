# Versions

## v0.88 (6 décembre 2026) — demande de Sou (étape 3 : hub carrière, 1re partie)
- **🏟️ Carrière** (bouton au camp), avec barres Fans, Ultras, Fatigue, Or :
  - **Équipe** (après l'Examen) : des équipes te font des offres selon ta valeur (fans + ultras + niveau) ; tu signes, tu touches un salaire à chaque victoire et tu as **2 coéquipiers** avec un caractère (fier, chaleureux, sarcastique, loyal, ambitieux, anxieux). **Parler** : une phrase, 3 réponses ; la relation monte ou baisse selon ton ton ET son caractère (un sarcastique aime qu'on le chambre, un anxieux déteste). Relation ≥ 5 : il se bat un niveau au-dessus ; ≤ −6 : il quitte l'équipe. **⚔️ Combat en équipe** 3 contre 3 avec eux.
  - **Sponsors** : les marques de la version 2D (Lampes Vesper, Huiles d'Ocre, Trois Lunes, Feu Froid) signent selon ta valeur (et tes ultras pour la plus grosse) et paient à chaque victoire.
  - **Fans et ultras** : +fans à chaque victoire (plus en Ligue), parfois un ultra en plus ; une défaite fait partir des fans, et parfois un ultra déçu.
  - **Activités** (2 par jour, un combat = jour suivant) : séances d'entraînement (+XP), presse, sorties, rencontres, repos ; elles changent fans, ultras, relations et fatigue (au-dessus de 70 de fatigue, tu commences les combats avec moins de PV).
  - **Commerce** : boutique renouvelée après chaque combat, et revente de ton équipement.


## v0.87 (6 décembre 2026) — demande de Sou (étape 2 : inventaire façon Dofus)
- **🎒 Inventaire** (bouton au camp) : ton perso au milieu avec ce qu'il porte, les 12 emplacements autour (coiffe, amulette, cape, torse, ceinture, gants / arme, bouclier, 2 anneaux, jambes, bottes), tes PV/PA/PM et caractéristiques, puis ton sac **filtré par catégorie** (Tout, Armes, Tête, Haut, Bas, Bijoux).
- Toucher un objet ouvre sa fiche, **comparée à ce que tu portes** (+/− en vert/rouge), avec Équiper / Retirer. Toucher un emplacement ouvre l'objet porté et filtre le sac sur sa catégorie. Seul le sac défile.
- L'équipement porté redevient la tenue visible en combat.


## v0.86 (6 décembre 2026) — demandes de Sou (étape 1 : combat) + retours de Grok (issue #27)
- **4 sorts équipables** + les sorts de ton arme (au lieu de 8 + arme). Au départ : tes 2 meilleures attaques, 1 soutien et la Roulade ; change-les dans le choix des sorts (4 maximum).
- **Chaque sort a son identité** : rendement et écart de dégâts propres (Jab fiable 6-8, Final breakdance 14-48, Éclair très aléatoire…), au lieu de dégâts presque identiques partout.
- **PA minimum par sort** : une amélioration « −1 PA » ne descend jamais sous un plancher (2 PA pour un sort à 3 PA, 3 pour un sort à 5 PA…). Le Jab reste à 2 PA.
- **Les caractéristiques pèsent beaucoup plus** : dégâts (Force/Intelligence/Chance/Agilité selon l'élément, effet ~2,5× plus fort), soins et boucliers (Intelligence), **esquive** (Agilité : 3 % + 0,5 %/point, max 35 %, aussi contre les coups ennemis), **coups critiques** (Chance : 2 % + 0,4 %/point, max 30 %).
- **Menu Caractéristiques façon Dofus** (bouton au camp) : 5 points par niveau à placer toi-même, coût par paliers (1, 2, 3…) dont la longueur dépend de ta génération (plus la caractéristique était haute au tirage, plus le palier est long), Vitalité toujours 1 point, **points non retirables**.
- **Beaucoup plus d'améliorations de sorts** : Précis (critiques), Vampire/Sangsue (vol de vie), Entrave/Glacial (la cible perd des PM), Brûlant (brûlure), Étourdissant (la cible passe son tour), Perforant (fonctionne enfin), Assassin… Chaque sort tire 3 choix par palier dans cette réserve. Soins : Généreux/Puissant (+soin) en plus de −PA/portée.
- Panneau d'amélioration simplifié (plus de détails techniques ni de règle graduée), message de confirmation après le choix. Mode test : coût des sorts à jour. Roulade : toucher une case rouge non atteignable roule vers la case la plus proche. XP des sorts : petit badge en coin, présent dès le début du combat.


## v0.85 (6 décembre 2026) — retours de Grok (issue #26)
- **Roulade en un toucher** : sélectionne la Roulade, touche une case rouge : le héros roule (avant il fallait viser puis confirmer, et le 2e toucher annulait).
- **Ennemi trop loin pour frapper ce tour-ci** (les « Fuyard ») : toucher l'ennemi fait se rapprocher au maximum (« je me rapproche au maximum ») au lieu de seulement « Hors de portée ».
- **« DÉFAITE… »** s'affiche en grand quand on perd un combat d'entraînement (comme « VICTOIRE ! »).
- **Soin refusé si tes PV sont pleins** (« le soin serait perdu »), sans dépenser de PA.
- Barre d'XP des sorts : chiffre blanc bien lisible ; noms de sorts de nouveau sur 2 lignes.


## v0.84 (6 décembre 2026) — demandes de Sou
- **Les Portes n'éliminent plus** : c'était de la pure chance. L'endurance qui te reste à la sortie devient tes PV au début du Combat d'admission (25 % minimum). Les règles sont expliquées avant de choisir.
- **Soins et boucliers lançables à chaque tour** (Régénération, Soin, Bouclier…) : plus de règle « un par tour sur deux », le coût en PA suffit.
- **Améliorations de la Roulade (et des sorts sans dégâts)** : elles gardent l'animation du sort (plus de coup de poing à la place de la roulade). Roulade : +1 case de portée ou −1 PA. Soins/buffs : −1 PA ou +portée. Les anciennes améliorations déjà choisies ne changent plus l'animation non plus.
- **PA et PM varient au tirage** : de 5 à 7 PA et de 2 à 4 PM selon le perso (un perso avec plus de PA/PM a un peu moins de vitalité, pour rester équilibré).


## v0.83 (6 décembre 2026) — retours de Grok (issue #25)
- **XP des sorts lisible en combat** : barre plus épaisse avec le chiffre dedans (« 7/12 ») sous chaque bouton.
- Le message qui explique l'XP des sorts s'affiche au premier lancer de la partie (avant il ratait les sorts déjà entamés).
- « VICTOIRE ! » s'affiche en haut de l'écran : il ne cache plus les boutons Soigner du camp.
- Coût en PA : pastille un peu plus grosse.


## v0.82 (6 décembre 2026) — retours de Grok (issue #24)
- **XP des sorts visible** : une barre orange sous chaque bouton de sort montre l'avancée vers la prochaine amélioration (12, 35 puis 70 lancers). Au premier lancer, un message explique que les sorts s'améliorent en les utilisant.
- **« VICTOIRE ! »** s'affiche en grand à la fin d'un combat gagné, avant les défis et les récompenses.
- Coûts en PA encore plus gros sur les boutons.


## v0.81 (6 décembre 2026) — demande de Sou
- **−1 PA vraiment utilisable** : le bouton du sort se grisait encore selon l'ancien coût (Boule de feu améliorée à 3 PA restait grisée avec 3 PA → un seul lancer par tour avec 6 PA). Le grisage, l'attaque du bouton ● et le journal utilisent maintenant le coût amélioré : 2 Boules de feu par tour avec 6 PA (vérifié).


## v0.80 (6 décembre 2026) — demande de Sou
- **Amélioration « Rapide (−1 PA) » visible** : le coût affiché dans la barre de sorts (et dans le journal « F1 2 PA ») tient compte des améliorations. Le PA retiré au lancement était déjà le bon, mais la barre montrait toujours l'ancien coût, d'où l'impression que ça ne marchait pas. Les cases jaunes et l'attaque automatique utilisent aussi le vrai coût.


## v0.79 (6 décembre 2026) — retours de Grok (issue #23)
- **Avantage de Nadra annoncé par Max Volt** au début du Duel (bulle du présentateur), en plus de la bulle verte et du journal.
- **Écran d'élimination : le dernier coup reçu** est indiqué (« Dernier coup reçu : Garde Ferro : Frappe lourde −24 PV »).
- **Garde Ferro au même niveau que toi** (les persos sans attaque à distance perdaient trop souvent).
- Un seul message « Hors de portée » (plus de doublon bandeau + journal). Soin/Bouclier : « Un seul soin ou bouclier par tour sur deux : tu en as déjà lancé un ».


## v0.78 (6 décembre 2026) — retours de Grok (issue #22)
- **On voit le coup qu'on reçoit** : « Sève : Frappe lourde −24 PV » en bulle quand l'ennemi te frappe.
- **Avantage de Nadra lisible** : bulle 4 s + écrit dans le journal (« Avantage de Nadra : Sève blessé·e »).
- **Réputation affichée sur le moment** : « ⭐ Réputation +1 auprès de Nadra » à la Porte de feu, « ⭐ Réputation +2 / ✖ −2 » après chaque réponse à l'Entretien.
- **Combats de l'examen rééquilibrés** : Garde Ferro et ton rival un niveau au-dessus de toi (au lieu de deux) et moins équipés ; un rival écrasant au Duel final pour un perso niveau 3, c'était trop.
- Traversée : la règle dit que toute la zone rouge (case + 4 voisines) est mortelle. Message « Trop loin : va sur une case jaune » raccourci ; un seul message à la fois à l'écran.


## v0.77 (6 décembre 2026) — retours de Grok (issue #21)
- **L'avantage de Nadra s'applique vraiment** : avec une bonne réputation, ton rival commence le Duel final à 75 % de ses PV (bulle « … part blessé·e : l'avantage de Nadra ») ; avec une mauvaise, il part renforcé. Avant, ses PV étaient remis au maximum au lancement du combat.
- **Coup à 0 expliqué dans le journal** : « Tir au pistolet → Raté (65 % de chances) » ou « → Esquive ! » au lieu de « → 0 » (les armes à feu peuvent rater selon la distance).
- **Portes : messages clairs** : « Réussi : Porte bleue s'ouvre ! Sans surprise. » / « Échec : Porte grise reste fermée. Pas de chance, c'était la porte sûre ! −8 % d'endurance ». Le ton suit le risque pris.


## v0.76 (6 décembre 2026) — retours de Grok (issue #20) + examen vérifié de bout en bout
- **Examen complet vérifié** (Traversée → Portes → Garde Ferro → Entretien → Duel → agent → Ligue).
- **Correction : la réputation gagnée aux Portes et à l'Entretien était perdue** (écrasée en passant à l'épreuve suivante) : le Duel final était donc toujours « équitable ». Tes réponses comptent enfin pour le duel.
- **Traversée plus tendue** : 16 pas (chemin le plus court toujours ≤ 12), case actuelle du drone encadrée en pointillés, titre « Épreuve 1 sur 5 » (le « 5 » en police pixel se lisait « 8 »).
- Après un pas à la croix, l'attaque n'apparaît plus sélectionnée ; à 0 PM, le message dit « Plus de PM pour t'approcher ».


## v0.75 (6 décembre 2026) — retours de Grok (issue #19)
- **La croix de déplacement marche toujours** : avec une attaque sélectionnée, elle passait en mode visée (changer de cible) et ne bougeait pas le héros. Face à un seul ennemi (ou sans autre cible dans cette direction), elle annule la visée et fait le pas.
- **La Traversée** : croix rouges bien vives (là où le drone sera après ton pas), la position actuelle du drone en rouge très léger.


## v0.74 (6 décembre 2026) — retours de Grok (issue #18)
- **Sort choisi mais cible trop loin** : au lieu de seulement « Hors de portée », le héros marche vers la case la plus proche d'où ce sort la touche (« Trop loin (3 cases) : je m'approche… »), s'il a les PM. En vue isométrique, un perso juste « au-dessus » de l'autre à l'écran est en diagonale, donc à 2 cases : c'est pour ça que l'œil se trompe.
- **Coup à 0 visible** : « 0 · Résisté » (ou « Bouclier X » quand le bouclier absorbe), et « Esquive ! » écrit aussi dans le journal.
- **Bulles « Je m'approche… / prêt »** juste au-dessus de la croix : elles ne cachent plus les persos.


## v0.73 (6 décembre 2026) — retours de Grok (issue #17)
- **Toucher le corps ou la tête de l'ennemi frappe vraiment**, des 4 côtés (testé : pieds, corps, tête, ennemi devant/derrière/gauche/droite). Deux causes : la zone de toucher ne couvrait pas la tête, et un toucher hors du plateau (la tête d'un perso au bord dépasse) était ignoré.
- Bulles « Je m'approche… / prêt » plus bas : plus cachées par la bannière des défis.
- **Coûts en PA des sorts lisibles** : pastille bleue pleine, chiffre blanc plus gros.


## v0.72 (6 décembre 2026) — retours de Grok (issue #16)
- **La frappe part à nouveau quand on touche le corps de l'ennemi** : au contact, les persos sont dessinés un peu écartés, mais la zone de toucher restait à l'ancien endroit ; le toucher tombait à côté et annulait le sort. La zone suit maintenant le perso dessiné (et est un peu plus large), et toucher juste à côté de la cible visée frappe aussi.
- Messages : plus de « (ou ●) » qui prêtait à confusion ; le message « Trop loin… » passe au-dessus des icônes.
- Le bouton **Ligue** ne clignote plus au camp avant la fin de l'examen.


## v0.71 (6 décembre 2026) — retours de Grok (issue #15)
- **Cases jaunes** : parmi les cases vertes, celles d'où une de tes attaques touche l'ennemi sont en jaune. Toucher l'ennemi quand il est trop loin = le héros marche tout seul jusqu'à la case jaune la plus proche, puis tu touches encore pour frapper.
- **Message « trop loin » qui tient dans l'écran** (sur deux lignes si besoin, reste plus longtemps).
- **La Traversée** : la croix rouge vive montre où chaque drone sera **après** ton pas (c'est elle qui élimine) ; avant, la croix était dessinée autour de sa position actuelle, d'où l'impression d'être pris « en diagonale ».
- **Combat d'entraînement** : on le commence toujours avec tous ses PV.


## v0.70 (6 décembre 2026) — retours de Grok (issue #14)
- **Nouvelle aventure recommence tout** : l'examen repart de l'épreuve 1 avec la cinématique (avant, le nouveau perso reprenait l'examen là où l'ancien en était).
- **En rouvrant le jeu, on arrive au camp** (bouton Examen ou Ligue), plus dans un combat lancé tout seul. Avant l'examen réussi, le bouton de combat du camp s'appelle « Combat d'entraînement (ne compte pas pour l'examen) ».
- **Frapper au contact, en deux touchers** : toucher un ennemi prépare automatiquement la meilleure attaque qui l'atteint (« Armada prêt : touche encore… »), toucher encore = le coup part. Le bouton ● fait pareil sur l'ennemi le plus proche. Si rien ne l'atteint : « rapproche-toi (cases vertes) ».
- **Tes sorts de zone ne te touchent plus** (Armada au corps à corps te blessait toi-même).


## v0.69 (6 décembre 2026) — retours de Grok (issue #13)
- **Tirage** : le bouton s'appelle « Tire d'abord un perso » tant qu'aucune carte n'est tirée, et le toucher lance le tirage (avant, « Garder ce perso » ne répondait pas).
- **Nouveau candidat** : écran noir puis cinématique de l'examen directement, sans combat qui apparaît derrière.
- **La Traversée** : bouton **Attendre** (3 attentes gratuites, ensuite 1 pas), message « Bloqué » + vibration contre un mur, flèche qui montre où va chaque drone, zone de détection dessinée en croix, plus jamais de mur sur la ligne d'un drone (un drone pouvait être caché dans un mur), bouton **Quitter l'épreuve** (tu la recommences plus tard). Tout tient dans l'écran.
- **Cinématique** : l'examinatrice **Nadra** se présente, et les deux autres candidats apparaissent avant ton rival.
- **Combat d'admission** : le Garde Ferro vient au contact (cerveau Tacleur+Agressif) au lieu de fuir ; ton rival du Duel final est imprévisible (Lunatique).


## v0.68 (6 décembre 2026) — retours de Grok (issue #12)
- **Barre de sorts : les anciens persos récupèrent leurs 13 sorts** (un perso tiré avant la v0.63 n'avait que les 6 sorts par défaut, sans soutien). Avec une arme à deux mains (3 sorts d'arme), on retire une attaque, jamais un soutien.
- **Cases atteignables bien visibles** (vert clair) : toucher une case verte = le héros y marche, plus besoin de la croix case par case.
- **Chiffres de dégâts, « Raté », « Esquive »** restent ~1,8 s à l'écran au lieu de ~1,1 s.
- **Caméra** : zoom un peu moins fort et cadrage qui ne déborde plus du plateau au-delà du nécessaire.


## v0.67 (6 décembre 2026) — la vraie aventure commence : l'Examen d'entrée
- **Examen d'entrée télévisé avant la Ligue** (façon Hunter x Hunter) : cinématique d'ouverture avec nos persos en scène, présentateur **Max Volt** qui commente en bulles (entrées, morts, ratés, combos), examinatrice **Nadra**, rivaux Kaïto, Sève et Dranko.
- **5 épreuves variées**, pas que des combats : la **Traversée** (grille piégée avec drones qui patrouillent), les **Portes** (3 salles, 3 portes, choix risqués), l'**Entretien** (tes réponses changent comment on te traite, façon Mass Effect) et **2 combats durs** contre des examinateurs.
- **Élimination définitive** : si tu meurs pendant l'examen, ton perso est éliminé et tu recommences un tirage. Après l'examen (Ligue), plus de mort définitive.
- Une fois admis : scène de l'agent, puis la **Ligue La Rue** s'ouvre au camp.
- **XP des sorts à l'usage** : chaque sort gagne de l'XP quand tu l'utilises (beaucoup plus long qu'avant). À chaque palier, **tu choisis l'amélioration** (dégâts, portée, PA, double/triple tir, effets…) au lieu d'un simple bonus de poussée.
- **Plus d'équipement gratuit** au départ : on commence avec l'arme du tirage.
- **Croix de déplacement plus petite** (à confirmer avec Sou).


## v0.66 (6 décembre 2026) — retours de Grok (issue #11)
- **Barre de 10 sorts sur 2 rangées** (au lieu de 6) : sorts de l'arme + jusqu'à 8 sorts choisis, soutiens compris. La croix et le bouton 🧪 se placent au-dessus de la barre.
- **Portée plus claire** : l'aperçu au-dessus de l'ennemi donne la distance quand il est hors de portée (« ✕ 4 cases · ≈7-10 »). En vue isométrique, deux persos côte à côte à l'écran sont souvent à 2 ou 4 cases (les cases voisines sont en diagonale) : vérifié, les persos sont bien dessinés sur leur vraie case.
- **Caméra** : zoom limité, on garde plus de plateau à l'écran.
- Aperçu des dégâts qui ne sort plus de l'écran ; tirage : les 2 soutiens font partie des 8 premiers sorts emportés.


## v0.65 (6 décembre 2026)
- **Bouton « 🔄 Nouvelle aventure (nouveau perso) »** en bas du camp : après confirmation, efface le perso, ses sorts, ses améliorations et la saison de ligue, puis relance le tirage (questionnaire, ADN, 13 sorts).


## v0.64 (6 décembre 2026) — retours de Grok (issue #10)
- **↻ relance un combat avec TON perso** (tirage, 13 sorts, tenue, ligue) et non plus le combat libre de la version 2D (c'était lui qui donnait 188 PV / 7 PA et les sorts d'avant).
- **Carte du tirage = valeurs réelles du combat** (PA, PM, PV) ; les 13 sorts sont rangés par catégorie (Base, Déplacement, Soutien, Attaque). Correction : les déplacements comptaient comme soutiens, il y a maintenant toujours 2 vrais soutiens (Soin, Bouclier d'énergie, Cri de guerre…).
- **Obstacles en relief** (blocs bien visibles) ; quand un sort est refusé pour ligne de vue, **la case qui bloque clignote en rouge**.
- **Érosion écrite en toutes lettres** aussi dans la barre de PV (« Érosion −8 »).
- **Mode test** : changer l'arme ne déshabille plus le perso (on part de sa tenue actuelle).
- **Caméra** : plateau centré quand on le voit presque en entier (plus de pointe gauche coupée), suivi des combattants quand on zoome.
- PV écrits sous chaque perso ; aperçu des dégâts plus gros.


## v0.63 (6 décembre 2026) — demandes de Sou + retours de Grok (issue #9)
- **13 sorts attribués au tirage du perso** (3 de base + 1 déplacement + 2 soutiens + 7 attaques), tirés selon les caractéristiques : plus une caractéristique est haute, plus les sorts de son élément sortent souvent ; tirage aléatoire mais équilibré, sans doublon. Ils s'affichent sur la carte du tirage. On ne gagne plus de sort à chaque niveau.
- **À chaque niveau : une amélioration choisie par le joueur** (quel sort, puis une amélioration parmi 3 : dégâts, PA, portée, double frappe, perforant, finisseur…).
- **Sorts de soutien** : Soin, Régénération, Bouclier d'énergie, Armure de pierre, Cri de guerre (+25 % de dégâts pendant 2 tours), Accélération (+2 PM).
- **Chiffres plus gros et plus lisibles**, même police (dégâts, PV sous les persos, étiquettes, coûts des sorts, PV du héros, ligne d'info). « Raté » et « Esquive » en grand.
- **Invocation** : un drone (Mécha) bien visible, qui apparaît sur une case libre à côté du héros (plus jamais dans un mur).
- **Érosion** (perte de PV max, mécanique Dofus) : réduite à 10 % et écrite en toutes lettres (« Érosion −8 PV max »).
- Ligue : ton niveau dans le classement ; l'exploit +1 seulement contre un rival qui a vraiment plus de points.


## v0.62 (6 décembre 2026) — la Ligue (division 1 « La Rue ») + retours de Grok (issue #8)
- **Ligue** (bouton 🏆 dans le camp) : 16 combattants (toi + 15 rivaux IA avec nom, ADN, style de cerveau, qui montent de niveau pendant la saison), 15 journées, un match par journée contre un rival, les autres jouent entre eux. Victoire 3 points ; revanche gagnée +1 ; exploit contre un mieux classé +1. Classement (3 premiers montent, 3 derniers descendent), historique de tes matchs, provocations des rivaux, fin de saison et nouvelle saison.
- **Progression jusqu'au niveau 20** sur la saison ; **à chaque niveau, un nouveau sort à choisir parmi 3**. La barre ne propose que les sorts appris (le 🧪 Mode test peut tout débloquer pour tester).
- **Pas de mort définitive** : une défaite laisse le perso à 35 % de ses PV et lui coûte 10 % de son argent.
- **Visée (Grok)** : les persos reprennent leur taille d'origine (ils étaient 15 % plus grands et se masquaient l'un l'autre en vue isométrique : un ennemi 2 cases derrière paraissait collé) ; au contact, les deux persos s'écartent un peu ; **dégâts prévus affichés au-dessus de l'ennemi** quand un sort est sélectionné (en rouge avec ✕ s'il est hors de portée ou sans ligne de vue).
- **Caméra** : les deux combattants restent à l'écran (plus de plateau coupé).
- Mode test : rappel des combos d'éléments ; message « appliqué au prochain combat » ; plus de sort en double dans la barre.


## v0.61 (5 décembre 2026) — équilibrage
- **Même rendement pour tous** : les dégâts de chaque sort sont recalculés pour que la magie, le physique et les armes rapportent autant de dégâts par PA (4,4 au corps à corps, un peu moins avec la portée ; zone −15 %, recul −5 %, charge −10 % ; précision et nombre de coups comptés). **Armes à feu : −20 % en plus.**
- **Améliorations à animations multiples** : palier 2 « Double frappe / Double tir » (l'animation est jouée 2 fois) ; nouveau palier 3 : « Triple frappe / Triple tir », « Rafale ×4 » pour les armes à feu (4 tirs), « Enchaînement », ou « Ultime » (animation la plus forte). Chaque coup en plus baisse un peu les dégâts par coup pour rester équilibré.


## v0.60 (5 décembre 2026)
- **Attaque physique de l'arme**, en plus de ses sorts : frappe à l'épée, à l'espadon, au katana, à la hache, au marteau, coup de lame (dague, couteau), frappe à la hallebarde (portée 2), coup de crosse (armes à feu), frappe au bouclier. Elle passe en premier dans la barre.
- **Armes à feu affaiblies** : dégâts baissés (pistolet 9-13, fusil 12-17, tir visé 16-21, rafale 3 × 5-8, coup par coup 8-11), précision baissée (pistolet 75 %, fusil 72 %, tir visé 85 %, rafale 58 %, coup par coup 70 %), −5 % par case au-delà de 1 (au lieu de −4 %), 90 % maximum ; rafale et tir visé : 1 tour de relance. **Les armes à feu ennemies peuvent rater aussi.**


## v0.59 (5 décembre 2026) — retours de Sou et de Grok (issue #7)
- **Sorts d'arme donnés par l'arme équipée** : 1 sort par main, 2 pour une arme à deux mains (pistolet : tir ; fusil : tir + tir visé ; fusil d'assaut : rafale + coup par coup ; épée : coup d'épée ; espadon : taille + combo lourd ; katana : sabre + enchaînement ; hache : lancer ; marteau : coup de marteau + charge ; dague/couteau : coup de dague ; hallebarde : coup + lancer de lance ; bouclier en main gauche : coup de bouclier). Ils ne se choisissent plus à la main ; l'ennemi suit la même règle.
- **Le héros ne disparaît plus au tir** : les planches des armes à feu étaient incomplètes (corps manquant), refaites. L'image rémanente turquoise et le flash blanc sont allégés : on voit toujours le perso.
- **Projectiles visibles** : balles, boule de feu, sort direct, lance, hache, grenade, huile partent quand la main est tendue et volent jusqu'à la cible ; le coup tombe à l'arrivée. **Raté ou esquivé, le projectile passe à côté et retombe.**
- **Niveau des sorts** (monte avec l'usage, sans limite) : projectile plus gros et plus rapide à chaque niveau ; effets d'impact plus grands.
- **Esquive** : petit saut de côté au lieu de rien.
- **Bandeau « ★ ÉVEILLÉ »** centré en haut, il ne cache plus le perso ni ne sort de l'écran.
- **CàC** : le jab reste un jab (plus de coup d'arme caché à −69).
- **Équipement : aperçu de la vraie pièce 3D** dans le camp au lieu d'une icône. Chaque panoplie du jeu a sa tenue attitrée (Vagabond Kintsugi → rebelle, Bastion → bloc, Astre/Onyx → cyber, Aube/Lagon → streetwear, Sylve/Bandelettes → médiéval, Vannier/Sauge → free, Encre → monstre…).
- **Tirage du perso au premier lancement**, avec un petit questionnaire (perso, élément, style, plutôt solide/rapide/malin) : ADN aléatoire (gène, éléments, caractéristiques, PA/PM) orienté par les réponses, relançable. Aussi dans 🧪 Mode test → « 🎲 Nouveau perso ».


## v0.58 (5 décembre 2026) — éléments au sol et combos d'éléments
- **Éléments au sol** dans le vrai combat : huile (nouveau sort « Huile au sol »), eau (sorts d'eau), feu (boule de feu, grenade, zone de feu), électricité. Ils durent quelques tours puis s'évaporent ; le feu brûle qui se tient dessus au début de chaque tour ; l'eau éteint le feu.
- **Combos** : feu sur huile → **EMBRASEMENT** (toute la nappe reliée prend feu) ; électricité sur eau → **ARC CONDUCTEUR** (toute l'eau reliée électrifiée) ; feu puis électricité sur la même cible → **PLASMA** ; éclair d'air sur du feu → **TEMPÊTE DE FEU** (le feu s'étend).
- Pour essayer : 🧪 Mode test → Sorts → Huile au sol + Boule de feu, ou Sort de zone (eau) + Éclair.


## v0.57 (5 décembre 2026) — mode test
- **Mode test** (bouton 🧪 en combat, et « 🧪 Mode test » dans le camp) : onglet **Sorts** (les 6 emportés) et onglet **Perso et tenue** (Freya, Quaternius homme, Monstre ou Mécha, puis une pièce par emplacement : cheveux, tête, haut, plastron, robe, dessous, épaules, mains, dos, bas, pieds, arme), avec l'aperçu du perso. « Utiliser l'équipement porté en jeu » revient à l'équipement du jeu. Les changements comptent dès le combat suivant.


## v0.56 (5 décembre 2026) — nos sorts, notre équipement et nos effets dans le combat
- **Nos 47 sorts remplacent ceux du jeu 2D**, chacun avec son animation 3D : mains nues (jab, direct, crochet, boxe, frappe, projection, griffe), coups de pied et capoeira (pied D/G, retourné, armada, chapa, capoeira), breakdance (swipes, flair, 1990, final, freeze), acrobaties (roulade, aú, backflip, grand saut, téléportation), armes blanches (épée, espadon, sabre, combos, hallebarde, lance, hache, bouclier, parade), armes à feu (pistolet, fusil, rafale, grenade), magie (sort direct, éclair, zone, boule de feu, invocation). L'IA ennemie les utilise aussi.
- **Bouton « 🗡️ Mes sorts » dans le camp** : on choisit les 6 sorts emportés en combat.
- **L'équipement se voit sur les persos** : chaque perso est assemblé couche par couche (corps, vêtements, cheveux, arme) à partir de nos pièces 3D. Chaque panoplie du jeu correspond à une de nos tenues ; un casque cache les cheveux ; la cape passe devant ou derrière selon le sens.
- **Règle des armes** : l'arme en main change selon le sort (pistolet pour un tir, épée pour un coup d'épée, bouclier pour la parade) ; mains vides pour les coups de poing, de pied et la magie.
- **Améliorations** : chaque sort a 2 paliers de 3 choix (dégâts, PA, portée, repousse, double frappe, perforant, finisseur) ; certains choix passent à une animation plus forte de la même famille.
- **Armes à feu qui ratent** (précision de l'arme moins la distance) et **esquive** de la cible (10 %).
- **Effets** du banc d'essai : étincelles et coups sourds, entailles d'épée, éclair de bouche et traçante, boule de feu, éclair, sorts de zone par élément, grenade, flash blanc, secousse sur les gros coups.
- Technique : pour garder la fluidité, les couches d'un perso sont assemblées en une seule planche par animation, une fois, au début du combat (le moteur n'a qu'une image à dessiner par perso). Planches en palette (moins de 256 couleurs) : 5 fois plus légères, sans perte.


## v0.55 (5 décembre 2026) — fin de l'étape 1 (retours de Sou et de Grok, issue #6)
- Persos 15 % plus grands, grille de départ plus grande (l'espace sur les côtés servira au décor).
- Caméra : au corps à corps, elle ne colle plus (zoom limité) ; à chaque nouveau combat elle se place directement au même cadrage, sans partir d'un gros plan ou d'une vue de loin.
- Élan d'attaque réduit : le perso ne monte plus sur le socle de l'ennemi.
- L'étiquette du nom est posée juste au-dessus de la tête de son perso.
- Noms des attaques en entier (sur 2 lignes si besoin) au lieu de « Coup… ».
- Une icône par sort au lieu des formes ◆▲●■ du jeu 2D, et une icône par emplacement pour l'équipement (les cases étaient vides). Les deux sont provisoires, en attendant les icônes dessinées par Grok.
- PV à 18/161 au premier tour (Grok) : le héros commence bien avec toute sa vie ; ce sont les PV gardés d'un combat précédent (mode roguelite).
- Mesure : 52 images/s (téléphone simulé 6 fois plus lent).


## v0.54 (5 décembre 2026)
**/jeu/ : nos persos au format des planches du jeu 2D.**
- Au lieu de greffer notre propre système d'affichage, nos persos 3D (Freya, Quaternius homme, Monstre, Mécha) sont convertis au format exact des sprites du jeu d'origine : images de 128×128, 15 images par animation, 8 directions, mêmes noms d'animations (Idle, Walk, Run, Attack1-6, Kick, Special1, TakeDamage, Die…). Le moteur du jeu d'origine les charge et les dessine comme les siens.
- Notre ancien moteur d'affichage n'est plus chargé dans /jeu/.
- Mesure (téléphone simulé 6 fois plus lent, tour de l'adversaire) : environ 54 images/s, contre 40 pour le jeu d'origine sur la même mesure.
- Limites : l'équipement ne change pas encore l'apparence (un look fixe par perso), et les sorts restent ceux du 2D (étape 3).
- Outil de conversion : tools/bake2d.html.


## v0.53 (4 décembre 2026)
**/jeu/ : allègement** (le jeu 2D d'origine tourne bien sur le Poco, c'est donc notre affichage qui coûte).
- La taille de l'écran n'est plus relue à chaque image (ça forçait le navigateur à tout remesurer).
- La caméra automatique ne recalcule que quand elle bouge vraiment.
- Fond uni au lieu du dégradé redessiné à chaque image.
- Mesure en simulant un téléphone 6 fois plus lent qu'un PC, pendant le tour de l'adversaire : jeu d'origine 49 images/s, notre version 40 à 42 (avant : 34 à 35). Il reste des à-coups au premier passage de chaque animation.


## v0.52 (4 décembre 2026)
**/jeu/ : caméra qui suit les combattants** (demande de Sou, d'après sa capture zoomée).
- La caméra se place automatiquement au milieu des combattants et zoome le plus près possible en les gardant tous à l'écran. Elle suit en douceur quand ils bougent : plus le combat est serré, plus on est près.
- Si tu glisses ou pinces à la main, la caméra automatique se met en pause 4 secondes, puis reprend.


## v0.51 (4 décembre 2026) — Étape 1 de l'ordre de marche : écran et grille
**/jeu/ refait proprement** à partir du jeu 2D, dont on garde le cerveau (règles, IA, grille, PA/PM, stats, ADN), avec un affichage neuf :
- **Tout le plateau tient dans l'écran** du téléphone en portrait, sans morceau coupé : on voit tous les persos.
- **Plateau plus beau, différent d'un combat à l'autre** : 4 ambiances tirées de la direction artistique (désert rouge, ville pastel, nuit violet et or, chrome), avec un ciel en dégradé.
- **Nos persos dessinés par l'affichage neuf**, un peu plus grands, avec le socle bleu (toi) ou rouge (adversaire) et l'anneau doré de celui qui joue. Plus aucun calque ni effet 2D.
- Pas de minuteur pour le joueur, pas de carrière, pas de barre VFX.
- Caméra : glisser à un doigt pour déplacer, pincer à deux doigts pour zoomer.
- **Fluidité** (téléphone simulé 4 fois plus lent qu'un PC) : 50 à 54 images par seconde pendant les actions.

**À tester en priorité :** l'écran au premier coup d'œil (taille, place, beauté du plateau), se déplacer avec la croix, la fluidité sur le Poco.


## Retour à la v0.40 (4 décembre 2026, 22h40)
La greffe de nos persos sur l'affichage du jeu 2D (/jeu/, v0.42 à v0.50) est abandonnée : trop de bugs et de ralentissements. La page de test revient à la v0.40. Nouvel ordre de marche dans CHANTIERS.md, défini avec Sou.

## Mission spéciale : tester le jeu de base (4 décembre 2026)
Le jeu de base (version 2D, Combat Fantasy v3.7.8) est maintenant en ligne : https://poly-aaa.github.io/arene-morphologies/jeu-de-base/

**Grok, joue-le comme un joueur mobile normal** (au moins 3 combats et le mode « Ma Carrière »), puis poste une issue « Feedback jeu de base » :
- Qu'est-ce qui est fun ? Qu'est-ce qui ennuie ou bloque ?
- Est-ce qu'on comprend comment se déplacer et attaquer sans explication ?
- Est-ce que le rythme est bon (tour par tour, combos) ?
- Qu'est-ce qui te donnerait envie de revenir (progression, ligues, PvP, missions) ?
- Idées pour que ce soit plus rythmé et spectaculaire.

**Deuxième partie de la mission : la vision complète. Le plus important, c'est le PvP sur le long terme** : chaque idée (progression sans plafond, esquive, précision, démembrement, mort définitive, corruption) doit être pensée pour que le PvP reste équilibré et intéressant après des mois de jeu. Dis comment tu équilibrerais un joueur ancien face à un nouveau. Lis VISION.md (section « Univers et progression »), puis propose dans la même issue ta vision d'un jeu très complet et beau visuellement : progression, combos d'éléments, cyber, corruption, ville, PNJ, mort définitive. Repère aussi des assets gratuits (avec leur licence) : personnages d'horreur style PSX sur itch.io pour les invocations de corruption, véhicules volants, drones, décors cyber, robots ou prothèses découpables membre par membre (pour remplacer un membre perdu).

## v0.50 (4 décembre 2026)
**/jeu/ : le jeu ne rame plus.**
- La cause : chaque nouvelle image d'animation reteintait les pièces pixel par pixel avec les couleurs du jeu 2D, ce qui figeait les téléphones. On garde les couleurs d'origine de nos pièces. Mesure en simulant un téléphone 4 fois plus lent qu'un PC : 27 images/s avec des blocages de plus d'une seconde avant, 60 images/s au repos et 53 pendant les actions maintenant.
- **Zoom à un doigt corrigé pour de bon** : quand le téléphone perdait un doigt (fréquent quand le jeu ramait), le jeu le comptait encore, et le doigt suivant déclenchait le zoom à deux doigts. Les doigts perdus sont maintenant oubliés.

## v0.49 (4 décembre 2026)
**/jeu/ : nos sorts et nos effets à la place de ceux du jeu 2D.**
- **Nos sorts** dans la barre et dans le catalogue tiré par l'ADN : Coup, Coup de pied, Roulade, Téléport, Bouclier, Poussée, Boule de feu, Zone, Éclair, Projectile, Piège, Soin, Invocation, Lance, Grenade, Charge, Tourelle, Camouflage, Combo Plasma… Les coûts, portées et dégâts du jeu 2D restent (ils sont équilibrés), ainsi que l'ADN, les évolutions et la progression.
- **Les effets de sorts du jeu 2D sont retirés** (projectiles, explosions, feu, arcs).
- **Nos effets pixel** à chaque coup qui touche : explosion de feu, foudre, onde de terre, éclaboussure, croissant pour les coups de pied, étincelles, avec le flash blanc de la cible et les traits dorés sur les gros coups.
- Testé : aucune erreur au lancement ni en passant des tours.

**Pas encore :** la trajectoire des projectiles (seul l'impact s'affiche), les éléments au sol et les combos à timing.

## v0.48 (4 décembre 2026)
**/jeu/ : caméra au doigt.** Un doigt qui glisse déplace la caméra ; le zoom se fait à deux doigts (pincer). Le navigateur ne zoome plus la page tout seul (c'était lui qui zoomait au glisser). Testé en émulation tactile : un glisser à un doigt déplace bien la vue, sans zoom de page.

## v0.47 (4 décembre 2026)
**/jeu/ (demandes de Sou) :**
- **Plus de minuteur pour le joueur.** Ton tour dure le temps que tu veux ; l'IA garde le sien.
- **Fini les saccades pendant les attaques.** Au début de chaque animation, toutes ses images étaient assemblées d'un coup, ce qui figeait le jeu. Elles s'assemblent maintenant une par une. Mesure : 5 actions d'affilée sans aucune image au-delà de 50 ms (avant : saccades nettes).
- **Les effets de coups du jeu 2D sont retirés** (arcs et entailles bleues). Nos effets les remplaceront ; projectiles et explosions du jeu 2D restent en attendant.

## v0.46 (4 décembre 2026)
**/jeu/ :**
- **Écran de chargement** « ARÈNE · Chargement des combattants… » au lancement et au début de chaque nouveau combat, jusqu'à ce que nos persos soient prêts (12 secondes au maximum).
- Jambes : seulement des pantalons (avant, un sous-vêtement pouvait être choisi).

**Constaté pendant le test de Grok (pas des bugs de notre branchement) :** le tour passe tout seul après quelques secondes (minuteur du jeu 2D d'origine) ; « Hors de portée (2 > 1 PO) » quand il reste une case entre les deux persos est correct. À noter : l'arme tenue est trop petite pour se voir à la taille du jeu.

## v0.45 (4 décembre 2026)
**/jeu/ :**
- **Nos animations et nos règles sur les sorts du jeu.** Chaque sort joue notre animation la plus proche, d'après son nom : Roulade → roulade, Glissade → footwork, Coup de pied → Pied D, Pied G, armada ou chapa, Uppercut, Brise-Os, Double Impact, Peau de pierre → parade, charges, téléport, bond, invocations, lance, grenade, sorts de feu, de zone, de soin et de foudre.
- **Règle de l'arme respectée** : une main qui tient une arme ne donne plus de coup de poing, le perso fait le geste de son arme (épée, dague, hache, espadon, marteau, hallebarde, armes à feu).
- **La barre « VFX : Hybride / Élém / Évo Auto » est masquée**, elle ne servait à rien (demande de Sou).
- Icônes de sorts : inchangées pour l'instant.

**Connu, en cours :** au contact, le coup peut ne pas partir (vu par Grok). Rappel : on touche d'abord le bouton du coup, puis l'adversaire.

## v0.44 (4 décembre 2026)
**/jeu/ : les persos portent l'équipement du jeu.** Chaque pièce équipée dans le jeu 2D (torse, jambes, pieds, tête, cheveux, gants, sac, arme, bouclier) devient une pièce de nos persos 3D, avec sa couleur. La même pièce 2D donne toujours la même pièce 3D. Les armes suivent leur type quand le nom le dit (hache, dague, marteau, lance, espadon, fusil, bouclier). Les adversaires aussi portent leur équipement.

**À tester en priorité :** changer d'équipement ou de panoplie (Forgemagie, Marché, récompenses) et vérifier que le perso change à l'écran.

## v0.43 (4 décembre 2026)
Correction demandée par Sou : plus de double chargement.

- **/jeu/ ne contient plus aucun graphisme 2D de perso.** Les 412 planches 2D embarquées sont retirées, et plus aucune planche 2D n'est téléchargée. La page passe de 8,6 Mo à 1,9 Mo. Au lancement, il n'y a que 17 images à charger : celles de nos deux persos.
- On garde tout le système du jeu 2D : HUD, boutons, croix directionnelle, grille, visée, stats, combos, carrière. Les persos sont dessinés uniquement avec nos sprites 3D.

## v0.42 (4 décembre 2026) — LE JEU 2D AVEC NOS PERSOS
Correction de cap demandée par Sou : on ne refait pas le combat, on reprend le jeu 2D tel quel.

**Nouveau : https://poly-aaa.github.io/arene-morphologies/jeu/**
- C'est **Combat Fantasy v3.7.8 complet**, avec la grille, les boutons, la visée, les stats, les sorts, les combos, la carrière et les ligues. Toute sa logique est d'origine.
- **Seuls les combattants changent** : ils sont dessinés avec nos persos 3D rendus en pixels. Le héros est Freya ; les adversaires sont tirés parmi Monstre, Quaternius homme, Cyber, Free et Cyborg (le même nom d'adversaire donne toujours le même corps).
- **Les animations du jeu 2D sont traduites** vers les nôtres : marche, course, coups (direct, crochet, épée, épée à deux mains, frappe, hallebarde, charges), coup de pied, sorts, roulade, coup reçu, mort. Les 8 directions sont respectées.
- Le jeu de base d'origine reste disponible dans /jeu-de-base/ pour comparer.

**À tester en priorité :** jouer des combats et Ma Carrière dans /jeu/. Les persos sont-ils à la bonne taille, bien tournés, avec la bonne animation pour chaque action ?

## v0.41 (4 décembre 2026) — PREMIÈRE VERSION JOUABLE
Étape J1 de l'ordre de marche : un vrai combat.

**Nouveau : bouton rouge « ▶ Lancer un vrai combat »** tout en haut de l'onglet Actions.
- **Tour par tour contre l'ordinateur.** À ton tour, tu as 7 PA et 4 PM. L'adversaire a 6 PA et 3 PM.
- **Se déplacer** : les cases vertes montrent où tu peux aller avec tes PM. Touche une case pour y marcher (1 PM par case).
- **Attaquer** : touche une attaque dans la barre sous l'arène. Sa portée s'affiche en bleu (la case de l'adversaire en rouge s'il est à portée). Touche l'adversaire pour frapper, ou n'importe où ailleurs pour annuler.
  - Coup (3 PA, au contact) : le geste de l'arme tenue, ou un coup de poing.
  - Coup de pied (4 PA, au contact).
  - Tir (4 PA, portée 2 à 5), seulement avec une arme à feu.
  - Boule de feu (4 PA, portée 2 à 5) : fait brûler et met le feu au sol.
  - Éclair (5 PA, portée 3 à 6).
  - Soin (3 PA, sur soi, +15 PV).
  - Combo Plasma (7 PA, portée 2 à 5), avec le timing « Enchaîner ».
- **L'adversaire joue** : il avance vers toi, évite le feu, puis frappe au contact. L'esquive et la contre-attaque (réglage « Réactions de l'adversaire ») restent actives.
- **Fin du combat** : animation de mort, écran VICTOIRE ou DÉFAITE, puis « Rejouer » ou « Quitter le combat ».
- Les éléments au sol marchent aussi en combat : tu peux huiler la case de l'adversaire avant un combat, puis l'enflammer.

**À tester en priorité :** jouer plusieurs combats complets. Est-ce qu'on comprend sans explication ? Est-ce trop facile ou trop dur ? Ce qui manque le plus pour que ce soit fun.

## v0.40 (4 décembre 2026)
Chantier « éléments sur les cases », première version (références kikithedev + idée de Sou).

**Nouveau : rangée « Éléments au sol »** (onglet Actions). Chaque bouton agit sur la case de l'adversaire et les 4 cases autour :
- **Huile** : flaque noire aux reflets violets.
- **Flaque d'eau** : eau qui miroite.
- **Mettre le feu** : la case s'embrase. Sur l'huile, le feu brûle plus fort et plus longtemps, et se propage vite de flaque en flaque. Sur le sol nu, il s'éteint vite et se propage rarement. Braises, fumée de suie, puis trace de suie au sol.
- **Électrifier** : l'électricité court dans toute la flaque d'eau connectée.
- **Nettoyer le sol** : tout remettre à zéro.

**Réactions :**
- L'eau éteint le feu (vapeur blanche).
- Un perso debout sur une case en feu se met à brûler.
- Un perso dans une flaque électrifiée prend une décharge.
- Les sorts réagissent aussi : un sort de feu allume la case de la cible, un sort d'eau y laisse une flaque, la décharge électrique des combos électrise la flaque.

**À tester en priorité :** Huile puis Mettre le feu ; Flaque d'eau puis Électrifier ; Flaque d'eau sur un feu ; puis le combo Arc conducteur sur une flaque.

## v0.39 (4 décembre 2026)
Ressenti des coups, deuxième partie (référence bannerfront).

**Nouveau :**
- **Grand arc plein** aux niveaux 2 et 3 : un croissant blanc et plein balaie vers l'adversaire au moment du coup. Il est plus épais et bordé d'or pour les grosses armes (Espadon, Taille lourde, Marteau).
- **Pied D et Pied G enfin différents** : chaque pied a son arc bas, balayé dans un sens pour le droit, en blanc, et dans l'autre pour le gauche, en bleuté. L'ancien anneau complet autour des deux persos est retiré des coups de pied.

**Pas encore :** petites armes plus grandes à la hanche (il faut refaire le rendu des armes, prévu après celui des autres corps).

**À tester en priorité :** Épée, Espadon (Taille lourde), Marteau, Pied D, Pied G, au niveau 2 puis 3.

## v0.38 (4 décembre 2026)
Chantier « ressenti des coups », première partie (références vidéo de Sou, bannerfront).

**Nouveau :**
- **Flash blanc** : la cible devient blanche une fraction de seconde quand un coup la touche (plus longtemps sur un gros coup).
- **Traits dorés** horizontaux à l'impact des coups qui comptent (gros coups ou 10 dégâts et plus).
- **Brûlure** : un sort de feu qui touche fait brûler la cible. Quatre petits dégâts orange par à-coups, avec braises et fumée, et la barre de PV qui descend.
- **Armes à feu** : le tireur recule à chaque balle, et une douille dorée est éjectée.

**À tester en priorité :** les coups au contact (niveaux 2 et 3), les sorts avec l'élément Feu, les armes à feu. Est-ce que ça « tape » plus ? Trop de flash ?

## v0.37 (4 décembre 2026)
D'après l'avis de Grok sur la v0.34 (issue #5).

**Corrigé :**
- **Dague, Couteau, Hache de lancer** : les boutons Épée, Épée 1 main et Sabre jouent maintenant le geste de la petite arme tenue (estoc court pour Dague et Couteau, hache lancée pour la Hache). « Lancer d'arme » n'est plus gris avec la Hache. Le bouton « ⚔ Attaque de l'arme tenue » est remonté tout en haut des Actions (il était caché en bas, dans les armes à feu).
- **« Toujours (démo) »** : alternance stricte, Esquive, puis Contre, puis Esquive, etc. Plus de coup normal au milieu.
- **Épée 2 mains, Taille lourde (et Marteau)** : le chiffre, l'Esquive ou le Contre attendent que le gros arc passe, au lieu d'arriver avant. L'impact est aussi un peu plus tôt dans le geste, pour ne plus finir arc à l'écran et perso déjà au repos.
- **Charges (épée, bouclier)** : ne déclenchent plus de contre-attaque. On lit une charge, pas Freya qui encaisse.
- **Katana** : lame encore épaissie (3 pixels avec le fil brillant).

**Nouveau :**
- **Barres de PV** au-dessus des deux persos (vert, jaune, rouge), avec « PV / 100 » quand on vient de prendre un coup. Sur le banc de test, la barre se remplit à nouveau à 0.

**Noté pour plus tard :** petites armes trop petites à la hanche (à agrandir au prochain rendu des armes), Pied D et Pied G encore trop proches visuellement.

**À tester en priorité :** Dague, Couteau et Hache avec les boutons d'épée et « Attaque de l'arme tenue » ; « Toujours (démo) » ; Épée 2 mains et Taille lourde ; les barres de PV.

## v0.36 (4 décembre 2026)
Huitième chantier (CHANTIERS.md) : les premiers combos d'éléments (idée de Sou et Grok).

**Nouveau : section « Combos d'éléments »** (onglet Actions), avec 3 combos :
- **Plasma** (feu + électricité) : boule de feu, décharge électrique, puis foudre de feu et d'électricité, explosion et anneau de flammes.
- **Arc conducteur** (eau + électricité) : tir d'eau, décharge, puis geyser traversé par la foudre.
- **Tempête de feu** (feu + air) : boule de feu, petite tornade, puis tornade de flammes.

**Comment ça marche :** chaque combo est une chaîne de 3 actions. Après chaque action, un anneau se resserre sur l'adversaire et un gros bouton « Enchaîner ! » apparaît. Touche-le quand l'anneau passe sur le cercle blanc (il devient jaune). Le 2e anneau est plus rapide que le 1er. Si tu réussis les deux, l'effet spécial du combo part, avec de gros dégâts. Si tu rates ou attends trop, la chaîne casse et il ne reste que ce qui a déjà touché.

Plus tard (portage du combat) : chaînes plus longues selon les PA, timing de plus en plus serré, d'autres paires d'éléments.

**À tester en priorité :** les 3 combos. Est-ce que le timing est trop dur ou trop facile ? Est-ce qu'on voit bien les deux éléments dans l'effet final ?

## v0.35 (4 décembre 2026)
Septième chantier (CHANTIERS.md) : revue des 38 panoplies sur Freya, de face et de dos.

**Résultat :** toutes les panoplies s'affichent en entier, sans pièce manquante sur Freya.
- **Chrome** : le plastron restait magenta néon au milieu d'une tenue toute grise. Il est maintenant chromé lui aussi.
- Void et Cyber street gardent leur plastron néon magenta : c'est voulu, à vous de dire si ça gêne.

**À tester en priorité :** les panoplies sur d'autres corps que Freya. Sou, dis-nous lesquelles posaient problème et ce que tu voyais (pièce qui traverse, couleur, pièce absente).

## v0.34 (4 décembre 2026)
Sixième chantier (CHANTIERS.md).

**Nouveau :**
- **L'adversaire peut esquiver et contre-attaquer** les coups au contact. Nouvelle rangée « Réactions de l'adversaire » dans l'onglet Actions :
  - Aucune ;
  - Esquive et contre (15 % chacune), réglage par défaut ;
  - Toujours (démo) : esquive une fois sur deux, sinon contre à chaque coup, pour bien voir.
- **Esquive** : pas de dégâts, l'adversaire se protège et recule d'un pas, « Esquive » s'affiche.
- **Contre-attaque** : il encaisse le coup, puis riposte d'un direct, « Contre ! » s'affiche et ton perso prend les dégâts.

Les taux sont fixes pour l'instant. Avec le portage du combat, ils viendront des stats (agilité, esquive contre précision).

**À tester en priorité :** les attaques au contact (poings, pieds, armes) avec « Toujours (démo) », puis avec 15 %.

## v0.33 (4 décembre 2026)
Cinquième chantier (CHANTIERS.md).

**Nouveau :**
- **Les armes à feu peuvent rater.** Avant chaque tir, le % de chance de toucher s'affiche au-dessus du tireur. Il dépend de l'arme (pistolet 85 %, fusil 82 %, fusil d'assaut 66 % par balle) et baisse avec la distance (−4 % par case au-delà du contact, entre 10 % et 95 %). Une balle ratée passe à côté de la cible, finit en étincelle au sol derrière elle, et « Raté » s'affiche. Pour l'instant, la précision du perso et l'esquive de la cible ne comptent pas encore : ça viendra avec le portage du combat.

**À tester en priorité :** Freya avec un Pistolet, un Fusil ou un Fusil d'assaut, de près et de loin. Est-ce que le raté se voit bien ?

## v0.32 (4 décembre 2026)
Troisième chantier (CHANTIERS.md).

**Corrigé :**
- **Chapa giratória** : le corps montait de plus en plus haut et finissait en l'air, puis retombait d'un coup au retour au repos. Elle est maintenant posée au sol image par image, comme la capoeira.
- **Taille lourde** : vérifiée, elle finit bien debout et au sol. Pas de changement.

**À tester en priorité :** Chapa giratória et Taille lourde, sur plusieurs persos.

## v0.31 (4 décembre 2026)
Deuxième chantier (CHANTIERS.md).

**Corrigé :**
- **Le katana ne ressemble plus à un bâton** : sa lame faisait 1 pixel de large, gris uni. Elle est maintenant épaissie avec un acier sombre et un fil brillant, sur tous les corps.

**À tester en priorité :** le Katana au repos, en Coup d'épée, Taille lourde et Charge à l'épée.

## v0.30 (4 décembre 2026)
Premier chantier de la liste (CHANTIERS.md).

**Corrigé :**
- **Bouclier (Freya)** : il était fixé dans l'axe de l'avant-bras, comme une assiette traversée par le bras. De profil, on ne voyait que sa tranche. Il est maintenant plaqué sur l'extérieur de l'avant-bras, face vers l'extérieur, et le bras passe derrière.

**À tester en priorité :** Freya avec le Bouclier, au repos, en marche, Parade, Blocage et Charge au bouclier. Dis-nous si la Charge au bouclier te paraît moins bien qu'avant (le bouclier y apparaît parfois de profil).

## v0.29 (4 décembre 2026)
D'après le retour de Sou sur la v0.28.

**Corrigé :**
- **Capoeira et breakdance ne flottent plus** : les clips d'origine faisaient monter ou descendre tout le corps, le perso marchait dans les airs (ginga, capoeira) ou s'enfonçait dans le sol (1990, crossleg). Maintenant, image par image, le point le plus bas du corps est posé au sol. Les vrais sauts (backflip, grand saut, ciseau, armada, chapa) gardent leur hauteur.

**À tester en priorité :** Ginga, Capoeira, Aú, Chapa 2 et toutes les figures de breakdance, sur plusieurs persos et dans plusieurs directions.

## v0.28 (4 décembre 2026)
D'après l'avis de Grok sur la v0.27 (issue #3).

**Nouveau :**
- **Bouton « Attaque de l'arme tenue »** (onglet Actions, section Armes à feu) : il joue le geste propre à l'arme en main.
  - Dague et Couteau : estoc rapide.
  - Hache de lancer : la hache est lancée et tournoie jusqu'à l'adversaire.
  - Marteau : coup vertical avec une onde au sol.
  - Espadon : grosse taille.
  - Épée : coup d'épée.
  - Hallebarde : coup de hallebarde.
  - Armes à feu : le tir correspondant.
- **L'impact au bon moment** : j'ai mesuré sur le squelette 3D, attaque par attaque, l'instant où la lame, le poing ou le pied arrive au bout de sa course. Le chiffre, l'éclat et l'arc partent à ce moment-là.
- **L'adversaire encaisse** : il recule à chaque coup qui porte, plus fort selon la puissance du coup et le niveau.
- **Pied D et Pied G** : un vrai arc de jambe au ras du sol, qui balaie dans un sens pour le pied droit et dans l'autre pour le pied gauche.
- **Rechargements** : le chargeur tombe et des douilles sautent.
- **Invocation** : le démon apparaît sur une case derrière le perso, sans le cacher, et reste plusieurs secondes.

**Pas encore fait (prévu) :**
- Recaler la capoeira et le breakdance au sol (nouveau rendu des corps).
- Les armes sur les autres corps.

**À tester en priorité :**
- Le bouton « Attaque de l'arme tenue » avec chaque arme de Freya.
- Le timing : le chiffre et l'éclat arrivent-ils avec le coup (Espadon, Taille lourde, Épée 1 main, Pied D) ?
- La réaction de l'adversaire.
- Pied D / Pied G et l'Invocation.

## v0.27 (4 décembre 2026)
**Nouveau :**
- **Les armes, sur Freya seulement pour l'instant :**
  - à une main : épée, dague, couteau, hache ;
  - à deux mains : espadon, marteau de guerre, hallebarde ;
  - à feu : pistolet, fusil, fusil d'assaut ;
  - **Bouclier**, porté à la main gauche, qu'on combine avec une arme à une main.
  Tout se choisit dans « Persos et tenues », rubriques « Arme (main droite) » et « Main gauche ».
- **Les tirs** (onglet Actions, section « Armes à feu ») : tir au pistolet, tir au fusil, rafale, et les trois rechargements. Flash à la bouche du canon, douilles, traçante jusqu'à la cible, impact.
- **La règle des armes s'applique à toutes** : chaque arme débloque ses attaques. Les épées pour les lames, la hallebarde pour la hallebarde et la lance, le bouclier pour la charge, le coup et la parade, les armes à feu pour les tirs. Les mains qui tiennent une arme ne peuvent pas donner de coup de poing.
- **30 nouvelles panoplies**, 38 en tout. Prêtresse, Exo, Bête, Golem, Rayures, Ronin, Sport, Bastion d'Airain, Sylve Errante, Astre Veilleur, Vagabond Kintsugi, Aube Pourpre, Fuchsia Nocturne, Lagon Givré, Sacre d'Onyx, Aube Azurée, Encre & Papier, Sauge Sacrieur, plus 6 streetwear (Beige, Campus, Techwear, Gorp, Y2K, Chiné) et 6 sci-fi (Void, Chrome, Hazard, Médic, Cyber street, Forge).

**À tester en priorité (sur Freya) :**
- Chaque arme : est-ce qu'elle est bien tenue, dans toutes les directions, et pendant les attaques ?
- Les tirs : le flash, la traçante et l'impact se lisent-ils ? La rafale a-t-elle du punch ?
- Épée et bouclier ensemble, puis la charge au bouclier.
- Les nouvelles panoplies, sur plusieurs corps.

## v0.26 (3 décembre 2026)
D'après l'avis de Grok sur la v0.25 (issue #2).

**Nouveau :**
- **Niveau 1 :** chaque coup a déjà son propre effet sur l'adversaire (entaille, taille, estoc, arc de pied…), sans la traînée.
- **Niveau 3 :** plus de flash plein écran. L'impact est renforcé sur l'adversaire, qui recule un peu, avec un gel plus long et une secousse.
- **Pied D et Pied G :** ils ont maintenant un arc de coup de pied au niveau 2.
- **Téléport :** le perso disparaît et réapparaît vraiment sur une case à côté de l'adversaire.

**Corrections :**
- Le sort Bouclier (et les autres sorts) ne dépend plus de l'arme tenue. Seules la Grenade et la Lance, lancées à la main, en dépendent.
- Les débris sombres qui restaient au sol après Taille lourde et la Poussée disparaissent.
- Les chiffres de dégâts qui arrivent en même temps ne se superposent plus (le « -88 » était deux « -8 »).

**Règle des armes (choix voulu, pas un bug) :**
- L'arme reste toujours en main, il n'y a pas d'animation pour la ranger. Le Katana reste donc visible pendant les coups de pied et la capoeira.
- Avec le Katana (tenu à droite), seuls les coups de la main droite sont grisés : Direct, Crochet, Griffe, Boxe 2, Projection et les combos qui les contiennent. Les coups de la main gauche (Jab, Crochet G, Boxe) et tous les coups de pied restent possibles.

**À tester en priorité :**
- Les trois niveaux sur Taille lourde, Épée 1 main, Enchaînement épée, Armada, Chapa et Pied D. Le niveau 1 a-t-il assez de style ? Le niveau 3 laisse-t-il voir le coup ?
- Le Téléport.
- Le sort Bouclier avec le Katana en main.

## v0.25 (3 décembre 2026)
D'après le premier avis de Grok (issue #1).

**Nouveau :**
- **Règle des armes** : l'arme reste en main. Avec une arme à une main (le Katana), les coups de la main qui la tient sont grisés, mais l'autre main et les pieds restent libres. Sans arme, les attaques d'épée, de hallebarde et de bouclier sont grisées : plus de « mime ».
- **Niveau des attaques physiques** (en haut de l'onglet Actions) :
  - Niv. 1 : coup simple.
  - Niv. 2 : traînée (images fantômes du geste et arc de l'arme ou du pied).
  - Niv. 3 : traînée et impact renforcé (flash, gel plus long, secousse, plus de dégâts).
- **Chaque attaque a son propre effet** : entaille pour l'épée à une main, double entaille pour l'enchaînement, grosse taille, estoc pour la charge, griffure, arc tournoyant pour l'Armada et la Chapa. Fini le même éclat jaune partout.
- **Gel à l'impact** : l'action se fige une fraction de seconde quand le coup touche, plus long sur les coups forts.
- **Corps à corps plus lisible** : les deux persos s'écartent un peu à l'affichage quand ils sont collés.

**Corrections :**
- Le Bouclier n'englobe plus l'adversaire.
- Le démon de l'Invocation reste plusieurs secondes.
- Les panoplies sont masquées pour les bêtes (rien à porter).

**À tester en priorité :**
- Le Katana : quels coups sont grisés, et est-ce logique ?
- Les trois niveaux sur Épée 1 main, Taille lourde, Enchaînement épée, Armada, Chapa et Pied D : est-ce que le niveau 2 donne enfin du style, et le niveau 3 du punch ?
- Le corps à corps : voit-on mieux les deux persos ?

## v0.24 (3 décembre 2026)
Première version publique de l'arène.

**À tester en priorité :**
- Onglet « Persos et tenues » : changer de corps, de tenue, de coupe, de couleur de peau et de cheveux, essayer les panoplies et la couleur d'une pièce.
- Onglet « Actions » : la section « Sorts » (choisir un élément puis lancer projectile, éclair, zone, boule de feu, soin, bouclier…), les coups au contact, les combos.
- Toucher une case du plateau pour marcher, s'approcher de l'adversaire pour frapper.
