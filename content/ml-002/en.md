---
title: "Who Wanted to See Saturn?"
excerpt: "A bright line connects two words on a diagram. I have three bets to place and only enough evidence for one."
date: "2026-02-23"
tags: ["machine-learning", "attention", "interpretability", "philosophy"]
category: "tech"
topics: ["ai"]
readTime: 3
art: "ml-002.webp"
---
“Lina lent Alice a telescope because she wanted to see Saturn.”

Who wanted to see Saturn?

I’d put my money on Alice. Then I imagine Lina standing on a balcony, both hands full of star charts, asking Alice to set up the telescope for her. I’d like my money back.

## What lights up on the diagram

Suppose we feed the first sentence to a language model. We get a beautiful picture with a bright line from the pronoun “she” to the name “Alice”. What can we tell from that line?

In a [Transformer](https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf), a word or piece of a word has a numerical representation. One component, called an attention head, computes weights that determine how much of the information at different positions gets mixed into its output. A bright line in our imaginary diagram represents a large weight in one such calculation. Other heads can make other mixtures.

There’s a reason to take these pictures seriously. [Kevin Clark and colleagues](https://aclanthology.org/W19-4828/) found heads in BERT that often linked expressions referring to the same entity. Linguists call that relation *coreference*. The telescope is my example. I haven’t run it through BERT.

## Three bets

I’m willing to bet that some heads track useful grammatical relationships. The study gives me grounds for that bet.

I’d be much more cautious about betting that this particular line decided the model’s answer. Imagine two routes carrying the same clue. Closing one might leave the answer unchanged. I’d try changing the context, then interfering with the calculation and checking how often the answer changes across many sentences. A single picture gives me no such comparison.

My third bet concerns the word *attention* itself. When you looked back at the sentence, did Saturn briefly become more vivid than the rest of the room? A weight in a calculation tells me nothing directly about what, if anything, the model experienced.

I can hear an objection. We infer other people’s experiences from indirect signs too. Fair enough. I’d take a theory seriously if it predicted a difference we could look for between two systems that answer equally well, only one of which the theory considers conscious. I don’t know how to get that prediction from the bright line.

A rabbit offers a better test. In [one of Anthropic’s experiments](https://www.anthropic.com/research/tracing-thoughts-language-model), Claude was composing a rhyme. Before the second line was finished, the researchers found activity associated with the word *rabbit*. They damped it down. The new line ended in *habit*.

I like the missing rabbit better than a hundred bright diagrams. Changing something before the rhyme arrived changed the rhyme. That gives the idea of planning a little purchase in this particular poem.

I’d try the same kind of question on the telescope. What could I change inside the calculation that would put Alice at the eyepiece instead of Lina? And would I have learned anything about what it feels like to see Saturn?

*28 December 2026 · Replaced an unrelated protein-engineering citation with the 2019 BERT study. The proposed intervention and the question about experience are Capim’s own.*
