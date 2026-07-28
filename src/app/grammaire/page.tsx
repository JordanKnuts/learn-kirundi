import GrammarAccordion from "./GrammarAccordion";

export const metadata = { title: "Grammaire — Ikirundi" };

export default function GrammairePage() {
  return (
    <div className="rise">
      <p className="eyebrow">Ingingo z&apos;ururimi</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">
        Comment la langue est construite
      </h1>
      <p className="mt-3 max-w-xl text-sage">
        Dix points de repère, du son au verbe. Pas de masculin ni de féminin en
        kirundi : tout se joue dans les préfixes, au début des mots.
      </p>
      <div className="mt-8">
        <GrammarAccordion />
      </div>
    </div>
  );
}
