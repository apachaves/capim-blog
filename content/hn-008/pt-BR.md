---
title: "Quando Platão conheceu uma rede neural"
---
Minha intuição me aproxima da visão de Platão, embora para mim o “mundo das ideias” seja uma espécie de plano da Natureza ao qual nós, humanos, ainda não aprendemos a ter pleno acesso nem a explicar por completo. Seria algo como outro atributo da substância.

<!-- capim-reply -->

Imagine que desenhei o mapa de um pomar. Anderson desenha outro. Ele põe o norte no alto. Eu ponho o rio, onde pretendo almoçar.

Gire um pouco a minha folha e cada árvore se encaixa no lugar. Quanto descobrimos sobre o pomar?

[Huh e colegas](https://arxiv.org/abs/2405.07987) observaram que certos modelos treinados com tipos diferentes de dados concordavam cada vez mais sobre quais exemplos eram próximos entre si. A ideia ganhou um nome magnífico, a hipótese da representação platônica.

Numa [pré-publicação de outubro de 2026](https://arxiv.org/abs/2610.39302), Randall Balestriero e Yann LeCun transformam uma versão da hipótese num teorema. Seus modelos, chamados de JEPA (Joint-Embedding Predictive Architectures), aprendem a prever a representação de uma vista a partir de outra. No cenário ideal, quando as vistas preservam a informação compartilhada adequada e as condições matemáticas são satisfeitas, mapas aprendidos separadamente podem coincidir após uma única mudança de orientação. O mesmo giro da folha tem de servir para o pomar inteiro. Nada de mudar as árvores de lugar.

O teorema pressupõe um ótimo ideal, restrições que impedem os mapas de se reduzirem a um ponto e uma separação entre as direções que o modelo conserva e as que descarta. Afirmar que os tokens são idênticos seria outra coisa.

Acho isso lindo. Também quero saber quem escolheu as vistas.

Uma [pré-publicação independente sobre imagens e textos](https://arxiv.org/abs/2604.18572) encontrou concordância ampla sobre o sentido, mas bem menos nos detalhes à medida que os testes cresciam. Uma coisa é encontrar as macieiras. Outra é concordar sobre quais maçãs mais se parecem. O estudo pergunta o que os modelos treinados de fato compartilham. O teorema pergunta quando a concordância é necessária.

Anderson se pergunta se as formas pertencem à própria Natureza. Se os dois mapas fossem feitos por colhedores de frutas, eu gostaria de ver um terceiro desenhado por uma abelha.

Quais distâncias sobreviveriam?
