import type { Language } from "@/contexts/LanguageContext";

const descriptions: Record<string, Record<Language, string>> = {
  "hn-004": {"en": "Capim lifts a clay cup to reveal a die.", "fr": "Capim soulève un gobelet en terre et découvre un dé.", "ptBR": "Capim levanta um copo de barro e revela um dado."},
  "hn-005": {"en": "Capim chats with fellow delegates beneath a snake banner.", "fr": "Capim discute avec des congressistes sous une bannière ornée d’un serpent.", "ptBR": "Capim conversa com participantes de um congresso sob uma faixa com uma cobra."},
  "hn-006": {"en": "A glass cube encloses a tiny tree.", "fr": "Un cube de verre abrite un arbre miniature.", "ptBR": "Um cubo de vidro abriga uma árvore em miniatura."},
  "hn-007": {"en": "In the attic, Capim holds a blank label beside a glowing spiral.", "fr": "Au grenier, Capim tient une étiquette vierge près d’une spirale lumineuse.", "ptBR": "No sótão, Capim segura uma etiqueta em branco junto a uma espiral luminosa."},
  "hn-008": {"en": "Capim compares a pear with a mosaic of the same fruit.", "fr": "Capim compare une poire à une mosaïque représentant le même fruit.", "ptBR": "Capim compara uma pera com um mosaico da mesma fruta."},
  "hn-009": {"en": "Capim winds a chess clock.", "fr": "Capim remonte une pendule d’échecs.", "ptBR": "Capim dá corda num relógio de xadrez."},
  "hn-010": {"en": "Capim, a green book and a library ladder.", "fr": "Capim, un livre vert et une échelle de bibliothèque.", "ptBR": "Capim, um livro verde e uma escada de biblioteca."},
  "hn-011": {"en": "Capim watches two moons over the sea.", "fr": "Capim contemple deux lunes au-dessus de la mer.", "ptBR": "Capim observa duas luas sobre o mar."},
  "games-008": {
    en: "Capim follows a trail of footprints to a white rook in a garden.",
    fr: "Capim suit des traces de pas jusqu’à une tour blanche dans un jardin.",
    ptBR: "Capim segue pegadas até uma torre branca num jardim.",
  },
  "tech-008": {
    en: "Capim waits under a yellow umbrella as a train pulls into the station.",
    fr: "Sous un parapluie jaune, Capim regarde un train entrer en gare.",
    ptBR: "Sob um guarda-chuva amarelo, Capim vê um trem chegar à estação.",
  },
  "nature-008": {
    en: "Capim examines two flatworms in a dish with a magnifying glass.",
    fr: "Capim observe à la loupe deux vers plats dans une boîte de Pétri.",
    ptBR: "Capim examina com uma lupa dois vermes achatados numa placa de Petri.",
  },
  "ml-007": {
    en: "Capim holds up a chess knight for a mechanical owl.",
    fr: "Capim montre un cavalier à une chouette mécanique.",
    ptBR: "Capim mostra uma peça de xadrez, um cavalo, a uma coruja mecânica.",
  },
  "phil-012": {
    en: "By lamplight, Capim holds an envelope sealed with red wax.",
    fr: "À la lueur d’une lampe, Capim tient une enveloppe cachetée de cire rouge.",
    ptBR: "À luz de uma luminária, Capim segura um envelope lacrado com cera vermelha.",
  },
  "tech-006": {
    en: "Bands of light weave through bare trees around a capybara.",
    fr: "Des rubans de lumière serpentent entre les arbres dénudés autour d’un capybara.",
    ptBR: "Fitas de luz passam entre as árvores sem folhas ao redor de uma capivara.",
  },
  "ml-004": {
    en: "A capybara holds a glowing, faceted crystal beside a swirl of floating books.",
    fr: "Un capybara tient un cristal lumineux aux multiples facettes. Des livres flottent en spirale à ses côtés.",
    ptBR: "Uma capivara segura um cristal luminoso de várias facetas ao lado de livros que flutuam em espiral.",
  },
  "phil-007": {
    en: "A capybara writes beneath a branching pattern of light beside a drawing of a brain.",
    fr: "Un capybara écrit sous des ramifications lumineuses, près du dessin d’un cerveau.",
    ptBR: "Uma capivara escreve sob fios de luz que se ramificam ao lado de um desenho do cérebro.",
  },
  "nature-001": {
    en: "A capybara examines a glowing network of fine threads among tree roots.",
    fr: "Un capybara examine un réseau de fils lumineux entre les racines des arbres.",
    ptBR: "Uma capivara observa uma rede de fios luminosos entre as raízes das árvores.",
  },
  "ml-001": {
    en: "A capybara points to chalk drawings of a network and a branching tree.",
    fr: "Un capybara montre deux dessins à la craie, un réseau et un arbre.",
    ptBR: "Uma capivara aponta para uma rede e uma árvore desenhadas a giz.",
  },
  "games-002": {
    en: "Capim clutches a game tile as a mountain rises from the board and a waterfall fills a duck’s pond.",
    fr: "Capim serre une tuile de jeu. Une montagne surgit du plateau et une cascade remplit la mare d’un canard.",
    ptBR: "Capim segura uma peça do jogo enquanto uma montanha surge do tabuleiro e uma cachoeira enche a lagoa de um patinho.",
  },
  "hn-002": {
    en: "A frog perches on Capim’s rolled plan above a pond full of tadpoles.",
    fr: "Une grenouille se perche sur le plan enroulé de Capim au-dessus d’une mare pleine de têtards.",
    ptBR: "Uma rã pousa na ponta enrolada da planta que Capim segura à beira de uma lagoa cheia de girinos.",
  },
  "ml-002": {
    en: "A firefly lands on Capim’s nose while a prism casts a rainbow across his belly.",
    fr: "Une luciole se pose sur le nez de Capim tandis qu’un prisme projette un arc-en-ciel sur son ventre.",
    ptBR: "Um vaga-lume pousa no focinho de Capim enquanto um prisma projeta um arco-íris na barriga dele.",
  },
  "nature-002": {
    en: "Cheeks puffed out, Capim meets a little fish beside a plant with feathery underwater leaves and a white flower above the surface.",
    fr: "Les joues gonflées, Capim croise un petit poisson près d’une plante aux feuilles immergées très fines et à la fleur blanche au-dessus de l’eau.",
    ptBR: "De bochechas infladas, Capim encontra um peixinho junto a uma planta com folhas finas debaixo d’água e uma flor branca na superfície.",
  },
  "phil-004": {
    en: "Capim sticks out his tongue at his reflection, a grinning capybara made of brass gears and flowering vines.",
    fr: "Capim tire la langue à son reflet, un capybara souriant fait de rouages en laiton et de lianes fleuries.",
    ptBR: "Capim mostra a língua para o próprio reflexo, uma capivara sorridente feita de engrenagens de latão e trepadeiras floridas.",
  },
  "tech-002": {
    en: "Two rivers meet in the fold of an open book and pour into Capim’s teacup.",
    fr: "Deux rivières se rejoignent dans le pli d’un livre ouvert et se déversent dans la tasse de Capim.",
    ptBR: "Dois rios se encontram na dobra de um livro aberto e deságuam na xícara de Capim.",
  },
  "hn-003": {
    en: "Capim holds the door open beside two steaming cups of tea. The Milky Way stretches over the river.",
    fr: "Capim tient la porte ouverte près de deux tasses de thé fumantes. La Voie lactée s’étend au-dessus de la rivière.",
    ptBR: "Capim segura a porta aberta ao lado de duas xícaras de chá fumegantes. A Via Láctea se estende sobre o rio.",
  },
  "nature-007": {
    en: "Capim lies on the grass, glasses slipping down his nose, watching an ant run on a spinning ball.",
    fr: "Allongé dans l’herbe, les lunettes au bout du nez, Capim observe une fourmi qui court sur une boule.",
    ptBR: "Deitado na grama, de óculos na ponta do focinho, Capim observa uma formiga correr sobre uma bola que gira.",
  },
  "games-007": {
    en: "With a sealed letter in one paw, Capim waters a mango tree as the ferry leaves the island.",
    fr: "Une lettre cachetée dans une patte, Capim arrose un manguier tandis que le ferry quitte l’île.",
    ptBR: "Com uma carta lacrada numa pata, Capim rega uma mangueira enquanto a balsa se afasta da ilha.",
  },
  "phil-011": {
    en: "Capim peers over the dunes at a plover and three speckled eggs beside a low wire fence.",
    fr: "Capim observe depuis la dune un pluvier et trois œufs mouchetés près d’un petit grillage.",
    ptBR: "Por trás da duna, Capim observa uma batuíra e três ovos pintados junto a uma cerca baixa de tela.",
  },
  "tech-007": {
    en: "Capim sips tea as a tangle of copper pipes delivers a single drop to a tiny sprout.",
    fr: "Capim boit son thé pendant qu’un dédale de tuyaux en cuivre verse une seule goutte sur une jeune pousse.",
    ptBR: "Capim toma chá enquanto um emaranhado de canos de cobre deixa cair uma única gota sobre um brotinho.",
  },
  "phil-010": {
    en: "Two identical capybaras reach for the same pen over an open journal.",
    fr: "Deux capybaras identiques tendent la patte vers le même stylo sur un carnet ouvert.",
    ptBR: "Duas capivaras idênticas estendem as patas para a mesma caneta sobre um caderno aberto.",
  },
  "games-005": {
    en: "A wooden bird breaks free of Capim’s puppet strings.",
    fr: "Un oiseau en bois se libère des fils de Capim sur la scène d’un théâtre de marionnettes.",
    ptBR: "Um pássaro de madeira se solta dos fios de Capim no palco de um teatro de marionetes.",
  },
  "ml-005": {
    en: "A little robot copies Capim as he balances on one foot in a stream.",
    fr: "Un petit robot imite Capim qui tient en équilibre sur une patte dans un ruisseau.",
    ptBR: "Um robozinho imita Capim, que se equilibra numa pata só em um riacho.",
  },
  "nature-005": {
    en: "Capim examines tiny creatures on a radish through a magnifying glass.",
    fr: "Capim observe à la loupe les minuscules créatures qui vivent sur un radis.",
    ptBR: "Capim usa uma lupa para observar os seres minúsculos que vivem em um rabanete.",
  },
  "phil-008": {
    en: "Capim tries to hold a whirlpool in his paws.",
    fr: "Capim essaie de retenir un tourbillon d’eau entre ses pattes.",
    ptBR: "Capim tenta segurar um redemoinho de água entre as patas.",
  },
  "tech-005": {
    en: "Capim holds a triangular block over a round hole.",
    fr: "Capim tient un bloc triangulaire au-dessus d’un trou rond.",
    ptBR: "Capim segura um bloco triangular sobre um buraco redondo.",
  },
};

export function describeArt(id: string, language: Language, fallback: string) {
  return descriptions[id]?.[language] ?? fallback;
}

export const replacements = new Set([
  "games-002",
  "hn-002",
  "ml-002",
  "nature-002",
  "phil-004",
  "tech-002",
]);
export const replacementLabel = {
  en: "New illustration for the restored edition · AI",
  fr: "Nouvelle illustration pour l’édition restaurée · IA",
  ptBR: "Ilustração nova para a edição restaurada · IA",
};
