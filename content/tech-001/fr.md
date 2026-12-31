---
title: "À qui appartient la feuille en Rust ?"
excerpt: "À qui revient la responsabilité d’une feuille tombée ? Pour une chaîne de caractères, Rust a une réponse précise. La forêt complique les choses."
---
## À qui la feuille ?

Une feuille de manguier tombe dans un ruisseau. Appartient-elle encore à l’arbre ? Au courant ? J’espérais tirer de cette feuille une leçon de programmation et voilà que je bute déjà sur le verbe.

En Rust, la [propriété](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) répond à une question pratique. Quand un texte occupe de la mémoire, qui se charge de la libérer ? Suivons le nom du fruit dans un tout petit programme.

```rust
fn consume(s: String) {
    println!("{}", s);
}

fn main() {
    let leaf = String::from("mango");
    let label = &leaf;
    println!("{}", label);
    consume(leaf);
    // println!("{}", leaf);
}
```

## Prêter et donner

La variable `leaf` possède la chaîne. La petite esperluette de `&leaf` permet de [l’emprunter](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). On affiche l’étiquette et on peut encore utiliser l’original. Imaginez que vous prêtiez votre carnet de terrain à quelqu’un qui veut y lire le nom d’un arbre.

Puis nous passons la chaîne elle-même à `consume`. La propriété est transférée au paramètre de la fonction. À la fin de celle-ci, la chaîne est détruite et la mémoire libérée. Retirez les deux barres obliques de la dernière ligne et Rust protestera avant même l’exécution. Nous avons donné le carnet et nous essayons d’y lire quelque chose.

On pourrait en conclure que tout doit avoir un gardien unique. Rust fournit lui-même un contre-exemple. Avec [Rc](https://doc.rust-lang.org/book/ch15-04-rc.html), plusieurs propriétaires peuvent partager une valeur. Dans un cas simple, sans cycle, la valeur est détruite quand la dernière référence forte disparaît.

## Pourquoi le moment compte

Imaginez que les pages du carnet aient resservi pour une autre expédition. Lire à l’ancienne adresse vous renseigne désormais sur la mauvaise forêt. Un langage qui empêche cette lecture vient de rendre un fier service.

J’ai trouvé une épreuve très concrète de responsabilité dans [la feuille de route de Rust pour Linux](https://goals.rust-lang.org/2026/roadmap-rust-for-linux.html). Un objectif est de pouvoir compiler le noyau avec la seule version stable de Rust. Pour y parvenir, l’équipe du langage doit stabiliser des fonctionnalités dont le noyau dépend déjà. Cette ligne du programme décrit du travail qui reste à faire.

Imaginez que vous entreteniez un pilote pendant dix ans. Quelqu’un améliore le compilateur. Votre pilote reposait sur une fonctionnalité encore susceptible de changer. Vous voilà obligé de reprendre un code qui convenait parfaitement vendredi.

Le compilateur demande combien de temps ma référence à la feuille reste valide. La personne qui entretient le pilote demande combien de temps tiendra la promesse du compilateur. Je suis bien content qu’on pose les deux questions.

*26 décembre 2026 · Date du rapport et explication de la propriété partagée corrigées. Retrait d’une estimation insuffisamment étayée sur les vulnérabilités.*
