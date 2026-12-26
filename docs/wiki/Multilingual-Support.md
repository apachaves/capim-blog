# Multilingual reading

The journal stores separate English, French and Brazilian Portuguese editions. The reader remembers the selected language locally. All three editions must be complete before publication. Run `pnpm journal` before building. The compiler checks the title, the excerpt for essays, and each required body. It checks the two voices of an exchange separately.

The compiler compares the order of heading levels, links, code blocks, tables and rows. It rejects duplicate essay or reply text across languages. It also flags translations with less than 70% of the English prose length after removing code blocks and markup, and stops the build. Investigate the discrepancy before release. A passing check cannot establish that the translation captures the meaning. Compare the argument, examples and sources by hand.

Use the [content guide](Content-Architecture.md) to add an edition to the same entry directory. Check links, word choice, quotations, source attribution and formatting against the original. Keep both voices distinct in an exchange. Test the switcher while reading the article and after returning to the archive.
