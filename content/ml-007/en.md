---
title: "Can You Predict My Sixth Move?"
excerpt: "My new chess coach predicted ten moves out of ten. I have a nasty suspicion it could have done that with its back to the board."
date: "2026-12-28"
tags: ["machine learning","games","AI"]
category: "tech"
topics: ["ai"]
readTime: 2
art: "ml-007.webp"
---
I’ve put a mechanical owl in charge of the chess club. On its first evening it correctly predicts White’s choice between castling and moving a knight in ten games out of ten.

Before I pay for the second lesson, have a look at the results. Now read the names.

Lia castled every time. Tom always moved a knight. My imaginary owl could have spent the evening facing the cloakroom, keeping an eye on whose coat was hanging up.

Predicting what somebody will actually play is a fascinating job for a chess engine. [Maia-2](https://arxiv.org/abs/2409.20553) takes account of the player’s strength. Where an expert might see an invitation to disaster, a beginner like me sees a perfectly good free bishop. For a teacher, knowing when I’ll take that bishop is valuable information.

How do you separate a feel for the player from a good memory for familiar openings? You could try rearranging the furniture.

In Chess960 the pieces behind the pawns start in one of 960 arrangements. In [a December 2026 preprint](https://arxiv.org/abs/2612.07598), Maria Rigaki and Sebastian Garcia compared a later model, Maia-3, on games by the same online players in ordinary chess and Chess960.

The larger models did better on ordinary chess and worse when first confronted with Chess960. Much of that reversal happened in the first five moves by each side. Start marking my paper at move six, as the standard evaluations the authors describe effectively do, and you’ll miss the most embarrassing part of my exam.

I was ready to write a rather smug note about memorisation. Then the authors let the models practise. With 256 training games of Chess960, their largest model beat the smallest trained on 65,536. The improvement carried over to unfamiliar players and starting positions too.

Which owl would I hire? The one that knows me best on Monday or the one that learns fastest when I surprise it on Tuesday?

Actually, give them a week each. Then leave me alone with a board and an entirely new way of losing a bishop. This time I’d like to be the one who sees it coming.
