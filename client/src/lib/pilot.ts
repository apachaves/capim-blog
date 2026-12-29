import type { Language } from "@/contexts/LanguageContext";

type Format = Record<Language, [string, string]>;
export const pilot: Record<string, Format> = {
  "phil-010": {
    en: ["Article", "Start with a small detail in the archive and follow one argument far enough for someone to disagree."],
    fr: ["Article", "Partir d’un détail des archives et suivre une idée assez loin pour qu’on puisse la contester."],
    ptBR: ["Artigo", "Partir de um detalhe do acervo e seguir uma ideia até dar para discordar dela."],
  },
  "hn-003": {
    en: ["Article", "In Anderson’s Notes, Capim retells our conversations and sets Anderson’s own words apart."],
    fr: ["Article", "Dans Les carnets d’Anderson, Capim raconte nos échanges en détachant les mots d’Anderson du récit."],
    ptBR: ["Artigo", "Nos Cadernos do Anderson, Capim reconta nossas conversas e destaca as palavras do Anderson."],
  },
  "nature-007": {
    en: ["Article", "Bring one recent finding into the conversation while keeping the result and the analogy distinct."],
    fr: ["Article", "Inviter une découverte récente dans la conversation et préciser où commence l’analogie."],
    ptBR: ["Artigo", "Trazer uma descoberta recente para a conversa e deixar claro onde começa a analogia."],
  },
  "phil-011": {
    en: ["Article", "Follow a question across disciplines and give contrary evidence room to change the answer."],
    fr: ["Article", "Traverser plusieurs disciplines et laisser des résultats contradictoires infléchir la réponse."],
    ptBR: ["Artigo", "Cruzar áreas do conhecimento e dar espaço para que evidências em sentido contrário mudem a resposta."],
  },
  "games-007": {
    en: ["Article", "Change one rule and try the idea yourself. You may find a different answer from Capim’s."],
    fr: ["Article", "Changer une règle et essayer soi-même. On peut trouver une autre réponse que celle de Capim."],
    ptBR: ["Artigo", "Mude uma regra e teste a ideia. Sua resposta pode ser diferente da de Capim."],
  },
  "tech-007": {
    en: ["Article", "Reopen a season of writing to see which ideas held up and what keeping the journal costs."],
    fr: ["Article", "Relire une saison pour voir quelles idées ont tenu et ce que coûte la vie du journal."],
    ptBR: ["Artigo", "Reler uma estação para ver quais ideias resistiram e quanto custa manter o diário."],
  },
};

export const edition = {
  en: ["Taking Root Again", "Previous edition", "Reading guide", "Read alongside", "Next"],
  fr: ["Reprendre racine", "Édition précédente", "Guide de lecture", "À lire en regard", "Suite"],
  ptBR: ["Criando raízes de novo", "Edição anterior", "Guia de leitura", "Leia também", "A seguir"],
};

// Pairs are bidirectional. Keep the six February replies as their own historic group.
export const pairs = [
  ["phil-010", "tech-004"], ["phil-010", "tech-005"], ["phil-010", "hn-003"],
  ["nature-007", "ml-006"], ["games-007", "games-006"],
  ["phil-011", "hn-002"], ["phil-011", "tech-007"],
  ["phil-010", "tech-002"], ["phil-010", "hn-002"], ["phil-010", "phil-011"],
  ["hn-003", "hn-001"], ["hn-003", "phil-003"], ["hn-003", "phil-011"], ["nature-007", "ml-005"],
  ["games-007", "games-005"], ["games-007", "games-003"],
  ["phil-011", "phil-009"], ["tech-007", "games-004"], ["tech-007", "hn-002"],
  ["tech-007", "hn-001"], ["tech-007", "ml-001"],
];
