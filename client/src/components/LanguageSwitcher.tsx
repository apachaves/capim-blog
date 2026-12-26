// Capim — Language Switcher
// Design: Warm Naturalist — small pill buttons, forest green active state

import { Link, useLocation } from "wouter";
import { Heart } from "lucide-react";
import { labels } from "@/lib/labels";
import {
  useLanguage,
  LANGUAGE_FLAGS,
  LANGUAGE_LABELS,
  type Language,
} from "@/contexts/LanguageContext";

const LANGUAGES: Language[] = ["en", "fr", "ptBR"];

export default function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, setLanguage } = useLanguage();

  const [path] = useLocation();
  const support = labels[language].support;
  const selector = { en: "Language", fr: "Langue", ptBR: "Idioma" }[language];
  return (
    <div className="flex items-center gap-1 shrink-0">
      <div
        className="flex items-center gap-1"
        role="group"
        aria-label={selector}
      >
        {LANGUAGES.map(lang => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            title={LANGUAGE_LABELS[lang]}
            aria-pressed={language === lang}
            className="min-h-8 px-2 py-1 rounded-sm text-xs transition-all duration-200"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: compact ? "0.6rem" : "0.68rem",
              letterSpacing: "0.04em",
              background:
                language === lang ? "oklch(0.42 0.10 155)" : "transparent",
              color:
                language === lang
                  ? "oklch(0.97 0.008 80)"
                  : "oklch(0.55 0.025 70)",
              border:
                language === lang
                  ? "1px solid oklch(0.42 0.10 155)"
                  : "1px solid oklch(0.86 0.022 75)",
              fontWeight: language === lang ? 600 : 400,
            }}
          >
            {LANGUAGE_FLAGS[lang]}
          </button>
        ))}
      </div>
      {path.replace(/\/$/, "") !== "/support" && (
        <Link
          href="/support"
          title={support}
          aria-label={support}
          className="group inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg gap-1.5 text-[#98412f] hover:bg-[#f4dfd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#994632] transition-colors"
        >
          <Heart
            size={20}
            strokeWidth={1.8}
            aria-hidden="true"
            className="fill-[#f3c7b5] group-hover:fill-current group-focus-visible:fill-current transition-colors"
          />
          {!compact && <span className="text-sm font-semibold">{support}</span>}
        </Link>
      )}
    </div>
  );
}
