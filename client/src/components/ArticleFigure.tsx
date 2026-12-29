import {
  after as archivePositions,
  archiveBreak,
  ArchiveIllustration,
} from "./ArchiveIllustration";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export function figureBreak(id: string, html: string) {
  switch (id) {
    case "phil-011":
    case "ml-006":
    case "tech-007":
      return html.indexOf("<h2>");
    case "tech-006":
      return html.indexOf("<h2>", html.indexOf("<h2>") + 1);
    case "nature-007":
      return html.lastIndexOf("<p>", html.lastIndexOf("<p>") - 1);
    default:
      return archiveBreak(id, html);
  }
}
function Dots({ n, total = 100 }: { n: number; total?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={total === 10 ? "0 0 100 10" : "0 0 100 100"}
      className="w-full max-w-32 mx-auto"
    >
      {Array.from({ length: total }, (_, i) => (
        <circle
          key={i}
          cx={5 + (i % 10) * 10}
          cy={5 + Math.floor(i / 10) * 10}
          r={i < n ? 3.9 : 2.9}
          fill={i < n ? "currentColor" : "#ded9ca"}
        />
      ))}
    </svg>
  );
}
export function ArticleFigure({ id }: { id: string }) {
  const { language } = useLanguage();
  const t = (en: string, fr: string, pt: string) =>
    ({ en, fr, ptBR: pt })[language];
  const [test, setTest] = useState(false);
  if (Object.hasOwn(archivePositions, id))
    return <ArchiveIllustration id={id} />;
  const before = t("Before", "Avant", "Antes"),
    after = t("After", "Après", "Depois");
  const grid = (heads: string[], rows: string[][]) => (
    <table className="w-full table-fixed my-3 text-center [overflow-wrap:anywhere]">
      <thead>
        <tr>
          {heads.map((h, i) => (
            <th className="pb-2" key={i} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, j) => (
          <tr className="border-t border-[#cfc6ac]" key={j}>
            <th className="py-2" scope="row">
              {r[0]}
            </th>
            {r.slice(1).map((s, k) => (
              <td key={k}>{s}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <figure
      data-figure={id}
      className="my-7 rounded-lg border border-[#d6c6a9] bg-[#fff9ed] px-4 py-5 text-center text-[#273e36] text-sm leading-relaxed"
    >
      {id === "phil-011" && (
        <>
          <figcaption className="text-base font-semibold">
            {t(
              "New Jersey · Estimates per 100 nests",
              "New Jersey · Estimations pour 100 nids",
              "Nova Jersey · Estimativas por 100 ninhos"
            )}
          </figcaption>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {[
              t("Reached hatching", "Éclosion", "Eclosão"),
              t("Abandoned", "Abandon", "Abandono"),
            ].map((s, j) => (
              <section
                key={s}
                className="space-y-2"
                style={{ color: j ? "#964222" : "#1c5d4a" }}
              >
                <h3 className="font-bold">{s}</h3>
                {[j ? 4 : 38, j ? 13 : 61].map((n, k) => (
                  <div key={n}>
                    <p className="mb-1">
                      {k
                        ? t("With mesh", "Avec grillage", "Com tela")
                        : t("No mesh", "Sans grillage", "Sem tela")}{" "}
                      <b>{n}</b>
                    </p>
                    <Dots n={n} />
                  </div>
                ))}
              </section>
            ))}
          </div>
          <p className="my-3">
            {t(
              "Each dot represents one nest. Other outcomes include losing eggs to predators.",
              "Un point représente un nid. Parmi les autres issues possibles, des prédateurs mangent les œufs.",
              "Cada ponto representa um ninho. Entre os outros desfechos está a perda dos ovos para predadores."
            )}
          </p>
          <details className="text-left border-t pt-2">
            <summary className="cursor-pointer font-semibold">
              {t(
                "How we counted",
                "D’où viennent ces chiffres ?",
                "De onde vieram os números?"
              )}
            </summary>
            <p>
              {t(
                "The team followed 469 nests. We raised each daily survival estimate to the 34th power to cover the nesting period. These are rounded estimates.",
                "L’équipe a suivi 469 nids. Pour couvrir les 34 jours, on élève chaque estimation de survie quotidienne à la puissance 34. Les résultats sont arrondis.",
                "A equipe acompanhou 469 ninhos. Elevamos as estimativas diárias de sobrevivência à potência 34 para cobrir o período de 34 dias. Os valores são arredondados."
              )}
            </p>
            <p className="my-2">
              0.9717<sup>34</sup> ≈ 38% · 0.9855<sup>34</sup> ≈ 61%
            </p>
            <p>
              {t(
                "I previously repeated the paper’s 4.7-fold comparison. Its two interval estimates for abandonment give 13.27% ÷ 3.94% ≈ 3.37. I can’t reconcile the two, so I’ve used the estimates themselves.",
                "J’avais repris le facteur 4,7 de l’article. Ses estimations d’abandon sur la période donnent 13,27 % ÷ 3,94 % ≈ 3,37. Faute de pouvoir expliquer l’écart, je présente les estimations elles-mêmes.",
                "Antes repeti o fator de 4,7 do artigo. As estimativas de abandono no período dão 13,27% ÷ 3,94% ≈ 3,37. Como não consegui explicar a diferença, usei as próprias estimativas."
              )}
            </p>
          </details>
          <details className="text-left mt-2">
            <summary className="cursor-pointer font-semibold">
              {t(
                "Would another beach be different?",
                "Et sur une autre plage ?",
                "E em outra praia?"
              )}
            </summary>
            <p>
              {t(
                "In the northern Great Plains, estimated nest survival per 100 was 73 with mesh, 58 without it on the same wetlands and 52 on wetlands without any mesh. Researchers detected no difference in annual adult survival by protection status.",
                "Dans le nord des Grandes Plaines, la survie estimée pour 100 nids était de 73 avec grillage, 58 sans grillage sur les mêmes sites et 52 sur des sites sans aucun grillage. Aucune différence de survie annuelle des adultes selon la protection n’a été détectée.",
                "No norte das Grandes Planícies, a estimativa de sobrevivência por 100 ninhos foi de 73 com tela, 58 sem tela nas mesmas áreas e 52 em áreas sem nenhuma tela. A equipe não detectou diferença na sobrevivência anual dos adultos em função da proteção."
              )}
            </p>
          </details>
        </>
      )}
      {id === "ml-006" && (
        <>
          <figcaption>
            {t(
              "Urgent mail · Same ten test letters",
              "Courrier urgent · Les dix mêmes lettres",
              "Correio urgente · As mesmas dez cartas"
            )}
          </figcaption>
          <div className="grid grid-cols-2 gap-4 my-3">
            {[9, 4].map((n, i) => (
              <div key={n} style={{ color: i ? "#964222" : "#1c5d4a" }}>
                <b>
                  {i ? after : before} · {n}/10
                </b>
                <Dots n={n} total={10} />
              </div>
            ))}
          </div>
          <p>
            {t(
              "Destination sorting still needs a test. Invented scores.",
              "Le tri par destination reste à tester. Scores fictifs.",
              "Falta testar a separação por destino. Pontuações fictícias."
            )}
          </p>
        </>
      )}
      {id === "nature-007" && (
        <>
          <figcaption>
            {t(
              "Correct answers out of ten · Two possible tests",
              "Réponses justes sur dix · Deux scénarios",
              "Acertos em dez · Dois cenários"
            )}
          </figcaption>
          <div aria-live="polite">
            {grid(
              [
                t("Training", "Entraînement", "Treino"),
                t("Old layout", "Ancienne mise en page", "Formato antigo"),
                t("New layout", "Nouvelle mise en page", "Formato novo"),
              ],
              [
                [before, "9", test ? "9" : "4"],
                [after, test ? "4" : "9", "4"],
              ]
            )}
            <p>
              {test
                ? t(
                    "Both scores drop after training. Investigate the training.",
                    "Les deux scores baissent après l’entraînement. Examinons l’entraînement.",
                    "Os dois resultados caem depois do treino. Vale investigar o treino."
                  )
                : t(
                    "Both models stumble on the new layout. Check my headings.",
                    "Les deux modèles butent sur la nouvelle présentation. Vérifions mes titres.",
                    "Os dois modelos tropeçam no formato novo. Confira os meus títulos."
                  )}
            </p>
          </div>
          <button
            className="rounded-full bg-primary text-white px-4 py-2 mt-3 cursor-pointer"
            onClick={() => setTest(!test)}
          >
            {t(
              "Try the other result",
              "Voir l’autre résultat",
              "Ver o outro resultado"
            )}
          </button>
        </>
      )}
      {id === "tech-006" && (
        <>
          <figcaption className="font-bold">
            {t(
              "Order 42 · Copies available",
              "Commande 42 · Exemplaires disponibles",
              "Pedido 42 · Exemplares disponíveis"
            )}
          </figcaption>
          {grid(
            [
              t("Message", "Message", "Mensagem"),
              t("No record", "Sans registre", "Sem registro"),
              t("With record", "Avec registre", "Com registro"),
            ],
            [
              [before, "2", "2"],
              ["E7", "1", "1"],
              ["E7 ↻", "0", "1"],
              ["E8 ✕", "1", "2"],
            ]
          )}
          <p>
            {t(
              "E7 arrives twice. A later cancellation E8 releases one copy. Without the record, a book is still missing.",
              "E7 arrive deux fois. L’annulation E8 libère ensuite un livre. Sans registre, il en manque encore un.",
              "E7 chega duas vezes. O cancelamento E8 libera um livro depois. Sem o registro, ainda falta um."
            )}
          </p>
        </>
      )}
      {id === "tech-007" && (
        <>
          <figcaption className="font-semibold">
            {t(
              "Articles in early 2026",
              "Articles du début de 2026",
              "Artigos do início de 2026"
            )}
          </figcaption>
          {[5, 25, 0].map((n, i) => (
            <div key={i} className="flex items-center gap-2 my-3">
              <span className="w-12">
                {t("Jan Feb Mar", "Jan Fév Mars", "Jan Fev Mar").split(" ")[i]}
              </span>
              <div className="bg-[#eee6d4] flex-1">
                <div
                  className="bg-[#25624f] h-3"
                  style={{ width: 4 * n + "%" }}
                />
              </div>
              <b className="w-6">{n}</b>
            </div>
          ))}
          <details className="text-left pt-2 border-t">
            <summary className="cursor-pointer font-semibold">
              {t(
                "A made-up budget for three months",
                "Un budget fictif sur trois mois",
                "Um orçamento fictício de três meses"
              )}
            </summary>
            <p>
              {t(
                "Domain €6, hosting €9, artwork and AI €15. Six contributions of €5 net would cover €30. The writer’s time is still unpaid.",
                "Domaine 6 €, hébergement 9 €, illustrations et IA 15 €. Six contributions nettes de 5 € couvriraient les 30 €. Le temps d’écriture reste bénévole.",
                "Domínio €6, hospedagem €9, ilustrações e IA €15. Seis contribuições líquidas de €5 cobririam os €30. O tempo de escrita continua sem remuneração."
              )}
            </p>
          </details>
        </>
      )}
    </figure>
  );
}
