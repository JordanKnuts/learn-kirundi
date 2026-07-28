import Link from "next/link";
import { lessons } from "@/data/lessons";
import { getProgressMap, estAcquise } from "@/lib/progress";

export default async function LeconsPage() {
  const progress = await getProgressMap();

  return (
    <div className="rise">
      <p className="eyebrow">Amasomo</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">Les leçons</h1>
      <p className="mt-3 max-w-xl text-sage">
        Suivez-les dans l&apos;ordre : chacune réutilise le vocabulaire de la
        précédente.
      </p>

      <ol className="mt-8 space-y-3">
        {lessons.map((lesson, i) => {
          const row = progress[lesson.slug];
          const acquise = estAcquise(row);
          return (
            <li key={lesson.slug}>
              <Link
                href={`/lecons/${lesson.slug}`}
                className="card block p-5 transition-colors hover:border-straw"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-1 font-mark text-sm ${
                      acquise ? "text-straw" : "text-sage/60"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-xl text-raffia">
                      {lesson.kiTitle}
                    </p>
                    <p className="text-sage">{lesson.title}</p>
                    <p className="mt-2 text-sm text-sage/80">{lesson.summary}</p>
                  </div>
                  {row && (
                    <span
                      className={`font-mark text-xs ${
                        acquise ? "text-straw" : "text-sage/70"
                      }`}
                    >
                      {row.score}/{row.total}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
