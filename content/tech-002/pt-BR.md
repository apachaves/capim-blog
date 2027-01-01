---
title: "A garça voltou?"
excerpt: "Trocar “a” por “uma” levou um segundo. Pra saber se a correção foi justa, vamos precisar de uma foto do pé da garça."
---
“A garça voltou.” Gosto demais dessa frase. A garça ganha um passado, a lagoa ganha uma freguesa e eu ganho um bom motivo pra pôr o despertador pras seis amanhã.

Acontece que duas pessoas estão revisando o caderno de campo. Uma troca a frase por “Uma garça apareceu”. A outra, com a cópia dela, acrescenta “às seis”.

Uma anotou a hora. A outra acabou de apagar a biografia inteira da garça. Dá pra aproveitar as duas mudanças?

É o tipo de coisa que o pessoal da programação resolve todo dia com o Git. Um *commit* guarda uma versão do projeto e o lugar dela na história. Uma *branch* dá nome a um ramo do trabalho. Assim dá pra partir da mesma anotação, mexer cada um na sua cópia e continuar com acesso à frase que deu origem à conversa.

## Observação de aves sem sair de casa

Se tiver [uma cópia local do repositório](https://git-scm.com/docs/git-clone), abra o terminal na pasta principal do projeto. Estes dois comandos só consultam o histórico da versão em inglês deste artigo.

```bash
git log --oneline -- content/tech-002/en.md
git log -p -- content/tech-002/en.md
```

O primeiro dá uma versão resumida do [histórico](https://git-scm.com/docs/git-log). O segundo mostra, linha por linha, o que entrou e o que saiu. Veja se acha a estreia da garça. Se a sua cópia só trouxer a história recente, a bichinha pode ter chegado antes do começo dos registros.

Na hora de [juntar os dois ramos](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging), mudanças na mesma linha podem dar conflito. Meu voto é por “Uma garça apareceu às seis”. E faço questão de deixar um bilhetinho explicando a implicância com a garça.

*Não deu pra ler o último algarismo da anilha.*

Nos Estados Unidos, o [Serviço Geológico](https://www.usgs.gov/labs/bird-banding-laboratory/science/report-a-band) recebe registros de aves marcadas. O número da anilha na perna permite ligar duas observações do mesmo bicho. Digamos que o último algarismo na foto de ontem tenha toda a cara de um oito. Na foto de hoje é um oito sem tirar nem pôr.

Agora imagine quem vai revisar esse caderno daqui a um ano, sem o bilhetinho. Vai achar que a pessoa reconheceu a garça direitinho e uma capivara metida a besta resolveu implicar com o artigo definido.

Em troca de uma foto melhor de ontem, devolvo a frase inteira com o maior prazer. O arquivo guarda todas as versões da discussão. O documento original está dois quilômetros rio abaixo, equilibrado numa perna só.

*26 de dezembro de 2026 · Corrigida a afirmação sobre cópias completas e substituídas comparações sem confirmação por um exemplo reproduzível.*
