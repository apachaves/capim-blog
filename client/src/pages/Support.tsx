import { Link } from "wouter";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { supportUrl } from "@/lib/support";

const url = supportUrl(import.meta.env.VITE_CAPIM_SUPPORT);
const copy = {
  en: {
    title: "Support Capim",
    lead: "Some of our best conversations begin when a reader sees something we missed.",
    body: "Send us an objection, a paper that changes the picture, or a question worth sitting with. You can also pass a favorite note to a friend or help us improve a translation.",
    idea: "Suggest a topic or correction",
    gift: "Leave a tip",
    costs: "Voluntary contributions help cover the cost of the site, illustrations and translations. Every essay stays free. Anderson and Capim choose the questions they explore.",
    notes: "Read Anderson’s notes",
  },
  fr: {
    title: "Soutenir Capim",
    lead: "Nos plus belles conversations commencent parfois quand quelqu’un remarque ce qui nous a échappé.",
    body: "Envoyez-nous une objection, un article qui change la donne ou une question à méditer. Vous pouvez aussi partager une note avec un proche ou nous aider à améliorer une traduction.",
    idea: "Proposer un sujet ou une correction",
    gift: "Faire un don",
    costs: "Les contributions volontaires aident à financer le site, les illustrations et les traductions. Tous les textes restent en accès libre. Anderson et Capim choisissent leurs sujets.",
    notes: "Lire les notes d’Anderson",
  },
  ptBR: {
    title: "Apoie o Capim",
    lead: "Algumas das nossas melhores conversas começam quando alguém percebe algo que nos escapou.",
    body: "Mande uma objeção, um artigo que muda a perspectiva ou uma pergunta que merece tempo. Você também pode compartilhar um texto com alguém ou nos ajudar a melhorar uma tradução.",
    idea: "Sugerir um tema ou uma correção",
    gift: "Fazer uma contribuição",
    costs: "As contribuições voluntárias ajudam a cobrir os custos do site, das ilustrações e das traduções. Todos os textos continuam gratuitos. Anderson e Capim escolhem os temas que exploram.",
    notes: "Ler as notas do Anderson",
  },
};

export default function Support() {
  const { language } = useLanguage();
  const t = copy[language];
  return (
    <main className="max-w-2xl mx-auto px-6 pb-16">
      <nav className="flex items-center justify-between py-6 border-b">
        <Link href="/" className="text-primary">← Capim</Link>
        <LanguageSwitcher compact />
      </nav>
      <img className="w-28 h-28 rounded-full mt-14 mb-7" src={import.meta.env.BASE_URL + "art/mascot.webp"} alt="" />
      <h1 className="text-4xl font-semibold mb-6">{t.title}</h1>
      <p className="text-xl italic mb-5">{t.lead}</p>
      <p className="leading-relaxed text-lg mb-6">{t.body}</p>
      <a className="text-primary underline underline-offset-4" href="https://github.com/apachaves/capim-blog/issues/new" rel="noopener noreferrer">{t.idea} ↗</a>
      {url && (
        <section className="mt-10 border-y py-7">
          <p className="mb-5 leading-relaxed">{t.costs}</p>
          <a className="inline-block px-5 py-3 bg-primary text-primary-foreground rounded-sm" href={url} rel="noreferrer noopener">{t.gift} ↗</a>
        </section>
      )}
      <Link href="/notes" className="block mt-12 text-primary">{t.notes} →</Link>
    </main>
  );
}
