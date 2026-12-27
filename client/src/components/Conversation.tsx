import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogPosts } from "@/lib/blogData";
import { humanNotes } from "@/lib/humanNotes";
import { getLocalizedPost } from "@/lib/getLocalizedPost";
import { labels } from "@/lib/labels";

// Recorded together in the February 23 debate series (commit 5eb0b4c).
const threads = [
  { note: "hn-002", essays: ["nature-003", "phil-005", "tech-003", "phil-006", "ml-003", "games-003"] }
];

export function Conversation({ id }: { id: string }) {
  const { language } = useLanguage();
  const thread = threads.find(item => item.note === id || item.essays.includes(id));
  if (!thread) return null;
  const note = humanNotes.find(item => item.id === thread.note);
  if (!note) return null;
  const isNote = id === thread.note;
  const title = language === "en" ? note.title : note.translations?.[language]?.title ?? note.title;
  const links = isNote ? thread.essays.flatMap(slug => {
    const post = blogPosts.find(item => item.id === slug);
    const edition = post && getLocalizedPost(post, language);
    return edition ? [{href: "/post/" + slug, text: edition.title}] : [];
  }) : [{ href: "/notes/" + note.id, text: title }];
  if (!links.length) return null;
  return (
    <aside className="my-10 border-l-2 border-primary/40 bg-secondary/60 px-6 py-5">
      <h2 className="font-semibold mb-3">{isNote ? labels[language].replies : labels[language].origin}</h2>
      <ul className="space-y-3">
        {links.map(link => <li key={link.href}>
          <Link className="text-primary underline-offset-4 hover:underline" href={link.href}>{link.text} →</Link>
        </li>)}
      </ul>
    </aside>
  );
}
