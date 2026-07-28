import type { Metadata } from "next";
import { Fraunces, Karla, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["SOFT", "WONK", "opsz"],
});

const body = Karla({ subsets: ["latin"], variable: "--font-body" });

const mark = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mark",
});

export const metadata: Metadata = {
  title: "Ikirundi — apprendre le kirundi",
  description:
    "Leçons, lexique et quiz pour apprendre le kirundi, la langue nationale du Burundi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${display.variable} ${body.variable} ${mark.variable} font-body min-h-screen`}
      >
        <Nav />
        <main className="mx-auto max-w-4xl px-5 py-10">{children}</main>
        <footer className="mx-auto max-w-4xl px-5 pb-12 pt-6 text-sm text-sage/70">
          Contenu pédagogique à vérifier auprès d&apos;un locuteur natif avant
          tout usage sérieux.
        </footer>
      </body>
    </html>
  );
}
