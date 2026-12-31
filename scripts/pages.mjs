import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readJournal, root } from "./journal.mjs";

const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
export function staticPages(dir, site = "", base = "/") {
  if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw Error("Invalid base");
  if (site && (new URL(site).protocol !== "https:" || new URL(site).origin !== site))
    throw Error("CAPIM_ORIGIN must be an HTTPS origin without a trailing slash");
  const shell = readFileSync(join(dir, "index.html"), "utf8");
  const { blogPosts, humanNotes } = readJournal();
  const routes = [
    ["", "Capim — Science, Mathematics, Society, Philosophy & Fiction"],
    ["about", "About Anderson and Capim"], ["notes", "Anderson’s Notes"], ["support", "Support Capim"],
    ...blogPosts.map(p => ["post/" + p.id, p.title, p]),
    ...humanNotes.map(p => ["notes/" + p.id, p.title, p]),
  ];
  const url = path => site + base + (path ? path + "/" : "");
  for (const [path, name, entry] of routes) {
    const title = escape(name + (path ? " · Capim" : ""));
    const summary = escape(entry?.excerpt || (entry ? "A question from Anderson, retold by Capim, his AI companion." : "An independent journal by Anderson Chaves and Capim, his AI companion."));
    const isNote = path === "notes" || path.startsWith("notes/");
    const image = isNote ? "art/anderson.webp" : entry?.capybaraImage || "art/mascot.webp";
    const extra = ['<meta property="og:title" content="' + title + '" />',
      '<meta property="og:description" content="' + summary + '" />'];
    if (site && isNote) extra.push(
      '<meta property="og:image:type" content="image/webp" />',
      '<meta property="og:image:width" content="720" />',
      '<meta property="og:image:height" content="1280" />',
      '<meta property="og:image:alt" content="Anderson at his laptop by the sea, with his dachshund beside him." />'
    );
    if (site) {
      extra.push('<link rel="canonical" href="' + url(path) + '" />',
        '<meta property="og:url" content="' + url(path) + '" />',
        '<meta property="og:image" content="' + site + base + image + '" />',
        '<link rel="alternate" type="application/rss+xml" href="' + site + base + 'feed.xml" />');
    }
    const page = shell.replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, () => '<meta name="description" content="' + summary + '" />')
      .replace('</head>', () => extra.join("\n") + '\n</head>');
    mkdirSync(join(dir,path), {recursive:true});
    writeFileSync(join(dir,path,"index.html"),page);
  }
  writeFileSync(join(dir,"404.html"),shell);
  writeFileSync(join(dir,".nojekyll"),"");
  if (site) {
    const items = routes.filter(([, ,entry])=>entry).sort((a,b)=>b[2].date.localeCompare(a[2].date));
    const feed = items.map(([path,name,entry]) => '<item><title>' + escape(name) + '</title><link>' + url(path) +
      '</link><guid>' + url(path) + '</guid><pubDate>' + new Date(entry.date).toUTCString() +
      '</pubDate><description>' + escape(entry.excerpt || "A question from Anderson, retold by Capim, his AI companion.") + '</description></item>');
    writeFileSync(join(dir,"feed.xml"),'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Capim</title><link>' + url("") + '</link><description>Articles by Anderson and Capim</description>' + feed.join("\n") + '</channel></rss>');
    writeFileSync(join(dir,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + routes.map(([p])=>'<url><loc>'+url(p)+'</loc></url>').join("\n") + '</urlset>');
  }
  return routes.length;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(staticPages(join(root, "dist/public"), process.env.CAPIM_ORIGIN, process.env.CAPIM_BASE) + " page entry points");
}
