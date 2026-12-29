import { useLanguage } from "@/contexts/LanguageContext";

export const after: Record<string, number> = {
  "games-005": 4,
  "ml-001": 5,
  "ml-002": 3,
  "ml-004": 6,
  "ml-005": 4,
  "nature-001": 5,
  "nature-005": 3,
  "phil-007": 7,
  "phil-008": 5,
  "tech-001": 2,
  "tech-002": 2,
  "tech-004": 3,
  "tech-005": 3,
};
export function archiveBreak(id: string, html: string) {
  if (!Object.hasOwn(after, id)) return -1;
  if (id === "tech-001" || id === "tech-004") {
    const i = html.indexOf("</pre>");
    if (i >= 0) return i + 6;
  }
  const stop = Array.from(html.matchAll(/<\/p>/g))[after[id] - 1];
  return stop ? stop.index + 4 : -1;
}

export function ArchiveIllustration({ id }: { id: string }) {
  const { language } = useLanguage();
  const t = (en: string, fr: string, pt: string) =>
    ({ en, fr, ptBR: pt })[language];
  const paths: Record<string, string[][]> = {
    "games-005": [
      [
        t("Shortcut", "Raccourci", "Atalho"),
        t("Half a story", "Un demi-récit", "Meia história"),
        t("Ferry", "Bac", "Balsa"),
      ],
      [
        t("Long walk", "Détour", "Volta longa"),
        t("Whole story", "Récit entier", "História inteira"),
        t("Ferry", "Bac", "Balsa"),
      ],
    ],
    "ml-002": [
      [
        "Alice",
        t("borrows", "emprunte", "pega emprestado"),
        t("to look", "pour observer", "para observar"),
      ],
      [
        "Lina",
        t("lends", "prête", "empresta"),
        t("to get help", "pour se faire aider", "para pedir ajuda"),
      ],
    ],
    "ml-005": [
      [
        t("Plan", "Plan", "Plano"),
        t("Reach", "Tendre le bras", "Esticar o braço"),
        t("3 cm short", "Il manque 3 cm", "Faltam 3 cm"),
      ],
      [
        t("Feedback", "Retour", "Retorno"),
        t("Move closer", "Se rapprocher", "Chegar perto"),
        t("Try again", "Réessayer", "Tentar de novo"),
      ],
    ],
    "nature-001": [
      [
        t("Tree A", "Arbre A", "Árvore A"),
        t("Fungus?", "Champignon ?", "Fungo?"),
        t("Tree B", "Arbre B", "Árvore B"),
      ],
      [
        t("Tree A", "Arbre A", "Árvore A"),
        t("Via soil?", "Par le sol ?", "Pelo solo?"),
        t("Tree B", "Arbre B", "Árvore B"),
      ],
    ],
    "phil-007": [
      [
        t("This season", "Cette saison", "Nesta temporada"),
        t("One run", "Un filage", "Um ensaio"),
        t("Extra run available", "Reprise possible", "Dá pra repetir"),
      ],
      [
        t("Next season", "Saison suivante", "Na próxima"),
        t("One run", "Un filage", "Um ensaio"),
        t("No spare time", "Aucune marge", "Sem folga"),
      ],
    ],
    "phil-008": [
      [
        t("Displayed", "En vitrine", "Em destaque"),
        t("Borrowed", "Emprunté", "Emprestado"),
        t("Shown again ↺", "À nouveau en vue ↺", "Em destaque ↺"),
      ],
      [
        t("Overlooked", "Peu visible", "Escondido"),
        t("No loans", "Aucun prêt", "Sem saídas"),
        t(
          "Unseen or unwanted?",
          "Ignoré ou boudé ?",
          "Sem visibilidade ou interesse?"
        ),
      ],
    ],
    "tech-001": [
      [
        "&leaf",
        t("Borrow", "Emprunt", "Empréstimo"),
        t("leaf still usable", "leaf reste valide", "leaf ainda vale"),
      ],
      [
        "consume(leaf)",
        t("Move", "Transfert", "Transferência"),
        t("leaf unavailable", "leaf indisponible", "leaf indisponível"),
      ],
    ],
    "tech-002": [
      [
        t("The heron", "Le héron", "A garça"),
        t("came back", "est revenu", "voltou"),
        t("Same bird", "Même oiseau", "Mesma ave"),
      ],
      [
        t("A heron", "Un héron", "Uma garça"),
        t("appeared", "est apparu", "apareceu"),
        t("Identity open", "Identité inconnue", "Identidade incerta"),
      ],
    ],
    "tech-004": [
      [t("Notebook", "Carnet", "Caderno"), "[1, 2, 3]"],
      [t("Add 1 cm", "Ajouter 1 cm", "Somar 1 cm"), "[2, 3, 4]"],
    ],
    "tech-005": [
      [t("Yes", "Oui", "Sim"), t("Evergreen", "Persistant", "Perene")],
      [t("No", "Non", "Não"), t("Deciduous", "Caduc", "Caducifólia")],
      [t("Unknown", "Inconnu", "Não sei"), t("Come back", "Revenir", "Voltar")],
    ],
  };
  const strips = (colors: string) => (
    <div className="flex gap-0.5 my-2" dir="ltr">
      {Array.from(colors, (c, i) => (
        <span
          key={i}
          className={
            "flex-1 text-center text-white py-1 rounded-sm " +
            (i === 6 ? "ml-1 " : "") +
            (c === "g"
              ? "bg-emerald-800"
              : c === "b"
                ? "bg-blue-800"
                : "bg-stone-600")
          }
        >
          {c === "g" ? t("G", "V", "V") : c === "b" ? t("B", "B", "A") : "?"}
        </span>
      ))}
    </div>
  );
  const show = (v: number) =>
    v.toLocaleString({ en: "en", fr: "fr", ptBR: "pt-BR" }[language]);
  const bars = (rows: [string, number][], max: number) => (
    <div className="space-y-3">
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="flex justify-between gap-3">
            <span>{label}</span>
            <b>{show(value)}</b>
          </div>
          <div className="bg-white rounded-full mt-1">
            <div
              className="bg-emerald-800 h-2 rounded-full"
              style={{ width: (100 * value) / max + "%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
  return (
    <figure
      className="my-8 p-4 bg-[#ecece1] rounded-lg text-sm leading-snug text-stone-800"
      data-illustration={id}
    >
      {id === "ml-004" ? (
        <>
          <figcaption>
            {t(
              "G for green, B for blue. Guess square seven.",
              "V pour vert, B pour bleu. Devinez la septième case.",
              "V de verde, A de azul. Qual é a sétima cor?"
            )}
          </figcaption>
          {strips("gbgbgb??????")}
          <details>
            <summary className="text-primary cursor-pointer mb-3">
              {t(
                "Unfold both strips",
                "Déplier les deux bandes",
                "Abrir as duas tiras"
              )}
            </summary>
            {t("Repeat", "Répétition", "Repetição")}
            {strips("gbgbgbgbgbgb")}
            {t("Reflect", "Reflet", "Reflexo")}
            {strips("gbgbgbbgbgbg")}
          </details>
        </>
      ) : id === "nature-005" ? (
        <>
          <figcaption className="mb-3">
            {t(
              "Estimated cells in one reference body, in trillions",
              "Estimation pour un corps de référence, en milliers de milliards de cellules",
              "Estimativa para um corpo de referência, em trilhões de células"
            )}
          </figcaption>
          {bars(
            [
              [t("Bacterial", "Bactériennes", "Bacterianas"), 38],
              [t("Human", "Humaines", "Humanas"), 30],
            ],
            40
          )}
        </>
      ) : id === "ml-001" ? (
        <>
          <figcaption className="mb-3">
            {t(
              "Squared error for a target of 1",
              "Erreur au carré pour une cible de 1",
              "Erro quadrático para um alvo de 1"
            )}
          </figcaption>
          {bars(
            [
              ["2", 1],
              [show(1.8), 0.64],
              ["−1", 4],
            ],
            4
          )}
          <p className="mt-4">
            {t(
              "The model changes a number. In the beetle population, the proportion of each colour changes across generations.",
              "Le modèle ajuste un nombre. Chez les scarabées, la proportion de chaque couleur change au fil des générations.",
              "O modelo ajusta um número. Na população de besouros, a proporção de cada cor muda ao longo das gerações."
            )}
          </p>
        </>
      ) : (
        <div className="space-y-2">
          {paths[id].map((row, i) => (
            <div className="flex items-stretch gap-1" key={i}>
              {row.map((v, j) => (
                <div key={j} className="flex-1 flex items-center gap-1 min-w-0">
                  {j > 0 && <span aria-hidden="true">→</span>}
                  <span
                    className={
                      "flex-1 self-stretch grid place-items-center text-center rounded py-3 px-1 [overflow-wrap:anywhere] " +
                      (j === 0 ? "bg-emerald-900 text-white" : "bg-white")
                    }
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      {id === "tech-004" && (
        <figcaption className="mt-3 italic">
          {t(
            "Two values. Keeping a permanent record still takes a separate step.",
            "Deux valeurs. Il reste à les sauvegarder pour en garder une trace durable.",
            "Dois valores. Para guardar um registro permanente, ainda é preciso salvá-los."
          )}
        </figcaption>
      )}
    </figure>
  );
}
