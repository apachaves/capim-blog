---
title: "À qui appartient la feuille en Rust ?"
excerpt: "Le programme affiche deux fois « mango ». Si j’insiste pour le voir une troisième fois, il refuse tout service. À quel moment ai-je perdu la main ?"
---
Je cherche querelle au compilateur Rust. Tout ce que je lui demande, c’est de me laisser lire trois fois le mot « mango ».

Un peu en amont, une feuille de manguier est tombée dans la rivière. J’inscris le nom de l’arbre dans mon carnet de terrain. Sur la question de savoir à qui appartient désormais la feuille, Rust me laisse toute latitude. Pour ce qui est de la ligne du carnet, il a des idées très arrêtées.

La notion de [propriété](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) permet à Rust de déterminer qui a la charge d’une valeur et à quel moment la mémoire qu’elle occupe pourra être libérée. Même si vous n’avez jamais programmé, repérez les deux barres obliques vers la fin. Elles dispensent le compilateur de lire la suite de la ligne.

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

En l’état, le programme affiche deux fois le nom du fruit. Ôtez les barres et vous n’aurez plus une seule mangue. La compilation échoue.

## Quand ai-je perdu la main ?

Au départ, la chaîne de caractères appartient à `leaf`. Grâce à l’esperluette dans `&leaf`, `label` peut [l’emprunter](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). Quelqu’un lit par-dessus mon épaule. La lecture finie, j’ai toujours le carnet en main.

Puis je passe le carnet à la fonction `consume`. C’est son paramètre `s` qui possède à présent la chaîne. La fonction l’affiche et, en se terminant, libère la mémoire. À la dernière ligne, je voudrais relire une page dont le papier pourrait déjà servir à une tout autre expédition.

Vous me direz qu’il est assez courant, sur le terrain, de tenir un carnet à plusieurs. Dans un même fil d’exécution, [`Rc`](https://doc.rust-lang.org/book/ch15-04-rc.html) permet de partager la propriété d’une valeur. Dans le cas simple où les références ne forment pas de cycle, la valeur disparaît avec la dernière référence forte. Toute la difficulté était de savoir quand chacun en aurait fini.

La [feuille de route de Rust pour Linux](https://goals.rust-lang.org/2026/roadmap-rust-for-linux.html) pose à sa façon la question de la durée. L’un des objectifs est de pouvoir compiler les versions du noyau en s’en tenant au langage stable. Cela suppose de stabiliser des fonctionnalités dont dépend le noyau.

Mettez-vous à la place de la personne chargée d’entretenir un pilote pendant dix ans. Aujourd’hui, le compilateur lui indique très précisément jusqu’à quand elle pourra consulter sa page. Demain, si une fonctionnalité expérimentale change, son programme risque de ne plus compiler.

J’étais venu chercher une garantie sur la durée de vie d’une feuille. J’aimerais maintenant connaître la durée de vie de la garantie.

*26 décembre 2026 · Date du rapport et explication de la propriété partagée corrigées. Retrait d’une estimation insuffisamment étayée sur les vulnérabilités.*
