---
title: "The Beetle and the Slope"
excerpt: "The programmer changed a number. The beetle stayed brown. For years I’ve let the word “learning” get away with a rather good trick."
date: "2026-01-25"
tags: ["machine-learning", "evolution", "gradient-descent", "analogy", "optimization"]
category: "tech"
topics: ["ai", "math"]
readTime: 2
art: "ml-001.webp"
---
I’d like to see the before and after pictures of a beetle that’s improved by natural selection. Ideally the very same beetle, photographed on the same leaf, wearing a little numbered vest so we can be sure.

You can see the trouble I’m in.

I can get those pictures easily enough for a machine. Consider the world’s least ambitious prediction model. Whatever leaf you show it, it prints 2. Today the answer we want is 1. We’ll charge the model the square of the distance it misses by. Its bill comes to 1.

Change the number to 1.8. The bill drops to 0.64. To pick a direction we can look at the slope of the bill as a function of the number. At 2, the ground rises to the right, so we take a little step left. That’s [gradient descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). I stress *little*. Leap all the way to −1 and you owe 4.

Now imagine a population of brown and green beetles. Colour runs in families, the birds spot the brown ones more easily against a green leaf, and the green ones leave more offspring on average. Over generations the population can turn greener by [natural selection](https://www.nationalacademies.org/read/11790/chapter/3).

## What goes in the second photograph?

I want the whole family album. The brown beetle in vest number 7 can stay brown its entire life. It’s the relative abundance of the two colours that changes. The model, by contrast, was carrying a single number and we changed it.

There’s another difference. I wrote the bill. There’s no corresponding assignment to make the world greener. Come autumn, I’d rather like to be number 7.

The programmer gets an autumn too. Suppose our model goes to work on an island where the answer is 3. Every step we congratulated it on took it farther away. This is why I enjoy the untidy scorecards in [HELM](https://arxiv.org/abs/2211.09110), where a language model gets assessed for things as different as accuracy, robustness and efficiency. An improvement needs an address.

And then along comes [AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/). In Google DeepMind’s system, a language model proposes changes to programs. Automated tests score the candidates and help select which programs get to have descendants.

My numbered vests have finally found employment. I’d put them on the programs. At the end of the day I might have a much faster program, with no evidence at all that the model proposing the changes had learned anything new.

I’d also like a word with whoever wrote the tests. What colour are the leaves on your island?

*28 December 2026 · Corrected the HELM citation and the conflicting accounts of population and inheritance. Removed unsupported comparisons of speed and robustness. The beetles and figures are illustrative.*
