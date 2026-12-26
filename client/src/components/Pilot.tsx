import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogPosts } from "@/lib/blogData";
import { humanNotes } from "@/lib/humanNotes";
import { edition, pairs, pilot } from "@/lib/pilot";

const entries = [...blogPosts, ...humanNotes];
const order = Object.keys(pilot);
function available(id: string, language: keyof typeof edition) {
  return entries.some(item => item.id === id && (language === "en" || item.translations?.[language]));
}

function EntryLink({ id }: { id: string }) {
  const { language } = useLanguage();
  const entry = entries.find(item => item.id === id);
  if (!entry) return null;
  const title = language === "en" ? entry.title : entry.translations?.[language]?.title;
  if (!title) return null;
  return <Link className="text-primary underline underline-offset-4" href={("category" in entry ? "/post/" : "/notes/") + id}>{title}</Link>;
}

export function PilotGuide() {
  const { language } = useLanguage();
  const [name, status, guide] = edition[language];
  return <aside className="mb-6 border-l-2 border-primary/50 bg-secondary/60 px-5 py-4">
    <p className="text-xs tracking-wide text-primary">{status} · 25.12.2026</p>
    <h2 className="mt-1 mb-2 font-semibold text-xl">{name}</h2>
    <p><EntryLink id="phil-010" /> · <EntryLink id="hn-003" /></p>
    <details className="mt-3">
      <summary className="cursor-pointer text-sm">{guide} · 6</summary>
      <ol className="mt-3 space-y-3">
        {order.map(id => {
          const [form, reason] = pilot[id][language];
          return <li key={id}><strong>{form}</strong> · <EntryLink id={id} /><p className="text-sm">{reason}</p></li>;
        })}
      </ol>
    </details>
  </aside>;
}

export function PilotLabel({ id }: { id: string }) {
  const { language } = useLanguage();
  if (!pilot[id]) return null;
  return <p className="text-xs tracking-wide text-primary mb-2">
    {edition[language][0]} · {pilot[id][language][0]}
  </p>;
}

export function FurtherReading({ id }: { id: string }) {
  const { language } = useLanguage();
  const position = order.indexOf(id);
  const next = position < 0 ? undefined : order[position + 1];
  const related = pairs.filter(pair => pair.includes(id)).flat().filter(item => item !== id && item !== next && available(item, language));
  if (!next && !related.length) return null;
  return <aside className="mt-8 border-t pt-5 space-y-3">
    {next && <p>{edition[language][4]} · <EntryLink id={next} /></p>}
    {related.length > 0 && <><h2 className="font-semibold">{edition[language][3]}</h2>
      <ul className="space-y-2">{related.map(item => <li key={item}><EntryLink id={item} /></li>)}</ul>
    </>}
  </aside>;
}
