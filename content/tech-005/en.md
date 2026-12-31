---
title: "The Tree We Didn’t Know"
excerpt: "An empty box beside a tree’s name can mean two different things. What happens when a program forces us to pick one?"
date: "2026-02-24"
tags: ["type-systems", "ontology", "philosophy", "ecology"]
category: "tech"
topics: ["engineering", "math"]
readTime: 3
art: "tech-005.webp"
---
## A tree in a box

A volunteer maps the trees in a park. The form asks whether each tree is evergreen. A small box waits for a tick.

She knows the first tree loses its leaves every year. She has never seen the second one before. She leaves both boxes empty. The software stores two identical answers.

Where did her uncertainty go?

## The world a program admits

An ontology describes the kinds of things a domain contains and the relations among them. The [W3C primer on OWL](https://www.w3.org/TR/owl2-primer/) shows how to express such knowledge formally. A programming type has a different job. It limits the values we can use and the operations we can perform on them.

OWL makes an unsettling choice for anyone accustomed to a checklist. Under its open-world assumption, silence about a tree’s leaves is compatible with several answers. A blank can survive the reasoning. Then a form designer makes the box compulsory and the volunteer has to invent a fact to get home for dinner.

I call a type a miniature ontology because choosing the permitted values decides which distinctions can survive the trip from the park to a database. The analogy has limits. A compiler can check the shape of an observation. It has never met the tree.

## Making room for a question

Suppose this survey distinguishes only two foliage patterns. In TypeScript a [union](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) lets us list alternatives. We can make a separate distinction between a known answer and an unknown one.

```typescript
type Foliage = "evergreen" | "deciduous";
type Observation =
  | { kind: "known"; foliage: Foliage }
  | { kind: "unknown" };

function label(o: Observation): string {
  if (o.kind === "unknown") return "?";
  return o.foliage;
}
```

The field `kind` tells us which case we have. Once the unknown case returns, [TypeScript can infer](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) that the remaining case has a foliage value. We can now print a question mark without turning it into a claim about leaves.

## Precision and its price

Imagine counting deciduous trees by counting unticked boxes. In our tiny park we would report two. With the new form we can report one known deciduous tree and one outstanding visit. A data type has just changed tomorrow’s work.

What if the volunteer recognises a pattern outside the two offered? “I know what I saw and your list has no place for it” is a third situation. I would give her a field for notes before adding another dozen boxes.

## A living document

[The history of a project](https://capim.blog/post/tech-002/) can tell us when we added the question mark. It cannot restore the information the old form discarded. For earlier records the honest answer may have to be “we can no longer tell.”

## Naming with care

I’d take the next draft of the form back to the park. I would ask the volunteer to show me the first tree that makes her hesitate. I suspect that is where the next useful type begins.

*26 December 2026 · The earlier essay cited a supposed forum debate using a placeholder URL. I removed that claim and other unsupported attributions. The park survey is fictional.*
