export type Phrase = {
  ki: string;
  fr: string;
  /** Prononciation approchée, à lire à la française. */
  ph?: string;
  note?: string;
};

export type DialogueLine = {
  who: "A" | "B";
  name: string;
  ki: string;
  fr: string;
};

export type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explain?: string;
};

export type Lesson = {
  slug: string;
  kiTitle: string;
  title: string;
  summary: string;
  phrases: Phrase[];
  dialogue?: DialogueLine[];
  tips?: string[];
  culture?: string;
  quiz: Question[];
};

export const lessons: Lesson[] = [
  {
    slug: "amahoro",
    kiTitle: "Amahoro",
    title: "Saluer",
    summary:
      "Le mot amahoro signifie « la paix ». C'est la salutation la plus courante du Burundi, du matin au soir.",
    phrases: [
      { ki: "Amahoro", fr: "Bonjour / Salut", ph: "a-ma-ho-ro", note: "Littéralement : la paix." },
      { ki: "Bwakeye", fr: "Bonjour", ph: "bwa-ké-yé", note: "Le matin, à l'aube." },
      { ki: "Mwiriwe", fr: "Bonjour / Bonsoir", ph: "mwi-ri-wé", note: "L'après-midi et le soir." },
      { ki: "Amakuru?", fr: "Comment vas-tu ?", ph: "a-ma-kou-rou", note: "Littéralement : quelles nouvelles ?" },
      { ki: "Ni meza", fr: "Ça va bien", ph: "ni mé-za", note: "Littéralement : c'est bon." },
      { ki: "Ni meza nyene", fr: "Ça va bien aussi", ph: "ni mé-za gné-né" },
      { ki: "Urakoze", fr: "Merci", ph: "ou-ra-ko-zé", note: "À une seule personne, registre familier." },
      { ki: "Murakoze", fr: "Merci", ph: "mou-ra-ko-zé", note: "Poli, ou à plusieurs personnes." },
      { ki: "Ego", fr: "Oui", ph: "é-go" },
      { ki: "Oya", fr: "Non", ph: "o-ya" },
      { ki: "Umunsi mwiza", fr: "Bonne journée", ph: "ou-moun-si mwi-za" },
      { ki: "Genda neza", fr: "Au revoir", ph: "guèn-da né-za", note: "À celui qui part : « va bien »." },
      { ki: "Sigara neza", fr: "Au revoir", ph: "si-ga-ra né-za", note: "À celui qui reste : « reste bien »." },
    ],
    dialogue: [
      { who: "A", name: "Aline", ki: "Amahoro! Amakuru?", fr: "Bonjour ! Comment vas-tu ?" },
      { who: "B", name: "Pierre", ki: "Ni meza, urakoze. Nawe?", fr: "Ça va bien, merci. Et toi ?" },
      { who: "A", name: "Aline", ki: "Ni meza nyene. Umunsi mwiza!", fr: "Ça va bien aussi. Bonne journée !" },
      { who: "B", name: "Pierre", ki: "Urakoze, genda neza.", fr: "Merci, au revoir." },
    ],
    tips: [
      "Le préfixe mu- marque le pluriel, et sert donc aussi de vouvoiement : urakoze devient murakoze.",
      "On ne se quitte pas avec le même mot des deux côtés : celui qui part entend genda neza, celui qui reste sigara neza.",
    ],
    culture:
      "Amahoro — la paix — sert de salutation quotidienne dans un pays qui a traversé une longue guerre civile. Le mot est aussi le nom du grand stade de Bujumbura.",
    quiz: [
      {
        prompt: "Que signifie littéralement « Amahoro » ?",
        options: ["La paix", "Le matin", "La maison", "Bonne route"],
        answer: 0,
        explain: "Amahoro veut dire « la paix », et sert de salutation à toute heure.",
      },
      {
        prompt: "Comment répond-on à « Amakuru? »",
        options: ["Nitwa Jean", "Ni meza", "Oya", "Mwiriwe"],
        answer: 1,
        explain: "Ni meza : « c'est bon », donc « ça va bien ».",
      },
      {
        prompt: "Quelle salutation utilise-t-on le matin ?",
        options: ["Mwiriwe", "Sigara neza", "Bwakeye", "Murakoze"],
        answer: 2,
      },
      {
        prompt: "Vous dites merci à un groupe de personnes. Vous dites :",
        options: ["Urakoze", "Murakoze", "Ni meza", "Ego"],
        answer: 1,
        explain: "Le préfixe mu- marque le pluriel, et donc aussi le respect.",
      },
      {
        prompt: "Votre ami s'en va, vous restez. Vous lui dites :",
        options: ["Sigara neza", "Genda neza", "Bwakeye", "Amakuru?"],
        answer: 1,
        explain: "On souhaite « va bien » à celui qui part, « reste bien » à celui qui reste.",
      },
      {
        prompt: "« Umunsi mwiza » signifie :",
        options: ["Bonne nuit", "Bonne journée", "Bon appétit", "Bon voyage"],
        answer: 1,
      },
    ],
  },
  {
    slug: "kwimenyekanisha",
    kiTitle: "Kwimenyekanisha",
    title: "Se présenter",
    summary:
      "Dire son nom, d'où l'on vient et où l'on habite. Les préfixes n- (je) et u- (tu) sont la clé de toutes ces phrases.",
    phrases: [
      { ki: "Witwa nde?", fr: "Comment t'appelles-tu ?", ph: "wi-twa ndé" },
      { ki: "Nitwa Maria", fr: "Je m'appelle Maria", ph: "ni-twa Ma-ri-a", note: "Littéralement : je suis appelé(e)." },
      { ki: "Nawe?", fr: "Et toi ?", ph: "na-wé", note: "Forme longue : na wewe." },
      { ki: "Ukomoka he?", fr: "D'où viens-tu ?", ph: "ou-ko-mo-ka hé" },
      { ki: "Nkomoka mu Burundi", fr: "Je viens du Burundi", ph: "nko-mo-ka mou Bou-roun-di" },
      { ki: "Nkomoka mu Bubiligi", fr: "Je viens de Belgique", ph: "nko-mo-ka mou Bou-bi-li-gui" },
      { ki: "Ntuye i Bujumbura", fr: "J'habite à Bujumbura", ph: "ntou-yé i Bou-joum-bou-ra" },
      { ki: "Ndanezerewe", fr: "Je suis content(e)", ph: "nda-né-zé-ré-wé", note: "S'emploie pour dire « enchanté »." },
      { ki: "Uravuga igifaransa?", fr: "Parles-tu français ?", ph: "ou-ra-vou-ga i-gui-fa-ran-sa" },
      { ki: "Ndavuga igifaransa", fr: "Je parle français", ph: "nda-vou-ga i-gui-fa-ran-sa" },
      { ki: "Sinumva", fr: "Je ne comprends pas", ph: "si-noum-va" },
      { ki: "Sinzi", fr: "Je ne sais pas", ph: "sin-zi" },
      { ki: "Uvuga buhoro", fr: "Parle lentement", ph: "ou-vou-ga bou-ho-ro" },
      { ki: "Subiramwo, ndakwinginze", fr: "Répète, s'il te plaît", ph: "sou-bi-ram-wo, nda-kwin-guin-zé" },
    ],
    dialogue: [
      { who: "A", name: "Claire", ki: "Amahoro! Witwa nde?", fr: "Bonjour ! Comment t'appelles-tu ?" },
      { who: "B", name: "Jean", ki: "Nitwa Jean. Nawe?", fr: "Je m'appelle Jean. Et toi ?" },
      { who: "A", name: "Claire", ki: "Nitwa Claire. Ukomoka he?", fr: "Je m'appelle Claire. D'où viens-tu ?" },
      {
        who: "B",
        name: "Jean",
        ki: "Nkomoka mu Bubiligi, ariko ntuye i Bujumbura.",
        fr: "Je viens de Belgique, mais j'habite à Bujumbura.",
      },
      { who: "A", name: "Claire", ki: "Ndanezerewe!", fr: "Enchantée !" },
    ],
    tips: [
      "Le n- initial porte le « je » : nitwa, nkomoka, ntuye, ndavuga. Le u- initial porte le « tu » : witwa, ukomoka, uravuga.",
      "Sinumva et sinzi commencent tous deux par si-, la marque de la négation à la première personne.",
    ],
    quiz: [
      {
        prompt: "Comment demande-t-on le nom de quelqu'un ?",
        options: ["Ukomoka he?", "Witwa nde?", "Amakuru?", "Ni angahe?"],
        answer: 1,
      },
      {
        prompt: "« Nitwa Jean » veut dire :",
        options: ["Je viens de Jean", "J'habite chez Jean", "Je m'appelle Jean", "Voici Jean"],
        answer: 2,
      },
      {
        prompt: "Quel préfixe marque « je » dans nitwa, nkomoka, ntuye ?",
        options: ["u-", "n-", "mu-", "ba-"],
        answer: 1,
        explain: "Le n- initial porte la première personne du singulier.",
      },
      {
        prompt: "On vous demande « Ukomoka he? ». On veut savoir :",
        options: ["Votre nom", "Votre âge", "D'où vous venez", "Où vous allez"],
        answer: 2,
      },
      {
        prompt: "Vous n'avez rien compris. Vous dites :",
        options: ["Sinumva", "Ndanezerewe", "Ni meza", "Genda neza"],
        answer: 0,
      },
      {
        prompt: "Quelle phrase demande à quelqu'un de ralentir ?",
        options: ["Uvuga buhoro", "Uravuga igifaransa?", "Sinzi", "Nawe?"],
        answer: 0,
      },
    ],
  },
  {
    slug: "imibare",
    kiTitle: "Imibare",
    title: "Compter jusqu'à 20",
    summary:
      "Les nombres de 1 à 20, indispensables au marché. Au-delà de dix, on construit par addition : cumi na rimwe, « dix et un ».",
    phrases: [
      { ki: "rimwe", fr: "un (1)", ph: "ri-mwé" },
      { ki: "kabiri", fr: "deux (2)", ph: "ka-bi-ri" },
      { ki: "gatatu", fr: "trois (3)", ph: "ga-ta-tou" },
      { ki: "kane", fr: "quatre (4)", ph: "ka-né" },
      { ki: "gatanu", fr: "cinq (5)", ph: "ga-ta-nou" },
      { ki: "gatandatu", fr: "six (6)", ph: "ga-tan-da-tou" },
      { ki: "indwi", fr: "sept (7)", ph: "in-dwi", note: "On entend aussi karindwi selon les régions." },
      { ki: "umunani", fr: "huit (8)", ph: "ou-mou-na-ni" },
      { ki: "icenda", fr: "neuf (9)", ph: "i-tchèn-da" },
      { ki: "cumi", fr: "dix (10)", ph: "tchou-mi", note: "Aussi icumi. Le c se prononce « tch »." },
      { ki: "cumi na rimwe", fr: "onze (11)", ph: "tchou-mi na ri-mwé", note: "Littéralement : dix et un." },
      { ki: "cumi na kabiri", fr: "douze (12)", ph: "tchou-mi na ka-bi-ri" },
      { ki: "cumi na gatanu", fr: "quinze (15)", ph: "tchou-mi na ga-ta-nou" },
      { ki: "mirongo ibiri", fr: "vingt (20)", ph: "mi-ron-go i-bi-ri", note: "Littéralement : deux dizaines." },
      { ki: "Ni angahe?", fr: "C'est combien ?", ph: "ni an-ga-hé" },
      { ki: "Ufise imyaka ingahe?", fr: "Quel âge as-tu ?", ph: "ou-fi-sé i-mya-ka in-ga-hé" },
    ],
    tips: [
      "De 11 à 19, la règle ne change jamais : cumi na + le chiffre des unités.",
      "Le suffixe -ngahe pose toutes les questions de quantité : ni angahe (combien ça coûte), imyaka ingahe (combien d'années).",
    ],
    quiz: [
      {
        prompt: "Quel est le nombre 5 ?",
        options: ["gatatu", "gatanu", "gatandatu", "kane"],
        answer: 1,
        explain: "Attention à ne pas confondre gatanu (5) et gatandatu (6).",
      },
      {
        prompt: "Comment dit-on « douze » ?",
        options: ["cumi na kabiri", "mirongo ibiri", "cumi na rimwe", "kabiri na cumi"],
        answer: 0,
        explain: "On additionne : dix et deux.",
      },
      {
        prompt: "« mirongo ibiri » signifie :",
        options: ["dix", "quinze", "vingt", "deux"],
        answer: 2,
        explain: "Littéralement « deux dizaines ».",
      },
      {
        prompt: "Comment se prononce le c de « cumi » ?",
        options: ["comme k", "comme s", "comme tch", "il est muet"],
        answer: 2,
      },
      {
        prompt: "Au marché, pour demander le prix, vous dites :",
        options: ["Ni angahe?", "Witwa nde?", "Amakuru?", "Ukomoka he?"],
        answer: 0,
      },
      {
        prompt: "« umunani » correspond au chiffre :",
        options: ["6", "7", "8", "9"],
        answer: 2,
      },
    ],
  },
  {
    slug: "umuryango",
    kiTitle: "Umuryango",
    title: "La famille",
    summary:
      "Le vocabulaire de la parenté. Notez le jeu des préfixes umu- (une personne) et aba- (plusieurs).",
    phrases: [
      { ki: "umuryango", fr: "la famille", ph: "ou-mou-ryan-go" },
      { ki: "data", fr: "mon père", ph: "da-ta" },
      { ki: "mama", fr: "ma mère", ph: "ma-ma" },
      { ki: "umuvyeyi", fr: "un parent", ph: "ou-mou-vyé-yi" },
      { ki: "abavyeyi", fr: "les parents", ph: "a-ba-vyé-yi", note: "umu- devient aba- au pluriel." },
      { ki: "umwana", fr: "l'enfant", ph: "ou-mwa-na" },
      { ki: "abana", fr: "les enfants", ph: "a-ba-na" },
      { ki: "umuhungu", fr: "le garçon, le fils", ph: "ou-mou-houn-gou" },
      { ki: "umukobwa", fr: "la fille", ph: "ou-mou-ko-bwa" },
      { ki: "umuvukanyi", fr: "le frère, la sœur", ph: "ou-mou-vou-ka-gni" },
      { ki: "umugore", fr: "la femme, l'épouse", ph: "ou-mou-go-ré" },
      { ki: "umugabo", fr: "l'homme, le mari", ph: "ou-mou-ga-bo" },
      { ki: "sogokuru", fr: "le grand-père", ph: "so-go-kou-rou" },
      { ki: "inakuru", fr: "la grand-mère", ph: "i-na-kou-rou" },
      { ki: "Ufise abana bangahe?", fr: "Combien d'enfants as-tu ?", ph: "ou-fi-sé a-ba-na ban-ga-hé" },
    ],
    dialogue: [
      { who: "A", name: "Divine", ki: "Ufise abana bangahe?", fr: "Combien d'enfants as-tu ?" },
      {
        who: "B",
        name: "Marc",
        ki: "Mfise abana batatu: abahungu babiri n'umukobwa umwe.",
        fr: "J'ai trois enfants : deux garçons et une fille.",
      },
      { who: "A", name: "Divine", ki: "Abavyeyi bawe bari he?", fr: "Où sont tes parents ?" },
      { who: "B", name: "Marc", ki: "Bari mu nzu.", fr: "Ils sont à la maison." },
    ],
    tips: [
      "Umuvukanyi ne précise pas le sexe : c'est « frère ou sœur », et le contexte tranche.",
      "Le nombre s'accorde avec la classe du nom compté : abana batatu, trois enfants — et non abana gatatu.",
    ],
    culture:
      "Umuryango désigne à la fois la famille et, à l'origine, la porte de l'enclos familial. Au Burundi, la famille élargie reste l'unité sociale de référence.",
    quiz: [
      {
        prompt: "Quel est le pluriel de « umwana » ?",
        options: ["abana", "imyana", "amana", "bana"],
        answer: 0,
      },
      {
        prompt: "« umukobwa » désigne :",
        options: ["le garçon", "la fille", "la mère", "la tante"],
        answer: 1,
      },
      {
        prompt: "Le préfixe aba- indique :",
        options: ["le passé", "une question", "plusieurs personnes", "la négation"],
        answer: 2,
        explain: "umu- pour une personne, aba- pour plusieurs : umuvyeyi / abavyeyi.",
      },
      {
        prompt: "Comment dit-on « mon père » ?",
        options: ["mama", "data", "sogokuru", "umugabo"],
        answer: 1,
      },
      {
        prompt: "« umuvukanyi » signifie :",
        options: ["le voisin", "l'ami", "le frère ou la sœur", "le cousin éloigné"],
        answer: 2,
      },
      {
        prompt: "Quel mot signifie « la famille » ?",
        options: ["umuryango", "umugore", "inakuru", "umuhungu"],
        answer: 0,
      },
    ],
  },
  {
    slug: "ku-isoko",
    kiTitle: "Ku isoko",
    title: "Au marché",
    summary:
      "Manger, boire, acheter. De quoi tenir une conversation utile dès le premier jour sur place.",
    phrases: [
      { ki: "ibifungurwa", fr: "la nourriture", ph: "i-bi-foun-gour-wa" },
      { ki: "amazi", fr: "l'eau", ph: "a-ma-zi" },
      { ki: "amata", fr: "le lait", ph: "a-ma-ta" },
      { ki: "icayi", fr: "le thé", ph: "i-tcha-yi" },
      { ki: "ikawa", fr: "le café", ph: "i-ka-wa" },
      { ki: "ibitoke", fr: "les bananes", ph: "i-bi-to-ké", note: "Singulier : igitoke." },
      { ki: "ibiharage", fr: "les haricots", ph: "i-bi-ha-ra-gué" },
      { ki: "umuceri", fr: "le riz", ph: "ou-mou-tché-ri" },
      { ki: "inyama", fr: "la viande", ph: "i-gna-ma" },
      { ki: "ifi", fr: "le poisson", ph: "i-fi" },
      { ki: "imboga", fr: "les légumes", ph: "im-bo-ga" },
      { ki: "umunyu", fr: "le sel", ph: "ou-mou-gnou" },
      { ki: "Ndashaka amazi", fr: "Je veux de l'eau", ph: "nda-cha-ka a-ma-zi" },
      { ki: "Ndafise inzara", fr: "J'ai faim", ph: "nda-fi-sé in-za-ra" },
      { ki: "Birahenze", fr: "C'est cher", ph: "bi-ra-hèn-zé" },
    ],
    dialogue: [
      { who: "A", name: "Sandrine", ki: "Amahoro! Ndashaka ibitoke.", fr: "Bonjour ! Je voudrais des bananes." },
      { who: "B", name: "Le vendeur", ki: "Ni meza. Ushaka bingahe?", fr: "Très bien. Tu en veux combien ?" },
      { who: "A", name: "Sandrine", ki: "Cumi. Ni angahe?", fr: "Dix. C'est combien ?" },
      { who: "B", name: "Le vendeur", ki: "Amafaranga ibihumbi bibiri.", fr: "Deux mille francs." },
      { who: "A", name: "Sandrine", ki: "Birahenze! Ariko ni meza, urakoze.", fr: "C'est cher ! Mais d'accord, merci." },
    ],
    tips: [
      "Amazi et amata sont toujours au pluriel : la classe ama- regroupe les liquides et les matières.",
      "Marchander fait partie de l'échange : birahenze n'est pas impoli, c'est une ouverture de discussion.",
    ],
    culture:
      "Le franc burundais (amafaranga) s'annonce souvent par milliers. Le café et le thé, ikawa et icayi, sont les deux grandes cultures d'exportation du pays.",
    quiz: [
      {
        prompt: "« amazi » veut dire :",
        options: ["le lait", "l'eau", "le thé", "le sel"],
        answer: 1,
      },
      {
        prompt: "Comment dit-on « je veux » ?",
        options: ["Ndafise", "Ndashaka", "Ndavuga", "Nkomoka"],
        answer: 1,
      },
      {
        prompt: "Le prix vous semble trop élevé. Vous dites :",
        options: ["Birahenze", "Ni meza", "Ndanezerewe", "Sinumva"],
        answer: 0,
      },
      {
        prompt: "« ibiharage » désigne :",
        options: ["les haricots", "les bananes", "le riz", "les légumes"],
        answer: 0,
      },
      {
        prompt: "Vous avez faim. Vous dites :",
        options: ["Ndashaka icayi", "Ndafise inzara", "Ni angahe?", "Genda neza"],
        answer: 1,
      },
      {
        prompt: "Quel est le singulier de « ibitoke » ?",
        options: ["umutoke", "igitoke", "ikitoke", "abatoke"],
        answer: 1,
        explain: "Classe igi- / ibi- : igitoke devient ibitoke au pluriel.",
      },
    ],
  },
  {
    slug: "uyu-munsi",
    kiTitle: "Uyu munsi",
    title: "Le quotidien",
    summary:
      "Parler de sa journée : où l'on va, quand, et depuis quel lieu. C'est ici qu'apparaissent les préfixes de lieu ku-, mu-, i-.",
    phrases: [
      { ki: "uyu munsi", fr: "aujourd'hui", ph: "ou-you moun-si" },
      { ki: "ejo", fr: "hier ou demain", ph: "é-jo", note: "Le même mot pour les deux : le contexte tranche." },
      { ki: "ubu", fr: "maintenant", ph: "ou-bou" },
      { ki: "inzu", fr: "la maison", ph: "in-zou" },
      { ki: "ishure", fr: "l'école", ph: "i-chou-ré" },
      { ki: "akazi", fr: "le travail", ph: "a-ka-zi" },
      { ki: "isoko", fr: "le marché", ph: "i-so-ko" },
      { ki: "ibitaro", fr: "l'hôpital", ph: "i-bi-ta-ro" },
      { ki: "Ugiye he?", fr: "Où vas-tu ?", ph: "ou-gui-yé hé" },
      { ki: "Ngiye ku kazi", fr: "Je vais au travail", ph: "ngui-yé kou ka-zi" },
      { ki: "Ngiye kw'ishure", fr: "Je vais à l'école", ph: "ngui-yé kwi-chou-ré" },
      { ki: "Ndi mu nzu", fr: "Je suis à la maison", ph: "ndi mou nzou" },
      { ki: "Tuzobonana ejo", fr: "À demain", ph: "tou-zo-bo-na-na é-jo", note: "Littéralement : nous nous verrons." },
    ],
    dialogue: [
      { who: "A", name: "Claire", ki: "Ugiye he uyu munsi?", fr: "Où vas-tu aujourd'hui ?" },
      { who: "B", name: "David", ki: "Ngiye ku kazi. Nawe?", fr: "Je vais au travail. Et toi ?" },
      { who: "A", name: "Claire", ki: "Ngiye kw'ishure. Tuzobonana ejo!", fr: "Je vais à l'école. À demain !" },
      { who: "B", name: "David", ki: "Ego, tuzobonana! Umunsi mwiza!", fr: "Oui, à demain ! Bonne journée !" },
    ],
    tips: [
      "Ejo veut dire hier ou demain selon le temps du verbe qui l'accompagne : Tuzobonana ejo regarde vers l'avenir.",
      "Le lieu se marque par un préfixe collé au nom : ku kazi (au travail), mu nzu (dans la maison), i Bujumbura (à Bujumbura).",
    ],
    culture:
      "Le dimanche structure la semaine au Burundi : le pays est majoritairement chrétien et la messe reste un grand rendez-vous social.",
    quiz: [
      {
        prompt: "Comment dit-on « aujourd'hui » ?",
        options: ["Ejo", "Ubu", "Uyu munsi", "Akazi"],
        answer: 2,
      },
      {
        prompt: "« Akazi » signifie :",
        options: ["Maison", "École", "Marché", "Travail"],
        answer: 3,
      },
      {
        prompt: "Quelle est la particularité du mot « ejo » ?",
        options: [
          "Il signifie uniquement demain",
          "Il signifie uniquement hier",
          "Il peut signifier hier ou demain",
          "Il signifie maintenant",
        ],
        answer: 2,
        explain: "Le temps du verbe lève l'ambiguïté.",
      },
      {
        prompt: "Comment dit-on « maison » ?",
        options: ["Ishure", "Inzu", "Isoko", "Ibitaro"],
        answer: 1,
      },
      {
        prompt: "Quel préfixe signifie « dans » ?",
        options: ["ku-", "mu-", "i-", "ha-"],
        answer: 1,
        explain: "mu nzu : dans la maison. ku- porte plutôt « à, sur ».",
      },
      {
        prompt: "Votre ami part, vous le reverrez demain. Vous dites :",
        options: ["Ndi mu nzu", "Ngiye ku kazi", "Tuzobonana ejo", "Ugiye he?"],
        answer: 2,
      },
    ],
  },
  {
    slug: "amabara",
    kiTitle: "Amabara",
    title: "Les couleurs",
    summary:
      "Décrire ce que l'on voit. Les couleurs s'emploient avec la copule ni : ni umutuku, « c'est rouge ».",
    phrases: [
      { ki: "umutuku", fr: "rouge", ph: "ou-mou-tou-kou" },
      { ki: "umweru", fr: "blanc", ph: "ou-mwé-rou" },
      { ki: "icatsi", fr: "vert", ph: "i-tcha-tsi", note: "Le même mot désigne l'herbe." },
      { ki: "ubururu", fr: "bleu", ph: "ou-bou-rou-rou" },
      { ki: "umuhondo", fr: "jaune", ph: "ou-mou-hon-do" },
      { ki: "umukara", fr: "noir", ph: "ou-mou-ka-ra" },
      { ki: "ibara", fr: "la couleur", ph: "i-ba-ra" },
      { ki: "amabara", fr: "les couleurs", ph: "a-ma-ba-ra" },
      { ki: "Ni ibara iki?", fr: "C'est quelle couleur ?", ph: "ni i-ba-ra i-ki" },
      { ki: "Ni umutuku", fr: "C'est rouge", ph: "ni ou-mou-tou-kou" },
      { ki: "ijuru", fr: "le ciel", ph: "i-jou-rou" },
      { ki: "Ndashaka umutuku", fr: "Je voudrais le rouge", ph: "nda-cha-ka ou-mou-tou-kou" },
    ],
    dialogue: [
      { who: "A", name: "Anna", ki: "Ijuru ni ibara iki?", fr: "De quelle couleur est le ciel ?" },
      { who: "B", name: "Thomas", ki: "Ijuru ni ubururu.", fr: "Le ciel est bleu." },
      { who: "A", name: "Anna", ki: "N'ivyatsi?", fr: "Et l'herbe ?" },
      { who: "B", name: "Thomas", ki: "Ivyatsi ni icatsi — ijambo ni rimwe!", fr: "L'herbe est verte — c'est le même mot !" },
    ],
    tips: [
      "Pas besoin de verbe : ni suffit à relier. Ni umweru, c'est blanc.",
      "Icatsi désigne à la fois la couleur verte et l'herbe, comme si le français disait « c'est herbe » pour dire « c'est vert ».",
    ],
    culture:
      "Le drapeau burundais associe le rouge (le sang versé), le blanc (la paix) et le vert (l'espérance), avec trois étoiles à six branches au centre.",
    quiz: [
      {
        prompt: "Comment dit-on « rouge » ?",
        options: ["Umweru", "Umutuku", "Umuhondo", "Icatsi"],
        answer: 1,
      },
      {
        prompt: "« Ubururu » signifie :",
        options: ["Jaune", "Vert", "Bleu", "Blanc"],
        answer: 2,
      },
      {
        prompt: "« Icatsi » peut signifier :",
        options: ["Rouge et feu", "Bleu et eau", "Vert et herbe", "Blanc et neige"],
        answer: 2,
      },
      {
        prompt: "Comment dire « c'est blanc » ?",
        options: ["Ni icatsi", "Ni umweru", "Ni umutuku", "Ni ubururu"],
        answer: 1,
        explain: "La copule ni relie sans verbe : ni + couleur.",
      },
      {
        prompt: "Quelle couleur n'est pas sur le drapeau burundais ?",
        options: ["Rouge", "Blanc", "Vert", "Jaune"],
        answer: 3,
      },
      {
        prompt: "« ijuru » désigne :",
        options: ["la terre", "le ciel", "la nuit", "la pluie"],
        answer: 1,
      },
    ],
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}
