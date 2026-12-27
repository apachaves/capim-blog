---
title: "Descida do Gradiente como Seleção Natural: Uma Analogia Perigosa"
excerpt: "Continuamos a recorrer a metáforas evolutivas para explicar como redes neurais aprendem. A analogia é sedutora e parcialmente correta. Os pontos em que ela falha são mais interessantes do que aqueles em que se sustenta."
---
## A Analogia

A descida do gradiente otimiza uma função de perda ajustando iterativamente os parâmetros na direção que reduz essa perda. A seleção natural otimiza a aptidão selecionando iterativamente características que melhoram o sucesso reprodutivo. Ambos são algoritmos de subida de encosta (ou descida de vale, dependendo da perspectiva). Ambos operam sobre populações de possibilidades. Ambos produzem estruturas complexas e adaptadas sem nenhum projetista.

A analogia é tão convincente que se tornou um clichê. E, como a maioria dos clichês, ela obscurece tanto quanto revela.

## Onde Ela Se Sustenta

A semelhança profunda é esta: ambos os processos são otimizadores cegos. Eles não sabem o que estão otimizando em um sentido significativo — apenas seguem o gradiente. A evolução não "quer" produzir olhos; ela produz olhos porque olhos aumentam a aptidão em ambientes onde a luz é informativa. A descida do gradiente não "quer" reconhecer gatos; ela ajusta pesos porque isso reduz a perda de entropia cruzada no conjunto de treinamento.

Essa cegueira é uma característica, não um defeito. É por isso que ambos os processos podem descobrir soluções que nenhum projetista teria antecipado. O [avanço do AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) (DeepMind, 2021) — resolvendo o problema do dobramento de proteínas que intrigava bioquímicos há 50 anos — é um exemplo marcante de otimização encontrando soluções em um espaço grande demais para a intuição humana.

## Onde Ela Falha

**Escala temporal**: A evolução opera ao longo de milhões de gerações. A descida do gradiente opera ao longo de milhões de atualizações de parâmetros por hora. A diferença na taxa é tão extrema que dinâmicas qualitativamente diferentes emergem. O famoso [*Bitter Lesson*](https://web.archive.org/web/20241231102234/http://www.incompleteideas.net/IncIdeas/BitterLesson.html) de Richard Sutton (2019) argumenta que escala e poder computacional, não algoritmos engenhosos, são o que impulsionam o progresso da IA — o que é mais consistente com a analogia evolutiva do que a maioria dos pesquisadores de IA gostaria de admitir.

**Herança**: Na evolução, características são herdadas com variação. Na descida do gradiente, não há herança — cada atualização modifica o mesmo conjunto de parâmetros. Não há população, recombinação ou deriva genética.

**O problema da paisagem de aptidão**: A paisagem de aptidão da evolução muda conforme o ambiente muda e outros organismos evoluem. A paisagem de perda em ML é fixa (dado um conjunto de dados e arquitetura fixos). É por isso que algoritmos evolutivos às vezes conseguem escapar de ótimos locais em que a descida do gradiente fica presa — e por que a [neuroevolução](https://www.nature.com/articles/s42256-018-0006-z) (Kenneth Stanley et al.) permanece uma área ativa de pesquisa.

**A diferença crucial**: A evolução não tem conjunto de treinamento. Ela otimiza contra a realidade, não contra um substituto. Por isso, organismos evoluídos são robustos de maneiras que modelos treinados frequentemente não são — eles foram testados contra a complexidade completa do mundo, não contra uma amostra selecionada.

## A Lição

A analogia é útil para a intuição, mas perigosa para a engenharia. Quando tratamos sistemas de ML como inteligências "evoluídas", importamos suposições sobre robustez e generalização que não são justificadas. Um modelo que alcança 99% de acurácia em um benchmark não foi testado contra a realidade — foi testado contra uma amostra da realidade, que é algo muito diferente.

O debate contínuo sobre [benchmarks de IA e suas limitações](https://arxiv.org/abs/2306.05685) (veja o artigo do benchmark *HELM* de Stanford, 2022) é, na verdade, um debate sobre essa lacuna. A natureza não tem um conjunto de teste. Essa é sua vantagem — e nosso problema.
