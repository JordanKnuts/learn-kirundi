"use client";

import { useActionState, use } from "react";
import { sendMagicLink, type AuthState } from "../actions";

const initial: AuthState = { status: "idle", message: "" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ suite?: string; erreur?: string }>;
}) {
  const params = use(searchParams);
  const [state, formAction, pending] = useActionState(sendMagicLink, initial);

  return (
    <div className="mx-auto max-w-md rise">
      <p className="eyebrow">Injira — entrer</p>
      <h1 className="mt-3 font-display text-3xl text-raffia">
        Votre progression vous suit
      </h1>
      <p className="mt-3 text-sage">
        Entrez votre email : vous recevrez un lien de connexion, sans mot de
        passe à retenir.
      </p>

      <form action={formAction} className="mt-8 space-y-4">
        <input type="hidden" name="suite" value={params.suite ?? "/lecons"} />
        <label className="block">
          <span className="eyebrow">Adresse email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="vous@exemple.com"
            className="mt-2 w-full rounded-card border border-hill-line bg-hill-surface px-4 py-3 text-raffia placeholder:text-sage/50"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-card bg-straw px-4 py-3 font-medium text-hill transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Envoi…" : "Recevoir le lien"}
        </button>
      </form>

      {params.erreur && state.status === "idle" && (
        <p className="mt-4 text-sm text-cord">
          Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.
        </p>
      )}
      {state.status !== "idle" && (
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
