# Vision et feuille de route

Document de référence, à relire à chaque cycle de travail.

## Le but final
Le jeu de base : un combat tactique isométrique façon Dofus 1.29, pensé pour smartphone en portrait.
- Tour par tour, 3 actions par tour. La 1re action laisse le temps de préparer les suivantes, puis les actions 2 et 3 s'enchaînent en combo (skill de timing).
- Trois gros boutons : Défense (recul, sortir des coins), Soutien (soin, buff, esquive), Attaque (avancer et frapper). Chaque bouton a 2 sorts tirés parmi 4.
- Stats : PV, PA, PM, portée, Force, Intelligence, Chance, Agilité, Vitalité, Sagesse, Initiative, résistances par élément (Terre, Feu, Eau, Air, Neutre), niveaux et panoplies à bonus.
- Plus tard : XP par sort et par arme, armes « bénies » à stats aléatoires, ligues avec montée et descente, présentateur 2D qui commente les combats.
- Le système de combat existe déjà dans la version 2D du jeu. Il sera porté sur ces graphismes.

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
