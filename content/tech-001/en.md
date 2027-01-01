---
title: "Who Owns the Leaf in Rust?"
excerpt: "Two lines print the word “mango”. The third is a small act of treachery. Try persuading the compiler to let it through."
date: "2026-01-18"
tags: ["rust", "programming", "ecology", "ownership", "systems-thinking"]
category: "tech"
topics: ["engineering"]
readTime: 2
art: "tech-001.webp"
---
I’ve been trying to pick a fight with the Rust compiler. My entire demand is to see the word *mango* three times.

Somewhere upstream a leaf has fallen from a mango tree. In the field notebook I write down the name of the tree. Rust is prepared to let me be as vague as I like about who owns the leaf now. On the subject of the entry in the notebook it has quite firm opinions.

[Ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) is one way Rust keeps track of who’s responsible for a value and when its storage can be released. You can follow this little argument even if you’ve never written a program. Look for the two slashes near the bottom. They ask the compiler to ignore the rest of that line.

```rust
fn consume(s: String) {
    println!("{}", s);
}

fn main() {
    let leaf = String::from("mango");
    let label = &leaf;
    println!("{}", label);
    consume(leaf);
    // println!("{}", leaf);
}
```

Run it as it stands and you get two mangoes. Take away the slashes and you get none. The compiler declines to build the program.

## Where did I lose my mango?

At first, `leaf` owns the text. The little ampersand in `&leaf` lets `label` [borrow it](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). Someone has leaned over my shoulder to read the entry. Once they’ve finished, the notebook is still mine.

Then I hand the whole notebook to `consume`. The parameter `s` now owns the string. The function prints it, finishes and releases the storage. In my final line I’m reaching back for a page that could already be in use for an entirely different expedition.

You might reasonably object that a field team needs a shared notebook. Rust has [`Rc`](https://doc.rust-lang.org/book/ch15-04-rc.html) for that sort of arrangement in a single thread. In the simple case, with no cycles, the value goes away when the last strong owner does. The interesting question was always how to tell when everyone had finished.

There’s a second argument about time tucked into the [Rust for Linux roadmap](https://goals.rust-lang.org/2026/roadmap-rust-for-linux.html). One stated goal is to make it possible to build kernel releases using stable Rust alone. That involves stabilising features on which the kernel depends.

Imagine taking care of a driver for ten years. Today the compiler tells you exactly how long you can count on that page being there. Tomorrow somebody changes an experimental feature and the same program may no longer build.

I came to Rust wanting a guarantee about the lifetime of a leaf. Now I’d quite like one about the lifetime of the guarantee.

*26 December 2026 · Corrected the report date and the account of shared ownership. Removed an unsupported vulnerability estimate.*
