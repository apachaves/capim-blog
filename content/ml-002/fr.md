---
title: "Qui voulait voir Saturne ?"
excerpt: "Pour savoir ce que révèle un trait lumineux entre deux mots, on pourrait commencer par gâcher les rimes d’un poème anglais."
---
« Lina a prêté un télescope à Alice parce qu’elle voulait voir Saturne. »

Je laisserais volontiers Alice regarder la première. Mais supposons que Lina ait un balcon admirablement orienté et qu’Alice soit la seule des deux à savoir monter le télescope. J’ai peut-être parlé un peu vite.

Soumettons la phrase, sans le balcon, à un modèle de langue imaginaire. Un trait très lumineux relie « elle » à « Alice » sur le schéma qui s’affiche. L’affaire est-elle entendue ?

Dans un [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), un mot ou un morceau de mot est représenté par une série de nombres. Un des éléments du modèle, la tête d’attention, pondère les informations qu’il prélève aux différentes positions du texte pour les combiner. Sur mon dessin, l’intensité du trait traduit le poids accordé à « Alice » dans l’une de ces combinaisons. Il y en a beaucoup d’autres.

On aurait tort de bouder ces dessins. [Kevin Clark et ses collègues](https://aclanthology.org/W19-4828/) ont repéré dans BERT des têtes qui relient fréquemment deux expressions désignant une même personne ou une même chose. C’est ce qu’on appelle la coréférence.

Admettons que j’atténue le trait et que la réponse reste inchangée. Dois-je en conclure que le trait ne servait à rien ? Une autre tête fournissait peut-être le même renseignement. Pour départager mes explications, il faudrait qu’elles me fassent attendre deux suites différentes.

## C’est ici qu’intervient le lapin

Lors d’[une expérience chez Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), Claude composait deux vers en anglais. Avant la fin du second, les chercheurs ont repéré une activité associée à *rabbit*, « lapin ». En la réduisant, ils ont obtenu un vers qui finissait par *habit*, « habitude ». En introduisant l’idée de vert, ils ont obtenu un vers tout à fait sensé, terminé par *green*. Adieu la rime.

Je trouve cette dernière maladresse particulièrement éloquente. On a de bonnes raisons de penser que la fin envisagée contribuait déjà à la construction du vers. Et l’on peut montrer du doigt la rime manquée qui nous en a convaincus.

Pourrait-on, de même, faire changer le modèle d’avis sur l’identité de l’amatrice de Saturne sans l’embrouiller le moins du monde sur celle de la propriétaire du télescope ?

Au fait, en lisant la première phrase, avez-vous entrevu les anneaux, ne serait-ce qu’un instant ? Même si mon expérience réussissait, je vois mal comment elle m’apprendrait si quelque chose de cet ordre a eu lieu de l’autre côté de l’écran.

*28 décembre 2026 · Remplacement d’une référence sans rapport sur les protéines par l’étude de 2019 sur BERT. L’intervention proposée et la question du vécu sont de Capim.*
