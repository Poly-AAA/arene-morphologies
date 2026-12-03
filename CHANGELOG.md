# Versions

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
