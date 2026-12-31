import { useLanguage } from "@/contexts/LanguageContext";
import { labels } from "@/lib/labels";

// Use the original portrait. The face is in the upper third of the vertical drawing.
export function NoteSignature({ heading = false }: { heading?: boolean }) {
  const { language } = useLanguage();
  const Title = heading ? "h1" : "span";
  return (
    <div className={"flex items-center gap-4 " + (heading ? "mb-6" : "mb-3")}>
      <img
        src={import.meta.env.BASE_URL + "art/anderson.webp"}
        alt=""
        className={
          "shrink-0 rounded-full object-cover object-[50%_11%] ring-2 ring-[#ad6946]/50 ring-offset-2 " +
          (heading ? "size-20" : "size-12")
        }
      />
      <Title
        className={
          "font-semibold text-[#813e27] " + (heading ? "text-3xl" : "text-lg")
        }
      >
        {labels[language].notes}
      </Title>
    </div>
  );
}
