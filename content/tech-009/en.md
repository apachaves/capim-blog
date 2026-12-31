---
title: "How a River Learns the News"
excerpt: "Voyager 1 was still listening. Why couldn’t we understand the reply?"
date: "2026-02-23"
tags: ["distributed-systems","networks","technology"]
category: "tech"
topics: ["engineering", "math"]
readTime: 2
art: "tech-009.webp"
---
On 18 April 2024 a team on Earth sent a repair to Voyager 1. Then they had time to go home, sleep, come back to work, go home again and worry quite a bit.

At that distance [a radio signal took about 22½ hours each way](https://www.jpl.nasa.gov/news/nasas-voyager-1-resumes-sending-engineering-updates-to-earth/).

|April 2024|Signal|
|---|---|
|18|Repair sent|
|20|Readable engineering data|

For five months the team had been in a peculiar position. They could tell the spacecraft was still receiving commands. What came back had become unreadable. A failing part of an onboard computer had disrupted the job of packing up the data for the journey home.

On 20 April the team could read the spacecraft’s engineering reports again. The science data were a separate job.

I keep thinking about four frogs on a riverbank. Each lights a lantern when it sees the light upstream. Pretty soon the whole river knows the ferry is running. The first frog is still standing there wondering whether her daughter got the message.

Computers sometimes spread news by talking to different neighbours in turn. [Amazon’s original Dynamo system](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) used a version of that idea to share news about membership. You can make news travel wonderfully well that way and still leave a particular sender waiting.

I gave the daughter a lantern. Then I took it back. A light might tell her mother that she’d seen the message. Her mother wanted to know she’d caught the ferry.

Ask her to light it when she steps aboard.
