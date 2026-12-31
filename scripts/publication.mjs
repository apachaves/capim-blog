import { createHash } from "node:crypto";
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";

function files(root, dir) {
  return readdirSync(join(root, dir))
    .sort()
    .flatMap(name => {
      const path = dir + "/" + name;
      const stat = lstatSync(join(root, path));
      if (stat.isDirectory()) return files(root, path);
      if (!stat.isFile())
        throw Error("Unexpected link or special file " + path);
      return [path];
    });
}
function digest(root, path) {
  return createHash("sha256")
    .update(readFileSync(join(root, path)))
    .digest("hex");
}
// Run only on a clean, explicitly approved set of texts and assets.
export function inventory(root) {
  return Object.fromEntries(
    [...files(root, "content"), ...files(root, "client/public")].map(path => [
      path,
      digest(root, path),
    ])
  );
}
export function checkPublication(root) {
  const approved = JSON.parse(
    readFileSync(join(root, "published.json"), "utf8")
  );
  const actual = inventory(root);
  for (const path of new Set([
    ...Object.keys(approved),
    ...Object.keys(actual),
  ])) {
    if (actual[path] !== approved[path])
      throw Error("Unapproved publication change in " + path);
  }
  return approved;
}
export function checkOutput(root, dir) {
  const approved = checkPublication(root);
  const known = new Set(
    Object.keys(approved)
      .filter(p => p.startsWith("content/"))
      .map(p => p.split("/")[1])
  );
  const routes = [...known].map(
    id => (id.startsWith("hn-") ? "notes/" : "post/") + id + "/index.html"
  );
  const expected = new Set([
    "index.html",
    "404.html",
    ".nojekyll",
    "about/index.html",
    "notes/index.html",
    "support/index.html",
    ...routes,
  ]);
  for (const path of Object.keys(approved).filter(p =>
    p.startsWith("client/public/")
  )) {
    const target = path.slice("client/public/".length);
    if (digest(dir, target) !== approved[path])
      throw Error("Unexpected public asset " + target);
    expected.add(target);
  }
  if (process.env.CAPIM_ORIGIN)
    for (const p of ["feed.xml", "sitemap.xml"]) expected.add(p);
  const actual = new Set();
  for (const path of files(dir, ".").map(p => p.slice(2))) {
    if (!/^assets\/index-[\w-]+\.(js|css)$/.test(path)) actual.add(path);
    if (!/\.(js|css|html|xml)$/.test(path)) continue;
    const data = readFileSync(join(dir, path), "utf8");
    for (const [id] of data.matchAll(
      /\b(?:phil|tech|nature|ml|society|games|hn)-\d{3,}\b/g
    )) {
      if (!known.has(id)) throw Error("Unknown entry in " + path + " " + id);
    }
    if (
      /Review edition|Édition de travail|Edição para revisão|\/review\b/i.test(
        data
      )
    )
      throw Error("Editorial material in " + path);
  }
  if (!isDeepStrictEqual(actual, expected))
    throw Error("Unexpected or missing deployment files");
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  checkOutput(
    resolve(import.meta.dirname, ".."),
    resolve(import.meta.dirname, "../dist/public")
  );
