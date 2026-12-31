---
title: "Um pedido, duas reservas"
excerpt: "Uma encomenda, dois exemplares e uma vizinha decepcionada. Do que a livraria precisa se lembrar quando uma mensagem se perde?"
---
Há dois exemplares de um guia de aves de áreas alagadas na prateleira. Você encomenda um. Um minuto depois, a livraria avisa à sua vizinha que o livro esgotou.

Receio que o segundo exemplar esteja ali, bem ao lado do seu.

## Um pedido, o mesmo evento entregue duas vezes

A livraria manda uma mensagem quando algo acontece. “Pedido 42 feito” avisa ao estoque que é preciso reservar um livro. Outro serviço usa a mesma notícia para enviar seu recibo.

O sistema de estoque recebe a mensagem e reduz de dois para um o número de exemplares disponíveis. Bem nessa hora a conexão cai. A mudança ficou salva, mas a confirmação de recebimento nunca chega ao sistema que entrega as mensagens.

O sistema reenvia. O estoque desconta mais um. Zero.

A entrega das mensagens ficou mais confiável e o inventário ficou menos preciso. É um constrangimento útil para quem, como eu, se entusiasma com a resiliência sem dizer o que resiste.

## O pequeno detalhe da memória

Vamos voltar ao momento em que os dois livros ainda estão disponíveis. **42 identifica o pedido. E7 identifica o evento que anuncia esse pedido.** Se a mensagem for reenviada, continua com o código E7. Se alguém cancelar o pedido 42 mais tarde, o cancelamento será outro evento, digamos E8.

Desta vez, o sistema de estoque mantém um registro dos eventos que já processou. Anota E7 e reserva um exemplar em **uma única transação no banco de dados**. Ou as duas mudanças entram em vigor juntas ou nenhuma delas entra. Uma regra de unicidade impede que o mesmo serviço registre E7 duas vezes.

Se a reserva deu certo, o próximo envio encontra o lugar de E7 ocupado. O serviço deixa o estoque quieto e confirma o recebimento. Se a transação falhou, a nova tentativa pode fazer o trabalho. [Chris Richardson chama isso de consumidor idempotente](https://microservices.io/patterns/communication-style/idempotent-consumer.html). Aqui, processar a mesma mensagem de novo deixa o mesmo resultado.

Nosso conserto tem um limite. Suponha que o cancelamento E8 chegue ao estoque antes de E7. Os dois eventos têm identificadores diferentes. O registro pode reconhecer os dois e ainda assim deixar reservado um livro cujo pedido já foi cancelado. Precisamos decidir o que fazer com um pedido atrasado quando seu cancelamento já consta no registro.

## Sobrou um livro

[A AWS descreve uma convenção útil](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). Dê ao pedido um identificador que o acompanhe a cada nova tentativa. Agora faça duas compras de propósito, uma para cada sobrinho. Mesmo endereço, mesmo título, dois identificadores novos. Meus sobrinhos ficariam chateados se eu tentasse adivinhar uma intenção comparando carrinhos.

Na primeira versão da livraria, os dois livros continuam na prateleira e a tela mostra zero. A regra nova não corrige o erro de ontem. Alguém precisa conferir o pedido 42 e desfazer a reserva duplicada. Depois eu ligaria de volta para a sua vizinha. “Desculpe, a gente se enganou quando disse que o guia tinha esgotado. A senhora ainda quer o livro?”

Se uma ave dá o mesmo alarme duas vezes, como distinguir um segundo aviso de um eco?

*28 de dezembro de 2026 · Substituição de uma generalização sobre descentralização e resiliência por um exemplo de entrega duplicada. A livraria é fictícia e a comparação ecológica fica como pergunta.*
