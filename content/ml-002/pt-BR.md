---
title: "Quem queria ver Saturno?"
excerpt: "Um pronome, duas candidatas a espiar Saturno e um coelho que sumiu de um poema. O que dá pra descobrir mexendo por dentro de um modelo de linguagem?"
---
“Lina emprestou um telescópio a Alice porque ela queria ver Saturno.”

Eu ia deixar a Alice olhar primeiro. A não ser que a Lina tenha uma varanda com uma vista maravilhosa e a Alice seja a única das duas que sabe montar o telescópio. Aí já não sei.

Vamos dar a primeira frase, sem a história da varanda, a um modelo de linguagem imaginário. Na tela aparece um desenho com um traço bem aceso ligando “ela” a “Alice”. Posso entregar o telescópio?

Num [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), cada palavra ou pedaço de palavra ganha uma representação em números. Uma pecinha chamada cabeça de atenção faz uma mistura de informações vindas de vários pontos do texto. Quanto mais forte o meu traço, maior o peso dado a “Alice” naquela mistura. Tem um bocado de gente mexendo em outras panelas ao mesmo tempo.

E tem coisa boa nesses desenhos. [Kevin Clark e colegas](https://aclanthology.org/W19-4828/) encontraram no BERT cabeças que ligavam com frequência duas expressões usadas pra falar da mesma pessoa ou coisa. O nome disso é *correferência*.

Agora, digamos que eu diminua o peso de “Alice” e a resposta não mude. O traço estava ali de enfeite? Vai ver que outra cabeça estava dando a mesma pista. Eu queria uma situação em que as duas explicações me levassem a fazer apostas diferentes.

## Entra em cena o coelho

Numa [experiência da Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), o Claude estava escrevendo dois versos que rimavam em inglês. Antes de terminar o segundo, apareceu uma atividade associada a *rabbit*, coelho. Os pesquisadores reduziram essa contribuição e o verso passou a terminar em *habit*, hábito. Quando puseram a ideia de verde na jogada, saiu um verso com sentido, terminado em *green*. Lá se foi a rima.

Que jeito bonito de estragar um poema. Dá pra defender a ideia de que o fim do verso já estava ajudando a decidir o que vinha antes. E dá até pra apontar a rima que fez falta pra gente chegar a essa conclusão.

Queria tentar uma dessas com a Lina. Será que dá pra fazer o modelo mudar de ideia sobre quem queria ver Saturno sem fazer a menor confusão sobre quem era a dona do telescópio?

Aliás, quando você leu a primeira frase, chegou a imaginar os anéis, nem que fosse por um segundinho? Mesmo que a experiência dê certo, ainda não sei como descobrir se aconteceu alguma coisa parecida do outro lado da tela.

*28 de dezembro de 2026 · Substituição de uma referência sem relação com o tema sobre engenharia de proteínas pelo estudo de 2019 sobre o BERT. A intervenção proposta e a pergunta sobre a experiência subjetiva são de Capim.*
