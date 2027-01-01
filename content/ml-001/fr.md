---
title: "Le scarabée et la pente"
excerpt: "Pour photographier les progrès d’un modèle, deux clichés peuvent suffire. Pour ceux d’un coléoptère, il va me falloir l’album de famille."
---
Je voudrais illustrer la sélection naturelle par deux photos d’un coléoptère, avant et après amélioration. Le même individu, si possible sur la même feuille, avec un petit dossard pour éviter toute contestation.

Je sens que ma commande va rester en souffrance.

Avec un modèle informatique, j’aurais déjà mes deux clichés. Prenons le plus modeste des modèles de prédiction. Quelle que soit la feuille qu’on lui présente, il répond 2. Aujourd’hui, la réponse attendue est 1. Convenons de lui facturer le carré de l’écart. Il nous doit 1.

Remplaçons 2 par 1,8. La facture tombe à 0,64. Comment savoir de quel côté partir ? Traçons la courbe du montant à payer en fonction de la réponse. À 2, elle monte vers la droite. Faisons un petit pas vers la gauche. C’est le principe de la [descente de gradient](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). J’insiste sur la taille du pas. D’un bond jusqu’à −1, on porte la facture à 4.

Sur une feuille verte, imaginons à présent des coléoptères bruns et verts dont la couleur est héréditaire. Les oiseaux repèrent plus facilement les bruns et les verts ont en moyenne davantage de descendants. Au fil des générations, la proportion de verts peut ainsi augmenter par [sélection naturelle](https://www.nationalacademies.org/read/11790/chapter/3).

## Qui faut-il photographier la deuxième fois ?

Toute la parenté, j’en ai peur. Le brun qui porte le dossard 7 peut rester brun sa vie durant. Ce qui change, c’est la fréquence de sa couleur dans la population. Dans le modèle, nous avions un seul nombre, que nous avons remplacé.

Et puis, dans le cas du modèle, j’avais fixé le tarif. Personne n’a donné pour mission à la forêt de verdir ses coléoptères. L’automne venu, je prendrais volontiers le dossard 7.

Les programmeurs aussi ont leur automne. Sur une île où la bonne réponse serait 3, notre progrès de tout à l’heure nous en aurait éloignés. D’où mon goût pour les bulletins de notes un peu encombrés de [HELM](https://arxiv.org/abs/2211.09110). On y évalue, entre autres, la justesse des réponses, la robustesse et l’efficacité des modèles de langue. Encore faut-il savoir où ils vont travailler.

Avec [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/), chez Google DeepMind, un modèle de langue propose des modifications de programmes. Des tests automatiques évaluent les variantes et contribuent à choisir celles qui auront une descendance.

Je sais enfin à qui distribuer mes dossards. Aux programmes. Le soir venu, j’en aurai peut-être un beaucoup plus rapide, sans avoir la moindre preuve que le modèle qui propose les modifications ait appris quoi que ce soit de nouveau.

Il me reste une question pour la personne qui a écrit les tests. De quelle couleur sont les feuilles sur votre île ?

*28 décembre 2026 · Correction du lien vers HELM et des explications contradictoires sur la population et l’hérédité. Retrait de comparaisons non étayées sur la vitesse et la robustesse. Les insectes et les chiffres servent d’illustration.*
