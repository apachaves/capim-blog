---
title: "How a River Learns the News"
excerpt: "All four lanterns are lit. How many frogs know it?"
date: "2026-02-23"
tags: ["distributed-systems","networks","technology"]
category: "tech"
readTime: 1
art: "tech-009.webp"
---
Imagine four frogs on four jetties in the fog. Each can see only the jetty immediately upstream, if there is one. The first frog learns that the ferry is running and lights a lantern. Whenever a frog sees a light upstream, it lights its own.

Soon the last frog knows the news. How about the first frog? Does she know the message arrived?

I’ve given her no way to find out.

Engineers call one family of ways to spread information *gossip*. In [Amazon’s original Dynamo design](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf), machines periodically exchanged news about which machines belonged to the system. Unlike my tidy row of frogs, a machine could pick a random peer. A missed conversation could be made up for later.

There’s an appealing idea here. A whole community can learn something without a central dispatcher. But [a second copy of a message](https://capim.blog/post/tech-006/) and a reply from the far bank do different jobs.

Tonight I’m the first frog. My daughter is waiting at the last jetty.

How would you change the rules so I could blow out my lantern and go to bed?
