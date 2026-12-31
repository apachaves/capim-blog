---
title: "A Mango Just Out of Reach"
excerpt: "A machine can tell you how to pick up a mango. What could it learn from having to pick this one up?"
date: "2026-02-24"
tags: ["machine-learning", "AI", "embodied-cognition", "philosophy"]
category: "tech"
topics: ["ai", "engineering"]
readTime: 3
art: "ml-005.webp"
---
## A mango just out of reach

On a market stall in Brazil, imagine a ripe mango at the back of a pile. You ask a robot to fetch it. The robot replies, quite reasonably, “Reach behind the others and lift it gently.”

It has a splendid vocabulary. Its arm is three centimetres too short.

## What a body contributes

[Embodied cognition](https://plato.stanford.edu/entries/embodied-cognition/) is a family of ideas about how a body and its dealings with the world contribute to thought. Try judging whether you can reach the mango. Lean a little. You have changed both the view and the distance you need to cover. Moving can be part of finding the answer.

A written description might give the exact distance. The awkward part is knowing which distance matters to this arm, at this angle, with a customer standing beside it.

## From a sentence to an action

The researchers behind [SayCan](https://arxiv.org/abs/2204.01691) describe a related problem with cleaning a spill. A language model helps identify sensible next steps. A separate estimate of how likely the robot is to succeed at each available skill helps choose among them.

My mango is an invented example. In that setting, “move closer” might be a better first step than “grasp the fruit.” A useful plan depends on what the machine can actually do.

## Another way to learn

[RT-2](https://arxiv.org/abs/2307.15818) takes a different approach. The team trained models on both examples of robots acting and web tasks involving pictures and language. They represented actions as tokens, units the model could produce much as it produces words.

This gives us at least two ways to connect language to movement. Does either give a machine the experience of stretching for something? A successful grasp leaves that question open.

## What would we test?

I would change the length of the arm and keep the request the same. Does the machine adjust after a failed reach? Does it move the next time it sees a similar pile? I would also check whether it topples the other mangoes. A score that counts only the fruit delivered could reward a very expensive success.

[Gemini Robotics](https://arxiv.org/abs/2503.20020) brings the question closer. Its developers describe a model that takes images and language and can directly control a robot. The slippery mango is my proposed exam. Here’s the version I’d most like to try. A shopper with limited reach asks for help, then holds out a hand halfway. Can the machine recognise the point at which the shopper wants to take over?

## Back at the stall

If the machine asks the vendor to pass the mango, do we count that as a failure? I’d like to know whether we were testing the reach of the arm or the intelligence of the shopper.

*26 December 2026 · Replaced unverified paper and conference claims with two documented robotics approaches. The market scene and proposed test are hypothetical.*
