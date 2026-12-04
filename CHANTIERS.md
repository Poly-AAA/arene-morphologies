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
