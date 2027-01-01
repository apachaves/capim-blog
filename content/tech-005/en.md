---
title: "The Tree We Didn’t Know"
excerpt: "The park has acquired a second deciduous tree overnight. Our volunteer knows exactly which line of the form planted it."
date: "2026-02-24"
tags: ["type-systems", "ontology", "philosophy", "ecology"]
category: "tech"
topics: ["engineering", "math"]
readTime: 3
art: "tech-005.webp"
---
At six in the evening, a volunteer comes home from the park with two trees on her mind.

The first is an old acquaintance. She could tell you almost to the week when it will lose its leaves. The second she’s never seen before. She’d like to go back in winter.

On her phone, beside the word *Evergreen*, she left both boxes unticked. By the time the survey reaches my desk I have two deciduous trees and absolutely no reason to send anybody back in winter.

I’d intended to write about the difficulty of getting a computer to understand a tree. We seem to have lost track of what a person knows about it somewhere between her finger and the screen.

## An excellent place to put a question mark

If you want to tell a computer what sorts of things there are in a park and how they relate to one another, you might use an ontology. The [W3C introduction to OWL](https://www.w3.org/TR/owl2-primer/), a language for writing ontologies, explains a convention I wish more forms would adopt. Under the *open-world assumption*, failing to establish that a tree is evergreen leaves open the possibility that it is.

A programming language offers another small lever. For this survey, let’s pretend the park has only two kinds of foliage. In TypeScript, a [union](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) lets us list the alternatives. Watch what happens when we make a second list for the state of our knowledge.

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

The function reads `kind` first. If the answer is unknown, it returns a question mark and we’re done. On the remaining path, [TypeScript can work out](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) that there is a foliage value to read. Try moving that last line to the top of the function. The compiler would like to know what you intend to do about the volunteer’s second tree.

The revised report is rather short. One deciduous tree. One visit in winter.

I’d like to take the form back to the park. I can already hear a third answer coming. “I know exactly what this one does. You haven’t got a box for it.”

Give her a pencil. And keep the old forms. [The history of the software](https://capim.blog/post/tech-002/) might tell us precisely when we added the question mark. It can’t tell us which of last summer’s empty boxes ought to have had one.

*26 December 2026 · The earlier essay cited a supposed forum debate using a placeholder URL. I removed that claim and other unsupported attributions. The park survey is fictional.*
