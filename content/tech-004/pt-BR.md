---
title: "Programação Funcional como uma Meditação sobre Imutabilidade e Mudança"
excerpt: "Se a régua do rio estava um centímetro fora do lugar, devemos corrigir as leituras ou guardá-las? Uma função em Haskell abre espaço para as duas coisas."
---
## Um rio e uma régua

Três manhãs, três anotações num caderno. A água ficou um, dois e três centímetros acima do zero da régua. Aí alguém percebeu que a régua tinha escorregado. Digamos que seja preciso acrescentar um centímetro a cada leitura.

Um rio bem pequeno, admito. Queria que coubesse numa lista.

## Mudar sem apagar

Em [Haskell](https://www.haskell.org/), uma função pura pode receber uma lista e devolver outra. A propriedade que nos interessa se chama *imutabilidade*. A lista original conserva seus valores.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

O programa imprime `([1,2,3],[2,3,4])`. A função `map` aplica a mesma operação a cada elemento. A primeira lista responde a “O que a pessoa anotou?”. A segunda responde a “Qual achamos hoje que era o nível da água?”. As duas respostas merecem espaço na página.

## Um pouco de permanência

O velho enigma de entrar duas vezes no mesmo rio fica menos abstrato quando alguém muda a régua de lugar. Antes de comparar duas visitas, preciso dizer o que ficou parado. Aqui posso manter as observações intactas enquanto mudo minha interpretação.

## Quanto tempo dura o passado?

Feche o programa. Onde estarão as leituras amanhã? A imutabilidade por si só não garante um arquivo. Conseguimos imprimir as duas listas porque mantivemos uma maneira de chegar a cada uma.

[Martin Fowler descreve o *event sourcing*](https://martinfowler.com/eaaDev/EventSourcing.html), uma forma de guardar as mudanças que levaram a um estado. Poderíamos registrar cada leitura e depois acrescentar uma correção datada. Duas estações poderiam reconstruir a mesma série com os mesmos eventos e regras. Se discordarem sobre o dia em que a régua escorregou, refazer as contas vai reproduzir fielmente a discordância.

## O prazer de uma função pequena

Posso examinar `incrementAll` sem me perguntar se ela corrigiu às escondidas o caderno ao lado. Fico livre pra me preocupar com a parte interessante. A régua já estava solta na segunda?

O [controle de versão](https://capim.blog/post/tech-002/) pode guardar a resposta de alguém. Treinar um modelo com as leituras corrigidas traz outra pergunta sobre [responsabilidade ao longo do tempo](https://capim.blog/post/phil-008/). Quem vai rever as conclusões se descobrirmos que a régua se mexeu na terça?

## Duas maneiras de cuidar

Guardar o original onde possa ser conferido. Dar à correção um motivo e uma data. Depois dizer à próxima pessoa qual lista usar. Seria uma pena preservar tão bem o passado que alguém acrescentasse o centímetro duas vezes.

*26 de dezembro de 2026 · Corrigidos o exemplo em Haskell e a referência a Fowler. Retiradas menções a publicações sem confirmação e esclarecidos os limites da imutabilidade.*
