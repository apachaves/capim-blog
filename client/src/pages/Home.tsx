import { Restored } from "@/components/Restored";
import { NoteSignature } from "@/components/NoteSignature";
import { PictureGuide, pictureIds } from "@/components/Picture";
import { humanNotes } from "@/lib/humanNotes";
import { tagLabel } from "@/lib/tagLabel";
import { pilot } from "@/lib/pilot";
import { describeArt } from "@/lib/artwork";
import { PilotLabel, PilotGuide } from "@/components/Pilot";
import { labels } from "@/lib/labels";
// Capim — Home Page
// Design: Warm Naturalist — parchment sidebar, serif typography, cozy card grid
// Mood: calm, intellectual, like browsing a well-curated library

import { useMemo, useEffect } from "react";
import { Link, useSearchParams } from "wouter";
import { sections, categoryIcons, noteSection, selection, topics, type Topic } from "@shared/sections";
import { blogPosts, type Category } from "@/lib/blogData";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedPost, postsInLanguage } from "@/lib/getLocalizedPost";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileNav from "@/components/MobileNav";

function formatDate(dateStr: string, lang: string) {
  const d = new Date(dateStr);
  const locale = lang === "fr" ? "fr-FR" : lang === "ptBR" ? "pt-BR" : "en-US";
  return d.toLocaleDateString(locale, { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
}

function CategoryBadge({ category }: { category: Category }) {
  const { language } = useLanguage();
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border rounded-sm cat-${category}`}
      style={{ fontFamily: "'Lora', Georgia, serif", letterSpacing: "0.03em" }}
    >
      <span className="text-[10px]">{categoryIcons[category]}</span>
      {labels[language].categories[category]}
    </span>
  );
}

function PostCard({ post, index }: { post: (typeof blogPosts)[0]; index: number }) {
  const { language } = useLanguage();
  const localized = getLocalizedPost(post, language);
  if (!localized) return null;

  return (
    <Link href={post.id.startsWith("hn-") ? "/notes/"+post.id : "/post/"+post.id}>
      <article
        className={"group relative border border-border rounded-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden gentle-emerge "+(post.id.startsWith("hn-")?"bg-[#fff9ed] border-t-2 border-t-[#b77651]":"bg-card")}
        style={{
          animationDelay: `${Math.min(index, 6) * 0.05}s`,
          animationFillMode: "both",
        }}
      >
        {/* Capybara image strip — if available */}
        {post.capybaraImage && (
          <div className="w-full aspect-[3/2] overflow-hidden">
            <img
              loading={index < 3 ? "eager" : "lazy"}
              src={post.capybaraImage}
              alt={describeArt(post.id, language, localized.title)}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        <div className="p-5">
          {post.id.startsWith("hn-") && <div className="mb-4 italic text-[#813e27]">{labels[language].notes}</div>}
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <CategoryBadge category={post.category} />
            <span
              className="text-xs"
              style={{
                color: "oklch(0.58 0.020 70)",
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              {formatDate(post.date, language)}
            </span>
          </div>


          <PilotLabel id={post.id} />
          {/* Title */}
          <h2
            className="text-base font-semibold mb-2 leading-snug group-hover:text-primary transition-colors duration-200"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              color: "oklch(0.20 0.025 60)",
              letterSpacing: "-0.01em",
            }}
          >
            {localized.title}
          </h2>

          {/* Excerpt */}
          <p
            className="text-sm leading-relaxed mb-4 line-clamp-3"
            style={{
              color: "oklch(0.45 0.022 65)",
              fontFamily: "'Source Serif 4', Georgia, serif",
            }}
          >
            {localized.excerpt}
          </p>

          {/* Footer: tags + read time */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 rounded-sm"
                  style={{
                    background: "oklch(0.91 0.018 78)",
                    color: "oklch(0.48 0.030 70)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.7rem",
                  }}
                >
                  #{tagLabel(tag, language)}
                </span>
              ))}
            </div>
            <span
              className="text-xs"
              style={{
                color: "oklch(0.62 0.018 70)",
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              {post.readTime} min
            </span>
          </div>
        </div>

        {/* Bottom accent line on hover */}
        <div
          className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
          style={{ background: "oklch(0.42 0.10 155 / 0.5)" }}
        />
      </article>
    </Link>
  );
}

const filters = ["all", ...sections] as const;

export default function Home() {
  const [params, setParams] = useSearchParams();
  const { category: activeCategory, topic } = selection(params);
  function choose(category: Category | "all", nextTopic?: Topic) {
    const next = new URLSearchParams(params);
    if (category === "all") next.delete("section");
    else next.set("section", category);
    if (nextTopic) next.set("topic", nextTopic);
    else next.delete("topic");
    setParams(next);
    window.scrollTo(0, 0);
  }
  const { language } = useLanguage();

  useEffect(() => {
    document.title = "Capim — " + labels[language].subtitle;
  }, [language]);

  const available = useMemo(() => {
    const shared = humanNotes.map(note => {
      const excerpt = (s: string) => s.replace(/^#+ .*$/gm, "").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_]/g,"").trim().split("\n")[0];
      const entry = (v: {title:string;capimCommentary:string}) => ({
        title:v.title, excerpt:excerpt(v.capimCommentary), content:v.capimCommentary
      });
      return { ...note, ...entry(note), ...noteSection(note.id),
        readTime: Math.ceil((note.andersonNote+" "+note.capimCommentary).split(/\s+/).length/220),
        translations:{fr: note.translations?.fr && entry(note.translations.fr),ptBR: note.translations?.ptBR && entry(note.translations.ptBR)} };
    });
    return postsInLanguage([...blogPosts,...shared],language);
  }, [language]);

  const filtered = useMemo(() => {
    const order = [...pictureIds, ...Object.keys(pilot)];
    const sorted = [...available].sort(
      (a, b) => b.date.localeCompare(a.date) || order.indexOf(a.id) - order.indexOf(b.id)
    );
    if (activeCategory === "all") return sorted;
    return sorted.filter(p => p.category === activeCategory && (!topic || p.topics?.includes(topic)));
  }, [activeCategory, available, topic]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: available.length };
    available.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, [available]);

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "oklch(0.97 0.012 80)" }}
    >
      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex flex-col w-72 shrink-0 border-r border-border sticky top-0 h-screen overflow-y-auto"
        style={{
          background: "oklch(0.95 0.018 78)",
          borderColor: "oklch(0.86 0.022 75)",
        }}
      >
        {/* Mascot + Title */}
        <div className="p-6 border-b" style={{ borderColor: "oklch(0.86 0.022 75)" }}>
          {/* Capybara mascot */}
          <div className="mb-4 flex justify-center">
            <img
              src={import.meta.env.BASE_URL + "art/mascot.webp"}
              alt=""
              className="w-28 h-28 object-cover rounded-full"
              style={{
                border: "3px solid oklch(0.86 0.022 75)",
                boxShadow: "0 2px 12px oklch(0.42 0.10 155 / 0.12)",
              }}
            />
          </div>

          <h1
            className="text-xl font-bold text-center"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              color: "oklch(0.20 0.025 60)",
              letterSpacing: "-0.02em",
            }}
          >
            Capim
          </h1>
          <p
            className="text-xs mt-2 text-center leading-relaxed"
            style={{
              color: "oklch(0.52 0.025 70)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            {labels[language].subtitle}
          </p>

          {/* Language switcher */}
          <div className="mt-3 flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 flex-1">
          <div
            className="text-xs uppercase tracking-widest mb-3"
            style={{
              color: "oklch(0.62 0.018 70)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {labels[language].browse}
          </div>
          <ul className="space-y-0.5">
            {filters.map((cat) => (
              <li key={cat}>
                <button
                  aria-pressed={cat === activeCategory} data-section={cat}
                  onClick={() => choose(cat)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-sm text-sm transition-all duration-200"
                  style={{
                    fontFamily: "'Source Serif 4', Georgia, serif",
                    background:
                      activeCategory === cat
                        ? "oklch(0.90 0.030 145)"
                        : "transparent",
                    color:
                      activeCategory === cat
                        ? "oklch(0.35 0.10 155)"
                        : "oklch(0.40 0.025 65)",
                    borderLeft:
                      activeCategory === cat
                        ? "2px solid oklch(0.42 0.10 155)"
                        : "2px solid transparent",
                    fontWeight: activeCategory === cat ? "500" : "400",
                  }}
                >
                  <span className="flex items-center gap-2 text-left">
                    {cat !== "all" && (
                      <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>
                        {categoryIcons[cat]}
                      </span>
                    )}
                    {labels[language].categories[cat]}
                  </span>
                  <span
                    className="text-xs"
                    style={{
                      color: "oklch(0.65 0.015 70)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {counts[cat] || 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar links */}
        <div className="px-4 pb-2 space-y-0.5">
          {[
            { href: "/notes", icon: "✧", label: labels[language].notes },
            { href: "/about", icon: "✦", label: labels[language].about },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 px-3 py-2.5 rounded-sm text-sm w-full transition-all duration-200"
              style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "oklch(0.40 0.025 65)",
                borderLeft: "2px solid transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "oklch(0.90 0.030 145)";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.35 0.10 155)";
                (e.currentTarget as HTMLElement).style.borderLeftColor = "oklch(0.42 0.10 155)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.40 0.025 65)";
                (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
              }}
            >
              <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div
          className="p-5 border-t"
          style={{ borderColor: "oklch(0.86 0.022 75)" }}
        >
          <p
            className="text-xs leading-relaxed"
            style={{
              color: "oklch(0.60 0.020 70)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            {labels[language].quote}
          </p>
        </div>
      </aside>

      {/* ── Main Content ────────────────────────────────────────────────────── */}
      <main className="flex-1 min-w-0">
        {/* Mobile header with navigation menu */}
        <MobileNav />

        {/* Mobile category pills */}
        <div
          className="lg:hidden flex flex-wrap gap-1.5 px-3 py-3 border-b"
          style={{ borderColor: "oklch(0.86 0.022 75)" }}
        >
          {filters.map((cat) => (
            <button
              key={cat}
              aria-pressed={cat === activeCategory} data-section={cat}
              onClick={() => choose(cat)}
              className="shrink-0 px-3 py-1.5 text-xs rounded-sm border transition-all duration-200"
              style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                background: activeCategory === cat ? "oklch(0.42 0.10 155)" : "transparent",
                color: activeCategory === cat ? "oklch(0.97 0.008 80)" : "oklch(0.45 0.025 65)",
                borderColor: activeCategory === cat ? "oklch(0.42 0.10 155)" : "oklch(0.86 0.022 75)",
              }}
            >
              {labels[language].categories[cat]}
            </button>
          ))}
        </div>

        {/* Section header */}
        <div
          className="px-6 py-5 border-b flex items-end justify-between"
          style={{ borderColor: "oklch(0.86 0.022 75)" }}
        >
          <div>
            <h2
              className="text-xl font-semibold"
              style={{
                fontFamily: "'Lora', Georgia, serif",
                color: "oklch(0.20 0.025 60)",
                letterSpacing: "-0.02em",
              }}
            >
              {labels[language].categories[activeCategory]}
            </h2>
            <p
              className="text-xs mt-0.5"
              style={{
                color: "oklch(0.60 0.020 70)",
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              {filtered.length} · {labels[language].order}
            </p>
          </div>
        </div>

        {activeCategory === "tech" && (
          <div className="flex flex-wrap gap-2 px-6 pt-5" role="group" aria-label={labels[language].categories.tech}>
            {[undefined, ...topics].map(key => (
              <button
                key={key ?? "all"}
                data-topic={key ?? "all"}
                aria-pressed={key === topic}
                onClick={() => choose("tech", key)}
                className="rounded-full border border-primary/30 px-3 py-1.5 text-sm text-primary hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {labels[language].topics[key ?? "all"]}
              </button>
            ))}
          </div>
        )}

        {/* Posts grid */}
        <div className="p-6">
          {activeCategory === "all" && <><Restored /><Link href="/notes" className="block rounded-lg bg-[#fff9ed] border border-[#d6b7a4] p-5 mb-4 text-[#813e27] hover:underline">
          <NoteSignature />
          <p className="mt-1 text-base">{({en:"Eight questions, from the roll of a die to the beginning of everything.",fr:"Huit questions, du lancer de dé au commencement de toutes choses.",ptBR:"Oito perguntas, de um lance de dados ao começo de tudo."})[language]}</p></Link><details className="mb-5 text-sm"><summary className="cursor-pointer text-primary">{({en:"Previous edition",fr:"Édition précédente",ptBR:"Edição anterior"})[language]} · 28.12.2026</summary><PictureGuide /></details><details className="mb-5 text-sm"><summary className="cursor-pointer text-primary">{({en:"Earlier edition",fr:"Autre édition",ptBR:"Outra edição"})[language]} · 25.12.2026</summary><PilotGuide /></details></>}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div
                className="text-4xl mb-4"
                style={{ color: "oklch(0.80 0.020 75)" }}
              >
                ❧
              </div>
              <p
                style={{
                  color: "oklch(0.55 0.020 70)",
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontStyle: "italic",
                }}
              >
                {labels[language].empty}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((post, i) => (
                <PostCard key={post.id} post={post} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
