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
        text: "L'alphabet kirundi compte 23 lettres : a b c d e f g h i j k m n o p r s t u v w y z. Il n'y a ni L, ni Q, ni X — le r couvre à lui seul ce que le français répartit entre r et l.",
      },
      {
        type: "rule",
        text: "Une voyelle doublée est une voyelle longue, et cette longueur peut distinguer deux mots.",
      },
      {
        type: "note",
        text: "Les manuels linguistiques comme le cours du Foreign Service Institute notent la longueur des voyelles en les doublant (gataanu, umunaani) et marquent les tons par des accents. L'orthographe burundaise courante, celle des manuels scolaires, ne fait ni l'un ni l'autre : c'est celle qui est employée ici.",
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
        type: "p",
        text: "Chaque classe porte un numéro, convention partagée par toutes les langues bantoues. À chaque numéro correspond un préfixe sujet, qui s'attache au verbe, et un préfixe objet, qui s'insère à l'intérieur du verbe.",
      },
      {
        type: "table",
        head: ["Classe", "Préfixe sujet", "Préfixe objet", "Contenu typique"],
        rows: [
          ["1", "a-", "-mu-", "une personne (umuntu)"],
          ["2", "ba-", "-ba-", "des personnes (abantu)"],
          ["3", "u-", "-wu-", "umuduga, umuti"],
          ["4", "i-", "-yi-", "pluriel de 3 (imiduga)"],
          ["5", "ri-", "-ri-", "ijambo, iryinyo"],
          ["6", "ya-", "-ya-", "amazi, amata, amagi"],
          ["7", "ki-", "-ki-", "ikintu, igitabo"],
          ["8", "bi-", "-bi-", "ibintu, ibitabo"],
          ["9", "i-", "-yi-", "inzu, inyama"],
          ["10", "zi-", "-zi-", "pluriel de 9 (impuzu)"],
          ["11", "ru-", "-ru-", "urugo, ururimi"],
          ["12", "ka-", "-ka-", "diminutif (akana)"],
          ["13", "tu-", "-tu-", "pluriel de 12 (utwana)"],
          ["14", "bu-", "-bu-", "abstraits (ubuki, ubururu)"],
          ["15", "ku-", "-ku-", "infinitifs (kuvuga)"],
          ["16", "ha-", "-ha-", "lieu précis"],
          ["18", "mu-", "—", "lieu : à l'intérieur"],
        ],
      },
      { type: "example", ki: "Baguriisha ibitabo.", fr: "Ils vendent des livres." },
      { type: "example", ki: "Barabiguriisha.", fr: "Ils les vendent.", note: "Classe 8 : le -bi- reprend ibitabo à l'intérieur du verbe." },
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
        type: "rule",
        text: "Pour dire « être en train de », on emploie une tournure en deux temps : sujet + -riko, puis le verbe conjugué au présent.",
      },
      { type: "example", ki: "Mama ariko aratonora igitoke.", fr: "Maman est en train d'éplucher la banane.", note: "a-riko a-ra-tonora : le sujet est repris deux fois." },
      { type: "example", ki: "Abana bariko barakina umupira.", fr: "Les enfants sont en train de jouer au ballon.", note: "Au pluriel, ba- des deux côtés." },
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
    id: "nombres",
    title: "Compter et accorder les nombres",
    lead: "Compter à voix haute et compter des choses ne se disent pas de la même façon : le numéral s'accorde avec ce qu'il dénombre.",
    blocks: [
      {
        type: "rule",
        text: "La série qu'on récite — rimwe, kabiri, gatatu, kane, gatanu — sert à énumérer dans le vide. Dès qu'un nom est compté, le numéral reprend le préfixe de la classe de ce nom.",
      },
      {
        type: "table",
        head: ["Nom compté", "Sa classe", "« trois »"],
        rows: [
          ["abana (enfants)", "2 : aba-", "abana batatu"],
          ["ibitabo (livres)", "8 : ibi-", "ibitabo bitatu"],
          ["imyaka (années)", "4 : imi-", "imyaka itatu"],
          ["inzu (maisons)", "10", "inzu zitatu"],
        ],
      },
      {
        type: "rule",
        text: "Au-delà de dix, on additionne avec na : icumi na… Les dizaines se construisent avec mirongo, « dizaines » : mirongo ibiri, vingt.",
      },
      { type: "example", ki: "Ufise abana bangahe?", fr: "Combien d'enfants as-tu ?", note: "-ngahe s'accorde lui aussi : ba-ngahe." },
      { type: "example", ki: "Mfise abana batatu.", fr: "J'ai trois enfants." },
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
