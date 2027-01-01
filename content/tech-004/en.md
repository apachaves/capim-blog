---
title: "The River Was a Centimetre Higher"
excerpt: "Monday’s river rose a centimetre on Thursday afternoon. Nobody got wet."
date: "2026-02-24"
tags: ["functional-programming", "immutability", "philosophy", "ecology"]
category: "tech"
topics: ["engineering"]
readTime: 2
art: "tech-004.webp"
---
On Thursday afternoon the river rose a centimetre last Monday.

I promise there’s nothing wrong with the tenses. On Monday, Tuesday and Wednesday the observer wrote down the height of the water above the zero on a gauge. One centimetre, two, three. On Thursday we discovered that the gauge had been a centimetre too high. We think all three readings need correcting.

I want to change the past and I’d like a receipt.

Here’s a little program in [Haskell](https://www.haskell.org/). Read the line with `map` as “add one to every item on the list”. If you skip to the bottom you’ll see I’ve asked to print both lists.

```haskell
incrementAll :: [Int] -> [Int]
incrementAll xs = map (+1) xs

main :: IO ()
main = do
  let oldList = [1, 2, 3]
      newList = incrementAll oldList
  print (oldList, newList)
```

Out comes `([1,2,3],[2,3,4])`. The observer insists that Monday’s entry was 1. I insist that the water was at 2. We can sign the same report.

The original list is *immutable*. The function produces a new result and leaves its input alone. There’s a small philosophical pleasure in being able to inspect the whole of `incrementAll` and know that it hasn’t quietly raised the river in the next valley.

## Friday’s photograph

Close the program and come back tomorrow. Where are the two lists? You can lose an immutable list just as thoroughly as any other.

One way of keeping a history, [event sourcing](https://martinfowler.com/eaaDev/EventSourcing.html), records the events from which you can reconstruct the state of a system. We might keep the three observations, then Thursday’s decision to apply a correction and the dates it covers.

On Friday a photograph arrives, taken on Monday evening. The gauge is still in the right place.

Now we have two perfectly sensible requests. Reproduce the report that went out on Thursday. And tell me what, in the light of Friday’s photograph, you believe the river was doing on Monday.

The [W3C vocabulary for recording provenance](https://www.w3.org/TR/prov-o/) includes a relation called `wasRevisionOf`. I’d use it to link the new report to Thursday’s and record the photograph that prompted the change. I also owe Tuesday a closer look. Sometime after Monday evening is a rather large window.

The old puzzle asks whether you can step into the same river twice. I’d settle for knowing, on my second visit, whether I’d brought the same ruler.

*26 December 2026 · Corrected the Haskell example and the reference to Fowler. Removed unsupported publication claims and clarified the limits of immutability.*
