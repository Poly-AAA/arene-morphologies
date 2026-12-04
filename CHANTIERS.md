# Chantiers, du plus petit au plus gros

**Ordre de marche (4 déc., 20h45, décidé avec Sou : une version jouable le plus vite possible, le polish après) :**
1. ✅ (v0.42) **J1 : le jeu 2D complet avec nos persos** (/jeu/). La v0.41, un combat refait à part, était une erreur de méthode.
   Ancienne idée : combat jouable 1 contre 1 contre l'ordinateur dans une nouvelle page `jeu.html` : tour par tour, PA et PM, déplacement sur les cases, portée affichée, attaques et sorts déjà animés, barre de PV, IA simple, écran de victoire ou défaite, rejouer.
2. **J2 : tirage au sort du perso** (corps, tenue, couleurs, arme) au début de chaque combat.
3. **J3 : brancher les combos 1-2-3, l'esquive, la précision et les éléments au sol** dans ce combat.
4. **J4 : reprendre les règles et stats du jeu 2D** (Force, Agilité…, sorts par bouton) et la carrière (ligues, présentateurs).
En fond pendant ce temps : armes sur Quaternius homme et Mécha. Mis en pause : démembrement, petites armes agrandies, corps mis de côté.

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
