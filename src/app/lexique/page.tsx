import LexiconSearch from "./LexiconSearch";

export const metadata = { title: "Lexique — Ikirundi" };

export default function LexiquePage() {
  return (
    <div className="rise">
      <p className="eyebrow">Amajambo</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">Le lexique</h1>
      <p className="mt-3 max-w-xl text-sage">
        Cherchez dans les deux sens, du kirundi vers le français ou l&apos;inverse.
      </p>
      <div className="mt-8">
        <LexiconSearch />
      </div>
    </div>
  );
}
