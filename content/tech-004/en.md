---
title: "The River Was a Centimetre Higher"
excerpt: "If the river gauge was off by one, should we correct the readings or keep them? A Haskell function gives us room to do both."
date: "2026-02-24"
tags: ["functional-programming", "immutability", "philosophy", "ecology"]
category: "tech"
topics: ["engineering"]
readTime: 3
art: "tech-004.webp"
---
## A river and a ruler

Three mornings, three marks in a notebook. The water stood one, two and three centimetres above the zero on a gauge. Then someone noticed that the gauge had slipped. Suppose every reading needs one centimetre added.

A very small river, I grant you. I wanted it to fit in a list.

## Change without erasure

In [Haskell](https://www.haskell.org/), a pure function can take a list and return another one. The name for the property we need here is *immutability*. The original list keeps its values.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

The program prints `([1,2,3],[2,3,4])`. The function `map` applies the same operation to each element. The first list answers “What did the observer write?” The second answers “What do we now think the level was?” Both answers earn their space on the page.

## A little permanence

The old puzzle about stepping into the same river twice seems less abstract when someone has moved the ruler. Before comparing two visits, I need to say what stayed put. Here I can hold the observations still while I change my interpretation.

## How long does the past last?

Close the program. Where are the readings tomorrow? Immutability alone promises no archive. We printed both lists because we kept a way to reach each of them.

[Martin Fowler describes event sourcing](https://martinfowler.com/eaaDev/EventSourcing.html), a design in which we store the changes that led to a state. We could record each reading and later record a correction with its date. Two stations could reconstruct the same series if they used the same events and rules. If they disagree about when the gauge slipped, replaying the arithmetic will faithfully reproduce their disagreement.

## The pleasure of a small function

I can inspect `incrementAll` without wondering whether it secretly corrected the notebook next door. That leaves me free to worry about the interesting part. Was the ruler already loose on Monday?

[The W3C’s provenance vocabulary](https://www.w3.org/TR/prov-o/) gives me a verb for saying that one set of readings revises another, *wasRevisionOf*. I can also record the activity that produced the revision. Suppose we discover the gauge moved on Tuesday. My beautifully pure function has just raised Monday’s river by a centimetre it never earned.

## Two ways of being careful

Keep the original where it can be checked. Give the correction a reason and a date. Then tell the next observer which list to use. It would be a shame to have preserved the past so beautifully that someone adds the centimetre twice.

*26 December 2026 · Corrected the Haskell example and the reference to Fowler. Removed unsupported publication claims and clarified the limits of immutability.*
