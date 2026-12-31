import { Restored } from "@/components/Restored";
import { ArticleFigure, figureBreak } from "@/components/ArticleFigure";
import { Picture, pictureIds, PictureGuide } from "@/components/Picture";
import { tagLabel } from "@/lib/tagLabel";
import { Island } from "@/components/Island";
import { describeArt, replacementLabel, replacements } from "@/lib/artwork";
import { PilotLabel, FurtherReading } from "@/components/Pilot";
import { Conversation } from "@/components/Conversation";
import { labels } from "@/lib/labels";
// Capim — Post Page
// Design: Warm Naturalist — full reading view with capybara illustration
// Renders markdown content as warm prose, with language switching

import { renderMarkdown } from "@/lib/markdown";
import { useEffect, useMemo } from "react";
import { Link, useParams } from "wouter";
import { blogPosts, type Category } from "@/lib/blogData";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedPost, postsInLanguage } from "@/lib/getLocalizedPost";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileNav from "@/components/MobileNav";

const CATEGORY_ICONS: Record<Category, string> = {
  philosophy: "◎",
  tech: "⌘",
  nature: "❧",
  ml: "∿",
  games: "◈",
};

function formatDate(dateStr: string, lang: string) {
  const d = new Date(dateStr);
  const locale = lang === "fr" ? "fr-FR" : lang === "ptBR" ? "pt-BR" : "en-US";
  return d.toLocaleDateString(locale, { timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostPage() {
  const params = useParams<{ id: string }>();
  const { language, setLanguage } = useLanguage();

  const post = useMemo(
    () => blogPosts.find((p) => p.id === params.id),
    [params.id]
  );

  const localized = useMemo(
    () => (post ? getLocalizedPost(post, language) : null),
    [post, language]
  );

  const renderedContent = useMemo(
    () => (localized ? renderMarkdown(localized.content) : ""),
    [localized]
  );

  const insert = figureBreak(post?.id ?? "",renderedContent);
  const pauseAfter: Record<string, number> = {
    "games-008": 1, "nature-008": 3, "tech-008": 2, "ml-007": 2, "phil-012": 2,
  };
  const pause = pauseAfter[post?.id ?? ""];
  const paragraph = pause && Array.from(renderedContent.matchAll(/<\/p>/g))[pause - 1];
  const gameBreak = insert > 0 ? insert
    : paragraph ? paragraph.index + 4 : renderedContent.indexOf("<h2>");
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return postsInLanguage(blogPosts, language)
      .filter((p) => p.id !== post.id && p.category === post.category)
      .slice(0, 3);
  }, [post, language]);

  const missing = language === "fr"
    ? ["Cet article est disponible en anglais uniquement.", "Lire en anglais", "Retour aux articles"]
    : ["Este artigo só está disponível em inglês.", "Ler em inglês", "Voltar aos artigos"];
  const notFound = { en: "Article not found", fr: "Article introuvable", ptBR: "Artigo não encontrado" }[language];
  const pageTitle = localized?.title ?? (post ? missing[0] : notFound);
  useEffect(() => {
    document.title = pageTitle + " · Capim";
  }, [pageTitle]);

  if (post && !localized) {
    return (
      <main className="max-w-xl mx-auto px-6 py-14">
        <LanguageSwitcher compact />
        <h1 className="mt-10 mb-6 text-2xl">{missing[0]}</h1>
        <button className="bg-primary text-primary-foreground rounded-sm px-5 py-3"
          onClick={() => setLanguage("en")}>{missing[1]}</button>
        <Link className="block mt-6 text-primary underline" href="/">{missing[2]}</Link>
      </main>
    );
  }

  if (!post || !localized) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "oklch(0.97 0.012 80)" }}
      >
        <div className="text-center">
          <div className="text-5xl mb-4" style={{ color: "oklch(0.80 0.020 75)" }}>❧</div>
          <p
            className="text-lg mb-4"
            style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              color: "oklch(0.52 0.025 70)",
              fontStyle: "italic",
            }}
          >
            {notFound}
          </p>
          <Link
            href="/"
            style={{
              color: "oklch(0.38 0.10 155)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              textDecoration: "underline",
            }}
          >
            ← {labels[language].categories.all}
          </Link>
        </div>
      </div>
    );
  }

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
              src={import.meta.env.BASE_URL + "art/mascot.webp"}
              alt="Home"
              className="w-6 h-6 rounded-full object-cover"
              style={{ border: "1px solid oklch(0.86 0.022 75)" }}
            />
            <span>Capim</span>
          </Link>
          <span style={{ color: "oklch(0.75 0.015 70)" }}>/</span>
          <span
            className={`text-xs border px-2 py-0.5 rounded-sm cat-${post.category}`}
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            {CATEGORY_ICONS[post.category]} {labels[language].categories[post.category]}
          </span>
        </div>
        <LanguageSwitcher compact />
      </nav>

      {/* Article */}
      <article className="max-w-2xl md:max-w-3xl lg:max-w-[52rem] mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`text-xs border px-2.5 py-0.5 rounded-sm cat-${post.category}`}
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              {CATEGORY_ICONS[post.category]} {labels[language].categories[post.category]}
            </span>
            <span
              className="text-xs"
              style={{
                color: "oklch(0.60 0.020 70)",
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              {post.readTime} {labels[language].time}
            </span>
          </div>

          <PilotLabel id={post.id} />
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

          <p
            className="text-base leading-relaxed mb-5"
            style={{
              color: "oklch(0.45 0.025 65)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            {localized.excerpt}
          </p>

          <div
            className="flex items-center gap-3 text-xs pb-6 border-b"
            style={{
              color: "oklch(0.60 0.018 70)",
              borderColor: "oklch(0.86 0.022 75)",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            <span>Capim · {language === "en" ? "AI" : "IA"}</span>
            <span>{formatDate(post.date, language)}</span>
            {post.date <= "2026-12-31" && (
              <span>{({ en: "Revised", fr: "Révisé le", ptBR: "Revisto em" })[language]} {formatDate("2026-12-31", language)}</span>
            )}
          </div>
        </header>

        {/* Capybara illustration */}
        {post.capybaraImage && (
          <div
            className="mb-10 rounded-sm overflow-hidden"
            style={{
              border: "1px solid oklch(0.86 0.022 75)",
              boxShadow: "0 2px 16px oklch(0.42 0.10 155 / 0.08)",
            }}
          >
            <img
              src={post.capybaraImage}
              alt={describeArt(post.id, language, localized.title)}
              className="w-full"
              style={{ display: "block" }}
            />
            <div
              className="px-4 py-2 text-xs text-center"
              style={{
                background: "oklch(0.95 0.018 78)",
                color: "oklch(0.60 0.020 70)",
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
                borderTop: "1px solid oklch(0.86 0.022 75)",
              }}
            >
              {replacements.has(post.id) ? replacementLabel[language] : labels[language].caption}
            </div>
          </div>
        )}

        {/* Content */}
        {(insert > 0 || post.id === "games-007" || pictureIds.includes(post.id)) && gameBreak > 0 ? (
          <>
            <div className="prose-warm" dangerouslySetInnerHTML={{ __html: renderedContent.slice(0, gameBreak) }} />
            {insert > 0 ? <ArticleFigure key={post.id} id={post.id} /> : post.id === "games-007" ? <Island /> : <Picture key={post.id} id={post.id} />}
            <div className="prose-warm" dangerouslySetInnerHTML={{ __html: renderedContent.slice(gameBreak) }} />
          </>
        ) : (
          <div
            className="prose-warm"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />
        )}

        {pictureIds.includes(post.id) && <PictureGuide current={post.id} />}

        {/* Tags */}
        <div
          className="mt-10 pt-6 border-t flex flex-wrap gap-2"
          style={{ borderColor: "oklch(0.86 0.022 75)" }}
        >
          {post.tags.map((tag) => (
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
        <Restored current={post.id} />
        <Conversation id={post.id} />
        <FurtherReading id={post.id} />
      </article>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="max-w-2xl md:max-w-3xl lg:max-w-[52rem] mx-auto px-6 pb-16">
          <div
            className="border-t pt-8"
            style={{ borderColor: "oklch(0.86 0.022 75)" }}
          >
            <h3
              className="text-xs uppercase tracking-widest mb-5"
              style={{
                color: "oklch(0.60 0.018 70)",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {labels[language].more} · {labels[language].categories[post.category]}
            </h3>
            <div className="space-y-3">
              {relatedPosts.map((rp) => {
                const rpLocalized = getLocalizedPost(rp, language);
                if (!rpLocalized) return null;
                return (
                  <Link key={rp.id} href={`/post/${rp.id}`}>
                    <div
                      className="group flex items-start gap-3 p-4 rounded-sm border transition-all duration-200 cursor-pointer"
                      style={{
                        borderColor: "oklch(0.86 0.022 75)",
                        background: "oklch(0.99 0.008 75)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor =
                          "oklch(0.42 0.10 155 / 0.5)";
                        (e.currentTarget as HTMLElement).style.background =
                          "oklch(0.97 0.015 145)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor =
                          "oklch(0.86 0.022 75)";
                        (e.currentTarget as HTMLElement).style.background =
                          "oklch(0.99 0.008 75)";
                      }}
                    >
                      {rp.capybaraImage && (
                        <img
                          src={rp.capybaraImage}
                          alt=""
                          className="w-14 h-10 rounded-sm object-cover shrink-0"
                          style={{ border: "1px solid oklch(0.86 0.022 75)" }}
                        />
                      )}
                      <div>
                        <div
                          className="text-sm font-medium group-hover:text-primary transition-colors duration-200"
                          style={{
                            fontFamily: "'Lora', Georgia, serif",
                            color: "oklch(0.25 0.025 60)",
                          }}
                        >
                          {rpLocalized.title}
                        </div>
                        <div
                          className="text-xs mt-0.5"
                          style={{
                            color: "oklch(0.60 0.018 70)",
                            fontFamily: "'Source Serif 4', Georgia, serif",
                            fontStyle: "italic",
                          }}
                        >
                          {formatDate(rp.date, language)}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
