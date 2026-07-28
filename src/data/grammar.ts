export type Block =
  | { type: "p"; text: string }
  | { type: "rule"; text: string }
  | { type: "note"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "example"; ki: string; fr: string; note?: string };

export type Section = {
  id: string;
  title: string;
  lead: string;
  blocks: Block[];
};

export const grammar: Section[] = [
  {
    id: "prononciation",
    title: "Prononciation et alphabet",
    lead: "Le kirundi s'écrit en alphabet latin et se lit très régulièrement — à quelques pièges près.",
    blocks: [
      {
        type: "table",
        head: ["Lettre", "Se prononce", "Exemple"],
        rows: [
          ["c", "tch", "cumi → tchoumi (dix)"],
          ["sh", "ch", "ishure → ichouré (école)"],
          ["ny", "gn", "inyama → ignama (viande)"],
          ["j", "dj (souvent)", "ejo → édjo (hier / demain)"],
          ["r", "r roulé, proche du l", "urakoze"],
          ["u", "ou", "umuntu → oumountou"],
        ],
      },
      {
        type: "rule",
        text: "Une voyelle doublée est une voyelle longue, et cette longueur peut distinguer deux mots.",
      },
      {
        type: "note",
        text: "Le kirundi est une langue à tons : la hauteur de la voix change le sens. Les tons ne s'écrivent pas dans l'orthographe courante, donc aucun cours écrit ne peut les transmettre. Écouter un locuteur natif n'est pas un supplément, c'est une nécessité.",
      },
    ],
  },
  {
    id: "classes",
    title: "Les classes nominales",
    lead: "Le kirundi n'a ni masculin ni féminin. À la place, chaque nom appartient à une classe, reconnaissable à son préfixe.",
    blocks: [
      {
        type: "rule",
        text: "La classe du nom commande tout le reste de la phrase : l'adjectif, le verbe, le possessif et le pronom s'accordent sur elle.",
      },
      {
        type: "table",
        head: ["Contenu de la classe", "Singulier", "Pluriel", "Exemple"],
        rows: [
          ["Personnes", "umu- / umw-", "aba- / ab-", "umuntu → abantu (personne)"],
          ["Arbres, objets longs", "umu- / umi-", "imi-", "umusi → imisi (jour)"],
          ["Objets, choses", "igi- / ic-", "ibi- / ivy-", "igitoke → ibitoke (banane)"],
          ["Animaux, objets divers", "in- / im-", "in- / im-", "inzu → inzu (maison)"],
          ["Liquides et matières", "—", "ama-", "amazi, amata (eau, lait)"],
          ["Petites choses", "aka- / ak-", "utu- / udu-", "akazi → udukazi (petit travail)"],
          ["Notions abstraites", "ubu- / ub-", "—", "ubururu (le bleu), ubuki (le miel)"],
          ["Infinitifs", "ku- / kw- / gu-", "—", "kuvuga (parler)"],
        ],
      },
      {
        type: "note",
        text: "Inutile de mémoriser ce tableau au départ. Retenez seulement qu'il n'y a pas de « le / la » fixe, et que le début du mot porte l'information que le français met à la fin.",
      },
    ],
  },
  {
    id: "pluriel",
    title: "Singulier et pluriel",
    lead: "Le pluriel ne s'ajoute pas à la fin du mot : il remplace le préfixe du début.",
    blocks: [
      {
        type: "table",
        head: ["Singulier", "Pluriel", "Sens"],
        rows: [
          ["umuntu", "abantu", "personne → personnes"],
          ["umwana", "abana", "enfant → enfants"],
          ["umugabo", "abagabo", "homme → hommes"],
          ["umuvyeyi", "abavyeyi", "parent → parents"],
          ["igitoke", "ibitoke", "banane → bananes"],
          ["ishure", "amashure", "école → écoles"],
          ["inzu", "inzu", "maison → maisons (invariable)"],
        ],
      },
      {
        type: "rule",
        text: "Certaines classes, comme in-/im-, ne changent pas au pluriel. Seul le contexte ou l'accord du verbe indique le nombre.",
      },
      { type: "example", ki: "Umwana ari mu nzu.", fr: "L'enfant est dans la maison." },
      { type: "example", ki: "Abana bari mu nzu.", fr: "Les enfants sont dans la maison.", note: "a- → ba- : le verbe suit le nom." },
    ],
  },
  {
    id: "pronoms",
    title: "Pronoms et préfixes verbaux",
    lead: "Il existe deux séries : les pronoms libres, qu'on emploie pour insister, et les préfixes collés au verbe, qui sont obligatoires.",
    blocks: [
      {
        type: "table",
        head: ["Personne", "Pronom libre", "Préfixe verbal"],
        rows: [
          ["je", "jewe", "n- / m-"],
          ["tu", "wewe", "u- / w-"],
          ["il, elle", "we", "a- / y-"],
          ["nous", "twebwe", "tu- / tw-"],
          ["vous", "mwebwe", "mu- / mw-"],
          ["ils, elles", "bo", "ba- / b-"],
        ],
      },
      {
        type: "rule",
        text: "Le préfixe suffit à porter le sujet. Le pronom libre ne s'ajoute que pour insister ou pour opposer.",
      },
      { type: "example", ki: "Ndavuga igifaransa.", fr: "Je parle français." },
      { type: "example", ki: "Jewe ndavuga igifaransa.", fr: "Moi, je parle français.", note: "Insistance." },
    ],
  },
  {
    id: "conjugaison",
    title: "Conjugaison et temps",
    lead: "Un verbe conjugué s'assemble comme un train : sujet + marque de temps + radical.",
    blocks: [
      {
        type: "rule",
        text: "Présent : préfixe sujet + -ra- + radical. Futur : + -zo-. Passé accompli : + -ra- et la finale du radical devient -ye.",
      },
      {
        type: "table",
        head: ["Temps", "Marque", "kuvuga (parler)", "Sens"],
        rows: [
          ["Présent", "-ra-", "ndavuga", "je parle"],
          ["Futur", "-zo-", "nzovuga", "je parlerai"],
          ["Passé", "-ra- + -ye", "naravuze", "j'ai parlé"],
        ],
      },
      {
        type: "table",
        head: ["Personne", "Présent de kuvuga"],
        rows: [
          ["jewe", "ndavuga"],
          ["wewe", "uravuga"],
          ["we", "aravuga"],
          ["twebwe", "turavuga"],
          ["mwebwe", "muravuga"],
          ["bo", "baravuga"],
        ],
      },
      { type: "example", ki: "Tuzobonana ejo.", fr: "Nous nous verrons demain.", note: "tu- (nous) + -zo- (futur)." },
      {
        type: "note",
        text: "Les formes varient selon la première lettre du radical (n- devient m-, ku- devient gu-). Ces adaptations s'apprennent surtout à l'oreille.",
      },
    ],
  },
  {
    id: "negation",
    title: "La négation",
    lead: "Une seule marque au début du verbe, là où le français en met deux autour.",
    blocks: [
      {
        type: "rule",
        text: "À la première personne, la négation est si-. Aux autres personnes, elle est nti-, fondue avec le préfixe sujet.",
      },
      {
        type: "table",
        head: ["Affirmatif", "Négatif", "Sens"],
        rows: [
          ["ndumva", "sinumva", "je comprends → je ne comprends pas"],
          ["ndazi", "sinzi", "je sais → je ne sais pas"],
          ["uravuga", "ntuvuga", "tu parles → tu ne parles pas"],
          ["aragenda", "ntagenda", "il part → il ne part pas"],
          ["turashaka", "ntidushaka", "nous voulons → nous ne voulons pas"],
          ["baraza", "ntibaza", "ils viennent → ils ne viennent pas"],
        ],
      },
      { type: "example", ki: "Sinumva. Subiramwo, ndakwinginze.", fr: "Je ne comprends pas. Répète, s'il te plaît." },
      { type: "example", ki: "Sinzi.", fr: "Je ne sais pas.", note: "Sans doute la phrase la plus utile des débuts." },
    ],
  },
  {
    id: "questions",
    title: "Poser une question",
    lead: "Pas d'inversion ni de « est-ce que » : le mot interrogatif se place le plus souvent à la fin.",
    blocks: [
      {
        type: "table",
        head: ["Mot", "Sens", "Exemple"],
        rows: [
          ["nde?", "qui ?", "Witwa nde? (comment t'appelles-tu ?)"],
          ["iki?", "quoi ?", "Ni ibara iki? (c'est quelle couleur ?)"],
          ["he?", "où ?", "Ugiye he? (où vas-tu ?)"],
          ["ryari?", "quand ?", "Uzoza ryari? (quand viendras-tu ?)"],
          ["gute?", "comment ?", "Bigenda gute? (comment ça se passe ?)"],
          ["kubera iki?", "pourquoi ?", "Kubera iki? (pourquoi ?)"],
          ["-ngahe?", "combien ?", "Ni angahe? (c'est combien ?)"],
        ],
      },
      {
        type: "rule",
        text: "Une question par oui ou non ne change pas l'ordre des mots : seule l'intonation monte à la fin.",
      },
      { type: "example", ki: "Uravuga igifaransa?", fr: "Parles-tu français ?", note: "Même phrase qu'à l'affirmatif." },
    ],
  },
  {
    id: "ordre",
    title: "Ordre des mots et copule ni",
    lead: "Sujet, verbe, complément — comme en français. Mais l'adjectif suit le nom, et « être » disparaît souvent.",
    blocks: [
      {
        type: "rule",
        text: "Pour dire « c'est… », on emploie ni, sans conjugaison ni accord.",
      },
      { type: "example", ki: "Ni meza.", fr: "C'est bon.", note: "Aucun verbe conjugué." },
      { type: "example", ki: "Ni umutuku.", fr: "C'est rouge." },
      { type: "example", ki: "Inzu nziza.", fr: "Une belle maison.", note: "L'adjectif se place après le nom et s'accorde avec sa classe." },
      { type: "example", ki: "Inzu yanje.", fr: "Ma maison.", note: "Le possessif suit également le nom." },
    ],
  },
  {
    id: "lieu",
    title: "Exprimer le lieu",
    lead: "Le lieu se marque par un petit préfixe collé devant le nom, là où le français emploie une préposition.",
    blocks: [
      {
        type: "table",
        head: ["Préfixe", "Sens", "Exemple"],
        rows: [
          ["i-", "à (ville, pays)", "i Bujumbura (à Bujumbura)"],
          ["ku- / kw-", "à, sur, vers", "ku isoko (au marché), kw'ishure (à l'école)"],
          ["mu-", "dans, à l'intérieur", "mu nzu (dans la maison), mu Burundi (au Burundi)"],
          ["ha-", "ici, là (endroit précis)", "ngaha (ici)"],
        ],
      },
      { type: "example", ki: "Ndi mu nzu.", fr: "Je suis à la maison." },
      { type: "example", ki: "Ngiye ku kazi.", fr: "Je vais au travail." },
      { type: "example", ki: "Ntuye i Bujumbura.", fr: "J'habite à Bujumbura." },
    ],
  },
  {
    id: "verbes",
    title: "Verbes essentiels et phrases de survie",
    lead: "Une dizaine de verbes couvrent l'essentiel des échanges quotidiens. L'infinitif commence toujours par ku-, kw- ou gu-.",
    blocks: [
      {
        type: "table",
        head: ["Infinitif", "Sens", "À la première personne"],
        rows: [
          ["kuvuga", "parler", "ndavuga (je parle)"],
          ["kwumva", "entendre, comprendre", "ndumva (je comprends)"],
          ["kumenya", "savoir", "ndazi (je sais)"],
          ["gushaka", "vouloir, chercher", "ndashaka (je veux)"],
          ["kugenda", "aller, partir", "ndagenda (je pars)"],
          ["kuza", "venir", "ndaza (je viens)"],
          ["gufungura", "manger", "ndafungura (je mange)"],
          ["kunywa", "boire", "ndanywa (je bois)"],
          ["kugura", "acheter", "ndagura (j'achète)"],
          ["gukunda", "aimer", "ndagukunda (je t'aime)"],
        ],
      },
      { type: "example", ki: "Sinumva.", fr: "Je ne comprends pas." },
      { type: "example", ki: "Uvuga buhoro, ndakwinginze.", fr: "Parle lentement, s'il te plaît." },
      { type: "example", ki: "Uravuga igifaransa?", fr: "Parles-tu français ?" },
      { type: "example", ki: "Mfasha, ndakwinginze.", fr: "Aide-moi, s'il te plaît." },
      { type: "example", ki: "Nawe?", fr: "Et toi ?", note: "Le petit mot qui relance toute conversation." },
    ],
  },
];
