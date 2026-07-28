"use client";

import { useMemo, useState } from "react";
import { lexicon, categories, type Category } from "@/data/lexicon";

export default function LexiconSearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "Tout">("Tout");

  const resultats = useMemo(() => {
    const terme = q.trim().toLowerCase();
    return lexicon.filter((e) => {
      const okCat = cat === "Tout" || e.cat === cat;
      const okTerme =
        !terme ||
        e.ki.toLowerCase().includes(terme) ||
        e.fr.toLowerCase().includes(terme);
      return okCat && okTerme;
    });
  }, [q, cat]);

  return (
    <div>
      <label className="block">
        <span className="eyebrow">Chercher</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="un mot en kirundi ou en français"
          className="mt-2 w-full rounded-card border border-hill-line bg-hill-surface px-4 py-3 text-raffia placeholder:text-sage/50"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["Tout", ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
              cat === c
                ? "border-straw bg-straw/15 text-raffia"
                : "border-hill-line text-sage hover:border-straw"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 font-mark text-xs text-sage/70">
        {resultats.length} entrée{resultats.length > 1 ? "s" : ""}
      </p>

      {resultats.length === 0 ? (
        <p className="card mt-3 p-6 text-sage">
          Aucun mot ne correspond. Essayez une autre orthographe, ou effacez le
          filtre de catégorie.
        </p>
      ) : (
        <ul className="card mt-3 divide-y divide-hill-line/60">
          {resultats.map((e) => (
            <li key={`${e.cat}-${e.ki}`} className="px-5 py-4">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <p className="font-display text-lg text-raffia">{e.ki}</p>
                {e.ph && (
                  <p className="font-mark text-xs text-straw/90">[{e.ph}]</p>
                )}
                <p className="text-sage">{e.fr}</p>
              </div>
              {e.note && (
                <p className="mt-1 text-sm italic text-sage/75">{e.note}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
