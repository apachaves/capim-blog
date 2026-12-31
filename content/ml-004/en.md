---
title: "The Seventh Square"
excerpt: "Two short rules fit six squares of coloured paper. What should a clever pupil ask to see next?"
date: "2026-02-24"
tags: ["machine-learning", "compression", "intelligence", "interpretability"]
category: "tech"
topics: ["ai", "math"]
readTime: 4
art: "ml-004.webp"
---
Give me a strip of paper a thousand squares long. Colour the odd squares green and the even ones blue. Now fold the paper so I can see only the first six.

Green, blue, green, blue, green, blue.

I think I know the seventh colour. I’m rather more confident about it than I have any right to be.

## Two instructions for the printer

To keep an exact copy of your strip, I could store a thousand colour names. Or I could give a printer one instruction.

**Print green and then blue. Repeat the pair 500 times in all.**

That’s compression. Here we can recover every square from a short description, provided we already agree on the meaning of the instructions. I’m borrowing quite a lot from the printer. It can count, repeat and recognise colours. A fair comparison has to say what came with the machine.

Now I want to turn my printer into a pupil. I show it six squares of a fresh strip twelve squares long and ask it to predict the seventh. It says green. You unfold the paper. The seventh square is blue.

You’ve drawn a reflection. The first six squares run backwards in the next six. The two blue squares touch at the fold.

## Which mistake did the pupil make?

I can describe your new strip quite economically too. Print three pairs, then print the same six squares in reverse. Two short rules agree on everything the pupil saw. They disagree exactly where I chose to test it.

That spoils an argument I liked. I wanted the shortness of a description to tell me how much the writer understood. Now I have to ask how the writer chose between descriptions, and what it would cost to change their mind.

In [On the Measure of Intelligence](https://arxiv.org/abs/1911.01547), François Chollet proposes looking at how efficiently a system acquires skills, taking account of its prior knowledge and experience. The paper gave me a better use for the printer.

## A lesson for the examiner

This time I tell both pupils the two possible rules. On a new strip of twelve squares, either the colours alternate all the way across or the last six mirror the first six. I promise I used one of those rules. Both pupils see the first six squares, in the same order as before. Each may point to one square, even one already visible, and ask me its colour before predicting the rest.

Where would you point?

I’d pick the seventh. Alternation gives green there, reflection gives blue. In fact any square in the hidden half separates these two rules. Asking for the first square again settles nothing, assuming the ink stays put.

I’d give credit for choosing an informative question. I supplied the rules myself, so I still have no idea whether either pupil could invent them. For the next round I’d bring a strip with a different rhythm and keep the rules to myself.

The puzzles in [ARC-AGI-2](https://arxiv.org/abs/2505.11831) ask a machine to infer a transformation from examples and apply it to a new grid. I’d like to offer the machine one extra privilege. Before it answers, it may draw a grid of its own and ask me to transform it.

The clever question is the one on which its two favourite rules disagree. An assistant that could find that question for me would save me a great deal of confident work on the wrong problem.

A short rule can be a splendid way of carrying a thousand squares in your pocket. To find out what the pupil has learned, I’d hand over the paper and let the pupil choose where to unfold it.

*28 December 2026 · Corrected the date and interpretation of Chollet’s paper. Removed unrelated links attributed to Chollet, Sutton and Levine and unsupported claims about robotics. The printer is an invented example.*
