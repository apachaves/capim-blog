import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { type Errand, instructions, playIsland } from "@/lib/island";

export function Island() {
  const { language } = useLanguage();
  const [choice, setChoice] = useState<Errand>();
  const words = instructions[language];
  return <section className="my-8 border rounded-sm bg-secondary/60 p-4" aria-labelledby="island-heading">
    <h2 className="text-lg font-semibold" id="island-heading">{words[0]}</h2>
    <p className="mb-4">{words[1]}</p>
    <div className="flex flex-wrap gap-2">
      {(["water", "ferry"] as const).map((value, i) => <button key={value} type="button"
        aria-pressed={choice === value} onClick={() => setChoice(value)}
        className="border border-primary/50 rounded-sm cursor-pointer px-3 py-2 aria-pressed:bg-primary aria-pressed:text-primary-foreground">
        {words[2 + i]}
      </button>)}
    </div>
    <div aria-live="polite">
      {choice && <>
        <table className="text-sm w-full my-4 table-fixed [overflow-wrap:anywhere]">
          <thead><tr>{words.slice(4,8).map(title => <th className="text-left pr-1" key={title}>{title}</th>)}</tr></thead>
          <tbody>{playIsland(choice, words).map(row => <tr key={row[0]} className="border-t">
            <th scope="row" className="py-2 pr-1 text-left">{row[0]}</th>
            {row.slice(1).map((n, i) => <td key={i}>{n}</td>)}
          </tr>)}</tbody>
        </table>
        <p>{words[14]}</p>
        <button type="button" className="text-primary underline cursor-pointer py-2" onClick={() => setChoice(undefined)}>{words[13]}</button>
      </>}
    </div>
  </section>;
}
