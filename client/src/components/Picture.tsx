import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogPosts } from "@/lib/blogData";
import { getLocalizedPost } from "@/lib/getLocalizedPost";

export const pictureIds = [
  "games-008",
  "nature-008",
  "tech-008",
  "ml-007",
  "phil-012",
];

export function PictureGuide({ current }: { current?: string }) {
  const { language } = useLanguage();
  return (
    <nav className="my-7 border-l-2 border-primary/60 bg-secondary/60 px-5 py-4">
      <p className="text-sm text-primary">
        {
          { en: "Five articles", fr: "Cinq articles", ptBR: "Cinco artigos" }[
            language
          ]
        }{" "}
        · 28.12.2026
      </p>
      <h2 className="my-2 text-xl font-semibold">
        {
          {
            en: "What is missing from the picture?",
            fr: "Que manque-t-il à l’image ?",
            ptBR: "O que falta na imagem?",
          }[language]
        }
      </h2>
      <ol className="list-decimal pl-5 space-y-1">
        {pictureIds.map(id => {
          const post = blogPosts.find(item => item.id === id);
          const title = post && getLocalizedPost(post, language)?.title;
          return (
            title && (
              <li key={id}>
                {id === current ? (
                  <strong aria-current="page">{title}</strong>
                ) : (
                  <Link
                    className="text-primary underline underline-offset-4"
                    href={"/post/" + id}
                  >
                    {title}
                  </Link>
                )}
              </li>
            )
          );
        })}
      </ol>
    </nav>
  );
}

const paths: Record<string, string> = {
  p: "M6 17 Q6 14 9 10 A4 4 0 1 1 15 10 Q18 14 18 17 Z",
  r: "M6 17 L7 10 L4 8 V3 H7 V6 H10 V3 H14 V6 H17 V3 H20 V8 L17 10 L18 17Z",
  n: "M5 17 Q6 14 11 10 L5 12 L3 9 L9 3 L9 1 L13 3 Q20 4 19 17 Z M9 7 h1",
  b: "M6 17 L9 13 Q3 9 12 2 L14 4 L11 9 L16 6 Q20 10 15 13 L18 17Z",
  k: "M12 1 V7 M9 3 H15 M7 17 C-2 7 6 4 12 9 C18 4 26 7 17 17 Z",
  q: "M7 17 L3 4 L9 10 L12 2 L15 10 L21 4 L17 17Z",
};
function Board({ reveal }: { reveal: boolean }) {
  const rows = [
    "rnbqk..r",
    "ppppppbp",
    ".....np.",
    "........",
    "........",
    ".....NP.",
    "PPPPPPBP",
    "RNBQK..R",
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 192 192"
      className="w-full max-w-60 mx-auto"
    >
      {rows.map((row, y) =>
        row.split("").map((p, x) => (
          <g
            key={y * 8 + x}
            transform={"translate(" + x * 24 + " " + y * 24 + ")"}
          >
            <rect
              width="24"
              height="24"
              fill={
                reveal && y === 7 && x >= 6
                  ? "#eba745"
                  : (x + y) % 2
                    ? "#87a28b"
                    : "#f7e9c8"
              }
            />
            {p !== "." && (
              <g
                fill={p === p.toUpperCase() ? "#fffdf3" : "#283832"}
                stroke="#172c25"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d={paths[p.toLowerCase()]} />
                <path d="M5 17 H19 L21 21 H3 Z" />
              </g>
            )}
          </g>
        ))
      )}
    </svg>
  );
}

function Worm({ two }: { two: boolean }) {
  const head = (
    <g fill="#9b563c">
      <path d="M35 10 Q20 -2 9 6 L3 5 Q6 20 3 35 L9 34 Q20 42 35 30Z" />
      <circle cx="15" cy="14" r="2.6" fill="white" />
      <circle cx="15" cy="26" r="2.6" fill="white" />
    </g>
  );
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 144 40"
      className="mx-auto my-2 max-w-44"
    >
      <path d="M25 9 Q115 5 141 20 Q115 35 25 31Z" fill="#9b563c" />
      {head}
      {two && <g transform="translate(144 0) scale(-1 1)">{head}</g>}
    </svg>
  );
}

export function Picture({ id }: { id: string }) {
  const { language } = useLanguage();
  const t = (en: string, fr: string, pt: string) =>
    ({ en, fr, ptBR: pt })[language];
  const [open, show] = useState(false);
  const a = t("Castle", "Roque", "Roque"),
    b = t("Knight", "Cavalier", "Cavalo");
  const button = (label: string) => (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={"answer-" + id}
      className="my-3 rounded-full bg-[#245444] text-white px-5 py-2.5 cursor-pointer hover:bg-[#163c30] focus-visible:outline-2 outline-offset-2"
      onClick={() => show(!open)}
    >
      {open ? t("Start again", "Recommencer", "Recomeçar") : label}
    </button>
  );
  const answer = (s: string) => (
    <p id={"answer-" + id} aria-live="polite" className="font-semibold">
      {open ? s : ""}
    </p>
  );
  return (
    <figure
      data-picture={id}
      className="my-7 rounded-lg border border-[#d6c6a9] bg-[#fff9ed] px-3 py-5 text-center text-[#273e36] text-base"
    >
      {id === "games-008" && (
        <>
          <figcaption className="mb-3">
            {t(
              "White to move. The kings and rooks stand on their starting squares.",
              "Aux Blancs de jouer. Rois et tours occupent leurs cases de départ.",
              "As brancas jogam. Reis e torres estão nas casas iniciais."
            )}
          </figcaption>
          <div className="grid grid-cols-2 gap-3">
            {["A", "B"].map(key => (
              <div key={key}>
                <Board reveal={open && key === "B"} />
                <b>{key}</b>
              </div>
            ))}
          </div>
          {button(
            t("Show the journeys", "Voir les trajets", "Ver os trajetos")
          )}
          {answer(
            t(
              "A · Knight b1 → c3 → b1. B · Rook h1 → g1 → h1.",
              "A · Cavalier b1 → c3 → b1. B · Tour h1 → g1 → h1.",
              "A · Cavalo b1 → c3 → b1. B · Torre h1 → g1 → h1."
            )
          )}
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer">
              {t(
                "Replay both games",
                "Rejouer les parties",
                "Reproduzir as partidas"
              )}
            </summary>
            <p>1. g1–f3 g8–f6 · 2. g2–g3 g7–g6 · 3. f1–g2 f8–g7</p>
            <p>A · 4. b1–c3 b8–c6 · 5. c3–b1 c6–b8</p>
            <p>B · 4. h1–g1 b8–c6 · 5. g1–h1 c6–b8</p>
          </details>
        </>
      )}
      {id === "nature-008" && (
        <>
          <figcaption>
            {t(
              "Previously treated worms with one head",
              "Vers déjà traités, à une tête",
              "Vermes já tratados, com uma cabeça"
            )}
          </figcaption>
          <Worm two={false} />
          {button(
            t(
              "After another regeneration",
              "Après une nouvelle régénération",
              "Após outra regeneração"
            )
          )}
          {open && (
            <div className="grid grid-cols-2 gap-4" aria-hidden="true">
              <div>
                ↙<Worm two={false} />
              </div>
              <div>
                ↘<Worm two />
              </div>
            </div>
          )}
          {answer(
            t(
              "Either one head or two. The drawings show possibilities, not their frequency.",
              "Une ou deux têtes. Le dessin illustre les possibilités sans indiquer leur fréquence.",
              "Uma ou duas cabeças. Os desenhos mostram as possibilidades sem indicar a frequência."
            )
          )}
        </>
      )}
      {id === "tech-008" && (
        <>
          <figcaption>
            {t(
              "First departures after work · Dinner at 20:00",
              "Premiers départs après le travail · Dîner à 20 h",
              "Primeiras saídas após o trabalho · Jantar às 20h"
            )}
          </figcaption>
          {["19:35", "19:50"].map((time, i) => (
            <div
              key={time}
              className="flex items-center justify-center gap-2 my-3 font-semibold tabular-nums"
            >
              <span>{time}</span>
              <span className="border-b border-dashed border-current text-sm px-2">
                20 min →
              </span>
              <span>{open ? ["19:55", "20:10"][i] : "?"}</span>
            </div>
          ))}
          {button(
            t("Check the arrivals", "Voir les arrivées", "Ver as chegadas")
          )}
          {answer(
            t(
              "5 minutes early or 10 minutes late.",
              "5 minutes d’avance ou 10 minutes de retard.",
              "5 minutos antes ou 10 minutos depois."
            )
          )}
        </>
      )}
      {id === "ml-007" && (
        <>
          <figcaption>
            {t(
              "Ten imaginary games · Each tile shows White’s move",
              "Dix parties fictives · Chaque case montre le coup des Blancs",
              "Dez partidas fictícias · Cada quadrinho mostra o lance das brancas"
            )}
          </figcaption>
          <div className="flex gap-1 my-4 mx-auto max-w-md" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                style={{ flex: 1, marginLeft: open && i === 6 ? 8 : 0 }}
              >
                <div
                  className="py-2 rounded-sm font-bold"
                  style={{
                    background: i < 6 ? "#255342" : "#9d4c29",
                    color: "white",
                  }}
                >
                  {i < 6 ? "●" : "◆"}
                </div>
              </div>
            ))}
          </div>
          <p>
            <span className="text-[#255342]">● {a} × 6</span> ·{" "}
            <span className="text-[#9d4c29]">◆ {b} × 4</span>
          </p>
          {button(t("Read the names", "Lire les prénoms", "Ler os nomes"))}
          {answer("Lia · 6 × " + a + "      /      Tom · 4 × " + b)}
        </>
      )}
      {id === "phil-012" && (
        <>
          <svg
            viewBox="0 0 160 100"
            className="w-40 mx-auto"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="3"
              width="154"
              height="94"
              rx="5"
              fill="#f3d9a6"
              stroke="#99603a"
            />
            {open ? (
              <text
                x="80"
                y="59"
                fontSize="24"
                fontFamily="Georgia,serif"
                textAnchor="middle"
                fill="#2c4030"
              >
                {t("Heads", "Face", "Cara")}
              </text>
            ) : (
              <>
                <path
                  d="M4 5 L80 60 L156 5 M4 95 L62 48 M156 95 L98 48"
                  stroke="#99603a"
                  fill="none"
                />
                <circle cx="80" cy="55" r="14" fill="#9d3927" />
              </>
            )}
          </svg>
          {button(
            t("Open the envelope", "Ouvrir l’enveloppe", "Abrir o envelope")
          )}
          {answer(
            t(
              "Heads. The same slip every time.",
              "Face. Toujours le même papier.",
              "Cara. Sempre o mesmo papel."
            )
          )}
        </>
      )}
    </figure>
  );
}
