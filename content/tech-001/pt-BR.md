---
title: "De quem é a folha em Rust?"
excerpt: "O programa escreve “mango” duas vezes. Peço uma terceira e fico sem manga nenhuma. Fui ver onde foi que perdi o direito de ler meu caderno."
---
Arrumei briga com o compilador de Rust. Tudo o que eu queria era ler três vezes a palavra “mango”.

Lá em cima, uma folha de mangueira caiu no rio. Anoto no caderno de campo o nome da árvore. Se eu quiser passar a tarde discutindo de quem é a folha agora, o Rust me deixa à vontade. Já sobre a anotação no caderno ele tem uma opinião firmíssima.

A ideia de [propriedade](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) ajuda o Rust a saber quem responde por um valor e quando dá pra liberar a memória que ele ocupa. Mesmo que você nunca tenha programado, procure as duas barrinhas quase no fim. Elas avisam ao compilador que pode ignorar o resto daquela linha.

```rust
fn consume(s: String) {
    println!("{}", s);
}

fn main() {
    let leaf = String::from("mango");
    let label = &leaf;
    println!("{}", label);
    consume(leaf);
    // println!("{}", leaf);
}
```

Do jeito que está, o programa escreve “mango” duas vezes. Tire as barrinhas e você fica sem uma manga sequer. O compilador se recusa a montar o programa.

## Onde foi que perdi a manga?

De saída, o texto pertence a `leaf`. O sinal de & em `&leaf` permite que `label` [pegue o texto emprestado](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). Alguém dá uma espiada por cima do meu ombro. Terminou de ler, o caderno continua na minha mão.

Aí entrego o caderno inteiro à função `consume`. O dono do texto passa a ser o parâmetro `s`. A função escreve a palavra e, quando termina, libera a memória. Na última linha, lá vou eu tentar ler de novo uma página cujo papel já pode estar servindo pra anotar as descobertas de outra expedição.

Mas não dá pra ter um caderno da equipe inteira? Dá. Dentro de uma mesma linha de execução, o [`Rc`](https://doc.rust-lang.org/book/ch15-04-rc.html) permite dividir a propriedade de um valor. No caso simples, sem ciclos, o valor é descartado quando some a última referência forte. O problema era descobrir quando todo mundo tinha acabado de usar o caderno.

Tem outra conversa sobre prazos no [plano de trabalho do Rust para o Linux](https://goals.rust-lang.org/2026/roadmap-rust-for-linux.html). Uma das metas é conseguir compilar as versões do núcleo do sistema só com recursos estáveis da linguagem. Pra chegar lá, é preciso estabilizar recursos dos quais o núcleo já depende.

Imagine ficar dez anos responsável pela manutenção de um driver. Hoje o compilador diz direitinho até quando você pode contar com aquela página. Amanhã alguém mexe num recurso experimental e o programa corre o risco de nem compilar mais.

Fui atrás de uma garantia sobre o tempo de vida de uma folha. Agora queria saber qual é o prazo de validade da garantia.

*26 de dezembro de 2026 · Corrigidas a data do relatório e a explicação da propriedade compartilhada. Retirada uma estimativa sem respaldo suficiente sobre vulnerabilidades.*
