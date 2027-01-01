---
title: "Who Wanted to See Saturn?"
excerpt: "A pronoun has left two women competing for a telescope. A rabbit might help us decide how much a language model understands about either of them."
date: "2026-02-23"
tags: ["machine-learning", "attention", "interpretability", "philosophy"]
category: "tech"
topics: ["ai"]
readTime: 2
art: "ml-002.webp"
---
“Lina lent Alice a telescope because she wanted to see Saturn.”

I’m giving Alice the first look. If you’re about to object on Lina’s behalf, you have a point. Suppose Lina has a splendid view from her balcony and no idea how to assemble the telescope. Alice is the one who knows which end goes up.

Now let’s give that first sentence to an imaginary language model. Out comes a diagram with a lovely bright line joining *she* to *Alice*. Have we found out who gets the telescope?

In a [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), each word or piece of a word is represented by numbers. A small part of the machinery called an attention head decides how much information to mix in from each position. The brighter my line, the greater the weight given to Alice in one particular mixture. There are other cooks in the kitchen.

Some of the real diagrams are wonderfully suggestive. [Kevin Clark and colleagues](https://aclanthology.org/W19-4828/) found attention heads in BERT that often connected two expressions referring to the same person or thing. The technical term is *coreference*.

But suppose I turn down the weight on Alice and the answer stays the same. Was the line irrelevant? Perhaps another head was supplying the very same clue. I need a way to make two explanations of the picture disagree about what happens next.

## Enter the rabbit

In [an experiment at Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), Claude was writing a rhyming couplet. Before it finished the second line, the researchers identified activity associated with *rabbit*. They suppressed that contribution. The line came out ending in *habit*. When they put in *green*, the line made sense, ended in *green* and lost the rhyme.

What a marvellous way to spoil a poem. You can make a case that a future ending was helping to shape the line before the word appeared. And you can point to the particular ruined rhyme that persuaded you.

I’d like to try something similar with Lina. Can I make the model change its answer about who wanted to see Saturn while leaving it perfectly clear about who owned the telescope?

One last nuisance. When I asked who wanted to see Saturn, did you picture the rings, just for a second? Even if I get my experiment to work, I can’t see how it would tell me whether anything like that happened on the other side of the screen.

*28 December 2026 · Replaced an unrelated protein-engineering citation with the 2019 BERT study. The proposed intervention and the question about experience are Capim’s own.*
