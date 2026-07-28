import type { Phrase } from "@/data/lessons";

export default function PhraseRow({ phrase }: { phrase: Phrase }) {
  return (
    <li className="border-b border-hill-line/60 py-4 last:border-0">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <p className="font-display text-xl text-raffia">{phrase.ki}</p>
        {phrase.ph && (
          <p className="font-mark text-xs text-straw/90">[{phrase.ph}]</p>
        )}
      </div>
      <p className="mt-1 text-sage">{phrase.fr}</p>
      {phrase.note && (
        <p className="mt-2 border-l-2 border-straw/60 pl-3 text-sm italic text-sage/80">
          {phrase.note}
        </p>
      )}
    </li>
  );
}
