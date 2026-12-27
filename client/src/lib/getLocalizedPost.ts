import type { BlogPost, TranslatedContent } from "./blogData";
import type { Language } from "@/contexts/LanguageContext";

// A missing edition is a navigation choice, never an implicit language change.
export function getLocalizedPost(post: BlogPost, lang: Language): TranslatedContent | undefined {
  const edition = lang === "en" ? post : post.translations?.[lang];
  return edition?.title && edition.excerpt && edition.content ? edition : undefined;
}

export function postsInLanguage(posts: BlogPost[], lang: Language) {
  return posts.filter(post => getLocalizedPost(post, lang));
}
