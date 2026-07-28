"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import type { Question } from "@/data/lessons";
import { saveScore } from "../actions";

type Props = {
  slug: string;
  kiTitle: string;
  questions: Question[];
};

export default function QuizRunner({ slug, kiTitle, questions }: Props) {
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [fini, setFini] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const q = questions[index];
  const repondu = choix !== null;
  const juste = choix === q?.answer;

  function choisir(i: number) {
    if (repondu) return;
    setChoix(i);
    if (i === questions[index].answer) setScore((s) => s + 1);
  }

  function suivant() {
    const dernier = index === questions.length - 1;
    if (!dernier) {
      setIndex((i) => i + 1);
      setChoix(null);
      return;
    }
    const total = questions.length;
    const final = score;
    setFini(true);
    startTransition(async () => {
      const res = await saveScore(slug, final, total);
      setMessage(res.message);
    });
  }

  function recommencer() {
    setIndex(0);
    setChoix(null);
    setScore(0);
    setFini(false);
    setMessage("");
  }

  if (fini) {
    const pct = Math.round((score / questions.length) * 100);
    const acquis = pct >= 70;
    return (
      <div className="card p-8 text-center rise">
        <p className="eyebrow">{kiTitle}</p>
        <p className="mt-4 font-display text-5xl text-straw">
          {score}
          <span className="text-2xl text-sage"> / {questions.length}</span>
        </p>
        <p className="mt-4 text-sage">
          {acquis
            ? "Leçon acquise. Le chevron correspondant est rempli."
            : "Il manque 70 % pour valider la leçon. Relisez-la et retentez."}
        </p>
        {pending && <p className="mt-3 text-sm text-sage/70">Enregistrement…</p>}
        {message && !pending && (
          <p className="mt-3 text-sm text-sage/70">{message}</p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={recommencer}
            className="rounded-card border border-hill-line px-5 py-3 text-raffia transition-colors hover:border-straw"
          >
            Refaire le quiz
          </button>
          <Link
            href="/progression"
            className="rounded-card bg-straw px-5 py-3 font-medium text-hill transition-opacity hover:opacity-90"
          >
            Voir ma progression
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rise">
      <div className="flex items-baseline justify-between">
        <p className="eyebrow">
          Question {index + 1} / {questions.length}
        </p>
        <p className="font-mark text-sm text-straw">{score} bonnes</p>
      </div>

      <div className="mt-3 h-1 w-full overflow-hidden rounded bg-hill-line">
        <div
          className="h-full bg-straw transition-all duration-300"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>

      <h2 className="mt-7 font-display text-2xl text-raffia">{q.prompt}</h2>

      <ul className="mt-6 space-y-3">
        {q.options.map((opt, i) => {
          const estBonne = i === q.answer;
          let classes =
            "w-full rounded-card border px-4 py-3 text-left transition-colors ";
          if (!repondu) {
            classes += "border-hill-line bg-hill-surface hover:border-straw";
          } else if (estBonne) {
            classes += "border-straw bg-straw/15 text-raffia";
          } else if (i === choix) {
            classes += "border-cord bg-cord/15 text-raffia";
          } else {
            classes += "border-hill-line/50 text-sage/60";
          }
          return (
            <li key={opt}>
              <button
                type="button"
                onClick={() => choisir(i)}
                disabled={repondu}
                className={classes}
              >
                {opt}
              </button>
            </li>
          );
        })}
      </ul>

      {repondu && (
        <div className="mt-6">
          <p className={juste ? "text-straw" : "text-cord"}>
            {juste ? "Ni vyo — c'est juste." : "Oya — la bonne réponse est en jaune."}
          </p>
          {q.explain && <p className="mt-2 text-sm text-sage">{q.explain}</p>}
          <button
            onClick={suivant}
            className="mt-5 rounded-card bg-straw px-5 py-3 font-medium text-hill transition-opacity hover:opacity-90"
          >
            {index === questions.length - 1 ? "Terminer" : "Question suivante"}
          </button>
        </div>
      )}
    </div>
  );
}
