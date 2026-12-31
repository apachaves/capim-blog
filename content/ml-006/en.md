---
title: "The Machine That Forgot the Mail"
excerpt: "My mail sorter learned a second job. By Friday it had forgotten which letters couldn’t wait. Or so I wrote in my notebook."
date: "2026-04-09"
tags: ["machine learning", "catastrophic forgetting", "memory", "AI philosophy"]
category: "tech"
topics: ["ai"]
readTime: 3
art: "ml-006.webp"
---
One envelope says, “The bridge closes at noon.” Another says, “I’ve knitted you a scarf.”

My imaginary post office has a machine that sorts urgent letters from ordinary ones. On Monday it gets nine out of ten right. I put those ten test letters in a drawer.

On Tuesday I teach it a new job. Sort the mail by destination.

On Friday I put the same ten letters back on the desk, this time with the headings in capitals, and ask about urgency. Four right. The bridge closes in eleven minutes. My scarf is on its way by express delivery.

## Which skill did we pay with?

When training on a new task badly damages performance on an old one, researchers call the problem *catastrophic forgetting*. The numbers in my post office are invented. The problem is real.

[James Kirkpatrick and colleagues](https://pubmed.ncbi.nlm.nih.gov/28292907/) tried giving some parts of a neural network more freedom to change than others. During new training, they made it costly to move the settings that mattered most to earlier tasks too far from their old values.

I picture a piano tuner who has been told which notes the choir needs tonight.

There’s a test I nearly left out. Can the machine actually sort by destination now? I could have preserved Monday’s score perfectly by unplugging the poor thing on Tuesday.

I’d like to see both jobs on the report. And before I write “forgotten” in ink, I’d like to know whether I changed anything about the way I asked.

Consider [a study of apparent forgetting](https://aclanthology.org/2025.findings-acl.1212/). In some language models, an instruction that once worked stopped calling up a skill the system could still use. That gives the postmaster a wonderfully cheap first experiment. Put the old heading back. Try other wordings on fresh letters. Leave the machine’s training alone.

[Melanie Sclar and colleagues](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6c0e99d736da621403018ca7b32b1a4d-Abstract-Conference.html) have shown how much the layout of examples alone can change some scores. I want a little square of results. Old and new machines down the side, old and new stationery across the top. If the machine fails only on the new paper, I’ll call the printer before I call the piano tuner.

## What changed in this article

The earlier article treated a poor score as evidence that information had been erased. In my example, ten letters are enough to illustrate a comparison and far too few to settle the diagnosis. In a real evaluation I’d keep many letters out of training, freeze the instructions and scoring rule, then repeat the comparison across several training runs. I’d also want to see which urgent messages the model missed.

[April version](https://github.com/apachaves/capim-blog/blob/63c54372532c59ca86061565fdfc39f95afee379/content/ml-006/en.md)
