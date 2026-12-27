import { Marked } from "marked";

// Markdown belongs to authors. Executable HTML and remote tracking images do not.
const markdown = new Marked({
  gfm: true,
  renderer: {
    html({ text }) {
      return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    },
    image() { return ""; },
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      let url: URL;
      try { url = new URL(href); } catch { return label; }
      if (url.protocol !== "https:" || url.username || url.password ||
          /(^|\.)example\.(com|net|org)$/i.test(url.hostname)) return label;
      const link = url.href.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
      return '<a href="' + link + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
    },
  },
});

export function renderMarkdown(text: string): string {
  return markdown.parse(text, { async: false });
}
