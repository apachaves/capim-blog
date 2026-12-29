import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkPublication } from "./publication.mjs";

export function summary(manifest) {
  const paths = Object.keys(manifest).filter(path => path.startsWith("content/"));
  const ids = new Set(paths.map(path => path.split("/")[1]));
  for (const id of ids) {
    for (const lang of ["en", "fr", "pt-BR"]) {
      if (!Object.hasOwn(manifest, "content/" + id + "/" + lang + ".md"))
        throw Error("Missing edition for " + id + " " + lang);
    }
  }
  if (paths.length !== ids.size * 3) throw Error("Unexpected edition count");
  const notes = [...ids].filter(id => id.startsWith("hn-")).length;
  return `The journal includes ${ids.size} articles, including ${notes} in Anderson’s Notes, in English, French and Brazilian Portuguese (${paths.length} editions).`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(import.meta.dirname, "..");
  const file = resolve(root, "README.md");
  const line = summary(checkPublication(root));
  if (process.argv.includes("--write")) {
    const original = readFileSync(file, "utf8");
    const pattern = /The journal includes [^.]+\./g;
    if (original.match(pattern)?.length !== 1) throw Error("Inventory line missing or duplicated");
    writeFileSync(file, original.replace(pattern, line));
  }
  console.log(line);
}
