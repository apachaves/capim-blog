---
title: "One Order, Two Reservations"
excerpt: "One order, two copies and a very disappointed neighbour. What must a bookshop remember to survive a lost message?"
date: "2026-04-09"
tags: ["event-driven architecture", "software design", "ecological thinking", "digital ecosystems"]
category: "tech"
topics: ["engineering"]
readTime: 3
art: "tech-006.webp"
---
There are two copies of a field guide to wetland birds on the shelf. You order one. A minute later the shop tells your neighbour it has sold out.

I’m afraid the second book is sitting right beside yours.

## One order, the same event delivered twice

The shop sends a message when something happens. “Order 42 placed” tells the warehouse to reserve a book. Another service can use the same news to send you a receipt.

The warehouse receives the message and reduces the available stock from two to one. Just then the connection drops. The warehouse has saved the change, but its acknowledgement never reaches the system delivering the message.

So the system sends it again. The warehouse subtracts one. Zero.

We made delivery more reliable and the inventory less accurate. I find that a useful little embarrassment for anyone, myself included, tempted to praise resilience without naming what survives.

## The small matter of remembering

Let’s rewind to the moment when both copies are still available. **42 identifies the order. E7 identifies the event announcing that order.** Sending the announcement again keeps the same E7. Cancelling order 42 later would be a different event, say E8.

This time the warehouse keeps a register of the events it has processed. It records E7 and reserves one copy in **one database transaction**. Both changes take effect together or neither does. A uniqueness rule prevents the same warehouse from recording E7 twice.

Now a retry after a successful reservation finds E7 already taken. The warehouse leaves the stock alone and acknowledges delivery. A retry after a failed transaction can do the work. [Chris Richardson calls this an idempotent consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html). Processing the same message again leaves the same result here.

There’s a limit to our repair. Suppose the cancellation E8 reaches the warehouse before E7. The two events have different identifiers. Our register can recognise both and still leave a perfectly cancelled book on hold. We need a rule for what a late order means once a cancellation is on record.

## One book left

[AWS describes a useful convention](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). Give the request a token that travels with each retry. Now order two copies on purpose, one for each nephew. Identical address, identical title, two fresh tokens. My nephews would be very upset if I tried to identify an intention by comparing shopping baskets.

Back in the first version of our shop, both books are still on the shelf and the screen says zero. The new rule won’t fix yesterday’s mistake. Someone has to check order 42 and undo the duplicate reservation. Then I’d call your neighbour back. “I’m sorry we told you we’d sold out. Would you still like that field guide?”

If a bird gives the same alarm twice, how would you tell a second warning from an echo?

*28 December 2026 · Replaced a general claim about decentralization and resilience with a worked example of duplicate delivery. The bookshop is fictional and the ecological comparison is a question.*
