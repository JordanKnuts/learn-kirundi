import Link from "next/link";
import ZigzagProgress from "@/components/ZigzagProgress";
import { lessons } from "@/data/lessons";
import { getProgressMap, estAcquise } from "@/lib/progress";

export const metadata = { title: "Progression — Ikirundi" };

export default async function ProgressionPage() {
  const progress = await getProgressMap();
  const faites = lessons.filter((l) => estAcquise(progress[l.slug]));
  const rows = lessons.map((l) => ({ lesson: l, row: progress[l.slug] }));

  const totalJustes = Object.values(progress).reduce((n, r) => n + r.score, 0);
  const totalPosees = Object.values(progress).reduce((n, r) => n + r.total, 0);

  return (
    <div className="rise">
      <p className="eyebrow">Aho ngeze</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">Ma progression</h1>

      <div className="card weave mt-8 p-6">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Leçons acquises</p>
          <p className="font-mark text-sm text-straw">
            {faites.length} / {lessons.length}
          </p>
        </div>
        <div className="mt-4">
          <ZigzagProgress done={faites.length} total={lessons.length} height={56} />
        </div>
        {totalPosees > 0 && (
          <p className="mt-4 text-sm text-sage">
            {totalJustes} bonnes réponses sur {totalPosees} questions passées.
          </p>
        )}
      </div>

      <ul className="mt-8 space-y-3">
        {rows.map(({ lesson, row }) => {
          const acquise = estAcquise(row);
          return (
            <li key={lesson.slug} className="card flex items-center gap-4 p-5">
              <div className="flex-1">
                <p className="font-display text-lg text-raffia">
                  {lesson.kiTitle}
                </p>
                <p className="text-sm text-sage">{lesson.title}</p>
              </div>
              {row ? (
                <span
                  className={`font-mark text-sm ${
                    acquise ? "text-straw" : "text-cord"
                  }`}
                >
                  {row.score}/{row.total}
                </span>
              ) : (
                <Link
                  href={`/quiz/${lesson.slug}`}
                  className="font-mark text-xs text-sage hover:text-raffia"
                >
                  À faire →
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      {totalPosees === 0 && (
        <p className="mt-8 text-sage">
          Rien à afficher pour l&apos;instant.{" "}
          <Link href="/lecons" className="text-straw underline">
            Commencez par la première leçon
          </Link>
          .
        </p>
      )}
    </div>
  );
}
