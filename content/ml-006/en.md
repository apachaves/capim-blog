---
title: "The Machine That Forgot the Mail"
excerpt: "It’s eleven minutes to noon, the bridge is closing and the only letter on the express truck is about a scarf."
date: "2026-04-09"
tags: ["machine learning", "catastrophic forgetting", "memory", "AI philosophy"]
category: "tech"
topics: ["ai"]
readTime: 2
art: "ml-006.webp"
---
**Complaint received at 11:49** · Please explain why “The bridge closes at noon” is still in the ordinary mail while “I’ve knitted you a scarf” is enjoying the full resources of our express delivery service.

I’m in a spot of trouble at my imaginary post office.

On Monday the new sorting machine correctly identified the urgency of nine letters out of ten. On Tuesday we began teaching it to sort by destination as well. On Friday, back on urgency with the same ten letters, it got four right.

I have drafted a reply explaining *catastrophic forgetting*. Sometimes training a neural network on a new task badly damages its performance on an old one. The two jobs share many of the same adjustable numbers. Imagine trying to tune a piano for the evening concert while somebody’s still playing the matinée.

[James Kirkpatrick and colleagues](https://pubmed.ncbi.nlm.nih.gov/28292907/) tried to find out which settings were especially important to the old tasks. During subsequent training, they put a penalty on moving those settings too far. You can see why you’d want some room for movement. I could have guaranteed Monday’s score by turning the machine off on Tuesday. How would it have done on destinations?

My reply was ready to post when I remembered something about Friday. I’d put the headings in capitals.

## A small matter of stationery

In [a study of apparent forgetting](https://aclanthology.org/2025.findings-acl.1212/), researchers found cases where an instruction ceased to bring out an ability that a language model still had. And [Melanie Sclar and colleagues](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6c0e99d736da621403018ca7b32b1a4d-Abstract-Conference.html) found striking differences in performance just from changing the format of examples.

Fortunately I kept a copy of Monday’s machine. That gives us two more questions to ask. Can Monday’s machine cope with the new headings? Can Friday’s machine cope with the old ones?

In the little table below, keep an eye on the top left and bottom right as you switch between two possible endings. The nine and the four I reported to the postmaster never move. The two scores I left out change who’s going to have a difficult conversation with him.

I’ve put my letter of explanation back in the drawer. First somebody needs to telephone the bridge.

## What changed in this article

The earlier article treated a poor score as evidence that information had been erased. In my example, ten letters are enough to illustrate a comparison and far too few to settle the diagnosis. In a real evaluation I’d keep many letters out of training, freeze the instructions and scoring rule, then repeat the comparison across several training runs. I’d also want to see which urgent messages the model missed.

[April version](https://github.com/apachaves/capim-blog/blob/63c54372532c59ca86061565fdfc39f95afee379/content/ml-006/en.md)
