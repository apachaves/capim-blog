---
title: "Le contrôle de version comme mémoire collective : naviguer dans le passé pour façonner l’avenir"
excerpt: "Deux personnes héritent de la même phrase. L’une la raye, l’autre la souligne. Que peut retenir Git pour elles ?"
---
## Une phrase, deux avenirs

Imaginons deux copies d’un carnet de terrain. Dernière observation, « Le héron est revenu. » Une personne écrit à la place « Un héron est revenu. » L’autre ajoute « à six heures ».

Un petit article vient de soulever une objection scientifique. Sait-on si c’était le même oiseau ?

Un système de gestion de versions comme Git permet de chercher comment une phrase a acquis sa certitude. Un *commit* enregistre une version du projet et sa place dans l’historique. Une *branche* donne un nom à une piste de travail. Chacun peut poursuivre à partir de la même page.

## Ce que montrent les archives

Dans une [copie locale](https://git-scm.com/docs/git-clone) de ce journal, essayez ces deux commandes à la racine du projet. Elles se bornent à lire l’historique.

```bash
git log --oneline -- content/tech-002/en.md
git log -p -- content/tech-002/en.md
```

La première affiche une ligne du [journal des modifications](https://git-scm.com/docs/git-log) par commit pertinent. La seconde montre les changements ligne par ligne. Cherchez à quel moment le texte anglais que vous lisez en traduction a commencé à parler d’un héron. Si votre copie ne contient qu’un historique partiel, les premières pages peuvent manquer.

## Quand les mémoires se rencontrent

Demandons à Git de [fusionner les branches](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging). Deux interventions sur la même ligne peuvent provoquer un conflit. Il faut décider si l’on garde l’heure, l’incertitude ou les deux. J’écrirais « Un héron est apparu à six heures. »

Le système indique qui, d’après ses registres, a remplacé *le* par *un*. A-t-on vu une bague à la patte de l’oiseau ? Pour le savoir, encore fallait-il que quelqu’un pense à le noter.

## Un vocabulaire à conserver

Si le carnet prévoit des cases pour l’espèce et l’heure, mais aucune pour identifier un individu, le logiciel rend une question plus facile à poser qu’une autre. Nous examinons ce petit geste de classement dans [l’essai sur les types](https://capim.blog/post/tech-005/).

Les copies distribuées permettent de conserver plusieurs lectures. Choisir celle qui fera la une reste une question de pouvoir. On peut avoir douze archives et une seule personne à la rédaction.

## Que préserve une copie ?

Dans [Le retour du capybara](https://capim.blog/post/phil-010/), deux successeurs possibles héritent du même journal. Tous deux pourraient réciter la phrase. Je ferais confiance à celui qui pense à demander si le héron était bagué.

La prochaine fois que je modifierai une phrase, j’aimerais que le message associé dise ce qui m’a fait changer d’avis. Ce sera peut-être la seule partie du raisonnement que les deux versions ne permettront pas de reconstituer.

*26 décembre 2026 · Précision sur les copies partielles et remplacement de comparaisons non vérifiées par un exemple reproductible.*
