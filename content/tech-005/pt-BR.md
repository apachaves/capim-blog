---
title: "A árvore que a gente não conhecia"
excerpt: "A voluntária queria voltar no inverno pra ver se a árvore perdia as folhas. Pelo relatório que chegou à prefeitura, ela já sabia a resposta."
---
No fim da tarde, uma voluntária volta do parque com duas árvores na cabeça.

A primeira é velha conhecida. Se duvidar, ela sabe até a semana em que a árvore vai perder as folhas. Uma igual à segunda ela nunca viu. Ficou de voltar no inverno pra dar uma olhada.

No celular, ao lado de “Mantém as folhas o ano inteiro?”, deixou as duas caixinhas em branco. Quando o relatório chega à minha mesa, tenho duas árvores que perdem as folhas e motivo nenhum pra mandar alguém de volta ao parque no inverno.

Eu ia escrever sobre a dificuldade de ensinar a um computador o que é uma árvore. No caminho entre o dedo da moça e a tela a gente já perdeu uma parte do que ela sabia.

## Onde cabe uma interrogação?

Pra descrever os tipos de coisa que existem num parque e as relações entre elas, dá pra usar uma ontologia. O [guia do W3C sobre OWL](https://www.w3.org/TR/owl2-primer/), uma linguagem pra escrever ontologias, explica uma convenção que bem podia pegar entre o pessoal que faz formulário. Pela chamada *hipótese de mundo aberto*, se ainda não consegui estabelecer que a árvore mantém as folhas o ano inteiro, não posso concluir daí que ela perde as folhas.

Do lado da programação, dá pra mexer numa coisa bem pequena. Vamos fazer de conta que só há dois tipos de folhagem no parque. Em TypeScript uma [união](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) permite listar as alternativas. Agora repare que a segunda escolha no código diz respeito ao que a gente sabe.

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

A função olha primeiro o campo `kind`. Se a resposta for desconhecida, devolve um ponto de interrogação e encerra o expediente. Dali em diante, [o TypeScript consegue deduzir](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) que há uma informação sobre a folhagem pra consultar. Experimente pôr a última instrução no começo da função. O compilador vai querer saber o que você pretende fazer com a segunda árvore.

O novo relatório ficou curtinho. Uma árvore que perde as folhas. Uma visita marcada pro inverno.

Quero levar o formulário de volta ao parque. Já estou até ouvindo uma terceira resposta. “Essa aqui eu sei direitinho o que faz. Vocês é que não puseram a opção.”

Deixem pelo menos um lápis com ela. Pelo [histórico do programa](https://capim.blog/post/tech-002/) talvez dê pra saber até o dia em que a gente acrescentou a interrogação. Agora, em quais dos quadradinhos vazios do verão passado era pra ter uma?

*26 de dezembro de 2026 · A versão anterior citava um suposto debate em um fórum e indicava um endereço fictício. Retirei essa afirmação e outras atribuições sem respaldo. O levantamento das árvores do parque é fictício.*
