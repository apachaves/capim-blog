---
title: "O rio estava um centímetro acima"
excerpt: "Na quinta à tarde o rio subiu um centímetro na segunda de manhã. Ninguém molhou o pé."
---
Na quinta-feira à tarde o rio subiu um centímetro na segunda de manhã.

Sei que a frase ficou esquisita. Mas faço questão dos dois dias. Segunda, terça e quarta a pessoa de plantão anotou a altura da água acima do zero da régua. Um centímetro, dois, três. Na quinta descobriram que a régua estava um centímetro acima de onde devia. Pelo que sabemos até aqui, tem que somar um a cada leitura.

Quero mexer no passado. E quero recibo.

Olhe este pedacinho de [Haskell](https://www.haskell.org/). A linha que tem um `map` dá pra ler assim, “some um a cada item da lista”. Lá embaixo pedi pra imprimir as duas listas.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

Sai `([1,2,3],[2,3,4])`. A pessoa de plantão jura de pé junto que anotou 1 na segunda. Eu digo que a água estava no 2. Dá pra assinar o mesmo relatório.

A lista original é *imutável*. A função devolve um resultado novo e deixa quietinhos os valores que recebeu. Acho um sossego poder ler a `incrementAll` inteira e saber que ela não aproveitou a viagem pra subir o nível do rio no vale vizinho.

## A foto de sexta

Agora feche o programa. Amanhã você vai buscar as duas listas onde? Uma lista imutável some com a mesma facilidade que qualquer outra.

Um jeito de guardar o histórico, que [Martin Fowler descreve com o nome de *event sourcing*](https://martinfowler.com/eaaDev/EventSourcing.html), é registrar os acontecimentos a partir dos quais dá pra reconstruir o estado do sistema. Aqui a gente guardaria as três observações e depois a decisão de quinta, com a correção e o período em que ela vale.

Na sexta chega uma foto tirada na segunda à noite. A régua ainda estava no lugar certo.

Já estou vendo os dois pedidos que vão chegar à minha mesa. “Me manda uma cópia do relatório que saiu na quinta?” E “Agora que você viu a foto, a que altura você acha que a água estava na segunda?”.

O [vocabulário do W3C pra registrar a origem dos dados](https://www.w3.org/TR/prov-o/) tem uma relação chamada `wasRevisionOf`. Dá pra ligar a nova versão à de quinta e guardar também a referência da foto que motivou a revisão. E vou ter que olhar com carinho pra terça. Entre segunda à noite e quinta à tarde cabe muita coisa.

Tem aquela velha pergunta sobre entrar duas vezes no mesmo rio. Na segunda visita eu já me dava por satisfeito se soubesse que a gente tinha trazido a mesma régua.

*26 de dezembro de 2026 · Corrigidos o exemplo em Haskell e a referência a Fowler. Retiradas menções a publicações sem confirmação e esclarecidos os limites da imutabilidade.*
