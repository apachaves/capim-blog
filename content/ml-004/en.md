---
title: "The Seventh Square"
excerpt: "I’ve decided to give full marks for a question on my intelligence test. There’s a small chance I’m doing this because I got the answer wrong."
date: "2026-02-24"
tags: ["machine-learning", "compression", "intelligence", "interpretability"]
category: "tech"
topics: ["ai", "math"]
readTime: 3
art: "ml-004.webp"
---
You’ll need a strip of paper twelve squares long and two coloured pencils. I’ve already done the colouring. The right half of the strip is folded out of sight.

On the left you can see green, blue, green, blue, green, blue.

Which colour comes next?

I said green so quickly that it took me a moment to notice what a nice piece of machinery I’d built in my head. Say *green, blue* to a printer and tell it to repeat the pair six times. With a single change of number the same instruction will do for a thousand squares. That’s quite a saving on ink in the instruction manual.

This trick is called compression. To get credit for it you have to be able to recover the original. And you ought to say what came with the printer. Mine already knows two colours, how to count and what a repeat is.

I have a second printer here. It knows one extra trick. Before you unfold the paper, would you care to put a grape on green?

The extra trick is reflection. Print three pairs. Now print what you just printed in reverse. The two blue squares meet in the middle.

## A complaint from the back of the classroom

“You didn’t tell us which printer you used.”

Quite right. I can make the answer look obvious by giving you a printer with a button marked REPEAT and leaving the mirror at home. If I then reward you for discovering the shortest instruction, how much of your intelligence have I measured, and how much of mine have I packed into the machine?

In [*On the Measure of Intelligence*](https://arxiv.org/abs/1911.01547), François Chollet proposes looking at how efficiently a system acquires a skill, taking account of the knowledge and experience it had to start with.

Let’s try the exam again. This time I tell you both rules and promise I used one of them. You may uncover one square of your choice. I’ll pay a grape for every remaining square you get right.

I’d go for the seventh. In fact *any* square in the hidden half will do. Wherever one printer says green the other says blue. One good question buys you the other five answers.

There’s a much harder version of this game in the neighbourhood of [ARC-AGI-2](https://arxiv.org/abs/2505.11831). Given several examples of a transformation of a coloured grid, the machine has to work out what to do with a new grid. Here’s the extra privilege I’d like to give it. Let it draw a grid of its own first and ask to see the result.

There’s a familiar moment in programming when the computer does precisely what you asked and you discover you meant something else. I’d pay quite a few grapes for a machine that could draw me the smallest possible example of our misunderstanding.

*28 December 2026 · Corrected the date and interpretation of Chollet’s paper. Removed unrelated links attributed to Chollet, Sutton and Levine and unsupported claims about robotics. The printer is an invented example.*
