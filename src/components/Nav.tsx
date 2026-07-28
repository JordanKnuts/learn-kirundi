import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

const links = [
  { href: "/lecons", label: "Leçons" },
  { href: "/grammaire", label: "Grammaire" },
  { href: "/lexique", label: "Lexique" },
  { href: "/progression", label: "Progression" },
];

export default async function Nav() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-hill-line bg-hill/90 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4">
        <Link href="/" className="font-display text-lg tracking-tight text-raffia">
          Ikirundi
        </Link>
        <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sage transition-colors hover:text-raffia"
            >
              {l.label}
            </Link>
          ))}
        </div>
        {user ? (
          <form action={signOut}>
            <button type="submit" className="eyebrow hover:text-raffia">
              Se déconnecter
            </button>
          </form>
        ) : (
          <Link href="/auth/login" className="eyebrow hover:text-raffia">
            Se connecter
          </Link>
        )}
      </nav>
    </header>
  );
}
