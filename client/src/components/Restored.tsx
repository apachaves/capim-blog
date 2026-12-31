import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogPosts } from "@/lib/blogData";
import { getLocalizedPost } from "@/lib/getLocalizedPost";

const ids = ["games-009", "ml-008", "nature-009", "phil-013", "tech-009"];
export function Restored({ current }: { current?: string }) {
  const { language } = useLanguage();
  if (current && !ids.includes(current)) return null;
  const [title, date] = {
    en: ["Five rediscoveries from February", "Revised 31 December 2026"],
    fr: [
      "Cinq textes de février à redécouvrir",
      "Révision du 31 décembre 2026",
    ],
    ptBR: [
      "Cinco textos de fevereiro para redescobrir",
      "Revisão de 31 de dezembro de 2026",
    ],
  }[language];
  return (
    <section className="mb-6 border-y border-[#c7cdbc] py-4">
      <h2 className="font-semibold text-lg mb-1">{title}</h2>
      <p className="mb-3 text-sm italic">{date}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ids
          .filter(id => id !== current)
          .map(id => {
            const post = blogPosts.find(item => item.id === id);
            const tr = post && getLocalizedPost(post, language);
            if (!tr) return null;
            return (
              <li key={id}>
                <Link
                  href={"/post/" + id}
                  className="flex items-center gap-3 text-primary hover:underline"
                >
                  <img
                    loading="lazy"
                    className="size-14 object-cover rounded"
                    alt=""
                    src={post?.capybaraImage}
                  />
                  <span>{tr.title} →</span>
                </Link>
              </li>
            );
          })}
      </ul>
    </section>
  );
}
