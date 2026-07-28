import Link from "next/link";
import ZigzagProgress from "@/components/ZigzagProgress";
import { lessons } from "@/data/lessons";
import { lexicon } from "@/data/lexicon";
import { getProgressMap, estAcquise } from "@/lib/progress";

export default async function Home() {
  const progress = await getProgressMap();
  const done = lessons.filter((l) => estAcquise(progress[l.slug])).length;

  return (
    <div className="rise">
      <p className="eyebrow">Ururimi rw&apos;Uburundi</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-raffia sm:text-5xl">
        Amahoro veut dire « la paix ». C&apos;est aussi comme ça qu&apos;on dit
        bonjour.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-sage">
        Le kirundi est la langue de douze millions de personnes au Burundi.
        Sept leçons, une grammaire, un lexique et des quiz pour la prendre en
        main.
      </p>

      <div className="mt-10 card weave p-6">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Votre tressage</p>
          <p className="font-mark text-sm text-straw">
            {done} / {lessons.length}
          </p>
        </div>
        <div className="mt-4">
          <ZigzagProgress done={done} total={lessons.length} />
        </div>
        <p className="mt-4 text-sm text-sage">
          Chaque chevron acquis se remplit, comme les fibres d&apos;un panier
          agaseke.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/lecons"
          className="rounded-card bg-straw px-5 py-3 font-medium text-hill transition-opacity hover:opacity-90"
        >
          Commencer les leçons
        </Link>
        <Link
          href="/grammaire"
          className="rounded-card border border-hill-line px-5 py-3 text-raffia transition-colors hover:border-straw"
        >
          Comprendre la grammaire
        </Link>
        <Link
          href="/lexique"
          className="rounded-card border border-hill-line px-5 py-3 text-raffia transition-colors hover:border-straw"
        >
          Ouvrir le lexique ({lexicon.length} mots)
        </Link>
      </div>

      <section className="mt-14">
        <h2 className="eyebrow">Trois choses à savoir avant de commencer</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <dt className="font-display text-lg text-raffia">Les tons</dt>
            <dd className="mt-2 text-sm text-sage">
              La hauteur de la voix change le sens. Elle ne s&apos;écrit pas :
              écouter des locuteurs reste indispensable.
            </dd>
          </div>
          <div className="card p-5">
            <dt className="font-display text-lg text-raffia">Les préfixes</dt>
            <dd className="mt-2 text-sm text-sage">
              Tout se joue au début du mot : umu- une personne, aba- plusieurs,
              n- pour « je », ku- pour l&apos;infinitif.
            </dd>
          </div>
          <div className="card p-5">
            <dt className="font-display text-lg text-raffia">Le kinyarwanda</dt>
            <dd className="mt-2 text-sm text-sage">
              Très proche du kirundi, mais l&apos;orthographe diffère : le vert
              s&apos;écrit icatsi ici, icyatsi au Rwanda.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
