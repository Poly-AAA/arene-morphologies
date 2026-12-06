# Chantiers, du plus petit au plus gros

**Ordre de marche (4 déc., 22h40, défini avec Sou ; une étape = une version testée sur téléphone, puis on attend l'avis de Sou) :**
Principe : on garde tel quel le « cerveau » du jeu 2D (règles, IA entraînée, grille, PA/PM, stats, ADN aléatoire) ; on refait proprement uniquement l'affichage, avec nos persos, nos animations et nos effets. Pas de carrière. Rien des sorts 2D.
1. 🟡 (v0.51, en attente de l'avis de Sou) **Écran et grille** : la grille et le HUD du jeu remplissent tout le téléphone en portrait (pas d'espace vide), caméra plus proche, grille plus belle (variée d'un combat à l'autre), croix directionnelle dans le sens de la grille, nos persos dessinés par un affichage neuf. Objectif : 60 images/s sur le Poco.
2. **Tour par tour lisible** : portée en couleur quand on touche un sort, un geste par action (sort puis cible), pas de minuteur pour le joueur, l'IA du jeu 2D.
3. **Nos attaques et nos sorts** uniquement, avec nos animations, nos effets (flash blanc, gros dégâts, recul) et la règle des armes.
4. **Éléments au sol** (huile, eau, feu, électricité).
5. **Stats et ADN aléatoire** du jeu 2D branchés sur nos persos.
Plus tard : roguelite (on garde sa progression à la mort), histoires en texte entre les combats, maps dans l'esprit Bryce 3D.
La tentative /jeu/ (v0.42 à v0.50, greffe sur l'affichage 2D) est abandonnée : retour à la v0.40.

Claude les fait dans l'ordre, un par un, quand il n'y a pas de nouvel avis de Grok à traiter. Chaque chantier fini = une version (CHANGELOG + dépôt + page de test). Un chantier bloqué est sauté et noté ici.

| # | Chantier | Taille | État |
|---|---|---|---|
| 1 | Bouclier mal placé dans la main | petit | fait (v0.30) |
| 2 | Katana qui ressemble à un bâton | petit | fait (v0.31) |
| 3 | Taille lourde et Chapa : Freya finit trop près du sol | petit | fait (v0.32) |
| 4 | Clip « Enchaînement épée » | petit | à préciser par Sou : je ne vois pas de défaut net (il est juste rapide, 16 images pour 3 coups) |
| 5 | Tir raté visible : % de toucher affiché, traçante et étincelle à côté | petit | fait (v0.33) |
| 6 | Esquive et contre-attaque visibles sur le banc de test | moyen | fait (v0.34) |
| 7 | Panoplies : passer les 37 en revue (pièces qui se chevauchent, couleurs) | moyen | fait (v0.35) ; détails des problèmes vus par Sou à préciser |
| 8 | Combos d'éléments : 3 premiers combos (feu + électricité, eau + électricité, feu + air) avec chaîne d'actions | moyen | fait (v0.36) |
| 9 | Armes et armes à feu sur les 6 autres corps (environ 1 h de rendu par corps) | gros | à faire |
| 9b | **Ressenti des coups** (réf. bannerfront) : flash blanc, recul du tireur, douilles, brûlure, traits dorés | petit | fait (v0.38) |
| 9b2 | Grand arc blanc plein (smear) sur les coups d'arme, Pied D et Pied G bien différents | moyen | fait (v0.39) |
| 9b3 | Petites armes (dague, couteau, hache) plus grandes : nouveau rendu des armes | moyen | à faire après le chantier 9 |
| 9c | **Éléments sur les cases** (réf. kikithedev + idée de Sou) : huile, eau, feu qui se propage, fumée, électricité, avec leurs réactions | gros | fait, 1re version (v0.40) ; plus tard : vent, vapeur qui bloque la vue, glace |
| 10 | Invocation : remplacer le démon fixe par une créature animée (The Wrapped, CC0) | gros | bloqué : il faut le fichier (dépôt privé d'assets ou pièce jointe de Sou) |
| 11 | Tenues streetwear (pack Tajsensei) | gros | bloqué : même raison |
| 12 | Démembrement : test sur Freya (peau découpée en segments, prothèse cyber) | gros | à faire |
| 13 | Étape 2 : porter la boucle de combat du jeu 2D (avec les correctifs de l'issue #4) | très gros | à faire |

## Décisions du 5 décembre 2026 (soir, à la voix)
**Priorité maintenant** : avec Grok, rendre le combat et les animations nickel (rapports → corrections → mise à jour, sans redemander).

**Ensuite : partie jouable jusqu'au niveau 20** (mode test inclus : gagner l'XP, choisir ses améliorations, acheter au marché normal et au marché noir).
- **Panoplies** : chacune unique, avec sa propre combinaison d'éléments (ex. feu-air). Une même apparence peut servir deux fois avec des éléments différents (« feu R » et « feu O »). Les 38 panoplies du banc d'essai (nos pièces + couleurs) servent de base, recolorées au montage du perso.
- **Bonus répartis du niveau 1 au niveau 20**, différents selon les voies. Au niveau 20, porter une panoplie entière ne doit pas être le meilleur choix : il faut se creuser la tête pour trouver l'équipement le plus méta.
- **Anneaux, amulettes et accessoires** : plus tard.
- **Caractéristiques** qui pèsent vraiment sur les sorts ; dégâts équilibrés sort par sort.
- **Pas de mort définitive** : c'est le joueur qui choisit de supprimer ou de recommencer un perso. Sacrifier un perso de haut niveau donne un léger bonus au suivant (statistiques, peut-être de meilleurs sorts), sans déséquilibrer.
- **Sorts** : sorts d'arme donnés par l'arme équipée (fait, v0.59) ; le reste = kit de départ tiré à l'ADN, puis 1 sort à choisir parmi 3 à chaque montée de niveau ; entraîneurs et marché noir pour les rares. Même règle en PvP.

**Modes de jeu** : arène classée 1 contre 1 d'abord ; **extraction tactique** comme mode signature (Sou est intéressé, à définir ensemble). Battle royale et MOBA : non.
- **Ligue (proposée, à valider)** : 6 divisions (Rue → Mégastructures), saisons de 2 semaines, 16 combattants par division (Sou + 15 rivaux IA qui progressent), montées/descentes, rivalités et revanches, méta de saison (un élément ou une famille d'armes renforcé), mutateurs du jour. En ligne plus tard : fantômes de vrais joueurs joués par l'IA.
- **Extraction (proposée, à valider)** : quartier de 4 à 6 zones-grilles, butin et contrats du marché noir à risque (%), 3-4 équipes IA concurrentes, fog/corruption qui avance, 2-3 sorties (ouverte, à heure fixe, payante). Sortir = tout garder ; tomber = perdre ce qu'on portait, jamais le perso. Question ouverte : compagnons recrutés ou perso seul.

## Décisions de Sou (6 décembre 2026, après-midi)
- 4 sorts équipables + sorts de l'arme. Dégâts différents par sort. PA minimum par sort.
- Caractéristiques : menu façon Dofus, 5 pts/niveau, paliers dont la longueur dépend de la génération (plus haute au départ = palier plus long), non retirables. Les stats doivent beaucoup influencer attaque, soin, esquive.
- Inventaire façon Dofus : perso au centre, équipements autour, filtres par catégorie.
- Hub carrière après l'examen (contenu de « Ma Carrière » 2D sur notre perso) : sponsors, équipes, recrutement, fans/ultras, commerce, activités ; combats en équipe ; coéquipiers avec dialogues (1 phrase, 3 réponses, conséquences selon leur caractère), plus tard de vraies discussions.
- Show : entrée au stade façon NBA ; emotes en combat (attirent le ciblage, font gagner/perdre des fans, peuvent voler des fans adverses) ; commentaires du présentateur plus visibles et plus riches ; vraie gestion de carrière.
- Entraînement : mini-jeux façon WarioWare (Game Boy Color), entraînement physique façon NBA 2K.
