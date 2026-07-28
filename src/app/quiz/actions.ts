"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function saveScore(slug: string, score: number, total: number) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false, message: "Session expirée." };

  // On ne remplace le résultat que s'il est meilleur que le précédent.
  const { data: existing } = await supabase
    .from("progress")
    .select("score, total")
    .eq("user_id", user.id)
    .eq("lesson_slug", slug)
    .maybeSingle();

  const ancien = existing ? existing.score / existing.total : -1;
  const nouveau = total > 0 ? score / total : 0;

  if (nouveau >= ancien) {
    const { error } = await supabase.from("progress").upsert(
      {
        user_id: user.id,
        lesson_slug: slug,
        score,
        total,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,lesson_slug" }
    );
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/progression");
  revalidatePath("/lecons");
  return { ok: true, message: "Résultat enregistré." };
}
