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
- **La ville (à voir plus tard, on triche)** : une ville sur plusieurs étages noyée dans le fog, faite surtout d'images. Pour la vie, des GIF ou vidéos en boucle : voitures et motos volantes ou au sol, drones, robots façon Tachikoma, foule, PNJ qui parlent. Pas besoin de beaucoup se déplacer.
- **Chaque perso a son histoire** : une histoire différente pour chaque personnage créé.
- **Esquive et contre-attaque** : un taux d'esquive (le perso attaqué peut esquiver) et une contre-attaque automatique possible.
- **Précision et maîtrise** : un tir ou un sort peut rater même sans esquive, si le perso manque de précision ou maîtrise mal son arme ou son sort (débutant).
- **Niveaux d'armes et de sorts** : sans plafond. Sou veut que les stats (précision, esquive) montent sans fin ; Claude propose des rendements décroissants (on s'approche d'une limite, ex. 95 %, sans l'atteindre) et la précision opposée à l'esquive, pour garder le PvP équilibré. À trancher à trois. Chaque niveau donne des bonus. À chaque niveau, on choisit parmi plusieurs améliorations, façon roguelike light. (À faire après les animations.)
- **Animations qui évoluent** : chaque amélioration change aussi l'animation, de façon cohérente avec la stat améliorée (ex. plus de portée → trajectoire plus longue ; plus de dégâts de feu → flammes plus grosses).
- **Sang et démembrement** : du sang en combat. On peut perdre un membre en morceaux (bas de jambe, jambe entière, avant-bras, bras entier…). Finitions façon Mortal Kombat (ex. tête qui tombe).
- **Prothèses cyber** : un membre perdu se remplace par un implant cybernétique, segment par segment. Source possible : des assets de robots découpés membre par membre.
- **Mort définitive** : si le perso meurt, il est mort. Comment on le fait : à décider ensemble.
- **Priorité absolue : le PvP.** Tout le reste (carrière, ville, PNJ, missions, progression) doit servir un PvP équilibré et intéressant sur le long terme.
- **But final** : PvP tactique mais rythmé et spectaculaire, tirage aléatoire du perso au départ, missions, lore cohérent avec le PvP.
- **Lore déjà présent dans le jeu de base** : ligues Amateur, Nationale et Mondiale, présentateurs (Sia Lumen, Bram d'Ocre, Ora Vesper, Kal Étain, Vey Orbite, Lis des Trois Lunes), arènes et équipes.

## Ordre de marche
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
