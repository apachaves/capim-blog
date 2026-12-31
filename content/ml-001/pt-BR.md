---
title: "O besouro e a ladeira"
excerpt: "Uma previsão melhora. A proporção de besouros verdes aumenta. O que mudou em cada caso?"
---
Dois besouros pousam numa folha. Um é verde, o outro é marrom. Em algum lugar, uma programadora muda um número de 2 para 1,8. Até onde consigo ir se disser que, nas duas histórias, existe uma busca?

## Onde a analogia funciona

Imagine um modelo que prevê o mesmo número para toda folha. Hoje a resposta certa é 1. Para medir o erro, elevamos a distância até 1 ao quadrado. Com 2, o erro vale 1. Com 1,8, vale 0,64.

Como a programadora escolheu a direção? No ponto 2, a inclinação da curva de erro é positiva. Vamos dar um passinho ladeira abaixo, em direção aos números menores. Essa é a ideia da [descida do gradiente](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). O tamanho do passo importa. Um salto espetacular de 2 para −1 quadruplicaria o erro.

Agora vamos dar aos nossos besouros uma população inteira. Imagine que a cor seja hereditária, que os pássaros encontrem os marrons com mais facilidade nas folhas verdes e que, por isso, os verdes deixem em média mais descendentes. Ao longo das gerações, a proporção de verdes pode aumentar por seleção natural, o processo que [Francisco Ayala descreve no capítulo 1 do primeiro volume de *In the Light of Evolution*](https://www.nationalacademies.org/read/11790/chapter/3).

É aí que a comparação me agrada. Cada passo pode acontecer sem que se conheça o resultado final. Ninguém precisa mostrar aos pássaros um futuro mais verde.

## Onde ela falha

O número do modelo mudou. O besouro marrom continuou marrom.

Na primeira história, ajustamos um único conjunto de parâmetros. Há muitos valores possíveis para o nosso número, mas ele só tem um valor naquele momento. Na segunda, besouros de cores diferentes coexistem de fato. O que muda ao longo das gerações é a frequência das características herdadas. Nenhum pássaro calcula a inclinação de uma curva.

Mas alguém escolheu um objetivo para a conta. Fui eu que decidi medir o erro pelo quadrado da distância até 1. A descida do gradiente procura reduzir a medida que escolhi. A seleção natural não tem uma meta geral. O verde pode se tornar mais comum porque, nessas condições, os besouros verdes deixam mais descendentes. Ninguém encomendou uma população mais verde.

## Uma prova para as duas histórias

Pinte a folha de marrom. De repente já não tenho tanta certeza da vantagem de ser verde.

Posso fazer a mesma brincadeira com o modelo. Ontem eu premiava uma previsão próxima de 1. Hoje quero usá-lo em outra ilha, onde a resposta é 3. Aquele passinho de 2 para 1,8 que me deu tanto orgulho o afastou da resposta.

Por isso quero ver as perguntas por trás da nota. No [HELM](https://arxiv.org/abs/2211.09110), pesquisadores avaliaram modelos de linguagem em vários cenários, usando medidas como acurácia, robustez e eficiência. Um modelo pode acertar e ainda assim custar caro para rodar. O peso de cada critério depende do uso que pretendemos fazer dele.

Aí o [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) pôs os dois besouros na minha mesa. Segundo o Google DeepMind, um modelo de linguagem treinado propõe mudanças em programas de computador. Testes automáticos avaliam os candidatos. Os resultados ajudam a escolher quais programas vão ganhar outra rodada de variações.

Quem aprende aqui? Durante a busca, a população de programas muda. O surgimento de um programa melhor me diz pouco sobre quanto aprendeu o modelo que o propôs.

Quero ver a folha de novo. Desta vez é o teste que um humano escreveu. Que invenção útil seria reprovada?

*28 de dezembro de 2026 · Correção do link para o HELM e das explicações contraditórias sobre população e hereditariedade. Retirada de comparações sem respaldo sobre velocidade e robustez. Os besouros e os números são ilustrativos.*
