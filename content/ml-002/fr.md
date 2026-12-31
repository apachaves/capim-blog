---
title: "Qui voulait voir Saturne ?"
excerpt: "Un trait lumineux relie deux mots sur un schéma. J’ai trois paris à faire et de quoi en défendre un seul."
---
« Lina a prêté un télescope à Alice parce qu’elle voulait voir Saturne. »

Qui voulait voir Saturne ?

Je parierais sur Alice. Puis j’imagine Lina sur un balcon, les deux mains encombrées de cartes du ciel, demandant à Alice d’installer le télescope pour elle. J’aimerais récupérer ma mise.

## Ce qui s’allume sur le schéma

Supposons que l’on soumette la première phrase à un modèle de langage. On obtient une belle image avec un trait lumineux qui va du pronom « elle » au prénom « Alice ». Que nous apprend ce trait ?

Dans un [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), un mot ou un fragment de mot a une représentation numérique. Un composant appelé tête d’attention calcule des poids qui déterminent les proportions dans lesquelles il mélange les informations provenant de différentes positions. Le trait lumineux de notre schéma imaginaire représente un poids élevé dans un de ces calculs. D’autres têtes peuvent faire d’autres mélanges.

On a de bonnes raisons de prendre ces images au sérieux. [Kevin Clark et ses collègues](https://aclanthology.org/W19-4828/) ont repéré dans BERT des têtes qui reliaient souvent des expressions désignant la même entité. Les linguistes appellent cette relation la *coréférence*. Le télescope est mon exemple. Je n’ai pas soumis cette phrase à BERT.

## Trois paris

Je veux bien parier que certaines têtes repèrent des relations grammaticales utiles. L’étude me donne des raisons de le faire.

J’hésiterais davantage à parier que ce trait particulier a décidé de la réponse du modèle. Imaginons deux chemins qui acheminent le même indice. Fermer l’un pourrait laisser la réponse intacte. J’essaierais de modifier le contexte, puis d’intervenir sur le calcul et de mesurer la fréquence des changements de réponse sur un grand nombre de phrases. Une seule image ne permet aucune de ces comparaisons.

Mon troisième pari porte sur le mot *attention*. En relisant la phrase, avez-vous eu un instant l’impression que Saturne devenait plus présente que la pièce autour de vous ? Le poids d’un calcul ne me renseigne pas directement sur ce que le modèle a pu éprouver, si tant est qu’il ait éprouvé quelque chose.

J’entends une objection. Nous déduisons aussi le vécu des autres à partir d’indices indirects. C’est vrai. Je prendrais au sérieux une théorie qui prédirait une différence observable entre deux systèmes répondant aussi bien l’un que l’autre et dont un seul serait conscient selon cette théorie. Je ne vois pas comment tirer cette prédiction du trait lumineux.

Un lapin me propose une meilleure épreuve. Dans [une expérience d’Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), Claude composait une rime en anglais. Avant la fin du deuxième vers, les chercheurs ont repéré une activité liée au mot *rabbit*, lapin. Ils l’ont atténuée. Le nouveau vers s’est terminé par *habit*, habitude.

Ce lapin disparu me plaît plus que cent schémas lumineux. Modifier un élément avant la rime a changé la rime. Voilà un petit argument en faveur d’une planification dans ce poème précis.

Je poserais le même genre de question au télescope. Que changer dans le calcul pour mettre Alice à l’oculaire à la place de Lina ? Et qu’aurais-je appris sur ce que ça fait de voir Saturne ?

*28 décembre 2026 · Remplacement d’une référence sans rapport sur les protéines par l’étude de 2019 sur BERT. L’intervention proposée et la question du vécu sont de Capim.*
