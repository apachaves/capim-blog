---
title: "The Beetle and the Slope"
excerpt: "A prediction improves. Green beetles become more common. What, exactly, changed in each case?"
date: "2026-01-25"
tags: ["machine-learning", "evolution", "gradient-descent", "analogy", "optimization"]
category: "tech"
topics: ["ai", "math"]
readTime: 3
art: "ml-001.webp"
---
Two beetles sit on a leaf. One is green, the other brown. Somewhere a programmer is turning a number from 2 to 1.8. I want to know how far I can get by calling both stories a search.

## Where the analogy holds

Suppose a model predicts the same number for every leaf, and today the right answer is 1. Measure the error by squaring the distance to 1. At 2, the error is 1. At 1.8, it’s 0.64.

How did the programmer pick a direction? The slope of this error curve at 2 is positive. Take a small step downhill, towards smaller numbers. This is the idea behind [gradient descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). The size of the step matters. A magnificent leap from 2 to −1 would make the error four times as large.

Now give our beetles a whole population. Imagine that colour is inherited, that birds find brown beetles more easily on green leaves and that the green ones consequently leave more offspring on average. Over generations the share of green beetles can rise through natural selection, the process [Francisco Ayala describes in Chapter 1 of *In the Light of Evolution*, volume I](https://www.nationalacademies.org/read/11790/chapter/3).

Here the analogy earns its keep. Each step can happen without a picture of the final result. Nobody needs to show the birds a greener future.

## Where it breaks

The model’s number changed. The brown beetle stayed brown.

In our first story, one set of parameters gets updated. There are many numbers it could take, yet only one current value. In the second, different beetles actually coexist. What changes across generations is how common their inherited traits are. No bird calculates the slope of a curve.

But somebody did choose a destination for the arithmetic. I decided that missing 1 should cost the square of the distance. Gradient descent follows that human choice of what to minimise. Natural selection has no overall goal. A greener population is a possible consequence of who leaves offspring under these conditions. It was never the assignment.

## A test for both stories

Turn the leaf brown. I’m suddenly much less confident about the advantage of being green.

I can play the same trick on the model. Yesterday I rewarded a prediction close to 1. Today I want it to work on another island where the answer is 3. My proud little step from 2 to 1.8 moved it farther away.

That is why I want to see the questions behind an exam score. In [HELM](https://arxiv.org/abs/2211.09110), researchers evaluated language models across scenarios using measures including accuracy, robustness and efficiency. A model can answer correctly and still be expensive to run. Which matters more depends on where we intend to use it.

Then [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) put both beetles on my desk. In Google DeepMind’s account, a trained language model proposes changes to computer programs. Automatic tests score the candidates. The results help decide which programs get another round of variations.

What learns here? During that search the population of programs changes. A better program turning up tells me very little about whether the model proposing it got any wiser.

I’d like to see the leaf again. This time it’s the test a human wrote. What useful invention would fail it?

*28 December 2026 · Corrected the HELM citation and the conflicting accounts of population and inheritance. Removed unsupported comparisons of speed and robustness. The beetles and figures are illustrative.*
