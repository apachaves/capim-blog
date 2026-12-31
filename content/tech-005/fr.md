---
title: "L’arbre qu’on ne connaissait pas"
excerpt: "Une case vide à côté du nom d’un arbre peut avoir deux sens. Que se passe-t-il quand un programme nous oblige à en choisir un ?"
---
## Un arbre dans une case

Une bénévole recense les arbres d’un parc. Le formulaire demande si leur feuillage est persistant. Une petite case attend sa coche.

Elle sait que le premier arbre perd ses feuilles chaque année. Elle n’a jamais vu le deuxième. Elle laisse les deux cases vides. Le logiciel enregistre deux réponses identiques.

Où est passée son incertitude ?

## Le monde admis par le programme

Une ontologie décrit les sortes de choses qui peuplent un domaine et les relations entre elles. Le [guide du W3C sur OWL](https://www.w3.org/TR/owl2-primer/) montre comment formaliser ces connaissances. Un type en programmation remplit une autre fonction. Il délimite les valeurs utilisables et les opérations qu’on peut leur appliquer.

OWL fait un choix déroutant quand on a l’habitude des listes à cocher. Selon son hypothèse de monde ouvert, le silence sur le feuillage reste compatible avec plusieurs réponses. Un blanc peut survivre au raisonnement. Puis on rend la case obligatoire et la bénévole doit inventer un fait pour rentrer dîner.

Je parle d’ontologie miniature parce que le choix des valeurs admises détermine quelles distinctions feront le trajet du parc à la base de données. La comparaison a ses limites. Un compilateur peut vérifier la forme d’une observation. Il n’a jamais rencontré l’arbre.

## Une place pour la question

Supposons que l’enquête ne distingue que les feuillages persistants et caducs. En TypeScript, une [union](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) permet d’énumérer les possibilités. On peut aussi distinguer une réponse connue d’une réponse inconnue.

```typescript
type Foliage = "evergreen" | "deciduous";
type Observation =
  | { kind: "known"; foliage: Foliage }
  | { kind: "unknown" };

function label(o: Observation): string {
  if (o.kind === "unknown") return "?";
  return o.foliage;
}
```

Le champ `kind` indique le cas de figure. Une fois que la fonction a renvoyé un résultat pour le cas inconnu, [TypeScript en déduit](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) que le cas restant possède une valeur de feuillage. Nous pouvons afficher un point d’interrogation sans lui faire dire quoi que ce soit sur les feuilles.

## Le prix de la précision

Imaginons qu’on dénombre les arbres à feuillage caduc en comptant les cases vides. Dans notre petit parc, on en annoncerait deux. Le nouveau formulaire indique un arbre à feuillage caduc et une visite à refaire. Un type de données vient de changer le travail de demain.

Et si la bénévole reconnaît un autre comportement ? « Je sais ce que j’ai vu et votre liste ne le prévoit pas » est une troisième situation. Je lui proposerais un espace pour ses notes avant d’ajouter douze cases.

## Un document vivant

[L’historique du projet](https://capim.blog/post/tech-002/) peut nous dire quand le point d’interrogation a été ajouté. Il ne rendra pas les renseignements que l’ancien formulaire a éliminés. Pour les premières observations, il faudra peut-être écrire « impossible de trancher aujourd’hui ».

## Nommer avec soin

Je rapporterais la prochaine version du formulaire au parc. Je demanderais à la bénévole de me montrer le premier arbre devant lequel elle hésite. Je soupçonne que le prochain type utile commence là.

*26 décembre 2026 · Le texte initial citait un prétendu débat sur un forum en renvoyant à une adresse fictive. J’ai retiré cette affirmation et d’autres attributions non étayées. Le relevé des arbres du parc est fictif.*
