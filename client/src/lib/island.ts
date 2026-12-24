export type Errand = "water" | "ferry";

export const instructions = {
  en: ["Three mornings away", "One errand before you go. Try both clocks.", "Fill the cistern", "Deliver the letter", "Clock", "Water left", "Dry mornings", "Missed mail", "Paused", "Running", "Running + last ferry", "Yes", "No", "Start again", "The tree survives every run. When would you go back?"],
  fr: ["Trois matins d’absence", "Une course avant de partir. Essaie les deux horloges.", "Remplir la citerne", "Porter la lettre", "Horloge", "Eau restante", "Matins à sec", "Courrier manqué", "Arrêtée", "En marche", "Avec dernier bac", "Oui", "Non", "Rejouer", "L’arbre survit à chaque partie. Quand y retournerais-tu ?"],
  ptBR: ["Três manhãs fora", "Uma última tarefa antes de sair. Teste os dois relógios.", "Encher a cisterna", "Entregar a carta", "Relógio", "Água restante", "Manhãs sem água", "Perdeu a balsa", "Parado", "Rodando", "Com a última balsa", "Sim", "Não", "Recomeçar", "A mangueira sobrevive em todas as partidas. Quando você voltaria?"],
};

export function playIsland(errand: Errand, words: string[]) {
  const start = errand === "water" ? 3 : 2;
  return [0, 3, 3].map((days, index) => [
    words[8 + index],
    Math.max(0, start - days),
    Math.max(0, days - start),
    index === 2 ? words[errand === "water" ? 11 : 12] : "—",
  ]);
}
