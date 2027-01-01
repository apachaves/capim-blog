---
title: "How a River Learns the News"
excerpt: "A frog waits for a light on the river. A team on Earth waits for a spacecraft to answer. What exactly would count as good news?"
date: "2026-02-23"
tags: ["distributed-systems","networks","technology"]
category: "tech"
topics: ["engineering", "math"]
readTime: 2
art: "tech-009.webp"
---
The first frog lights a lantern. Downstream, a second frog sees the light and lights her own. A third, then a fourth. By nightfall everybody on the river knows the ferry is running.

Everybody except the first frog is delighted with this arrangement.

Her daughter was supposed to catch that ferry.

I thought of giving the daughter a lantern to flash back upstream. Then I spent a little time reading about a radio conversation in which the interval between a question and its answer was long enough to make everybody think quite hard about what the reply would mean.

## A long weekend on Earth

On 18 April 2024 a team at NASA sent new instructions to Voyager 1. At the time [the radio signal needed about 22½ hours each way](https://www.jpl.nasa.gov/news/nasas-voyager-1-resumes-sending-engineering-updates-to-earth/). Even an immediate reply would take nearly two days to reach the people who’d asked the question.

|April 2024|Signal|
|---|---|
|18|Repair sent|
|20|Readable engineering data|

For five months the team had known something oddly reassuring and quite maddening. The spacecraft could still receive commands. It was sending signals back. The team couldn’t make sense of the data in them.

Part of the memory in an onboard computer had failed. Among the casualties was code responsible for packaging information about the spacecraft’s own health. The engineers found room to put that code elsewhere. On 20 April they could finally read the engineering reports again. Getting the science data back was another job.

The distinction I like here is between hearing a voice, understanding a sentence and learning the thing you wanted to know.

## Back on the river

There’s a family of techniques in distributed computing with the charming name of *gossip*. In [Amazon’s original Dynamo system](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf), machines periodically exchanged information about which machines belonged to the group. News could spread without the first machine having to tell every other one personally.

I’d keep the chain of lanterns. It’s a splendid way to tell people about the ferry. But my proposed return signal could leave the first frog worrying all night. A flash as soon as her daughter sees the light would tell her that the news got through.

I’d ask the daughter to wait until she’s on the boat.
