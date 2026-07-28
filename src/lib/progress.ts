import { createClient } from "@/lib/supabase/server";

export type ProgressRow = {
  lesson_slug: string;
  score: number;
  total: number;
  updated_at: string;
};

/** Retourne la progression de l'utilisateur connecté, indexée par slug. */
export async function getProgressMap(): Promise<Record<string, ProgressRow>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return {};

  const { data, error } = await supabase
    .from("progress")
    .select("lesson_slug, score, total, updated_at")
    .eq("user_id", user.id);

  if (error || !data) return {};

  return Object.fromEntries(data.map((row) => [row.lesson_slug, row as ProgressRow]));
}

/** Une leçon compte comme acquise à partir de 70 % de bonnes réponses. */
export const SEUIL = 0.7;

export function estAcquise(row?: ProgressRow) {
  if (!row || row.total === 0) return false;
  return row.score / row.total >= SEUIL;
}
