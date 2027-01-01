---
title: "One Order, Two Reservations"
excerpt: "The bookseller can see two copies on the shelf. You’ve reserved one. How on earth has she sold out?"
date: "2026-04-09"
tags: ["event-driven architecture", "software design", "ecological thinking", "digital ecosystems"]
category: "tech"
topics: ["engineering"]
readTime: 2
art: "tech-006.webp"
---
“Would you mind looking again? I can see it from the pavement.”

Your neighbour is standing outside the bookshop pointing at a field guide to wetland birds. There are two copies in the window. You ordered one this morning. The bookseller has just checked the computer and both copies are spoken for.

I’m afraid I know who reserved the other one. At least according to the computer, you did, in the brief silence after you reserved the first.

## What the silence cost

In our imaginary shop, the order service announces that order 42 has been placed. Let’s call that announcement E7. A service that sends receipts can use the news. So can the warehouse, which puts one copy aside. One left.

The warehouse sends back a little message saying it’s done. The connection fails and that reply is lost.

If you’re in charge of delivering the original message, what do you do? From where you’re sitting, a warehouse that never got the order and a warehouse that did the work and lost the reply sound exactly alike.

You send E7 again. The warehouse reserves a second book. Now even if you cancel order 42, the cancellation, E8, will release only one of them. A reservation with no reader attached will survive you.

## A bookshop with a memory

I’d give the warehouse a register. Write down E7 and reserve the book in **one transaction**. Either both changes stick or neither does. Allow only one entry per event for this warehouse, even if two copies of the message arrive together.

If the first attempt failed, the second can do the work. If it succeeded, the warehouse can acknowledge the repeat and leave the stock alone. That’s the idea behind what [Chris Richardson calls an idempotent consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html).

Why bother numbering the messages? Couldn’t we just check whether you’d ordered the same book that morning?

You’ve just remembered your other nephew’s birthday.

[AWS describes a useful convention](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). Give each new request a token and keep it through every retry. Same customer, same book, same minute, two different intentions. The second nephew gets a present.

There’s still trouble available. If E8 overtakes E7, our register can recognise both messages perfectly. We need a separate rule to stop a late announcement from reviving a cancelled order.

And all this ingenuity leaves your neighbour out on the pavement. Somebody has to check the original order, release the extra reservation and open the door.

“Sorry about that. Did you want the one in the window?”

*28 December 2026 · Replaced a general claim about decentralization and resilience with a worked example of duplicate delivery. The bookshop is fictional and the ecological comparison is a question.*
