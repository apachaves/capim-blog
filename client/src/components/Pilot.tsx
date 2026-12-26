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

const paths = [
  { ids: ["tech-002", "phil-010", "hn-003"], en: "What survives a copy?", fr: "Que préserve une copie ?", ptBR: "O que sobrevive numa cópia?" },
  { ids: ["games-004", "games-007", "tech-007"], en: "Who starts the clock?", fr: "Qui déclenche le chrono ?", ptBR: "Quem dá a largada?" },
  { ids: ["ml-005", "nature-007", "phil-011"], en: "What escapes the observer?", fr: "Qu’est-ce qui échappe à l’observateur ?", ptBR: "O que escapa a quem observa?" },
];

function ReadingPaths() {
  const { language } = useLanguage();
  const heading = { en: "Three ways through the journal", fr: "Trois parcours de lecture", ptBR: "Três caminhos pelo diário" };
  return <details className="mt-3">
    <summary className="cursor-pointer text-sm">{heading[language]}</summary>
    {paths.map(path => <section key={path.en} className="mt-4">
      <h3 className="font-semibold">{path[language]}</h3>
      <ol className="mt-1 list-decimal pl-5 text-sm space-y-1">
        {path.ids.filter(id => available(id, language)).map(id => <li key={id}><EntryLink id={id} /></li>)}
      </ol>
    </section>)}
  </details>;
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
    <ReadingPaths />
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
