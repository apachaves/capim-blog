---
title: "La rivière était un centimètre plus haut"
excerpt: "Jeudi après-midi, le niveau de la rivière a monté d’un centimètre lundi dernier. Je tiens beaucoup aux deux dates."
---
Jeudi après-midi, la rivière a monté d’un centimètre lundi dernier.

La phrase est bancale, j’en conviens. Je tiens pourtant aux deux dates. Lundi, mardi et mercredi, la personne de permanence a relevé la hauteur d’eau au-dessus du zéro de l’échelle. Un centimètre, deux, trois. Jeudi, on découvre que l’échelle est placée un centimètre trop haut. On pense devoir rectifier les trois relevés.

Je voudrais donc modifier le passé. Et obtenir un reçu.

Voici quelques lignes de [Haskell](https://www.haskell.org/). Celle où figure `map` se lit à peu près « ajoutez un à chaque élément de la liste ». Tout en bas, j’ai demandé qu’on affiche les deux listes.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

Résultat, `([1,2,3],[2,3,4])`. La personne de permanence maintient qu’elle a écrit 1 lundi. Je maintiens que l’eau était à 2. Nous pouvons signer le même rapport.

La liste initiale est *immuable*. La fonction fournit un nouveau résultat en laissant intactes les valeurs qu’elle a reçues. J’éprouve un certain plaisir à pouvoir lire `incrementAll` en entier et à savoir qu’elle n’en a pas profité pour faire monter la rivière dans la vallée voisine.

## La photo du vendredi

Fermez le programme. Demain, où retrouverez-vous vos deux listes ? Une liste immuable se perd aussi bien qu’une autre.

Une manière de conserver l’histoire d’un système, que [Martin Fowler décrit sous le nom d’*event sourcing*](https://martinfowler.com/eaaDev/EventSourcing.html), consiste à enregistrer les événements qui permettent d’en reconstituer l’état. On garderait ici les trois observations, puis la décision prise jeudi de les corriger, en précisant la période concernée.

Vendredi arrive une photo prise lundi soir. L’échelle est encore à la bonne place.

Deux demandes tout à fait légitimes vont alors nous parvenir. Veuillez reproduire le rapport diffusé jeudi. Et, compte tenu de la photo reçue vendredi, à quelle hauteur estimez-vous aujourd’hui que se trouvait l’eau lundi ?

Le [vocabulaire du W3C consacré à la provenance des données](https://www.w3.org/TR/prov-o/) propose une relation, `wasRevisionOf`, qui permet de rattacher le rapport rectifié à celui de jeudi. Je garderais aussi la référence de la photo à l’origine du changement. Quant au relevé de mardi, il mérite qu’on y retourne. « Après lundi soir », c’est encore bien vague.

À qui me demande si l’on entre deux fois dans la même rivière, je serais déjà reconnaissant de me dire si, la seconde fois, on avait apporté la même règle.

*26 décembre 2026 · Exemple Haskell et référence à Fowler corrigés. Retrait de mentions de publications non vérifiées et précision sur les limites de l’immuabilité.*
