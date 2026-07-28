"use client";

import { useActionState, useState, use } from "react";
import {
  sendMagicLink,
  signInWithPassword,
  type AuthState,
} from "../actions";

const initial: AuthState = { status: "idle", message: "" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ suite?: string; erreur?: string }>;
}) {
  const params = use(searchParams);
  const suite = params.suite ?? "/lecons";
  const [mode, setMode] = useState<"lien" | "motdepasse">("lien");

  const [lienState, lienAction, lienPending] = useActionState(
    sendMagicLink,
    initial
  );
  const [mdpState, mdpAction, mdpPending] = useActionState(
    signInWithPassword,
    initial
  );

  const state = mode === "lien" ? lienState : mdpState;
  const pending = mode === "lien" ? lienPending : mdpPending;

  const champ =
    "mt-2 w-full rounded-card border border-hill-line bg-hill-surface px-4 py-3 text-raffia placeholder:text-sage/50";

  return (
    <div className="mx-auto max-w-md rise">
      <p className="eyebrow">Injira — entrer</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">
        Votre progression vous suit
      </h1>

      <div className="mt-6 flex gap-2">
        {(["lien", "motdepasse"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              mode === m
                ? "border-straw bg-straw/15 text-raffia"
                : "border-hill-line text-sage hover:border-straw"
            }`}
          >
            {m === "lien" ? "Lien par email" : "Mot de passe"}
          </button>
        ))}
      </div>

      {mode === "lien" ? (
        <>
          <p className="mt-6 text-sage">
            Entrez votre email : vous recevrez un lien de connexion, sans mot de
            passe à retenir.
          </p>
          <form action={lienAction} className="mt-6 space-y-4">
            <input type="hidden" name="suite" value={suite} />
            <label className="block">
              <span className="eyebrow">Adresse email</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="vous@exemple.com"
                className={champ}
              />
            </label>
            <button
              type="submit"
              disabled={lienPending}
              className="w-full rounded-card bg-straw px-4 py-3 font-medium text-hill transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {lienPending ? "Envoi…" : "Recevoir le lien"}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="mt-6 text-sage">
            Pour les comptes créés avec un mot de passe. Aucun email n&apos;est
            envoyé.
          </p>
          <form action={mdpAction} className="mt-6 space-y-4">
            <input type="hidden" name="suite" value={suite} />
            <label className="block">
              <span className="eyebrow">Adresse email</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="vous@exemple.com"
                className={champ}
              />
            </label>
            <label className="block">
              <span className="eyebrow">Mot de passe</span>
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className={champ}
              />
            </label>
            <button
              type="submit"
              disabled={mdpPending}
              className="w-full rounded-card bg-straw px-4 py-3 font-medium text-hill transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {mdpPending ? "Connexion…" : "Se connecter"}
            </button>
          </form>
        </>
      )}

      {params.erreur && state.status === "idle" && (
        <p className="mt-4 text-sm text-cord">
          Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.
        </p>
      )}
      {state.status !== "idle" && !pending && (
        <p
          className={`mt-4 text-sm ${
            state.status === "error" ? "text-cord" : "text-straw"
          }`}
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
