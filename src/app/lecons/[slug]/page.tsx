import Link from "next/link";
import { notFound } from "next/navigation";
import PhraseRow from "@/components/PhraseRow";
import { getLesson, lessons } from "@/data/lessons";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export default async function LeconPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const i = lessons.findIndex((l) => l.slug === slug);
  const suivante = lessons[i + 1];

  return (
    <article className="rise">
      <Link href="/lecons" className="eyebrow hover:text-raffia">
        ← Toutes les leçons
      </Link>
      <p className="mt-6 font-mark text-sm text-straw">
        Leçon {String(i + 1).padStart(2, "0")}
      </p>
      <h1 className="mt-2 font-display text-4xl text-raffia">
        {lesson.kiTitle}
      </h1>
      <p className="mt-1 text-lg text-sage">{lesson.title}</p>
      <p className="mt-4 max-w-xl text-sage">{lesson.summary}</p>

      <h2 className="eyebrow mt-10">Vocabulaire</h2>
      <ul className="card mt-3 px-6 py-2">
        {lesson.phrases.map((p) => (
          <PhraseRow key={p.ki} phrase={p} />
        ))}
      </ul>

      {lesson.dialogue && (
        <>
          <h2 className="eyebrow mt-10">En situation</h2>
          <div className="mt-3 space-y-3">
            {lesson.dialogue.map((line, n) => (
              <div
                key={n}
                className={`flex ${line.who === "B" ? "justify-end" : ""}`}
              >
                <div
                  className={`max-w-[85%] rounded-card border px-4 py-3 ${
                    line.who === "A"
                      ? "border-hill-line bg-hill-surface"
                      : "border-straw/40 bg-straw/10"
                  }`}
                >
                  <p className="font-mark text-[0.65rem] uppercase tracking-widest text-sage/70">
                    {line.name}
                  </p>
                  <p className="mt-1 font-display text-lg text-raffia">
                    {line.ki}
                  </p>
                  <p className="mt-0.5 text-sm text-sage">{line.fr}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {lesson.tips && lesson.tips.length > 0 && (
        <>
          <h2 className="eyebrow mt-10">À retenir</h2>
          <ul className="mt-3 space-y-3">
            {lesson.tips.map((t) => (
              <li
                key={t}
                className="rounded-card border-l-2 border-straw bg-hill-surface px-4 py-3 text-sm text-sage"
              >
                {t}
              </li>
            ))}
          </ul>
        </>
      )}

      {lesson.culture && (
        <>
          <h2 className="eyebrow mt-10">Note culturelle</h2>
          <p className="card weave mt-3 p-5 text-sage">{lesson.culture}</p>
        </>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href={`/quiz/${lesson.slug}`}
          className="rounded-card bg-straw px-5 py-3 font-medium text-hill transition-opacity hover:opacity-90"
        >
          Passer le quiz ({lesson.quiz.length} questions)
        </Link>
        {suivante && (
          <Link
            href={`/lecons/${suivante.slug}`}
            className="rounded-card border border-hill-line px-5 py-3 text-raffia transition-colors hover:border-straw"
          >
            Leçon suivante : {suivante.kiTitle}
          </Link>
        )}
      </div>
    </article>
  );
}
