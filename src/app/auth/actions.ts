"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { status: "idle" | "sent" | "error"; message: string };

/** Connexion sans mot de passe : un lien est envoyé par email. */
export async function sendMagicLink(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const suite = String(formData.get("suite") ?? "/lecons");

  if (!email.includes("@")) {
    return { status: "error", message: "Entrez une adresse email valide." };
  }

  const supabase = await createClient();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${site}/auth/callback?suite=${encodeURIComponent(suite)}`,
    },
  });

  if (error) {
    const quota = error.message.toLowerCase().includes("rate limit");
    return {
      status: "error",
      message: quota
        ? "Trop d'emails envoyés depuis ce projet. Réessayez dans une heure, ou connectez-vous avec un mot de passe."
        : error.message,
    };
  }

  return {
    status: "sent",
    message: `Lien envoyé à ${email}. Ouvrez-le dans ce même navigateur.`,
  };
}

/** Connexion classique, sans envoi d'email. */
export async function signInWithPassword(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const suite = String(formData.get("suite") ?? "/lecons");

  if (!email.includes("@") || password.length === 0) {
    return { status: "error", message: "Email et mot de passe requis." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { status: "error", message: "Email ou mot de passe incorrect." };
  }

  revalidatePath("/", "layout");
  redirect(suite);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
