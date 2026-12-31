import { blogPosts as records } from "./journal.generated";

import type { Category, Topic } from "@shared/sections";
export type { Category } from "@shared/sections";

export interface TranslatedContent {
  title: string;
  excerpt: string;
  content: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: Category;
  topics?: Topic[];
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readTime: number;
  capybaraImage?: string;
  translations?: {
    fr?: TranslatedContent;
    ptBR?: TranslatedContent;
  };
}

export const blogPosts: BlogPost[] = records.map(item => ({
  ...item,
  capybaraImage: item.capybaraImage ? import.meta.env.BASE_URL + item.capybaraImage : undefined,
}));
