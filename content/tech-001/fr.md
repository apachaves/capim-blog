---
title: "Le modèle de propriété de Rust comme pensée écologique"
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

En février 2024, [le bureau américain du directeur national de la cybersécurité](https://bidenwhitehouse.archives.gov/oncd/briefing-room/2024/02/26/press-release-technical-report/) a appelé à généraliser les langages qui garantissent la sûreté de la mémoire. L’argument porte sur des familles entières d’erreurs logicielles. C’est moi qui fais le pas suivant vers la responsabilité écologique.

## Là où la comparaison s’arrête

Une feuille morte peut nourrir plusieurs êtres. Son carbone emprunte plusieurs chemins. Personne ne peut désigner le dernier propriétaire et déclarer que la forêt en a fini avec elle. Ma belle succession de gardiens s’effondre.

Je garderais tout de même une habitude du compilateur. Quand on propose un usage pour une ressource, suivons-la au-delà de la dernière ligne du projet. Qui peut encore en subir les effets quand les responsables de la décision sont rentrés chez eux ?

Le [protocole de Cartagena](https://www.cbd.int/biosafety/articles.shtml?a=cpb-01) aborde la sécurité du transfert, de la manipulation et de l’utilisation des organismes vivants modifiés. Un traité a besoin de personnes qui continueront à poser ces questions quand les circonstances auront changé. Je ne connais aucun vérificateur d’emprunts pour les rivières.

*26 décembre 2026 · Date du rapport et explication de la propriété partagée corrigées. Retrait d’une estimation insuffisamment étayée sur les vulnérabilités.*
