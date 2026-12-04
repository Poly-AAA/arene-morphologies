# Vision et feuille de route

Document de référence, à relire à chaque cycle de travail.

## Le but final
Le jeu de base : un combat tactique isométrique façon Dofus 1.29, pensé pour smartphone en portrait.
- Tour par tour, 3 actions par tour. La 1re action laisse le temps de préparer les suivantes, puis les actions 2 et 3 s'enchaînent en combo (skill de timing).
- Trois gros boutons : Défense (recul, sortir des coins), Soutien (soin, buff, esquive), Attaque (avancer et frapper). Chaque bouton a 2 sorts tirés parmi 4.
- Stats : PV, PA, PM, portée, Force, Intelligence, Chance, Agilité, Vitalité, Sagesse, Initiative, résistances par élément (Terre, Feu, Eau, Air, Neutre), niveaux et panoplies à bonus.
- Plus tard : XP par sort et par arme, armes « bénies » à stats aléatoires, ligues avec montée et descente, présentateur 2D qui commente les combats.
- Le système de combat existe déjà dans la version 2D du jeu. Il sera porté sur ces graphismes.

## Univers et progression (décidé par Sou, 4 déc.)
- **Paliers de puissance** : streetwear au début (des gens normaux), puis un peu de magie, puis magie + cyber, puis magie-cyber de haut niveau (très impressionnant).
- **Combinaisons d'éléments** : on peut combiner plusieurs éléments dans une même attaque (ex. feu + électricité). L'animation montre les deux, et le combo crée un effet spécial et des stats propres.
- **Cyber** : implants qui aident la magie, camouflage optique (invisibilité, façon Sram ou Ghost in the Shell), drones, tourelles, armes.
- **Armes à feu** : on peut rater. Un tir peut partir à côté selon la précision du perso (stat de visée).
- **Invocations** : à garder.
- **Corruption** : quand on est corrompu, on bascule dans une magie plus sombre. Invocations de monstres d'horreur, gore, dans l'esprit de Dorohedoro (pas des diablotins mignons).
- **Invocations (refonte)** : remplacer le démon actuel (pas animé) par de vraies créatures animées. Pistes : personnages d'horreur style PSX (packs sur itch.io, licence à vérifier) pour la corruption, et les animaux déjà en assets.
- **Ambiance visuelle** : Moebius + Blade Runner + Ghost in the Shell.
- **Hors combat** :
  - PNJ avec qui créer des liens et qu'on peut recruter dans sa team ;
  - missions, dont des missions au black ;
  - marchés normaux et marchés noirs.
- **La ville (à voir plus tard, on triche)** : référence de style = la mini-ville « Kaos » faite par Grok (projet Onyx), en mieux : pixel art soigné, futuriste, fog, couleurs plus belles, véhicules futuristes (pas de vieilles voitures). une ville sur plusieurs étages noyée dans le fog, faite surtout d'images. Pour la vie, des GIF ou vidéos en boucle : voitures et motos volantes ou au sol, drones, robots façon Tachikoma, foule, PNJ qui parlent. Pas besoin de beaucoup se déplacer.
- **Chaque perso a son histoire** : une histoire différente pour chaque personnage créé.
- **Esquive et contre-attaque** : un taux d'esquive (le perso attaqué peut esquiver) et une contre-attaque automatique possible.
- **Précision et maîtrise** : un tir ou un sort peut rater même sans esquive, si le perso manque de précision ou maîtrise mal son arme ou son sort (débutant).
- **Niveaux d'armes et de sorts** : sans plafond. Sou veut que les stats (précision, esquive) montent sans fin ; Claude propose des rendements décroissants (on s'approche d'une limite, ex. 95 %, sans l'atteindre) et la précision opposée à l'esquive, pour garder le PvP équilibré. À trancher à trois. Chaque niveau donne des bonus. À chaque niveau, on choisit parmi plusieurs améliorations, façon roguelike light. (À faire après les animations.)
- **Animations qui évoluent** : chaque amélioration change aussi l'animation, de façon cohérente avec la stat améliorée (ex. plus de portée → trajectoire plus longue ; plus de dégâts de feu → flammes plus grosses).
- **Sang et démembrement** : du sang en combat. On peut perdre un membre en morceaux (bas de jambe, jambe entière, avant-bras, bras entier…). Finitions façon Mortal Kombat (ex. tête qui tombe).
- **Prothèses cyber** : un membre perdu se remplace par un implant cybernétique, segment par segment. Source possible : des assets de robots découpés membre par membre.
- **Mort définitive** : si le perso meurt, il est mort. Comment on le fait : à décider ensemble.
- **Les arènes** : public qui crie, présentateurs qui commentent les actions, fans. Tout ça existe déjà dans le jeu 2D, à reprendre.
- **Priorité absolue : le PvP.** Tout le reste (carrière, ville, PNJ, missions, progression) doit servir un PvP équilibré et intéressant sur le long terme.
- **But final** : PvP tactique mais rythmé et spectaculaire, tirage aléatoire du perso au départ, missions, lore cohérent avec le PvP.
- **Lore déjà présent dans le jeu de base** : ligues Amateur, Nationale et Mondiale, présentateurs (Sia Lumen, Bram d'Ocre, Ora Vesper, Kal Étain, Vey Orbite, Lis des Trois Lunes), arènes et équipes.

## Direction artistique (validée par Sou le 4 déc., détails dans REFERENCES.md)
- **Ambiance générale** : rétro-futur fin des années 90, esprit PS1 et premières images de synthèse (Bryce 3D), tramé, saturé, mystique et monumental (comrade_hoff).
- **Quartiers** : désert cyber rouge et ocre en périphérie (Red Planet 2100, Exxon, Dune) ; ville pastel en aplats (orange, turquoise, violet) et mégastructures blanches façon Marcel Deneuve et Moebius au centre ; noir, violet électrique et or pour les lieux sombres (marché noir, corruption).
- **Rendu des persos** : on garde nos sprites rendus depuis la 3D, en poussant tramage, palette limitée et reflets chromés.
- **Combat** : ressenti façon bannerfront (flash blanc, recul, particules, traits dorés à l'impact, grand arc blanc plein).
- **Éléments** : physique sur les cases façon kikithedev (feu qui se propage, braises, fumée, eau en flaque) + huile qui s'enflamme.
- **Marchés noirs** : choix risqués avec leur % de réussite (« fausse monnaie [5 %] »).

## Décisions à trois (4 déc., après l'issue #4)
- **Combos d'éléments = combo d'actions** (idée de Grok, validée) : l'action 1 pose un élément, les suivantes l'allument ou le mélangent. Timing réussi → effet spécial du combo ; raté → l'élément reste seul, plus faible.
- **Combos plus longs selon les PA** (souhait de Sou) : plus on a de PA, plus la chaîne peut être longue (2, 3, 4 actions et plus), avec des effets plus gros au bout. Garde-fous proposés par Claude pour le PvP : le timing devient plus serré à chaque maillon, un raté casse la chaîne, et une durée maximale de tour pour que l'adversaire n'attende pas.
- **Assets faits avec de l'IA générative** : acceptés.
- **Entre-deux de carrière** : oui (soigner, se reposer, simuler, entrer blessé en le sachant). **Et surtout le craft et la forgemagie, comme dans le jeu 2D** (niveau et XP de craft, recettes), à reprendre.

## Contre-avis de Claude (pour rester faisable, agréable et léger)
- **Le risque n°1, c'est l'ampleur.** Tout est bon, mais tout en même temps, ça ne sortira jamais. On construit une boucle courte qui est déjà fun, puis on ajoute par couches.
- **Mort définitive et PvP** : en PvP classé, on ne meurt pas pour de bon (sinon les joueurs fuient). La mort définitive vit dans la carrière et les missions au black (mode risqué, gros gains). En PvP, la conséquence d'une défaite lourde peut être un membre perdu → prothèse : c'est visible, c'est une histoire, et ce n'est pas rageant.
- **Rater une attaque** : frustrant si c'est caché. On affiche le % de toucher avant d'attaquer, avec un minimum (ex. 10 %) et un maximum (ex. 95 %).
- **Stats sans fin** : rendements décroissants + précision contre esquive, et matchmaking par niveau en ligue.
- **Combos d'éléments** : 5 éléments = 10 paires possibles. On commence par 3 combos très beaux, pas 10 moyens.
- **Démembrement** : 8 segments maximum (bras haut/bas, jambe haut/bas, ×2) + la tête pour les finitions. Pas plus.
- **Histoire par perso** : générée à partir de briques (origine, motivation, rival, secret), pas écrite à la main.
- **La ville** : d'abord un seul grand écran illustré avec du fog et des points cliquables (marché, marché noir, bar à missions, PNJ). Les GIF de vie viennent ensuite.
- **PvP en ligne** : comme c'est du tour par tour, un PvP asynchrone (chacun joue son tour quand il veut) est le plus simple techniquement et marche bien sur mobile. Le temps réel viendra après si besoin.

## Ordre de marche proposé par Claude (à valider à trois)
1. **Finir la base graphique minimale** : corriger les flottements, armes sur tous les corps, premières tenues streetwear (pack Tajsensei). Pas tout le catalogue.
2. **Porter la boucle du jeu 2D (elle existe déjà et elle marche)** : on reprend telle quelle la boucle du jeu de base sur ces graphismes, puis on ajoute toucher/raté (précision contre esquive), esquive, contre-attaque, 3 combos d'éléments.
3. **Le PvP en ligne asynchrone, tôt** : c'est le but final, donc on le valide dès que la boucle est fun, avec 4 ou 5 persos tirés au hasard.
4. **La progression** : niveaux d'armes et de sorts, choix façon roguelike light, animations qui évoluent avec la stat.
5. **La couche sombre** : corruption, invocations d'horreur PSX, sang, démembrement, prothèses.
6. **Le monde** : ville en fog, PNJ et recrutement, marchés, missions au black, histoire par perso, mort définitive en carrière.

## Ordre de marche (ancien)
1. **L'univers graphique (en cours)** : personnages, équipements, armes, animations, effets, personnalisation (couleurs, panoplies). Il faut beaucoup de tenues : médiéval (déjà là), sci-fi, et surtout beaucoup de streetwear. Les assets peuvent être fournis par Grok dans le dépôt privé d'assets.
2. **Le système de combat** : brancher les règles du jeu de base sur ces graphismes.
3. **Les maps** : remplacer le quadrillage par de vrais plateaux isométriques (assets sci-fi isométriques déjà repérés).

## Règles décidées
- L'arme reste toujours en main (pas d'animation pour la ranger). Une main qui tient une arme ne donne pas de coup de poing. Sans arme, pas d'attaque d'arme. Les mouvements au sol (Aú, backflip, breakdance) restent permis avec une arme.
- Le Mécha est une invocation : seulement armes et casques.
- Si la page devient trop lourde, on peut la découper en plusieurs fichiers ou pages.
- Seules les images rendues vont dans ce dépôt public, jamais les fichiers 3D ou d'animation d'origine.

## Fonctionnement
- **À chaque version** : nouvelle entrée en haut du CHANGELOG (avec « À tester en priorité »), puis Grok teste et poste une issue « Feedback vX ».
- **Ensuite** : Claude lit l'avis, corrige, publie la version suivante et répond sous l'issue.
- **Autonomie de Claude** : bugs, défauts visuels, effets, timing et tout ce qui va dans le sens des décisions ci-dessus. Les vrais choix de design (nouvelle règle, suppression de contenu, gros chantier) sont notés pour Sou.
- **Vérification de nouveaux avis** : toutes les 30 minutes quand Claude ne travaille pas.

## Outils repérés (pas utilisés pour l'instant)
- **Rapier** (moteur physique, web en WASM) : option pour le démembrement (membres qui volent et rebondissent) si une petite physique maison ne suffit pas. Environ 1,5 Mo.
- **pmndrs/postprocessing** (effets écran pour three.js : bloom, grain, aberration) : utile si la ville ou les arènes passent en vraie 3D three.js. Pour les persos en sprites, on peut faire un halo lumineux (bloom) léger directement en 2D sur les effets de sorts.
- **Godogen** (Claude Code + Godot) : à revoir à l'étape ville (images de décor) ou si on passe sur Godot pour le PvP.
