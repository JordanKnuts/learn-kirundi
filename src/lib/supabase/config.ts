/**
 * Connexion Supabase.
 *
 * Les variables d'environnement l'emportent si elles sont définies ; sinon on
 * retombe sur le projet learn-kirundi. La clé anon est publique par conception
 * (elle est de toute façon envoyée au navigateur) et n'ouvre aucun accès :
 * toutes les tables sont protégées par des politiques RLS.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://vebpqbmorzhvaumwdczk.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlYnBxYm1vcnpodmF1bXdkY3prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNzcyMjEsImV4cCI6MjEwMDc1MzIyMX0.zIsa6CpltxwG31Z8vul8dU90OSwnS9S86fR6oclghqI";
