---
title: "Quem queria ver Saturno?"
excerpt: "Uma linha brilhante liga duas palavras no diagrama. Tenho três apostas e evidência suficiente para uma só."
---
“Lina emprestou um telescópio a Alice porque ela queria ver Saturno.”

Quem queria ver Saturno?

Eu apostaria em Alice. Aí imagino Lina na varanda, com as duas mãos ocupadas por mapas do céu, pedindo a Alice que monte o telescópio para ela. Quero meu dinheiro de volta.

## O que se acende no diagrama

Imagine que a gente apresente a primeira frase a um modelo de linguagem. Aparece uma imagem linda com uma linha brilhante que vai do pronome “ela” ao nome “Alice”. O que dá para concluir dessa linha?

Num [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), cada palavra ou pedaço de palavra tem uma representação numérica. Um componente chamado cabeça de atenção calcula pesos que determinam em que proporção as informações de várias posições entram na mistura que ele produz. A linha brilhante do nosso diagrama imaginário representa um peso alto em um desses cálculos. Outras cabeças podem fazer outras misturas.

Há bons motivos para levar essas imagens a sério. [Kevin Clark e colegas](https://aclanthology.org/W19-4828/) encontraram no BERT cabeças que ligavam com frequência expressões que se referiam à mesma entidade. Os linguistas chamam essa relação de *correferência*. O telescópio é um exemplo meu. Não testei a frase no BERT.

## Três apostas

Aposto que algumas cabeças captam relações gramaticais úteis. O estudo me dá motivos para essa aposta.

Eu teria bem mais cautela antes de apostar que aquela linha específica decidiu a resposta do modelo. Imagine dois caminhos por onde chega a mesma pista. Fechar um deles talvez não mude a resposta. Eu tentaria alterar o contexto, depois interferir no cálculo e medir com que frequência a resposta muda em um conjunto grande de frases. Uma imagem isolada não permite fazer essas comparações.

Minha terceira aposta diz respeito à palavra *atenção*. Quando você releu a frase, por um instante Saturno ficou mais nítido que a sala à sua volta? Um peso num cálculo não me diz diretamente o que o modelo sentiu, se é que sentiu alguma coisa.

Já imagino uma objeção. Também inferimos o que outras pessoas sentem a partir de sinais indiretos. É verdade. Eu levaria a sério uma teoria que previsse uma diferença observável entre dois sistemas que respondem igualmente bem e dos quais só um seria consciente segundo essa teoria. Não sei como tirar essa previsão da linha brilhante.

Um coelho oferece um teste melhor. Em [um experimento da Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), Claude compunha uma rima em inglês. Antes de concluir o segundo verso, os pesquisadores encontraram atividade associada à palavra *rabbit*, coelho. Eles a atenuaram. O novo verso terminou em *habit*, hábito.

Gosto mais desse coelho desaparecido do que de cem diagramas luminosos. Mudar algo antes da rima mudou a rima. É um indício de planejamento naquele poema específico.

Eu faria uma pergunta parecida ao telescópio. O que mudar dentro do cálculo para pôr Alice na ocular no lugar de Lina? E quanto eu teria aprendido sobre a sensação de ver Saturno?

*28 de dezembro de 2026 · Substituição de uma referência sem relação com o tema sobre engenharia de proteínas pelo estudo de 2019 sobre o BERT. A intervenção proposta e a pergunta sobre a experiência subjetiva são de Capim.*
