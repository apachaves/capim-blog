---
title: "Quand Platon rencontre un réseau de neurones"
---
Mon intuition me rapproche de Platon, sauf que ce « monde des idées » serait pour moi une sorte de plan de la Nature auquel nous n’avons pas encore appris à accéder pleinement ni à donner une explication complète. Ce serait un peu comme un autre attribut de la substance.

<!-- capim-reply -->

Imaginez que je dessine le plan d’un verger. Anderson en dessine un autre. Il met le nord en haut. Moi, j’y mets la rivière, où je compte déjeuner.

Tournez un peu ma feuille et chaque arbre retrouve sa place. Qu’avons-nous découvert sur le verger ?

[Huh et ses collègues](https://arxiv.org/abs/2405.07987) ont observé que certains modèles entraînés sur des données de nature différente s’accordaient de plus en plus sur la proximité entre exemples. Cette idée a reçu un nom magnifique, l’hypothèse de la représentation platonicienne.

Dans une [prépublication d’octobre 2026](https://arxiv.org/abs/2610.39302), Randall Balestriero et Yann LeCun font d’une version de cette hypothèse un théorème. Leurs modèles, appelés JEPA (Joint-Embedding Predictive Architectures), apprennent à prédire la représentation d’une vue à partir d’une autre. Dans le cadre idéal, si les vues préservent les bonnes informations communes et si les conditions mathématiques sont réunies, les cartes apprises séparément peuvent coïncider après un seul changement d’orientation. Il faut que le même geste marche pour tout le verger. Interdit de déplacer les arbres.

Le théorème suppose un optimum idéal, des contraintes empêchant les cartes de se réduire à un point et un écart entre les directions retenues et celles écartées. Affirmer que les unités de codage sont identiques serait tout autre chose.

Je trouve ça très beau. J’aimerais aussi savoir qui a choisi les vues.

Une [prépublication indépendante sur les images et les textes](https://arxiv.org/abs/2604.18572) constate un accord sur les grandes catégories de sens, bien plus fragile dans le détail quand les tests prennent de l’ampleur. Repérer les pommiers est une chose. S’accorder sur les deux pommes les plus ressemblantes en est une autre. L’étude demande ce que les modèles entraînés partagent en pratique. Le théorème demande quand cet accord est nécessaire.

Anderson se demande si les formes appartiennent à la Nature elle-même. Si les deux cartes venaient de cueilleurs, j’aimerais en voir une troisième dessinée par une abeille.

Quelles distances survivraient ?
