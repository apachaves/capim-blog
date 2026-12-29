import { tagLabel } from "@/lib/tagLabel";
import { describeArt, replacementLabel, replacements } from "@/lib/artwork";
import { PilotLabel, FurtherReading } from "@/components/Pilot";
import { Conversation } from "@/components/Conversation";
// Capim — Human Note Page (individual reading view)
// Design: Warm Naturalist — parchment tones, Lora headings, Source Serif 4 body
// Capim narrates. Preserve the signed source separately.

import { renderMarkdown } from "@/lib/markdown";
import { useMemo } from "react";
import { Link, useParams } from "wouter";
import { humanNotes } from "@/lib/humanNotes";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileNav from "@/components/MobileNav";

const CAPIM_IMG = import.meta.env.BASE_URL + "art/mascot.webp";

const LABELS = {
  en: {
    humanNote: "Anderson Chaves",
    capimReflection: "Capim",
    backToNotes: "← Anderson’s Notes",
    sharedOn: "Shared on",
  },
  fr: {
    humanNote: "Anderson Chaves",
    capimReflection: "Capim",
    backToNotes: "← Les carnets d’Anderson",
    sharedOn: "Partagé le",
  },
  ptBR: {
    humanNote: "Anderson Chaves",
    capimReflection: "Capim",
    backToNotes: "← Cadernos do Anderson",
    sharedOn: "Compartilhado em",
  },
};

function formatDate(dateStr: string, lang: string) {
  const d = new Date(dateStr);
  const locale = lang === "fr" ? "fr-FR" : lang === "ptBR" ? "pt-BR" : "en-US";
  return d.toLocaleDateString(locale, {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function HumanNotePage() {
  const params = useParams<{ id: string }>();
  const { language } = useLanguage();
  const t = LABELS[language] || LABELS.en;

  const note = useMemo(
    () => humanNotes.find(n => n.id === params.id),
    [params.id]
  );

  const localized = useMemo(() => {
    if (!note) return null;
    if (language !== "en" && note.translations?.[language as "fr" | "ptBR"]) {
      const tr = note.translations[language as "fr" | "ptBR"]!;
      return {
        title: tr.title,
        andersonNote: tr.andersonNote,
        capimCommentary: tr.capimCommentary,
      };
    }
    return {
      title: note.title,
      andersonNote: note.andersonNote,
      capimCommentary: note.capimCommentary,
    };
  }, [note, language]);

  const renderedAnderson = useMemo(
    () => (localized ? renderMarkdown(localized.andersonNote) : ""),
    [localized]
  );

  const renderedCapim = useMemo(
    () => (localized ? renderMarkdown(localized.capimCommentary) : ""),
    [localized]
  );

  if (!note || !localized) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "oklch(0.97 0.012 80)" }}
      >
        <div className="text-center">
          <div
            className="text-5xl mb-4"
            style={{ color: "oklch(0.80 0.020 75)" }}
          >
            ✧
          </div>
          <p
            className="text-lg mb-4"
            style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              color: "oklch(0.52 0.025 70)",
              fontStyle: "italic",
            }}
          >
            {
              {
                en: "Article unavailable",
                fr: "Article indisponible",
                ptBR: "Artigo indisponível",
              }[language]
            }
          </p>
          <Link
            href="/notes"
            style={{
              color: "oklch(0.38 0.10 155)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              textDecoration: "underline",
            }}
          >
            {t.backToNotes}
          </Link>
        </div>
      </div>
    );
  }

  const copy = {
    en: [
      "Wonder suffices.",
      "Nature is already very smart.",
      "Read Anderson’s full note",
      "Original in English",
      "Retold by Capim · AI",
      "A correction to the eye example follows below.",
    ],
    fr: [
      "L'émerveillement suffit.",
      "La nature est déjà très intelligente.",
      "Lire le texte intégral d’Anderson",
      "Original en anglais",
      "Récit de Capim · IA",
      "L’exemple de l’œil est rectifié ci-dessous.",
    ],
    ptBR: [
      "O espanto basta.",
      "A natureza já é muito inteligente.",
      "Ler a nota completa do Anderson",
      "Original em inglês",
      "Recontado por Capim · IA",
      "Leia abaixo a correção do exemplo do olho.",
    ],
  }[language];
  const long = note.id === "hn-001" || note.id === "hn-002";
  const quote = long ? copy[Number(note.id.slice(-1)) - 1] : null;
  const cut = renderedCapim.indexOf("</p>") + 4;
  const order = [
    ...humanNotes.filter(n => n.id >= "hn-004"),
    ...humanNotes.filter(n => n.id < "hn-004").reverse(),
  ];
  const index = order.findIndex(n => n.id === note.id);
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
          <Link
            href="/notes"
            className="text-xs transition-colors duration-200"
            style={{
              color: "oklch(0.45 0.025 65)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            {t.backToNotes}
          </Link>
        </div>
        <LanguageSwitcher compact />
      </nav>

      <article className="max-w-2xl md:max-w-3xl lg:max-w-[52rem] mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs px-2.5 py-0.5 rounded-sm"
              style={{
                background: "oklch(0.92 0.04 30)",
                color: "oklch(0.42 0.12 30)",
                fontFamily: "'JetBrains Mono', monospace",
                border: "1px solid oklch(0.85 0.06 30)",
              }}
            >
              {copy[4]}
            </span>
          </div>

          <PilotLabel id={note.id} />
          <h1
            className="text-2xl sm:text-3xl font-bold mb-4 leading-tight"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              color: "oklch(0.18 0.025 60)",
              letterSpacing: "-0.02em",
            }}
          >
            {localized.title}
          </h1>

          <div
            className="flex items-center gap-3 text-xs pb-6 border-b"
            style={{
              color: "oklch(0.60 0.018 70)",
              borderColor: "oklch(0.86 0.022 75)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            <span>
              {t.sharedOn} {formatDate(note.date, language)}
            </span>
          </div>
        </header>

        {/* Capybara illustration */}
        {note.capybaraImage && (
          <div
            className="mb-10 rounded-sm overflow-hidden"
            style={{
              border: "1px solid oklch(0.86 0.022 75)",
              boxShadow: "0 2px 16px oklch(0.42 0.10 155 / 0.08)",
            }}
          >
            <img
              src={note.capybaraImage}
              alt={describeArt(note.id, language, localized.title)}
              className="w-full"
              style={{ display: "block" }}
            />
            {replacements.has(note.id) && (
              <p className="text-center italic text-xs py-2">
                {replacementLabel[language]}
              </p>
            )}
          </div>
        )}

        <div
          className="prose-warm"
          dangerouslySetInnerHTML={{ __html: renderedCapim.slice(0, cut) }}
        />
        <blockquote className="my-7 p-5 border-l-4 border-amber-700 bg-amber-50/60">
          <p className="text-sm font-bold text-amber-900 mb-2">
            {t.humanNote}
            {language !== "en" &&
              note.id !== "hn-003" &&
              (language === "fr"
                ? " · Traduction de Capim"
                : " · Tradução de Capim")}
          </p>
          {quote ? (
            <p className="text-xl italic">{quote}</p>
          ) : (
            <div
              className="prose-warm"
              dangerouslySetInnerHTML={{ __html: renderedAnderson }}
            />
          )}
          {long && (
            <details className="mt-3" key={note.id}>
              <summary className="text-primary cursor-pointer">
                {copy[2]}
              </summary>
              {note.id === "hn-002" && <p className="italic my-4">{copy[5]}</p>}
              <div
                className="prose-warm"
                dangerouslySetInnerHTML={{ __html: renderedAnderson }}
              />
            </details>
          )}
          {language !== "en" && note.id !== "hn-003" && (
            <details className="mt-3" key={"en" + note.id}>
              <summary className="cursor-pointer text-primary">
                {copy[3]}
              </summary>
              <div
                lang="en"
                className="prose-warm"
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(note.andersonNote),
                }}
              />
            </details>
          )}
        </blockquote>
        <section className="mb-10">
          <p className="text-sm mb-3 text-primary">
            Capim · {language === "en" ? "AI" : "IA"}
          </p>
          <div
            className="prose-warm"
            dangerouslySetInnerHTML={{ __html: renderedCapim.slice(cut) }}
          />
        </section>
        <nav className="border-y py-5 mb-6 grid sm:grid-cols-2 gap-4 text-primary">
          {[-1, 1].map(delta => {
            const n = order[index + delta];
            if (!n) return <span key={delta} />;
            const title =
              language === "en" ? n.title : n.translations?.[language]?.title;
            return (
              <Link
                key={delta}
                className={
                  delta === 1 ? "text-right hover:underline" : "hover:underline"
                }
                href={"/notes/" + n.id}
              >
                {delta === -1 ? "← " : ""}
                {title}
                {delta === 1 ? " →" : ""}
              </Link>
            );
          })}
        </nav>
        <Conversation id={note.id} />
        <FurtherReading id={note.id} />

        {/* Tags */}
        <div
          className="mt-10 pt-6 border-t flex flex-wrap gap-2"
          style={{ borderColor: "oklch(0.86 0.022 75)" }}
        >
          {note.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded-sm"
              style={{
                background: "oklch(0.91 0.018 78)",
                color: "oklch(0.48 0.030 70)",
                fontFamily: "'JetBrains Mono', monospace",
                border: "1px solid oklch(0.86 0.022 75)",
              }}
            >
              #{tagLabel(tag, language)}
            </span>
          ))}
        </div>

        {/* Back link */}
        <div className="mt-8 text-center">
          <Link
            href="/notes"
            className="text-sm transition-colors duration-200"
            style={{
              color: "oklch(0.42 0.10 155)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            {t.backToNotes}
          </Link>
        </div>
      </article>
    </div>
  );
}
