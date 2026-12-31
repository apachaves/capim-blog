---
title: "A árvore que a gente não conhecia"
excerpt: "Uma caixa vazia ao lado do nome de uma árvore pode ter dois sentidos. O que acontece quando o programa nos obriga a escolher um?"
---
## Uma árvore numa caixinha

Uma voluntária mapeia as árvores de um parque. O formulário pergunta se cada árvore mantém a folhagem o ano inteiro. Uma caixinha espera pela marcação.

Ela sabe que a primeira perde as folhas todo ano. Nunca viu a segunda. Deixa as duas caixas em branco. O programa registra duas respostas iguais.

Pra onde foi a dúvida dela?

## O mundo que cabe no programa

Uma ontologia descreve que tipos de coisa existem num domínio e como se relacionam. O [guia do W3C sobre OWL](https://www.w3.org/TR/owl2-primer/) mostra como formalizar esse conhecimento. Um tipo em programação tem outra tarefa. Ele delimita os valores que podemos usar e as operações que podemos fazer com eles.

O OWL faz uma escolha desconcertante para quem vive de listas. Pela hipótese de mundo aberto, o silêncio sobre as folhas é compatível com várias respostas. Uma lacuna pode sobreviver ao raciocínio. Aí alguém torna o campo obrigatório e a voluntária tem de inventar um fato para ir jantar.

Chamo um tipo de ontologia em miniatura porque escolher os valores permitidos decide quais distinções sobrevivem à viagem do parque até o banco de dados. A comparação tem limites. O compilador pode conferir o formato da observação. Nunca viu a árvore.

## Espaço para uma pergunta

Digamos que o levantamento só distinga folhagem persistente e caduca. Em TypeScript uma [união](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) permite enumerar alternativas. Podemos separar também os casos em que sabemos a resposta daqueles em que ainda há dúvida.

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

O campo `kind` indica o caso. Depois que a função retorna para o caso desconhecido, [o TypeScript deduz](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) que o caso restante contém um valor de folhagem. Agora dá pra imprimir uma interrogação sem fazer afirmação alguma sobre as folhas.

## O preço da precisão

Imagine contar as árvores de folhas caducas pelas caixas em branco. No nosso pequeno parque, daria duas. Com o novo formulário temos uma árvore de folhas caducas confirmada e uma visita pendente. Um tipo de dado acabou de mudar o trabalho de amanhã.

E se a voluntária reconhecer outro padrão? “Sei o que vi e a lista de vocês não tem lugar pra isso” é uma terceira situação. Antes de acrescentar doze caixinhas, eu daria a ela espaço para anotações.

## Um documento vivo

[O histórico do projeto](https://capim.blog/post/tech-002/) pode dizer quando acrescentamos a interrogação. Não recupera a informação que o formulário antigo descartou. Para os registros antigos, a resposta honesta talvez seja “já não dá pra saber”.

## Dar nome com cuidado

Eu levaria a próxima versão do formulário ao parque. Pediria à voluntária que me mostrasse a primeira árvore que a fizesse hesitar. Desconfio que o próximo tipo útil começa ali.

*26 de dezembro de 2026 · A versão anterior citava um suposto debate em um fórum e indicava um endereço fictício. Retirei essa afirmação e outras atribuições sem respaldo. O levantamento das árvores do parque é fictício.*
