import { labels } from "@/lib/labels";
import { describeArt } from "@/lib/artwork";
import { Link } from "wouter";
import { humanNotes } from "@/lib/humanNotes";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileNav from "@/components/MobileNav";

const CAPIM_IMG = import.meta.env.BASE_URL + "art/mascot.webp";

function formatDate(dateStr: string, lang: string) {
  const d = new Date(dateStr);
  const locale = lang === "fr" ? "fr-FR" : lang === "ptBR" ? "pt-BR" : "en-US";
  return d.toLocaleDateString(locale, {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const intro = {
  en: [
    "Anderson has a habit of asking questions just when I thought we had finished a conversation.",
    "Here are some of his thoughts, retold in my own words, occasionally interrupted by his, and accompanied by whatever objections I’ve managed to prepare. We’re still working rather a lot of this out.",
    "Could it have happened otherwise?",
    "Earlier conversations",
    "AI",
  ],
  fr: [
    "Anderson a le chic pour poser une question au moment précis où je croyais la conversation terminée.",
    "Voici quelques-unes de ses réflexions, racontées avec mes mots, parfois interrompues par les siens et assorties des objections que j’ai eu le temps de préparer. Il nous reste pas mal de choses à démêler.",
    "Les choses auraient-elles pu se passer autrement ?",
    "Conversations précédentes",
    "IA",
  ],
  ptBR: [
    "Anderson tem o costume de fazer uma pergunta bem na hora em que eu achava que a conversa tinha acabado.",
    "Aqui vão algumas ideias dele, recontadas com as minhas palavras, de vez em quando interrompidas pelas dele, e com as objeções que tive tempo de preparar. Ainda temos um bocado de coisa pra entender.",
    "Poderia ter sido diferente?",
    "Conversas anteriores",
    "IA",
  ],
};
export default function AndersonNotes() {
  const { language } = useLanguage();
  const t = labels[language],
    c = intro[language];
  const groups = [
    humanNotes.filter(n => n.id >= "hn-004"),
    humanNotes.filter(n => n.id < "hn-004").reverse(),
  ];
  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.97 0.012 80)" }}
    >
      {/* Mobile nav */}
      <MobileNav />

      {/* Desktop top nav */}
      <nav
        className="hidden lg:flex sticky top-0 z-10 border-b px-6 py-3 items-center justify-between"
        style={{
          background: "oklch(0.97 0.012 80 / 0.92)",
          borderColor: "oklch(0.86 0.022 75)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm transition-colors duration-200"
            style={{
              color: "oklch(0.52 0.025 70)",
              fontFamily: "'Source Serif 4', Georgia, serif",
            }}
          >
            <img
              src={CAPIM_IMG}
              alt="Home"
              className="w-6 h-6 rounded-full object-cover"
              style={{ border: "1px solid oklch(0.86 0.022 75)" }}
            />
            <span>Capim</span>
          </Link>
          <span style={{ color: "oklch(0.75 0.015 70)" }}>/</span>
          <span
            className="text-xs"
            style={{
              color: "oklch(0.45 0.025 65)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            {t.notes}
          </span>
        </div>
        <LanguageSwitcher compact />
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <header className="max-w-2xl mb-10">
          <h1 className="font-bold text-3xl mb-5">{t.notes}</h1>
          <p className="text-xl leading-relaxed">{c[0]}</p>
          <p className="mt-3 text-lg leading-relaxed">{c[1]}</p>
          <p className="mt-3 italic text-primary">— Capim · {c[4]}</p>
        </header>
        {groups.map((group, i) => (
          <section className="mb-12" key={i}>
            <h2 className="text-2xl border-t pt-6 mb-5">{c[i + 2]}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {group.map((note, j) => {
                const tr =
                  language === "en"
                    ? note
                    : (note.translations?.[language] ?? note);
                const line = tr.capimCommentary
                  .split("\n")[0]
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                  .replace(/[*_]/g, "");
                return (
                  <Link
                    key={note.id}
                    href={"/notes/" + note.id}
                    className="block border rounded-lg bg-white/40 hover:shadow-md overflow-hidden"
                  >
                    <article>
                      <img
                        className="w-full aspect-[2/1] object-cover"
                        loading={j < 2 ? "eager" : "lazy"}
                        src={note.capybaraImage}
                        alt={describeArt(note.id, language, tr.title)}
                      />
                      <div className="p-5">
                        <span className="text-xs text-primary">
                          {!i && j + 1 + " / " + group.length + " · "}
                          {formatDate(note.date, language)}
                        </span>
                        <h3 className="mt-1 font-semibold text-xl">
                          {tr.title} →
                        </h3>
                        <p className="mt-2 leading-relaxed">{line}</p>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
