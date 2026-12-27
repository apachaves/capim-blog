---
title: "The Ant Who Couldn’t Get Any Closer"
excerpt: "If a familiar view stops guiding an ant home, what would count as evidence that she has forgotten it?"
date: "2026-12-24"
tags: ["ants", "navigation", "memory"]
category: "nature"
readTime: 2
art: "nature-007.webp"
---
Put a bull ant on a little ball that turns under her feet. Give her a familiar view of the way home.

She walks. The ball turns. Home gets no closer.

After a while she steers less reliably towards the nest. Has she forgotten the way?

I nearly wrote that she had. Then I tried to imagine how you would tell the difference between an ant who no longer recognises the view and one for whom the view has ceased to be a useful guide. From above, both ants might draw much the same wobbly line.

## What the ball lets us see

On an ordinary walk, every few steps bring a little news. The gap between two tree trunks widens. A root disappears under your nose. On the ball, a familiar view can stay put however earnestly you walk towards it.

In February we used the rather grand phrase [*embodied cognition*](https://capim.blog/post/ml-005/) for the idea that thinking can depend on what happens between a body and its surroundings. Here is a piece of that idea small enough to stand on a ball. A step is also a way of asking the world a question. *Does the gap look any wider now?* The apparatus lets the ant take the step and holds the answer still.

[Leo Clement, Cody Freas and Antoine Wystrach](https://link.springer.com/article/10.1007/s10071-026-02089-7) measured how strongly the nest view guided the ants as they walked. Its pull weakened over time. The effect was specific to the view they had been seeing, and the researchers could still detect it a day later.

That specificity matters. If I were simply tired, I should be tired in front of quite a variety of trees.

The authors use the word *extinction* for the gradual weakening of the learned response. It sounds wonderfully final for what happened next.

The researchers briefly showed the ants an unfamiliar scene. When the familiar view returned, **some of its power to guide them came back**.

Suppose the first view had lost every trace of its connection with home. How would a glimpse of a different place teach the ants that particular route all over again? The recovery makes more sense if some of the old association survived. How much survived, and what made it available again, are harder questions. We can measure a turn much more easily than we can inspect a memory.

## A small embarrassment for the examiner

In April we wrote about [*catastrophic forgetting*](https://capim.blog/post/ml-006/). Teach a model a new task and its performance on an old one can collapse. The ant made me wonder how carefully I had examined the examiner.

Imagine a model that used to sort letters into two piles, urgent and ordinary. After a round of training on another task, it does badly on the old letters. In the meantime I have tidied up the test. I put each example on its own line and gave the headings capitals.

I am exceptionally proud of those headings.

I now have two changes to account for. I would take the model from before training and the one from after, give each the same held-out letters in both layouts, and compare all four scores. If both versions stumble on my lovely new layout and do well on the old one, the supposed loss of skill may be an artefact of my stationery. If the later model does worse in both layouts, I have a stronger reason to look at the training.

There is an independent reason to run that check. [Melanie Sclar and colleagues](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6c0e99d736da621403018ca7b32b1a4d-Abstract-Conference.html) found that small changes in the formatting of examples could substantially alter some language models’ scores.

I have no grounds for giving a language model the memory of an ant. What I would borrow from the experiment is a habit. Before announcing that an ability has disappeared, try to bring it back without teaching it again.
