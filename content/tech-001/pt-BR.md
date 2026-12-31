---
title: "De quem é a folha em Rust?"
excerpt: "Quem se responsabiliza por uma folha depois que ela cai? Para uma cadeia de caracteres, Rust tem uma resposta precisa. A floresta complica a história."
---
## De quem é a folha?

Uma folha de mangueira cai num riacho. Ainda pertence à árvore? À correnteza? Eu esperava tirar dessa folha uma lição de programação e já estou enrolado com o verbo.

Em Rust, a [propriedade](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) responde a uma pergunta prática. Quando um texto ocupa memória, quem se encarrega de liberá-la? Vamos seguir o nome da fruta por um programa bem pequeno.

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

## Emprestar e dar

A variável `leaf` é dona da cadeia de caracteres. O pequeno e comercial em `&leaf` permite [tomá-la emprestada](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). Exibimos a etiqueta e ainda podemos usar o original. Imagine emprestar seu caderno de campo a alguém que quer ler o nome de uma árvore.

Depois passamos a própria cadeia para `consume`. A propriedade passa para o parâmetro da função. Quando a função termina, a cadeia é descartada e a memória é liberada. Tire as duas barras da última linha e Rust vai reclamar antes mesmo de o programa rodar. Demos o caderno de presente e agora queremos ler o que estava nele.

Dá vontade de concluir que tudo precisa de um único responsável. O próprio Rust oferece um contraexemplo. Com [Rc](https://doc.rust-lang.org/book/ch15-04-rc.html), vários donos podem compartilhar um valor. Num caso simples, sem ciclos, o valor é descartado quando a última referência forte desaparece.

## Por que a hora importa

Imagine que as páginas do caderno tenham sido reaproveitadas em outra expedição. Ler no endereço antigo agora traz informações sobre a floresta errada. Uma linguagem que impede essa leitura prestou um belo serviço.

Encontrei uma prova bem concreta de responsabilidade no [plano do Rust para Linux](https://goals.rust-lang.org/2026/roadmap-rust-for-linux.html). Uma meta é conseguir compilar o núcleo do sistema só com a versão estável do Rust. Para chegar lá, a equipe da linguagem precisa estabilizar recursos dos quais o núcleo já depende. Essa linha do plano descreve trabalho ainda por fazer.

Imagine cuidar de um driver por dez anos. Alguém melhora o compilador. Seu driver dependia de um recurso que ainda podia mudar. Agora talvez seja preciso mexer num código que estava ótimo na sexta-feira.

O compilador pergunta por quanto tempo vale minha referência à folha. Quem mantém o driver pergunta por quanto tempo vale a promessa do compilador. Que bom que alguém faz as duas perguntas.

*26 de dezembro de 2026 · Corrigidas a data do relatório e a explicação da propriedade compartilhada. Retirada uma estimativa sem respaldo suficiente sobre vulnerabilidades.*
