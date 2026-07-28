import Link from "next/link";
import { notFound } from "next/navigation";
import QuizRunner from "./QuizRunner";
import { getLesson, lessons } from "@/data/lessons";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  return (
    <div>
      <Link href={`/lecons/${lesson.slug}`} className="eyebrow hover:text-raffia">
        ← Revoir la leçon
      </Link>
      <div className="mt-6">
        <QuizRunner
          slug={lesson.slug}
          kiTitle={lesson.kiTitle}
          questions={lesson.quiz}
        />
      </div>
    </div>
  );
}
