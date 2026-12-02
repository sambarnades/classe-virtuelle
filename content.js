/* ============================================================
   Contenus pédagogiques — Ma Classe Virtuelle (CE2 · CM1)
   Pour ajouter une leçon ou un quiz : compléter ce fichier.
   ============================================================ */

const DISCIPLINES = [
  {
    id: "mathematiques",
    nom: "Mathématiques",
    emoji: "🧮",
    couleur: "#4f7cff",
    description: "Nombres, calculs, géométrie et mesures, à ton rythme.",
    activites: [
      {
        id: "math-lecon-tables",
        type: "lecon",
        titre: "Les tables de multiplication",
        niveau: 1,
        resume: "Comprendre la multiplication et découvrir des astuces pour apprendre les tables.",
        illustration: "tables",
        intro: "La multiplication, c'est comme une addition répétée ! 3 × 4, cela veut dire 4 + 4 + 4, ce qui fait 12. Le signe × se lit « fois ».",
        sections: [
          {
            titre: "✨ Des astuces magiques",
            texte: "La table de 5 se termine toujours par 0 ou par 5 : 5, 10, 15, 20… La table de 10, c'est facile : on ajoute juste un 0 (10, 20, 30…). Et bonne nouvelle : 3 × 7, c'est la même chose que 7 × 3, on peut échanger les nombres !"
          },
          {
            titre: "🌱 Comment progresser ?",
            texte: "Un peu chaque jour, c'est mieux qu beaucoup une seule fois. Répète les tables à voix haute, entraîne-toi avec les quiz, et n'hésite pas à compter sur tes doigts au début : c'est tout à fait permis !"
          }
        ],
        pointsCles: [
          "× se lit « fois » : 3 × 4 = 4 + 4 + 4",
          "a × b = b × a : on peut échanger les deux nombres",
          "Table de 10 : 10, 20, 30, 40, 50…",
          "S'entraîner un peu chaque jour, c'est la clé !"
        ]
      },
      {
        id: "math-quiz-tables",
        type: "quiz",
        titre: "Quiz des tables de multiplication",
        niveau: 2,
        resume: "10 calculs aléatoires pour réviser les tables de 2 à 10.",
        generateur: "tables"
      },
      {
        id: "math-lecon-calcul",
        type: "lecon",
        titre: "Addition et soustraction",
        niveau: 2,
        resume: "Poser les opérations et retenir les retenues sans stress.",
        illustration: "calcul",
        intro: "L'addition sert à trouver une somme (le total), la soustraction à trouver une différence (ce qui reste).",
        sections: [
          {
            titre: "🧮 Poser une addition",
            texte: "On aligne les nombres : unités sous unités, dizaines sous dizaines, centaines sous centaines. On calcule d'abord les unités, puis on passe aux dizaines, puis aux centaines. Si le résultat d'une colonne dépasse 9, on écrit la retenue au-dessus de la colonne suivante."
          },
          {
            titre: "🔍 Vérifier son résultat",
            texte: "Pour vérifier une addition, on peut refaire le calcul dans l'autre sens. Pour vérifier une soustraction, on peut faire l'addition du résultat avec le nombre enlevé : si on retrouve le nombre de départ, c'est juste !"
          }
        ],
        pointsCles: [
          "Addition = la somme, soustraction = la différence",
          "Bien aligner unités, dizaines et centaines",
          "Ne pas oublier les retenues",
          "Toujours vérifier son calcul"
        ]
      },
      {
        id: "math-quiz-additions",
        type: "quiz",
        titre: "Additions dans ma tête",
        niveau: 2,
        resume: "10 additions avec des nombres jusqu'à 1 000.",
        generateur: "additions"
      },
      {
        id: "math-quiz-soustractions",
        type: "quiz",
        titre: "Soustractions sans faute",
        niveau: 3,
        resume: "10 soustractions pour travailler les retenues.",
        generateur: "soustractions"
      },
      {
        id: "math-lecon-geometrie",
        type: "lecon",
        titre: "Les figures géométriques",
        niveau: 1,
        resume: "Carré, rectangle, triangle, cercle : leurs propriétés.",
        illustration: "formes",
        intro: "En géométrie, on étudie les figures : leurs côtés, leurs sommets et leurs angles.",
        sections: [
          {
            titre: "📐 Les quatre grandes figures",
            texte: "Le carré a 4 côtés de même longueur et 4 angles droits. Le rectangle a 4 angles droits et ses côtés opposés sont de même longueur. Le triangle a 3 côtés et 3 sommets. Le cercle est bien rond : il n'a ni côté ni sommet !"
          },
          {
            titre: "🗝️ Le vocabulaire à connaître",
            texte: "Un côté est un segment qui forme la figure. Un sommet est le point où deux côtés se rencontrent. Un angle droit ressemble à un coin de feuille. Un segment qui relie deux sommets opposés s'appelle une diagonale."
          }
        ],
        pointsCles: [
          "Carré : 4 côtés égaux, 4 angles droits",
          "Rectangle : 4 angles droits, côtés opposés égaux",
          "Triangle : 3 côtés, 3 sommets",
          "Cercle : toujours rond, pas d'angle droit"
        ]
      },
      {
        id: "math-quiz-geometrie",
        type: "quiz",
        titre: "Quiz de géométrie",
        niveau: 2,
        resume: "Les propriétés des figures géométriques.",
        questions: [
          { q: "Combien de côtés a un carré ?", choix: ["3", "4", "5", "6"], reponse: 1, explication: "Un carré a 4 côtés de même longueur." },
          { q: "Comment s'appelle un triangle qui possède un angle droit ?", choix: ["Un triangle équilatéral", "Un triangle rectangle", "Un triangle isocèle", "Un cercle"], reponse: 1, explication: "Un triangle avec un angle droit est un triangle rectangle." },
          { q: "Combien de sommets a un rectangle ?", choix: ["2", "3", "4", "8"], reponse: 2, explication: "Un rectangle a 4 sommets, comme ses 4 angles." },
          { q: "Quelle figure n'a aucun côté droit ?", choix: ["Le carré", "Le rectangle", "Le cercle", "Le triangle rectangle"], reponse: 2, explication: "Le cercle est tout rond : il n'a ni côté ni angle." },
          { q: "Un segment qui relie deux sommets opposés d'une figure s'appelle…", choix: ["Un côté", "Une diagonale", "Un angle", "Un rayon"], reponse: 1, explication: "C'est la diagonale, par exemple celle du carré ou du rectangle." },
          { q: "Combien d'angles droits possède un rectangle ?", choix: ["1", "2", "3", "4"], reponse: 3, explication: "Les 4 angles d'un rectangle sont des angles droits." },
          { q: "Combien de côtés a un triangle ?", choix: ["2", "3", "4", "5"], reponse: 1, explication: "« Tri » veut dire trois : un triangle a toujours 3 côtés." }
        ]
      },
      {
        id: "math-lecon-mesures",
        type: "lecon",
        titre: "Longueurs, masses, capacités et durées",
        niveau: 2,
        resume: "Les unités de mesure du quotidien et leurs conversions.",
        illustration: "mesures",
        intro: "Pour mesurer le monde qui nous entoure, on utilise des unités adaptées : des petites pour les petites choses, des grandes pour les grandes !",
        sections: [
          {
            titre: "📏 Les longueurs",
            texte: "Du plus petit au plus grand : millimètre (mm), centimètre (cm), mètre (m), kilomètre (km). 1 m = 100 cm et 1 km = 1 000 m. La longueur d'une table se mesure en mètres, celle d'un cahier en centimètres."
          },
          {
            titre: "⚖️ Les masses, les capacités et les durées",
            texte: "Les masses : gramme (g), kilogramme (kg) — 1 kg = 1 000 g. Les capacités : litre (L), millilitre (mL) — 1 L = 1 000 mL. Les durées : seconde (s), minute (min), heure (h) — 1 h = 60 min = 3 600 s."
          }
        ],
        pointsCles: [
          "1 m = 100 cm · 1 km = 1 000 m",
          "1 kg = 1 000 g",
          "1 L = 1 000 mL",
          "1 h = 60 min"
        ]
      },
      {
        id: "math-quiz-mesures",
        type: "quiz",
        titre: "Quiz des mesures",
        niveau: 2,
        resume: "Convertir et choisir la bonne unité de mesure.",
        questions: [
          { q: "1 mètre = combien de centimètres ?", choix: ["10 cm", "100 cm", "1 000 cm", "50 cm"], reponse: 1, explication: "1 m = 100 cm." },
          { q: "1 kilogramme = combien de grammes ?", choix: ["100 g", "500 g", "1 000 g", "10 000 g"], reponse: 2, explication: "1 kg = 1 000 g." },
          { q: "1 litre = combien de millilitres ?", choix: ["100 mL", "1 000 mL", "10 mL", "500 mL"], reponse: 1, explication: "1 L = 1 000 mL." },
          { q: "Une heure = combien de minutes ?", choix: ["30 min", "45 min", "60 min", "100 min"], reponse: 2, explication: "1 h = 60 min." },
          { q: "Pour mesurer la longueur d'un cahier, on utilise plutôt…", choix: ["le kilomètre", "le mètre", "le centimètre", "le gramme"], reponse: 2, explication: "Un cahier se mesure en centimètres : le mètre est trop grand, le kilomètre beaucoup trop !" },
          { q: "Pour peser un cartable, on utilise…", choix: ["le gramme", "le kilogramme", "le litre", "la minute"], reponse: 1, explication: "Un cartable pèse quelques kilogrammes : le gramme serait trop petit." },
          { q: "1 km = combien de mètres ?", choix: ["100 m", "500 m", "1 000 m", "10 000 m"], reponse: 2, explication: "1 km = 1 000 m." }
        ]
      }
    ]
  },
  {
    id: "francais",
    nom: "Français",
    emoji: "📚",
    couleur: "#ff8a5c",
    description: "Grammaire, conjugaison, orthographe et vocabulaire.",
    activites: [
      {
        id: "fr-lecon-sujet-verbe",
        type: "lecon",
        titre: "Le sujet et le verbe",
        niveau: 1,
        resume: "Comprendre que le verbe s'accorde avec son sujet.",
        illustration: "sujet",
        intro: "Dans une phrase, le sujet dit qui fait l'action. Le verbe raconte l'action. Et le verbe change de terminaison selon le sujet !",
        sections: [
          {
            titre: "🎯 Trouver le sujet et le verbe",
            texte: "Dans « Les enfants jouent dans la cour », le sujet est « les enfants » et le verbe est « jouent ». On peut se demander : qui joue ? Les enfants."
          },
          {
            titre: "🤝 L'accord sujet-verbe",
            texte: "Quand le sujet est au singulier, le verbe prend souvent la terminaison -e : « L'enfant joue ». Quand le sujet est au pluriel, le verbe prend souvent -ent : « Les enfants jouent ». Le verbe « s'accorde » avec son sujet, comme un bon ami !"
          }
        ],
        pointsCles: [
          "Le sujet répond à la question « qui ? »",
          "Le verbe raconte l'action",
          "Sujet singulier → souvent -e ; sujet pluriel → souvent -ent",
          "Le verbe s'accorde toujours avec son sujet"
        ]
      },
      {
        id: "fr-quiz-accord",
        type: "quiz",
        titre: "Accorde le verbe avec son sujet",
        niveau: 2,
        resume: "Choisir la bonne terminaison du verbe.",
        questions: [
          { q: "Les chats ___ dans le jardin.", choix: ["dort", "dorment", "dormir", "dors"], reponse: 1, explication: "« Les chats » est au pluriel, donc le verbe prend -ent : dorment." },
          { q: "Ma sœur ___ un livre.", choix: ["lit", "lisez", "lisons", "liront"], reponse: 0, explication: "« Ma sœur » est au singulier, donc : lit." },
          { q: "Nous ___ à l'école à vélo.", choix: ["vas", "allez", "allons", "va"], reponse: 2, explication: "Avec « nous », le verbe aller se conjugue : allons." },
          { q: "Tu ___ très bien !", choix: ["chante", "chantons", "chantes", "chantez"], reponse: 2, explication: "Avec « tu », on ajoute -es : chantes." },
          { q: "Les oiseaux ___ dans le ciel.", choix: ["vole", "volent", "volons", "voles"], reponse: 1, explication: "« Les oiseaux » est au pluriel : volent." },
          { q: "Je ___ mon cartable ce soir.", choix: ["prépare", "prépares", "préparons", "préparez"], reponse: 0, explication: "Avec « je », le verbe en -er prend -e : prépare." },
          { q: "Vous ___ à la cantine.", choix: ["mange", "mangez", "mangent", "mangeons"], reponse: 1, explication: "Avec « vous », on ajoute -ez : mangez." }
        ]
      },
      {
        id: "fr-lecon-nature",
        type: "lecon",
        titre: "La nature des mots",
        niveau: 2,
        resume: "Nom, verbe, adjectif, déterminant : reconnaître chaque mot.",
        illustration: "mots",
        intro: "Chaque mot dans une phrase a un rôle : c'est sa « nature ». Il y a quatre natures principales à connaître.",
        sections: [
          {
            titre: "🧱 Les quatre natures",
            texte: "Le déterminant accompagne le nom (le, la, un, une, mon, ton…). Le nom désigne une personne, un animal, une chose ou une idée (chien, école, joie). Le verbe exprime une action ou un état (manger, être, dormir). L'adjectif décrit le nom (joli, grand, rapide)."
          },
          {
            titre: "🔎 Une astuce pour reconnaître le nom",
            texte: "Si on peut remplacer le mot par « il » ou « elle », c'est souvent un nom. Exemple : « Le chien aboie » → « Il aboie » : chien est un nom !"
          }
        ],
        pointsCles: [
          "Déterminant : le, un, mon… (devant le nom)",
          "Nom : personne, animal, chose, idée",
          "Verbe : action ou état",
          "Adjectif : il décrit le nom"
        ]
      },
      {
        id: "fr-quiz-nature",
        type: "quiz",
        titre: "Quelle est la nature de ce mot ?",
        niveau: 2,
        resume: "Repérer le mot en gras et trouver sa nature.",
        questions: [
          { q: "Le <b>chien</b> aboie.", choix: ["Un verbe", "Un nom", "Un adjectif", "Un déterminant"], reponse: 1, explication: "Chien désigne un animal : c'est un nom. On peut dire « il aboie » !" },
          { q: "Elle <b>chante</b> très bien.", choix: ["Un nom", "Un adjectif", "Un verbe", "Un déterminant"], reponse: 2, explication: "Chanter, c'est une action : c'est un verbe." },
          { q: "Une <b>jolie</b> fleur.", choix: ["Un nom", "Un verbe", "Un adjectif", "Un déterminant"], reponse: 2, explication: "Jolie décrit la fleur : c'est un adjectif." },
          { q: "<b>Le</b> petit chien dort.", choix: ["Un déterminant", "Un nom", "Un verbe", "Un adjectif"], reponse: 0, explication: "Le se place devant le nom : c'est un déterminant." },
          { q: "Il est <b>grand</b>.", choix: ["Un adjectif", "Un nom", "Un verbe", "Un déterminant"], reponse: 0, explication: "Grand décrit « il » : c'est un adjectif." },
          { q: "<b>Paris</b> est une belle ville.", choix: ["Un nom propre", "Un verbe", "Un adjectif", "Un déterminant"], reponse: 0, explication: "Paris est le nom d'une ville : c'est un nom propre." }
        ]
      },
      {
        id: "fr-lecon-present",
        type: "lecon",
        titre: "Le présent de l'indicatif",
        niveau: 2,
        resume: "Conjuguer les verbes au présent, même les irréguliers.",
        illustration: "sujet",
        intro: "Le présent de l'indicatif sert à parler de ce qui se passe maintenant. Les verbes du 1er groupe (en -er) ont des terminaisons régulières.",
        sections: [
          {
            titre: "🎵 Les terminaisons des verbes en -er",
            texte: "Je → -e (je mange), tu → -es (tu manges), il/elle → -e (il mange), nous → -ons (nous mangeons), vous → -ez (vous mangez), ils/elles → -ent (ils mangent)."
          },
          {
            titre: "⭐ Les verbes irréguliers à apprendre par cœur",
            texte: "Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont. Avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont. Aller : je vais, tu vas, il va, nous allons, vous allez, ils vont. Faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font."
          }
        ],
        pointsCles: [
          "Verbes en -er : -e, -es, -e, -ons, -ez, -ent",
          "Être, avoir, aller, faire : à apprendre par cœur",
          "Le verbe s'accorde avec le sujet"
        ]
      },
      {
        id: "fr-quiz-present",
        type: "quiz",
        titre: "Conjugue au présent",
        niveau: 3,
        resume: "Trouver la bonne forme du verbe au présent.",
        questions: [
          { q: "Je ___ (aller) à l'école.", choix: ["vais", "vas", "va", "allons"], reponse: 0, explication: "Aller : je vais." },
          { q: "Nous ___ (être) en CE2.", choix: ["suis", "es", "sommes", "êtes"], reponse: 2, explication: "Être : nous sommes." },
          { q: "Tu ___ (avoir) un chien.", choix: ["ai", "as", "a", "avons"], reponse: 1, explication: "Avoir : tu as." },
          { q: "Ils ___ (faire) du vélo.", choix: ["fais", "fait", "faisons", "font"], reponse: 3, explication: "Faire : ils font." },
          { q: "Elle ___ (finir) son exercice.", choix: ["finit", "finis", "finissons", "finissez"], reponse: 0, explication: "Finir au présent : elle finit." },
          { q: "Vous ___ (manger) à la cantine.", choix: ["mange", "mangez", "mangent", "mangeons"], reponse: 1, explication: "Manger : vous mangez." },
          { q: "Les élèves ___ (être) attentifs.", choix: ["est", "sont", "sommes", "êtes"], reponse: 1, explication: "Être : ils sont (les élèves = ils)." }
        ]
      },
      {
        id: "fr-quiz-synonymes",
        type: "quiz",
        titre: "Trouve le synonyme",
        niveau: 2,
        resume: "Choisir le mot qui veut dire presque la même chose.",
        questions: [
          { q: "Quel mot est synonyme de « heureux » ?", choix: ["Triste", "Joyeux", "Fatigué", "Fâché"], reponse: 1, explication: "Heureux et joyeux, c'est pareil !" },
          { q: "Quel mot veut dire presque la même chose que « gros » ?", choix: ["Minuscule", "Énorme", "Rapide", "Froid"], reponse: 1, explication: "Gros et énorme veulent dire la même chose." },
          { q: "Synonyme de « manger » ?", choix: ["Dormir", "Déguster", "Courir", "Lire"], reponse: 1, explication: "Déguster, c'est manger avec plaisir." },
          { q: "Quel mot est synonyme de « beau » ?", choix: ["Laid", "Joli", "Sale", "Lourd"], reponse: 1, explication: "Beau et joli, même famille !" },
          { q: "Synonyme de « fatigué » ?", choix: ["Épuisé", "Joyeux", "Grand", "Vide"], reponse: 0, explication: "Quand on est fatigué, on est épuisé." },
          { q: "Quel mot veut dire presque la même chose que « rapide » ?", choix: ["Lent", "Vite", "Froid", "Petit"], reponse: 1, explication: "Rapide, c'est quand on va vite !" }
        ]
      }
    ]
  },
  {
    id: "sciences",
    nom: "Sciences",
    emoji: "🔬",
    couleur: "#2fbf71",
    description: "Le vivant, la matière, la Terre et l'espace, à découvrir.",
    activites: [
      {
        id: "sci-lecon-plantes",
        type: "lecon",
        titre: "Le cycle de vie d'une plante",
        niveau: 1,
        resume: "De la graine à la fleur : les étapes de la vie d'une plante.",
        illustration: "plante",
        intro: "Chaque plante commence toujours par une toute petite graine. Découvre les étapes de sa vie !",
        sections: [
          {
            titre: "🌱 Les étapes du cycle de vie",
            texte: "1) La graine germe quand elle reçoit de l'eau, de la chaleur et de la lumière. 2) Elle fait sortir une petite plantule. 3) La plantule grandit et devient une plante adulte avec des feuilles, une tige et des racines. 4) La plante fait des fleurs. 5) Les fleurs se transforment en fruits qui contiennent de nouvelles graines : le cycle recommence !"
          },
          {
            titre: "☀️ La plante se nourrit toute seule",
            texte: "Grâce à la lumière du soleil, à l'eau absorbée par les racines et à l'air, la plante fabrique sa propre nourriture : c'est la photosynthèse. Les plantes n'ont pas besoin de nous donner à manger !"
          }
        ],
        pointsCles: [
          "Graine → germination → plantule → plante adulte → fleur → fruit → graine",
          "Il faut de l'eau, de la chaleur et de la lumière pour germer",
          "Les racines absorbent l'eau dans le sol",
          "La photosynthèse nourrit la plante grâce au soleil"
        ]
      },
      {
        id: "sci-quiz-plantes",
        type: "quiz",
        titre: "Quiz : le cycle de vie des plantes",
        niveau: 1,
        resume: "Vérifier ce que tu as retenu sur les plantes.",
        questions: [
          { q: "Par quoi commence la vie d'une plante ?", choix: ["Une fleur", "Un fruit", "Une graine", "Une feuille"], reponse: 2, explication: "Toute plante commence par une graine !" },
          { q: "Que faut-il pour qu'une graine germe ?", choix: ["Du sable uniquement", "De l'eau, de la chaleur et de la lumière", "Du froid uniquement", "Rien du tout"], reponse: 1, explication: "Eau + chaleur + lumière : la graine a besoin des trois pour germer." },
          { q: "Comment s'appelle la jeune plante qui sort de la graine ?", choix: ["La fleur", "La plantule", "Le fruit", "La tige"], reponse: 1, explication: "La petite plante qui germe s'appelle la plantule." },
          { q: "Quel organe de la plante absorbe l'eau dans le sol ?", choix: ["Les feuilles", "Les fleurs", "Les racines", "La tige"], reponse: 2, explication: "Ce sont les racines qui puisent l'eau dans le sol." },
          { q: "Grâce à quoi la plante fabrique-t-elle sa nourriture ?", choix: ["Grâce au sucre qu'on lui donne", "Grâce à la lumière du soleil (photosynthèse)", "Grâce au vent seul", "Elle ne mange pas"], reponse: 1, explication: "Avec le soleil, l'eau et l'air, la plante fait sa nourriture : c'est la photosynthèse." },
          { q: "Que devient la fleur après la fécondation ?", choix: ["Une feuille", "Un fruit", "Une graine directement", "Rien"], reponse: 1, explication: "La fleur se transforme en fruit, et le fruit contient les graines." }
        ]
      },
      {
        id: "sci-lecon-eau",
        type: "lecon",
        titre: "Les trois états de l'eau",
        niveau: 2,
        resume: "Solide, liquide, gazeux : comprendre les changements d'état.",
        illustration: "eau",
        intro: "L'eau est la seule matière qui existe naturellement sous trois formes : solide, liquide et gazeuse !",
        sections: [
          {
            titre: "❄️💧💨 Les trois états",
            texte: "L'eau solide, c'est la glace. L'eau liquide, c'est l'eau que l'on boit. L'eau gazeuse, c'est la vapeur d'eau, invisible dans l'air."
          },
          {
            titre: "🔄 Les changements d'état",
            texte: "Quand la glace chauffe et fond, cela s'appelle la fusion. Quand l'eau bout à 100 °C et se transforme en vapeur, c'est l'évaporation. Quand l'eau liquide refroidit et devient de la glace, c'est la solidification. Quand la vapeur redevient de l'eau liquide (comme sur une vitre froide), c'est la condensation. Le cycle de l'eau fait voyager l'eau entre la mer, le ciel et la terre !"
          }
        ],
        pointsCles: [
          "Solide = glace · liquide = eau · gazeux = vapeur",
          "Fusion : la glace fond",
          "Évaporation : l'eau devient vapeur (à 100 °C)",
          "Condensation : la vapeur redevient liquide"
        ]
      },
      {
        id: "sci-quiz-eau",
        type: "quiz",
        titre: "Quiz : les états de l'eau",
        niveau: 2,
        resume: "Les trois états de l'eau et leurs changements.",
        questions: [
          { q: "L'eau solide s'appelle…", choix: ["La vapeur", "La buée", "La glace", "La pluie"], reponse: 2, explication: "L'eau à l'état solide, c'est la glace." },
          { q: "Quand la glace fond parce qu'il fait chaud, cela s'appelle…", choix: ["La condensation", "La solidification", "La fusion", "L'évaporation"], reponse: 2, explication: "Le passage de la glace à l'eau liquide s'appelle la fusion." },
          { q: "L'eau liquide qui se transforme en vapeur s'appelle…", choix: ["L'évaporation", "La fusion", "La condensation", "La congélation"], reponse: 0, explication: "L'eau qui devient vapeur, c'est l'évaporation." },
          { q: "La vapeur d'eau qui redevient liquide s'appelle…", choix: ["La condensation", "La fusion", "L'évaporation", "La pluie seule"], reponse: 0, explication: "La vapeur qui redevient de l'eau liquide, c'est la condensation." },
          { q: "À quelle température l'eau bout-elle ?", choix: ["50 °C", "75 °C", "100 °C", "200 °C"], reponse: 2, explication: "L'eau bout à 100 °C." },
          { q: "Dans quel état est l'eau que l'on boit au robinet ?", choix: ["Solide", "Liquide", "Gazeux", "Aucun des trois"], reponse: 1, explication: "L'eau du robinet coule : elle est à l'état liquide." }
        ]
      },
      {
        id: "sci-quiz-corps",
        type: "quiz",
        titre: "Quiz : le corps humain",
        niveau: 1,
        resume: "Les sens, les organes et le fonctionnement du corps.",
        questions: [
          { q: "Combien de sens avons-nous ?", choix: ["3", "4", "5", "6"], reponse: 2, explication: "Nous avons 5 sens : la vue, l'ouïe, l'odorat, le goût et le toucher." },
          { q: "Quel organe nous permet de voir ?", choix: ["Les oreilles", "Le nez", "Les yeux", "La langue"], reponse: 2, explication: "Ce sont les yeux qui nous permettent de voir." },
          { q: "Quel muscle pompe le sang dans tout le corps ?", choix: ["L'estomac", "Le cœur", "Les poumons", "Le cerveau"], reponse: 1, explication: "Le cœur est un muscle qui envoie le sang partout dans le corps." },
          { q: "Avec quel organe respirons-nous ?", choix: ["Le cœur", "Les poumons", "L'estomac", "Les reins"], reponse: 1, explication: "Ce sont les poumons qui nous permettent de respirer." },
          { q: "Quel organe aide à digérer les aliments ?", choix: ["Le cœur", "Les poumons", "L'estomac", "Les yeux"], reponse: 2, explication: "L'estomac transforme les aliments pour que le corps puisse s'en nourrir." },
          { q: "Environ combien d'os possède le squelette d'un adulte ?", choix: ["Environ 50", "Environ 100", "Environ 206", "Environ 1 000"], reponse: 2, explication: "Le squelette d'un adulte compte environ 206 os." }
        ]
      },
      {
        id: "sci-quiz-espace",
        type: "quiz",
        titre: "Quiz : le système solaire",
        niveau: 2,
        resume: "Le Soleil, les planètes et la Lune.",
        questions: [
          { q: "Combien de planètes tournent autour du Soleil ?", choix: ["5", "7", "8", "12"], reponse: 2, explication: "Il y a 8 planètes dans le système solaire." },
          { q: "Quelle est la planète la plus proche du Soleil ?", choix: ["Vénus", "La Terre", "Mercure", "Mars"], reponse: 2, explication: "Mercure est la planète la plus proche du Soleil." },
          { q: "Sur quelle planète vivons-nous ?", choix: ["Mars", "Vénus", "La Terre", "Jupiter"], reponse: 2, explication: "Nous vivons sur la Terre, la planète bleue !" },
          { q: "La Terre est la ___ planète la plus proche du Soleil.", choix: ["deuxième", "troisième", "quatrième", "huitième"], reponse: 1, explication: "Ordre depuis le Soleil : Mercure, Vénus, puis la Terre : la Terre est la 3e." },
          { q: "Le Soleil est…", choix: ["une planète", "une étoile", "un satellite", "une lune"], reponse: 1, explication: "Le Soleil est une étoile : c'est lui qui produit la lumière et la chaleur." },
          { q: "Comment s'appelle le satellite naturel de la Terre ?", choix: ["Mars", "Le Soleil", "La Lune", "Vénus"], reponse: 2, explication: "La Lune tourne autour de la Terre : c'est son satellite naturel." }
        ]
      }
    ]
  }
];
