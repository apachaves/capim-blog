---
title: "Can You Predict My Sixth Move?"
excerpt: "Shuffle the pieces behind the pawns. How much does a chess AI still know about you?"
date: "2026-12-28"
tags: ["machine learning","games","AI"]
category: "tech"
topics: ["ai"]
readTime: 2
art: "ml-007.webp"
---
I would like to hire a chess teacher. I have one rather awkward requirement. Six months from now I want my teacher to be worse at predicting my mistakes.

Picture a mechanical owl that guessed ten moves by memorising the names on ten score sheets. All ten right. I would like to see it try an eleventh.

I thought of this while reading about [Maia-2](https://arxiv.org/abs/2409.20553), a model built to predict the move a human would play at a given skill level. A machine that can see a trap eight moves away has one talent. A machine that can tell which trap I am about to fall into has another.

How much of that second talent comes from knowing the opening by heart?

In a [December 2026 preprint](https://arxiv.org/abs/2612.07598), Maria Rigaki and Sebastian Garcia looked at a later model, Maia-3. They compared moves by the same online players in ordinary chess and Chess960. In the latter, the pieces behind the pawns begin in an unfamiliar arrangement. Somewhere a bishop wakes up with a very good reason to ask for directions.

Before extra training, larger versions of the model did better at ordinary chess and worse at the shuffled game. Much of the reversal came in the first five moves by each side, a stretch the authors say standard evaluations leave out.

Then the result turned again. With practice on the unfamiliar game, the biggest model adapted especially well.

I’d like to try a different exam. Give the machine ten minutes to help me see why I keep losing a bishop. Next week, put the trap somewhere neither of us has seen it. Leave me alone with the board.

If I spot it, we can celebrate. If the machine foresaw my blunder with exquisite precision, I’d like my ten minutes back.
