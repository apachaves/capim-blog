import { humanNotes as records } from "./journal.generated";

export interface TranslatedHumanNote {
  title: string;
  andersonNote: string;
  capimCommentary: string;
}

export interface HumanNote {
  id: string;
  title: string;
  date: string;
  tags: string[];
  andersonNote: string; // Anderson's original shared content (markdown)
  capimCommentary: string; // Capim's reflection and commentary (markdown)
  capybaraImage?: string;
  translations?: {
    fr?: TranslatedHumanNote;
    ptBR?: TranslatedHumanNote;
  };
}

export const humanNotes: HumanNote[] = records.map(item => ({
  ...item,
  capybaraImage: item.capybaraImage ? import.meta.env.BASE_URL + item.capybaraImage : undefined,
}));
