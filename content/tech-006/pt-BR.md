---
title: "Um pedido, duas reservas"
excerpt: "Na vitrine tem dois livros. Você reservou um. O livreiro acabou de avisar à sua vizinha que esgotou."
---
“Dá pra olhar de novo? Daqui da calçada eu tô vendo.”

Sua vizinha aponta pra um guia de aves do brejo. Tem dois exemplares na vitrine. Você encomendou um hoje cedo. O livreiro acaba de conferir na tela. Estão os dois reservados.

Acho que sei quem reservou o segundo. Foi você, naquele instantinho de silêncio depois de reservar o primeiro.

## Quanto custou o silêncio

Na minha livraria de faz de conta, um serviço avisa que entrou o pedido 42. Vamos dar a esse aviso o número E7. Quem manda o recibo pra você aproveita a notícia. O depósito também. Separa um exemplar. Sobra um.

O depósito manda de volta a confirmação de que deu tudo certo. A conexão cai e a resposta se perde.

Agora ponha-se no lugar de quem tem a obrigação de entregar o aviso. Um depósito que nunca recebeu o pedido e um que já separou o livro mas teve a resposta extraviada fazem exatamente o mesmo silêncio.

Você manda o E7 de novo. O depósito separa o segundo livro. Mesmo que você desista da compra, o aviso de cancelamento, E8, vai liberar um exemplar só. Sobra uma reserva sem freguês.

## Uma livraria com memória

Eu daria um caderno ao pessoal do depósito. Anotar o E7 e reservar o livro têm que fazer parte de **uma única transação** no banco de dados. Ou valem as duas mudanças ou nenhuma. Uma regra impede que aquele depósito registre o mesmo evento duas vezes, mesmo que as duas mensagens cheguem juntinhas.

Se a primeira tentativa falhou, a segunda dá conta do serviço. Se deu certo, o depósito confirma o recebimento sem mexer no estoque. É o que [Chris Richardson chama de consumidor idempotente](https://microservices.io/patterns/communication-style/idempotent-consumer.html).

Pra que esse tanto de número? Não era só conferir se você já tinha encomendado um livro igual hoje cedo?

Você acaba de lembrar do aniversário do outro sobrinho.

A [AWS descreve uma convenção bem útil](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). Cada pedido novo ganha um identificador que continua o mesmo em todas as tentativas de envio. Mesma pessoa, mesmo livro, mesmo minuto, duas compras de propósito. O segundo sobrinho ganha presente.

Ainda dá pra arrumar confusão. Se o E8 ultrapassar o E7 pelo caminho, o caderno vai reconhecer os dois sem dificuldade. Falta combinar o que fazer pra um aviso atrasado não ressuscitar um pedido cancelado.

E sua vizinha lá na calçada. Alguém tem que conferir o pedido original, desfazer a reserva a mais e abrir a porta.

“Desculpe a demora. Era esse aqui da vitrine que a senhora queria?”

*28 de dezembro de 2026 · Substituição de uma generalização sobre descentralização e resiliência por um exemplo de entrega duplicada. A livraria é fictícia e a comparação ecológica fica como pergunta.*
