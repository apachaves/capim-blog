import type { Language } from "@/contexts/LanguageContext";

const descriptions: Record<string, Record<Language, string>> = {
  "games-002": {
    "en": "Capim arranges hexagonal islands beside a winding river.",
    "fr": "Capim assemble des îles hexagonales près d’un fleuve sinueux.",
    "ptBR": "Capim arruma ilhas hexagonais à beira de um rio sinuoso."
  },
  "hn-002": {
    "en": "Capim watches frogspawn and tadpoles beside a branching wetland.",
    "fr": "Capim observe des œufs et des têtards au bord du marais.",
    "ptBR": "Capim observa ovas e girinos à beira de um brejo."
  },
  "ml-002": {
    "en": "A beam of moonlight meets a prism in a forest full of fireflies.",
    "fr": "Un rayon de lune traverse un prisme dans une forêt de lucioles.",
    "ptBR": "Um raio de luar atravessa um prisma numa mata cheia de vaga-lumes."
  },
  "nature-002": {
    "en": "Beside Capim, one plant grows feathery leaves underwater and broad leaves at the surface.",
    "fr": "Près de Capim, une plante porte des feuilles fines sous l’eau et larges à la surface.",
    "ptBR": "Ao lado de Capim, uma planta tem folhas finas debaixo d’água e largas na superfície."
  },
  "phil-004": {
    "en": "In a brass mirror, vines and gears trace Capim’s profile.",
    "fr": "Dans un miroir de laiton, lianes et engrenages dessinent le profil de Capim.",
    "ptBR": "No espelho de latão, cipós e engrenagens desenham o perfil de Capim."
  },
  "tech-002": {
    "en": "Capim reads an open book where two rivers meet at a tree.",
    "fr": "Capim lit un livre où deux rivières se rejoignent au pied d’un arbre.",
    "ptBR": "Capim lê um livro onde dois rios se encontram ao pé de uma árvore."
  },
  "hn-003": {
    "en": "Capim leaves a place on the doorstep beneath the Milky Way.",
    "fr": "Sous la Voie lactée, Capim laisse une place sur le seuil.",
    "ptBR": "Sob a Via Láctea, Capim deixa um lugar livre no batente."
  },
  "nature-007": {
    "en": "Capim watches an ant on a pale sphere between two groups of eucalyptus trees.",
    "fr": "Capim regarde une fourmi sur une sphère claire entre deux groupes d’eucalyptus.",
    "ptBR": "Capim vê uma formiga numa esfera clara entre dois grupos de eucaliptos."
  },
  "games-007": {
    "en": "A wooden boat, two blue counters and two versions of an island on a game board.",
    "fr": "Un bateau en bois, deux jetons bleus et deux versions d’une île sur un plateau de jeu.",
    "ptBR": "Um barco de madeira, duas fichas azuis e duas versões de uma ilha no tabuleiro."
  },
  "phil-011": {
    "en": "A piping plover stands beside three speckled eggs and wire mesh. Capim watches from a dune.",
    "fr": "Un pluvier siffleur près de trois œufs mouchetés et d’un grillage. Capim observe depuis une dune.",
    "ptBR": "Uma batuíra-melodiosa junto a três ovos pintados e uma tela. Capim observa da duna."
  },
  "tech-007": {
    "en": "A terracotta jar overflows onto a tuft of grass in the rain.",
    "fr": "Sous la pluie, une jarre de terre cuite déborde sur une touffe d’herbe.",
    "ptBR": "Na chuva, a água de um pote de barro transborda sobre um tufo de capim."
  },
  "phil-010": {
    "en": "Capim sits among stones marked with lambda while blue and green ribbons wind by.",
    "fr": "Capim médite parmi des pierres gravées de la lettre lambda, entre des rubans bleus et verts.",
    "ptBR": "Capim medita entre pedras marcadas com a letra lambda e fitas azuis e verdes."
  }
};

export function describeArt(id: string, language: Language, fallback: string) {
  return descriptions[id]?.[language] ?? fallback;
}

export const replacements = new Set(["games-002", "hn-002", "ml-002", "nature-002", "phil-004", "tech-002"]);
export const replacementLabel = {
  en: "New illustration for the restored edition · AI",
  fr: "Nouvelle illustration pour l’édition restaurée · IA",
  ptBR: "Ilustração nova para a edição restaurada · IA",
};
