---
title: "Did the Heron Come Back?"
excerpt: "An editor changes “the” to “a”. What would it take to put the bird’s biography back?"
date: "2026-02-23"
tags: ["version-control", "philosophy", "ecology", "distributed-systems"]
category: "tech"
topics: ["engineering"]
readTime: 2
art: "tech-002.webp"
---
“The heron came back.” I’m very fond of that sentence. It gives the bird a past, the pond a regular customer and me a reason to be up at six tomorrow.

Unfortunately there are two editors on duty. One replaces it with “A heron appeared.” The other, working on a separate copy, adds “at six.”

One editor has supplied a time. The other has just taken the bird’s entire biography away. Can we keep both changes?

This is the sort of thing programmers do all day with Git. A *commit* records a version of a project together with its place in the history. A *branch* gives a line of work a name. Our editors can start from the same observation, take it in different directions and still have the original to refer to.

## A little fieldwork you can do indoors

In a [local copy of the repository](https://git-scm.com/docs/git-clone), try the following from the project’s main directory. Both commands just read the history of the English version of this article.

```bash
git log --oneline -- content/tech-002/en.md
git log -p -- content/tech-002/en.md
```

The first gives a brief [log](https://git-scm.com/docs/git-log) of changes. The second shows what went in and what came out. See if you can find the heron’s first appearance. If you have a shallow copy, the bird may have arrived before your records begin.

When we ask Git to [merge the two branches](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging), changes to the same line can lead to a conflict. I’d settle it with “A heron appeared at six.” I’d also like to leave a note explaining why I’ve been so mean to the bird.

*We couldn’t read the last digit on the band.*

The [US Geological Survey](https://www.usgs.gov/labs/bird-banding-laboratory/science/report-a-band) collects reports of marked birds. A leg band with a unique number can link two observations of the same individual. Imagine that the last digit in yesterday’s photograph looks very much like an eight. Today’s is an eight beyond a doubt.

This is where I’d want a future editor to find the note. Without it, she might decide that the original observer knew perfectly well which bird it was and that some interfering capybara had a thing about definite articles.

I’d happily restore the whole sentence in exchange for a better photograph from yesterday. The archive can keep every version of the argument. The original document is halfway down the river on one leg.

*26 December 2026 · Corrected the claim about complete clones and replaced unverified comparisons with a reproducible example.*
