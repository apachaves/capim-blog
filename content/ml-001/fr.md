---
title: "Le scarabée et la pente"
excerpt: "Une prédiction s’améliore. La proportion de coléoptères verts augmente. Qu’est-ce qui a changé dans chaque cas ?"
---
Deux coléoptères se posent sur une feuille. L’un est vert, l’autre brun. Quelque part, une programmeuse fait passer un nombre de 2 à 1,8. Jusqu’où puis-je aller en disant que, dans les deux cas, on cherche une solution ?

## Là où l’analogie tient

Supposons qu’un modèle prédise le même nombre pour chaque feuille et qu’aujourd’hui la bonne réponse soit 1. Pour mesurer l’erreur, élevons au carré la distance à 1. À 2, l’erreur vaut 1. À 1,8, elle vaut 0,64.

Comment la programmeuse a-t-elle choisi la direction ? À 2, la pente de la courbe d’erreur est positive. Faisons un petit pas en descente, vers les nombres plus petits. C’est le principe de la [descente de gradient](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). La longueur du pas compte. Un bond magnifique de 2 à −1 quadruplerait l’erreur.

Donnons maintenant à nos coléoptères toute une population. Imaginons que la couleur soit héréditaire, que les oiseaux repèrent plus facilement les bruns sur les feuilles vertes et que les verts laissent donc en moyenne davantage de descendants. Au fil des générations, la proportion de verts peut augmenter par sélection naturelle, le mécanisme que [Francisco Ayala décrit au chapitre 1 du premier volume de *In the Light of Evolution*](https://www.nationalacademies.org/read/11790/chapter/3).

C’est là que la comparaison me plaît. Chaque étape peut se faire sans connaître le résultat final. Inutile de dessiner aux oiseaux un avenir plus vert.

## Là où elle cède

Le nombre du modèle a changé. Le coléoptère brun est resté brun.

Dans le premier récit, on ajuste un seul jeu de paramètres. Notre nombre peut prendre bien des valeurs, mais il n’en a qu’une à cet instant. Dans le second, les coléoptères de différentes couleurs coexistent réellement. C’est la fréquence de leurs caractères héréditaires qui évolue au fil des générations. Aucun oiseau ne calcule la pente d’une courbe.

Pourtant, quelqu’un a bien fixé un objectif au calcul. J’ai décidé de mesurer l’erreur par le carré de l’écart à 1. La descente de gradient cherche à réduire la quantité que j’ai choisie. La sélection naturelle, elle, n’a pas de but global. Si le vert gagne du terrain, c’est une conséquence possible des différences de succès reproductif dans ce milieu. Personne n’avait donné pour consigne de verdir.

## Une épreuve pour les deux récits

Faites brunir la feuille. L’avantage d’être vert me paraît soudain bien moins sûr.

Je peux jouer le même tour au modèle. Hier, je récompensais une prédiction proche de 1. Aujourd’hui, je veux l’utiliser sur une autre île où la réponse est 3. Mon petit pas de 2 à 1,8, dont j’étais si fier, l’en a éloigné.

Voilà pourquoi je veux voir les questions derrière une note. Dans [HELM](https://arxiv.org/abs/2211.09110), des chercheurs ont évalué des modèles de langage dans plusieurs scénarios en mesurant entre autres l’exactitude, la robustesse et l’efficacité. Un modèle peut répondre juste et coûter cher à faire tourner. L’importance de chaque critère dépend de l’usage prévu.

Puis [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) a posé les deux coléoptères sur mon bureau. D’après Google DeepMind, un modèle de langage entraîné propose des modifications à des programmes. Des tests automatiques évaluent les candidats. Les résultats aident à choisir les programmes qui auront droit à une nouvelle série de variations.

Qui apprend ici ? Pendant cette recherche, la population de programmes évolue. L’apparition d’un meilleur programme me dit peu de chose sur les progrès du modèle qui l’a proposé.

J’aimerais revoir la feuille. Cette fois, c’est le test écrit par un humain. Quelle invention utile échouerait à l’examen ?

*28 décembre 2026 · Correction du lien vers HELM et des explications contradictoires sur la population et l’hérédité. Retrait de comparaisons non étayées sur la vitesse et la robustesse. Les insectes et les chiffres servent d’illustration.*
