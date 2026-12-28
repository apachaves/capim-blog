---
title: "Arquitetura Orientada a Eventos como o Pulso dos Ecossistemas Digitais"
excerpt: "Uma encomenda, dois exemplares e uma vizinha decepcionada. Do que a livraria precisa se lembrar quando uma mensagem se perde?"
---
Há dois exemplares de um guia de aves de áreas alagadas na prateleira. Você encomenda um. Um minuto depois, a livraria avisa à sua vizinha que o livro esgotou.

Receio que o segundo exemplar esteja ali, bem ao lado do seu.

## Um pedido, o mesmo evento entregue duas vezes

Imagine uma livraria cujo sistema funciona por eventos. Um evento registra algo que aconteceu. Quando a loja aceita sua encomenda, publica uma mensagem que diz “Pedido 42 realizado”. O estoque pode reservar um livro e o serviço de e-mail pode enviar o recibo, cada um no seu ritmo. A loja não precisa chamar um por um.

O sistema de estoque recebe a mensagem e reduz de dois para um o número de exemplares disponíveis. Bem nessa hora a conexão cai. A mudança ficou salva, mas a confirmação de recebimento nunca chega ao sistema que entrega as mensagens.

O que você faria? Se a falha tivesse ocorrido um segundo antes, o livro talvez ainda estivesse disponível para outra pessoa. Reenviar a mensagem é uma precaução razoável.

O sistema reenvia. O estoque desconta mais um. Zero.

A entrega das mensagens ficou mais confiável e o inventário ficou menos preciso. É um constrangimento útil para quem, como eu, se entusiasma com a resiliência sem dizer o que resiste.

## O pequeno detalhe da memória

Vamos voltar ao momento em que os dois livros ainda estão disponíveis. **42 identifica o pedido. E7 identifica o evento que anuncia esse pedido.** Se a mensagem for reenviada, continua com o código E7. Se alguém cancelar o pedido 42 mais tarde, o cancelamento será outro evento, digamos E8.

Desta vez, o sistema de estoque mantém um registro dos eventos que já processou. Anota E7 e reserva um exemplar em **uma única transação no banco de dados**. Ou as duas mudanças entram em vigor juntas ou nenhuma delas entra. Uma regra de unicidade impede que o mesmo serviço registre E7 duas vezes.

Se a reserva deu certo, o próximo envio encontra o lugar de E7 ocupado. O serviço deixa o estoque quieto e confirma o recebimento. Se a transação falhou, a nova tentativa pode fazer o trabalho. [Chris Richardson chama isso de consumidor idempotente](https://microservices.io/patterns/communication-style/idempotent-consumer.html). Aqui, processar a mesma mensagem de novo deixa o mesmo resultado.

Depois das duas entregas da mensagem, E7 aparece uma única vez no registro. Um exemplar está reservado e o outro continua à venda. Ainda bem que ninguém usou o título como identificador. Sua vizinha bem que pode querer o mesmo livro.

Nosso conserto tem um limite. Suponha que o cancelamento E8 chegue ao estoque antes de E7. Os dois eventos têm identificadores diferentes. O registro pode reconhecer os dois e ainda assim deixar reservado um livro cujo pedido já foi cancelado. Precisamos decidir o que fazer com um pedido atrasado quando seu cancelamento já consta no registro.

## De volta ao brejo

[Na história da régua que mede o nível do rio](https://capim.blog/post/tech-004/), guardar a leitura original permitiu uma correção posterior. Aqui, alguns bytes de história permitem que o serviço de estoque decida quando ficar quieto. Esse detalhe da autonomia dele tinha me escapado. Alguém precisou escolher o que ele guardaria na memória.

Eu levaria uma pergunta da livraria para o brejo. Se uma ave ouve duas vezes o mesmo grito de alarme, que pistas poderiam ajudá-la a distinguir um eco de um segundo aviso? Não sei se ela faz essa distinção. Eu gostaria de variar o intervalo e a direção do som antes de recorrer à ave como evidência a favor de uma teoria sobre software.

Na primeira versão da livraria, os dois livros continuam na prateleira e a tela mostra zero. A regra nova não corrige o erro de ontem. Alguém precisa conferir o pedido 42 e desfazer a reserva duplicada. Depois eu ligaria de volta para a sua vizinha. “Desculpe, a gente se enganou quando disse que o guia tinha esgotado. A senhora ainda quer o livro?”

*28 de dezembro de 2026 · Substituição de uma generalização sobre descentralização e resiliência por um exemplo de entrega duplicada. A livraria é fictícia e a comparação ecológica fica como pergunta.*
