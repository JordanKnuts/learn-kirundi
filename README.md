# Ikirundi

Application d'apprentissage du kirundi, la langue nationale du Burundi.
Sept leçons avec dialogues, une référence grammaticale, un lexique consultable,
des quiz et un suivi de progression par compte utilisateur.

**Stack** : Next.js 15.5.22 (App Router, TypeScript) · Supabase (Auth + Postgres) · Tailwind CSS · déploiement Vercel.

> ⚠️ Ne pas rétrograder Next.js en dessous de **15.5.7**. Les versions
> antérieures sont vulnérables à CVE-2025-66478 (RCE via le protocole RSC), et
> Vercel refuse automatiquement de déployer une application qui les embarque.

---

## 1. Créer le dépôt GitHub

```bash
cd kirundi-app
git init
git add .
git commit -m "Ikirundi : première version"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/VOTRE-REPO.git
git push -u origin main
```

## 2. Préparer Supabase

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Ouvrez **SQL Editor**, collez le contenu de `supabase/schema.sql`, exécutez.
3. Dans **Project Settings → API**, relevez `Project URL` et la clé `anon public`.
4. Dans **Authentication → URL Configuration**, réglez :
   - *Site URL* : l'URL Vercel de production (ex. `https://ikirundi.vercel.app`)
   - *Redirect URLs* : ajoutez `https://votre-domaine.vercel.app/auth/callback`
     et `http://localhost:3000/auth/callback`

La connexion se fait par lien magique envoyé par email — aucun mot de passe à gérer.

## 3. Lancer en local

```bash
npm install
cp .env.example .env.local   # puis remplissez les trois valeurs
npm run dev
```

## 4. Déployer sur Vercel

1. Sur [vercel.com](https://vercel.com) → **Add New → Project** → importez le dépôt GitHub.
2. Framework détecté automatiquement : Next.js. Rien à changer dans les réglages de build.
3. Ajoutez les variables d'environnement :

| Variable | Valeur |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | l'URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | la clé `anon public` |
| `NEXT_PUBLIC_SITE_URL` | l'URL de production Vercel, sans slash final |

4. **Deploy**. Après le premier déploiement, revenez régler `NEXT_PUBLIC_SITE_URL`
   avec l'URL définitive, puis redéployez — c'est elle qui construit le lien de
   connexion envoyé par email.

---

## Contenu

**Huit leçons**, chacune avec vocabulaire (prononciation approchée incluse),
dialogue en situation, points à retenir, note culturelle et quiz :

1. `amahoro` — Saluer
2. `kwimenyekanisha` — Se présenter
3. `imibare` — Compter jusqu'à 20
4. `umuryango` — La famille
5. `ku-isoko` — Au marché
6. `uyu-munsi` — Le quotidien
7. `amabara` — Les couleurs
8. `iminsi` — Les jours de la semaine

**Onze sections de grammaire** (`/grammaire`, accessible sans compte) :
prononciation, classes nominales, singulier/pluriel, pronoms et préfixes
verbaux, conjugaison, négation, questions, ordre des mots et copule *ni*,
expression du lieu, accord des numéraux, verbes essentiels.

**Lexique** de plus de 180 entrées, recherche bidirectionnelle et filtres par
catégorie.

## Structure

```
src/
├── app/
│   ├── page.tsx              accueil + bandeau de progression
│   ├── auth/                 connexion par lien magique
│   ├── lecons/               liste et détail des leçons
│   ├── quiz/[slug]/          quiz interactif + enregistrement du score
│   ├── grammaire/            référence grammaticale (accordéon)
│   ├── lexique/              recherche dans le lexique
│   └── progression/          tableau de suivi
├── components/               Nav, ZigzagProgress, PhraseRow
├── data/                     lessons.ts, lexicon.ts, grammar.ts — tout le contenu
└── lib/                      clients Supabase, calcul de progression
```

## Modifier le contenu

Tout le contenu pédagogique tient dans trois fichiers, sans base de données :

- `src/data/lessons.ts` — leçons, vocabulaire, dialogues, astuces, quiz
- `src/data/lexicon.ts` — entrées du lexique et catégories
- `src/data/grammar.ts` — sections de grammaire, sous forme de blocs typés
  (`p`, `rule`, `note`, `table`, `example`)

Ajouter une leçon revient à ajouter un objet dans le tableau `lessons` : les
pages, le quiz et la progression s'y adaptent automatiquement.

## Sources

Le contenu a été vérifié et complété à partir de deux sources documentaires :

- **Kirundi Basic Course**, Foreign Service Institute, Earl W. Stevick (dir.),
  US Department of State — 589 pages, analyse fondée sur l'*Essai de grammaire
  rundi* d'A. E. Meeussen. Source des tableaux de classes nominales, des
  préfixes sujet et objet, des termes de parenté, des jours de la semaine et de
  l'accord des numéraux.
- **Dusome, igitabu c'umwaka wa mbere**, Bujumbura, 1992 — manuel de lecture de
  première année burundais. Source de l'orthographe officielle retenue ici, de
  l'alphabet à 23 lettres et d'une grande part du vocabulaire concret.

Les deux sources divergent sur un point de forme : le FSI note la longueur des
voyelles (*gataanu*) et les tons, le manuel scolaire ne le fait pas. C'est
l'orthographe burundaise courante qui a été retenue, celle que le lecteur
rencontrera au Burundi.

## Corrections apportées

Le contenu reprenait au départ un cours HTML antérieur. Les corrections :

| Forme d'origine | Retenue ici | Raison |
|---|---|---|
| `icyatsi` | `icatsi` | Orthographe kinyarwanda → kirundi |
| `umunyansaka` (noir) | `umukara` | Forme non attestée |
| `icumu` (ciel) | `ijuru` | *Icumu* signifie « lance » |
| `Ni rwa ranga ki?` | `Ni ibara iki?` | Tournure douteuse |
| `Powtora` | `Subiramwo` | Mot manifestement erroné |
| `izinkoko` | `inkoko` | Classe *in-* invariable au pluriel |
| `igitoki / ibitoki` | `igitoke / ibitoke` | Orthographe kirundi |
| `Turabonaye ejo` | `Tuzobonana ejo` | Futur en *-zo-* |

**Réserve importante.** Les corrections vérifiées contre le FSI ou Dusome sont
solides ; les autres relèvent d'un jugement raisonné, non d'une validation par un
locuteur natif. Par ailleurs le kirundi est une langue à
tons, et les tons ne sont notés nulle part ici : deux mots écrits à l'identique
peuvent se distinguer uniquement par la hauteur de la voix. Certaines formes
varient aussi selon les régions (`indwi` / `karindwi` pour « sept »). Faites
relire l'ensemble — et idéalement enregistrer — par un locuteur natif avant d'en
faire un outil d'apprentissage public.
