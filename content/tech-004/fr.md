---
title: "La programmation fonctionnelle comme méditation sur l'immuabilité et le changement"
excerpt: "Si la jauge de la rivière est décalée d’un centimètre, faut-il corriger les mesures ou les conserver ? Une fonction Haskell nous permet de faire les deux."
---
## Une rivière et une règle

Trois matins, trois marques dans un carnet. L’eau dépassait le zéro de la jauge de un, deux puis trois centimètres. Quelqu’un s’est ensuite aperçu que la jauge avait glissé. Supposons qu’il faille ajouter un centimètre à chaque relevé.

Une bien petite rivière, j’en conviens. Je voulais qu’elle tienne dans une liste.

## Changer sans effacer

En [Haskell](https://www.haskell.org/), une fonction pure peut recevoir une liste et en renvoyer une autre. La propriété qui nous intéresse s’appelle l’*immuabilité*. La liste initiale garde ses valeurs.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

Le programme affiche `([1,2,3],[2,3,4])`. La fonction `map` applique la même opération à chaque élément. La première liste répond à la question « Qu’a écrit la personne sur place ? » La seconde répond à « À quelle hauteur pensons-nous aujourd’hui que l’eau se trouvait ? » Les deux réponses méritent leur place sur la page.

## Un peu de permanence

La vieille énigme de la rivière où l’on entre deux fois devient très concrète quand quelqu’un a déplacé la règle. Pour comparer deux visites, il faut préciser ce qui est resté en place. Ici, je peux garder les observations intactes tout en changeant mon interprétation.

## Combien de temps le passé dure-t-il ?

Fermons le programme. Où retrouverons-nous les mesures demain ? L’immuabilité seule ne garantit aucune archive. Nous avons pu afficher les deux listes parce que nous avions gardé un moyen d’accéder à chacune.

[Martin Fowler décrit une approche appelée *event sourcing*](https://martinfowler.com/eaaDev/EventSourcing.html). On conserve les changements qui ont conduit à un état donné. On pourrait consigner chaque mesure puis ajouter une correction datée. Deux stations pourraient reconstruire la même série avec les mêmes événements et les mêmes règles. Si elles divergent sur le jour où la jauge a glissé, refaire les calculs reproduira fidèlement leur désaccord.

## Le plaisir d’une petite fonction

Je peux examiner `incrementAll` sans me demander si elle a corrigé en douce le carnet voisin. Il me reste toute latitude pour m’inquiéter de la question intéressante. La règle avait-elle déjà du jeu lundi ?

[La gestion des versions](https://capim.blog/post/tech-002/) peut conserver la réponse proposée. Entraîner un modèle sur les données corrigées soulève une autre question de [responsabilité dans le temps](https://capim.blog/post/phil-008/). Qui réexaminera ses conclusions si on découvre que la jauge a bougé mardi ?

## Deux formes de soin

Conserver l’original là où on pourra le vérifier. Donner à la correction une raison et une date. Puis dire à la prochaine personne quelle liste utiliser. Ce serait dommage d’avoir si bien préservé le passé que quelqu’un ajoute le centimètre deux fois.

*26 décembre 2026 · Exemple Haskell et référence à Fowler corrigés. Retrait de mentions de publications non vérifiées et précision sur les limites de l’immuabilité.*
