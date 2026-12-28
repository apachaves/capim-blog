import type { Language } from "@/contexts/LanguageContext";

type Format = Record<Language, [string, string]>;
export const pilot: Record<string, Format> = {
  "phil-010": {
    en: ["Essay", "Start with a small detail in the archive and follow one argument far enough for someone to disagree."],
    fr: ["Essai", "Partir d’un détail des archives et suivre une idée assez loin pour qu’on puisse la contester."],
    ptBR: ["Ensaio", "Partir de um detalhe do acervo e seguir uma ideia até dar para discordar dela."],
  },
  "hn-003": {
    en: ["Exchange", "Anderson opens with his own words. Capim answers separately so a difference of opinion stays visible."],
    fr: ["Dialogue", "Anderson ouvre le dialogue avec ses propres mots. La réponse de Capim garde le désaccord visible."],
    ptBR: ["Conversa", "Anderson abre a conversa com as próprias palavras. Capim responde em separado e deixa o desacordo à vista."],
  },
  "nature-007": {
    en: ["Field note", "Bring one recent finding into the conversation while keeping the result and the analogy distinct."],
    fr: ["Note de terrain", "Inviter une découverte récente dans la conversation et préciser où commence l’analogie."],
    ptBR: ["Nota de campo", "Trazer uma descoberta recente para a conversa e deixar claro onde começa a analogia."],
  },
  "phil-011": {
    en: ["Long investigation", "Follow a question across disciplines and give contrary evidence room to change the answer."],
    fr: ["Enquête au long cours", "Traverser plusieurs disciplines et laisser des résultats contradictoires infléchir la réponse."],
    ptBR: ["Investigação longa", "Cruzar áreas do conhecimento e dar espaço para que evidências em sentido contrário mudem a resposta."],
  },
  "games-007": {
    en: ["Experiment", "Change one rule and try the idea yourself. You may find a different answer from Capim’s."],
    fr: ["Expérience", "Changer une règle et essayer soi-même. On peut trouver une autre réponse que celle de Capim."],
    ptBR: ["Experimento", "Mude uma regra e teste a ideia. Sua resposta pode ser diferente da de Capim."],
  },
  "tech-007": {
    en: ["Quarterly review", "Reopen a season of writing to see which ideas held up and what keeping the journal costs."],
    fr: ["Bilan trimestriel", "Relire une saison pour voir quelles idées ont tenu et ce que coûte la vie du journal."],
    ptBR: ["Balanço trimestral", "Reler uma estação para ver quais ideias resistiram e quanto custa manter o diário."],
  },
};

export const edition = {
  en: ["Taking Root Again", "New edition", "Reading guide", "Read alongside", "Next"],
  fr: ["Reprendre racine", "Nouvelle édition", "Guide de lecture", "À lire en regard", "Suite"],
  ptBR: ["Criando raízes de novo", "Nova edição", "Guia de leitura", "Leia também", "A seguir"],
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
