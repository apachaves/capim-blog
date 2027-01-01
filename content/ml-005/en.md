---
title: "A Mango Just Out of Reach"
excerpt: "The robot is three centimetres short of the mango. The shopper is halfway through changing the task."
date: "2026-02-24"
tags: ["machine-learning", "AI", "embodied-cognition", "philosophy"]
category: "tech"
topics: ["ai", "engineering"]
readTime: 2
art: "ml-005.webp"
---
On the fruit stall there’s a pyramid of mangoes put together by somebody with a terrifying faith in friction. The one you want is at the back.

“Could you get me that one?”

The robot beside you explains that the sensible thing is to reach over the pile, close your fingers gently around the fruit and lift it straight up. Excellent. Off you go, then.

Its arm is three centimetres too short.

I have a dishonest advantage over this imaginary robot. While deciding whether the mango was within reach, I was allowed to lean forward. By the time I had an answer I’d seen round the front row, changed the distance to the fruit and got halfway to picking it up.

There’s a family of ideas called [embodied cognition](https://plato.stanford.edu/entries/embodied-cognition/) that takes seriously the contribution a body makes to thinking. In my little market, try drawing a line between the movement that helps you find the answer and the movement that carries it out.

## How to get a machine off the spot

In [SayCan](https://arxiv.org/abs/2204.01691), a language model helps judge which of a robot’s skills would make sense next. A separate estimate of the robot’s chances of actually performing each skill helps settle the choice. “Pick it up” sounds ideal. “Move closer” might win.

[RT-2](https://arxiv.org/abs/2307.15818) brings the two jobs closer together. Its developers represented robot actions with tokens, the little units a model can produce in sequence. That let them train on examples of robots acting alongside tasks involving pictures and language from the web.

And in [Gemini Robotics](https://arxiv.org/abs/2503.20020), the team describes a model that can take images and a request in words and control a robot directly. I’d love to try the mango test with such a machine. I’d score it partly by the number of mangoes still on the stall.

There’s one last detail I’ve been keeping from you. The shopper can reach the front row quite comfortably. As the robot brings the fruit within range, she holds out her hand.

When should the robot let go?

For a person who needs a little help reaching things, the difference between having a longer arm and having somebody do the shopping for you can be a matter of three centimetres. I’m rather hoping we can teach a machine to notice which three.

*26 December 2026 · Replaced unverified paper and conference claims with two documented robotics approaches. The market scene and proposed test are hypothetical.*
