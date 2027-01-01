---
title: "Le héron est-il revenu ?"
excerpt: "Quelqu’un remplace « le » par « un ». Pour retrouver la trace de cette correction, deux commandes suffisent. Pour en juger, il faut une bonne photo de la patte."
---
« Le héron est revenu. » J’aime beaucoup cette phrase. Elle donne un passé à l’oiseau, un habitué à l’étang et une bonne raison de mettre mon réveil à six heures demain.

Seulement, deux personnes relisent le carnet de terrain. Sur un exemplaire, la première remplace la phrase par « Un héron est apparu ». Sur le sien, la seconde ajoute « à six heures ».

L’une a précisé l’heure. L’autre vient de retirer à l’oiseau toute sa biographie. Peut-on conserver les deux corrections ?

C’est un problème que les programmeurs règlent tous les jours avec Git. Un *commit* enregistre une version du projet en la situant dans son histoire. Une *branche* permet de donner un nom à une piste de travail. On peut ainsi partir de la même observation, la modifier chacun de son côté et garder le loisir de consulter le texte de départ.

## Un peu d’ornithologie en chambre

Si vous disposez d’[une copie locale du dépôt](https://git-scm.com/docs/git-clone), placez-vous dans le répertoire principal du projet. Les deux commandes suivantes se contentent de consulter l’historique de la version anglaise de cet article.

```bash
git log --oneline -- content/tech-002/en.md
git log -p -- content/tech-002/en.md
```

La première donne une vue sommaire du [journal des modifications](https://git-scm.com/docs/git-log). La seconde montre les ajouts et les retraits ligne à ligne. Cherchez la première apparition du héron. Si votre copie ne contient que l’histoire récente, il se peut que l’oiseau soit antérieur à vos archives.

Au moment de la [fusion des branches](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging), deux corrections sur la même ligne peuvent provoquer un conflit. Je proposerais « Un héron est apparu à six heures ». Et je laisserais un mot pour expliquer ma sévérité à l’égard du héron.

*Dernier chiffre de la bague illisible.*

Aux États-Unis, [l’US Geological Survey](https://www.usgs.gov/labs/bird-banding-laboratory/science/report-a-band) recueille les signalements d’oiseaux marqués. Un numéro individuel permet de rapprocher deux observations du même animal. Supposons que sur la photo d’hier le dernier chiffre ressemble beaucoup à un huit. Sur celle de ce matin, c’est un huit à coup sûr.

Voilà pourquoi je tiens à mon petit mot. Sans lui, la prochaine personne qui relira le carnet pourrait fort bien se dire que l’observateur avait reconnu l’oiseau et qu’un capybara un peu maniaque avait des comptes à régler avec l’article défini.

En échange d’un meilleur cliché d’hier, je rétablirais volontiers la phrase initiale. Nous pouvons garder dans nos archives toutes les versions du débat. L’original, lui, se tient sur une patte à deux kilomètres en aval.

*26 décembre 2026 · Précision sur les copies partielles et remplacement de comparaisons non vérifiées par un exemple reproductible.*
