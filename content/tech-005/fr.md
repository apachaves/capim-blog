---
title: "L’arbre qu’on ne connaissait pas"
excerpt: "Une bénévole voudrait revenir en hiver pour voir ce que devient le feuillage d’un arbre. À la mairie, son formulaire indique que l’affaire est réglée."
---
En rentrant du parc, une bénévole pense encore à deux des arbres qu’elle vient de recenser.

Le premier est une vieille connaissance. Elle saurait vous dire, à une semaine près, quand il perdra ses feuilles. Quant au second, elle n’en a encore jamais vu de pareil. Elle se promet de revenir en hiver.

Sur son téléphone, à la rubrique « Feuillage persistant », elle a laissé les deux cases vides. Quand le relevé arrive sur mon bureau, j’ai deux arbres à feuillage caduc et aucune raison d’envoyer qui que ce soit au parc cet hiver.

Je m’apprêtais à vous entretenir de la difficulté de faire comprendre à une machine ce qu’est un arbre. Entre le doigt de la bénévole et l’écran, on a déjà perdu une partie de ce qu’elle en savait.

## Où mettre le point d’interrogation ?

Pour décrire les différentes sortes de choses qu’on trouve dans un parc et les relations qu’elles entretiennent, on peut recourir à une ontologie. Le [guide du W3C consacré à OWL](https://www.w3.org/TR/owl2-primer/), un langage qui permet d’écrire de telles ontologies, présente une convention dont bien des formulaires gagneraient à s’inspirer. Dans l’hypothèse dite « du monde ouvert », il reste possible que mon arbre ait un feuillage persistant tant que je n’ai rien établi qui l’exclue.

Du côté de la programmation, on dispose d’un autre moyen d’action. Admettons, pour les besoins du recensement, qu’il n’y ait que deux types de feuillage. En TypeScript, une [union](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) permet d’énumérer les possibilités. Ajoutons une deuxième alternative, qui porte cette fois sur l’état de nos connaissances.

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

La fonction commence par consulter `kind`. En cas d’incertitude, elle renvoie un point d’interrogation et s’arrête là. Pour la suite, [TypeScript en déduit](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) qu’il y aura bien une indication sur le feuillage. Remontez la dernière instruction au début de la fonction. Le compilateur voudra savoir ce que vous comptez faire du deuxième arbre.

Le nouveau bilan tient en une ligne. Un arbre à feuillage caduc, une visite à prévoir cet hiver.

J’entends déjà une troisième réponse. « Celui-là, je sais très bien ce qu’il fait. C’est vous qui n’avez pas prévu la case. »

Qu’on lui laisse au moins un crayon. [L’historique du logiciel](https://capim.blog/post/tech-002/) nous dira peut-être au jour près quand nous avons ajouté le point d’interrogation. Quant à savoir dans quelles cases vides de l’été dernier il aurait fallu le mettre…

*26 décembre 2026 · Le texte initial citait un prétendu débat sur un forum en renvoyant à une adresse fictive. J’ai retiré cette affirmation et d’autres attributions non étayées. Le relevé des arbres du parc est fictif.*
