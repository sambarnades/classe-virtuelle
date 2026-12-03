/* ============================================================
   Contenus pédagogiques — Ma Classe Virtuelle (CE2 · CM1)
   Alignés sur les programmes officiels de l'Éducation nationale :
   - Programmes du cycle 2 (CE2) : français, mathématiques,
     questionner le monde
   - Programmes du cycle 3 (CM1) : français, mathématiques,
     sciences et technologie
   Pour ajouter une leçon ou un quiz : compléter ce fichier.
   ============================================================ */

const DISCIPLINES = [
  {
    id: "mathematiques",
    nom: "Mathématiques",
    emoji: "🧮",
    couleur: "#4f7cff",
    description: "Nombres, calcul, géométrie, mesures et problèmes, à ton rythme.",
    activites: [
      {
        id: "math-lecon-grands-nombres",
        type: "lecon",
        titre: "Les grands nombres jusqu'à 999 999",
        niveau: 1,
        resume: "Lire, écrire et comparer les nombres à 6 chiffres ; critères de divisibilité par 2, 5 et 10.",
        illustration: "nombres",
        intro: "Jusqu'à 999 999, un nombre s'organise en deux classes : la classe des unités (unités, dizaines, centaines) et la classe des milliers (milliers, dizaines de milliers, centaines de milliers).",
        sections: [
          {
            titre: "🔢 Lire et écrire un grand nombre",
            texte: "Dans 347 582, le chiffre 4 est dans la classe des centaines de milliers, le 7 dans celle des dizaines de milliers et le 3 dans celle des milliers. On laisse un petit espace entre les deux classes pour bien lire le nombre."
          },
          {
            titre: "✅ Les critères de divisibilité par 2, 5 et 10",
            texte: "Un nombre est divisible par 2 s'il se termine par 0, 2, 4, 6 ou 8 (on dit qu'il est pair). Il est divisible par 5 s'il se termine par 0 ou 5. Il est divisible par 10 s'il se termine par 0."
          }
        ],
        pointsCles: [
          "Deux classes : unités et milliers",
          "Divisible par 2 → finit par 0, 2, 4, 6 ou 8",
          "Divisible par 5 → finit par 0 ou 5",
          "Divisible par 10 → finit par 0"
        ]
      },
      {
        id: "math-quiz-grands-nombres",
        type: "quiz",
        titre: "Grands nombres et divisibilité",
        niveau: 2,
        resume: "Lire les chiffres d'un nombre et appliquer les critères de divisibilité.",
        questions: [
          { q: "Dans le nombre 347 582, quel est le chiffre des dizaines de milliers ?", choix: ["3", "4", "7", "5"], reponse: 2, explication: "347 582 : 3 centaines de milliers, 4 dizaines de milliers, 7 milliers. Le chiffre des dizaines de milliers est 4." },
          { q: "Dans le nombre 905 214, quel est le chiffre des unités ?", choix: ["9", "0", "2", "4"], reponse: 3, explication: "Le chiffre des unités est le dernier chiffre : 4." },
          { q: "Lequel de ces nombres est divisible par 2 ?", choix: ["4 731", "5 208", "6 543", "7 219"], reponse: 1, explication: "5 208 se termine par 8, donc il est pair et divisible par 2." },
          { q: "Lequel de ces nombres est divisible par 5 ?", choix: ["3 842", "7 615", "9 203", "2 228"], reponse: 1, explication: "7 615 se termine par 5, donc il est divisible par 5." },
          { q: "Lequel de ces nombres est divisible par 10 ?", choix: ["8 450", "6 785", "1 234", "3 307"], reponse: 0, explication: "8 450 se termine par 0, donc il est divisible par 10 (et aussi par 2 et par 5 !)." },
          { q: "Quel est le plus grand nombre ?", choix: ["58 741", "85 714", "47 895", "74 058"], reponse: 1, explication: "On compare d'abord les dizaines de milliers : 8 > 7 > 5 > 4, donc 85 714 est le plus grand." },
          { q: "Un nombre se termine par 6. Est-il divisible par 10 ?", choix: ["Oui, toujours", "Non, jamais", "Seulement s'il se termine par 0", "On ne peut pas savoir"], reponse: 2, explication: "Être divisible par 10, il faut terminer par 0. Terminer par 6 montre seulement qu'il est divisible par 2." }
        ]
      },
      {
        id: "math-lecon-tables",
        type: "lecon",
        titre: "Les tables de multiplication et le calcul mental",
        niveau: 1,
        resume: "Automatiser les tables pour calculer vite et bien.",
        illustration: "tables",
        intro: "La multiplication, c'est une addition répétée : 3 × 4, c'est 4 + 4 + 4 = 12. Le signe × se lit « fois ».",
        sections: [
          {
            titre: "✨ Des astuces magiques",
            texte: "La table de 5 se termine toujours par 0 ou par 5. La table de 10, c'est facile : on ajoute un 0 (10, 20, 30…). Et bonne nouvelle : 3 × 7 = 7 × 3, on peut échanger les nombres !"
          },
          {
            titre: "🌱 Le calcul mental, un super pouvoir",
            texte: "Connaître ses tables par cœur libère de la place dans la tête pour réfléchir aux problèmes. Un peu d'entraînement chaque jour, et les résultats deviennent automatiques !"
          }
        ],
        pointsCles: [
          "× se lit « fois » : 3 × 4 = 4 + 4 + 4",
          "a × b = b × a : on peut échanger les deux nombres",
          "Tables d'addition et de multiplication à connaître par cœur",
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
        id: "math-quiz-multiplications",
        type: "quiz",
        titre: "Multiplications posées",
        niveau: 3,
        resume: "10 multiplications d'un nombre de 2 ou 3 chiffres par un chiffre.",
        generateur: "multiplications"
      },
      {
        id: "math-lecon-calcul",
        type: "lecon",
        titre: "Addition, soustraction et problèmes",
        niveau: 2,
        resume: "Poser les opérations, retenir les retenues et résoudre des petits problèmes.",
        illustration: "calcul",
        intro: "L'addition sert à trouver une somme (le total), la soustraction à trouver une différence (ce qui reste). Résoudre un problème, c'est d'abord bien lire l'énoncé !",
        sections: [
          {
            titre: "🧮 Poser une addition ou une soustraction",
            texte: "On aligne les nombres : unités sous unités, dizaines sous dizaines, centaines sous centaines, milliers sous milliers. On calcule colonne par colonne, de droite à gauche, sans oublier les retenues."
          },
          {
            titre: "🔍 La démarche du problème",
            texte: "Pour résoudre un problème : 1) je lis bien l'énoncé, 2) je cherche quelle opération utiliser (ajouter, enlever, multiplier…), 3) je calcule, 4) je vérifie que ma réponse a du sens et je réponds par une phrase."
          }
        ],
        pointsCles: [
          "Addition = la somme, soustraction = la différence",
          "Bien aligner les chiffres par rang",
          "Ne pas oublier les retenues",
          "Lire l'énoncé, choisir l'opération, calculer, vérifier"
        ]
      },
      {
        id: "math-quiz-additions",
        type: "quiz",
        titre: "Additions jusqu'à 9 999",
        niveau: 2,
        resume: "10 additions avec des nombres jusqu'à 9 999.",
        generateur: "additions"
      },
      {
        id: "math-quiz-soustractions",
        type: "quiz",
        titre: "Soustractions avec retenues",
        niveau: 3,
        resume: "10 soustractions pour travailler les retenues.",
        generateur: "soustractions"
      },
      {
        id: "math-quiz-problemes",
        type: "quiz",
        titre: "Petits problèmes du quotidien",
        niveau: 2,
        resume: "10 problèmes simples : addition, soustraction, multiplication ou partage.",
        generateur: "problemes"
      },
      {
        id: "math-lecon-fractions",
        type: "lecon",
        titre: "Les fractions",
        niveau: 2,
        resume: "Comprendre une fraction et calculer une fraction d'une quantité.",
        illustration: "fractions",
        intro: "Une fraction, c'est une partie d'un tout. 1/4 (un quart), c'est 1 part parmi 4 parts égales. Le chiffre du haut s'appelle le numérateur, celui du bas le dénominateur.",
        sections: [
          {
            titre: "🍕 Une fraction de quantité",
            texte: "« Un tiers de 12 billes », cela veut dire que je partage 12 billes en 3 parts égales et que j'en prends 1 : 12 ÷ 3 = 4 billes. Une fraction unitaire (1/2, 1/3, 1/4…) sert à partager une quantité !"
          },
          {
            titre: "📏 Comparer des fractions",
            texte: "Plus le dénominateur est grand, plus les parts sont petites : 1/8 est plus petit que 1/4. Au CM1, on travaille avec des dénominateurs jusqu'à 20, et aussi avec des fractions plus grandes que 1, comme 5/4."
          }
        ],
        pointsCles: [
          "1/4 = 1 part sur 4 parts égales",
          "Un tiers de 12 = 12 ÷ 3 = 4",
          "1/8 < 1/4 : plus le dénominateur est grand, plus la part est petite",
          "Dénominateurs jusqu'à 20 au CM1"
        ]
      },
      {
        id: "math-quiz-fractions",
        type: "quiz",
        titre: "Fractions d'une quantité",
        niveau: 3,
        resume: "10 calculs du type « un quart de 48 ».",
        generateur: "fractions"
      },
      {
        id: "math-lecon-decimaux",
        type: "lecon",
        titre: "Les nombres décimaux et la monnaie",
        niveau: 2,
        resume: "Dixièmes, centièmes, écriture à virgule et euros.",
        illustration: "monnaie",
        intro: "Après la virgule, le premier chiffre est celui des dixièmes (le dixième de 1, c'est 0,1) et le deuxième celui des centièmes (0,01 = 1 centime d'euro).",
        sections: [
          {
            titre: "💶 La monnaie",
            texte: "1 € = 100 centimes, donc 1 centime = 0,01 €. Un objet à 2,50 € coûte 2 euros et 50 centimes. Au CM1, les nombres décimaux s'écrivent avec au plus deux chiffres après la virgule."
          },
          {
            titre: "🔗 Les relations à connaître",
            texte: "1 = 10 dixièmes = 100 centièmes. Donc 0,1 = 10 centièmes et 0,5 m = 50 cm. La virgule sert à écrire simplement une somme de fractions décimales : 35,78 = 35 + 7/10 + 8/100."
          }
        ],
        pointsCles: [
          "0,1 = un dixième · 0,01 = un centième = 1 centime",
          "1 € = 100 centimes = 1,00 €",
          "2,50 € = 2 € et 50 centimes",
          "Au CM1 : au plus deux chiffres après la virgule"
        ]
      },
      {
        id: "math-quiz-monnaie",
        type: "quiz",
        titre: "Problèmes de monnaie",
        niveau: 2,
        resume: "10 problèmes avec des euros et des centimes.",
        generateur: "monnaie"
      },
      {
        id: "math-lecon-geometrie",
        type: "lecon",
        titre: "La géométrie plane",
        niveau: 2,
        resume: "Les figures usuelles, les droites perpendiculaires et parallèles, la symétrie axiale.",
        illustration: "formes",
        intro: "En géométrie plane, on étudie des figures dessinées sur une feuille : leurs côtés, leurs sommets, leurs angles et leurs propriétés.",
        sections: [
          {
            titre: "📐 Les figures usuelles",
            texte: "Le triangle rectangle a un angle droit. Le triangle isocèle a deux côtés de même longueur. Le triangle équilatéral a trois côtés égaux. Parmi les quadrilatères : le carré (4 côtés égaux, 4 angles droits), le rectangle (4 angles droits), le losange (4 côtés égaux). Le cercle est l'ensemble des points situés à la même distance d'un point appelé centre."
          },
          {
            titre: "➕ Parallèles, perpendiculaires et symétrie",
            texte: "Deux droites parallèles ne se rencontrent jamais. Deux droites perpendiculaires se coupent en formant un angle droit. Une figure a un axe de symétrie si, pliée suivant cette droite, les deux moitiés se superposent exactement."
          }
        ],
        pointsCles: [
          "Triangle rectangle : un angle droit",
          "Triangle isocèle : 2 côtés égaux · équilatéral : 3 côtés égaux",
          "Carré : 4 côtés égaux et 4 angles droits · Losange : 4 côtés égaux",
          "Parallèles : ne se croisent jamais · Perpendiculaires : angle droit",
          "Axe de symétrie : la figure se plie en deux parties identiques"
        ]
      },
      {
        id: "math-quiz-geometrie",
        type: "quiz",
        titre: "Quiz de géométrie plane",
        niveau: 2,
        resume: "Reconnaître les figures usuelles et leurs propriétés.",
        questions: [
          { q: "Comment s'appelle un triangle qui a un angle droit ?", choix: ["Un triangle équilatéral", "Un triangle rectangle", "Un triangle isocèle", "Un losange"], reponse: 1, explication: "Un triangle avec un angle droit est un triangle rectangle." },
          { q: "Combien de côtés égaux a un triangle équilatéral ?", choix: ["2", "3", "4", "0"], reponse: 1, explication: "« Équilatéral » veut dire « tous les côtés égaux » : 3 côtés égaux !" },
          { q: "Combien de côtés égaux a un losange ?", choix: ["2", "3", "4", "5"], reponse: 2, explication: "Un losange a 4 côtés de même longueur (mais pas forcément 4 angles droits)." },
          { q: "Quelle figure a 4 côtés égaux ET 4 angles droits ?", choix: ["Le rectangle", "Le losange", "Le carré", "Le parallélogramme"], reponse: 2, explication: "Le carré a 4 côtés égaux et 4 angles droits." },
          { q: "Deux droites qui ne se rencontrent jamais sont…", choix: ["perpendiculaires", "parallèles", "sécantes", "courbes"], reponse: 1, explication: "Des droites parallèles avancent côte à côte sans jamais se croiser." },
          { q: "Deux droites qui se coupent en formant un angle droit sont…", choix: ["parallèles", "perpendiculaires", "confondues", "quelconques"], reponse: 1, explication: "Perpendiculaires = elles se coupent à angle droit." },
          { q: "Le cercle est l'ensemble des points situés…", choix: ["à la même distance du centre", "sur une droite", "à l'intérieur d'un carré", "au hasard"], reponse: 0, explication: "Tous les points du cercle sont à la même distance du centre : c'est le rayon." }
        ]
      },
      {
        id: "math-lecon-solides",
        type: "lecon",
        titre: "Les solides",
        niveau: 2,
        resume: "Cube, pavé, pyramide, cylindre, cône, prisme droit : faces, arêtes, sommets.",
        illustration: "solides",
        intro: "Un solide est un objet en trois dimensions : on peut le tenir dans la main. On le décrit avec son vocabulaire : faces, arêtes et sommets.",
        sections: [
          {
            titre: "🧊 Les solides usuels",
            texte: "Le cube a 6 faces carrées, 12 arêtes et 8 sommets. Le pavé (ou pavé droit) a 6 faces rectangulaires. La pyramide a une base et des faces triangulaires qui se rejoignent en un sommet. Le cylindre a 2 bases rondes. Le cône a une base ronde et un sommet. Le prisme droit a deux bases identiques et des faces latérales rectangulaires."
          },
          {
            titre: "👀 Le vocabulaire des solides",
            texte: "Une face est une surface plane. Une arête est le segment où deux faces se rencontrent. Un sommet est le point où plusieurs arêtes se rejoignent. Sur un dessin en perspective, les arêtes cachées sont tracées en pointillés."
          }
        ],
        pointsCles: [
          "Cube : 6 faces carrées, 12 arêtes, 8 sommets",
          "Pavé : 6 faces rectangulaires",
          "Pyramide : une base + des faces triangulaires",
          "Cylindre : 2 bases rondes · Cône : 1 base ronde + 1 sommet",
          "Face = surface plane · Arête = intersection de 2 faces · Sommet = point"
        ]
      },
      {
        id: "math-quiz-solides",
        type: "quiz",
        titre: "Quiz des solides",
        niveau: 2,
        resume: "Reconnaître les solides et compter faces, arêtes et sommets.",
        questions: [
          { q: "Combien de faces a un cube ?", choix: ["4", "5", "6", "8"], reponse: 2, explication: "Un cube a 6 faces (toutes carrées)." },
          { q: "Combien d'arêtes a un cube ?", choix: ["6", "8", "10", "12"], reponse: 3, explication: "Un cube a 12 arêtes et 8 sommets." },
          { q: "Quelle est la nature des faces d'un pavé ?", choix: ["Des carrés", "Des rectangles", "Des triangles", "Des cercles"], reponse: 1, explication: "Les 6 faces d'un pavé sont des rectangles." },
          { q: "Quel solide a deux bases rondes identiques ?", choix: ["Le cône", "Le cylindre", "La pyramide", "Le cube"], reponse: 1, explication: "Le cylindre a deux bases circulaires identiques." },
          { q: "Quel solide a une seule base ronde et se termine par un sommet ?", choix: ["Le cylindre", "Le cône", "Le prisme", "Le pavé"], reponse: 1, explication: "Le cône : une base ronde et un sommet pointu." },
          { q: "Dans un solide, qu'est-ce qu'une arête ?", choix: ["Une surface plane", "Le segment où deux faces se rencontrent", "Un point", "Une base"], reponse: 1, explication: "Une arête, c'est là où deux faces se rencontrent." }
        ]
      },
      {
        id: "math-lecon-mesures",
        type: "lecon",
        titre: "Grandeurs et mesures",
        niveau: 2,
        resume: "Longueurs, masses, contenances, durées et aires.",
        illustration: "mesures",
        intro: "Pour mesurer le monde, on choisit une grandeur (longueur, masse, contenance, durée, aire) et une unité adaptée.",
        sections: [
          {
            titre: "📏 Les unités usuelles",
            texte: "Longueurs : mm, cm, m, km (1 m = 100 cm, 1 km = 1 000 m). Masses : g, kg (1 kg = 1 000 g). Contenances : mL, L (1 L = 1 000 mL). Durées : seconde, minute, heure (1 h = 60 min = 3 600 s)."
          },
          {
            titre: "🕐 Lire l'heure et calculer des durées",
            texte: "Sur une horloge, la petite aiguille indique les heures et la grande les minutes. Pour calculer une durée, on peut ajouter les minutes : 14 h 25 + 40 min = 15 h 05. L'aire d'une surface se mesure en carreaux sur un quadrillage."
          }
        ],
        pointsCles: [
          "1 m = 100 cm · 1 km = 1 000 m",
          "1 kg = 1 000 g · 1 L = 1 000 mL",
          "1 h = 60 min",
          "Aire = nombre de carreaux du quadrillage"
        ]
      },
      {
        id: "math-quiz-mesures",
        type: "quiz",
        titre: "Quiz des grandeurs et mesures",
        niveau: 2,
        resume: "Convertir, lire l'heure et calculer des durées.",
        questions: [
          { q: "1 mètre = combien de centimètres ?", choix: ["10 cm", "100 cm", "1 000 cm", "50 cm"], reponse: 1, explication: "1 m = 100 cm." },
          { q: "1 kilogramme = combien de grammes ?", choix: ["100 g", "500 g", "1 000 g", "10 000 g"], reponse: 2, explication: "1 kg = 1 000 g." },
          { q: "1 litre = combien de millilitres ?", choix: ["100 mL", "1 000 mL", "10 mL", "500 mL"], reponse: 1, explication: "1 L = 1 000 mL." },
          { q: "Une heure = combien de minutes ?", choix: ["30 min", "60 min", "90 min", "100 min"], reponse: 1, explication: "1 h = 60 min." },
          { q: "Il est 14 h 25. Dans 40 minutes, quelle heure sera-t-il ?", choix: ["14 h 65", "15 h 05", "15 h 25", "14 h 45"], reponse: 1, explication: "25 min + 40 min = 65 min = 1 h 05. Donc 14 h 25 + 40 min = 15 h 05." },
          { q: "Pour mesurer la longueur d'un cahier, on utilise plutôt…", choix: ["le kilomètre", "le mètre", "le centimètre", "le gramme"], reponse: 2, explication: "Un cahier se mesure en centimètres." },
          { q: "Pour peser un cartable, on utilise…", choix: ["le gramme", "le kilogramme", "le litre", "la minute"], reponse: 1, explication: "Un cartable pèse quelques kilogrammes." }
        ]
      },
      {
        id: "math-lecon-proportionnalite",
        type: "lecon",
        titre: "La proportionnalité",
        niveau: 3,
        resume: "Reconnaître une situation de proportionnalité et raisonner avec « fois plus ».",
        illustration: "proportionnalite",
        intro: "Deux grandeurs sont proportionnelles quand, si l'une est multipliée par un nombre, l'autre est multipliée par le même nombre.",
        sections: [
          {
            titre: "🧁 Exemple concret",
            texte: "4 pains aux raisins coûtent 7 €. Si j'achète 12 pains aux raisins (c'est 3 fois plus), je paierai 3 fois plus : 3 × 7 € = 21 €. Pas besoin de calculer le prix d'un seul pain !"
          },
          {
            titre: "🗣️ Raisonner en langage naturel",
            texte: "« Si je prends 2 fois plus de billes, j'en ai 2 fois plus. Si je prends 4 fois moins de feuilles, la pile est 4 fois plus petite. » Au cours moyen, on explique son raisonnement avec des mots, sans tableau de proportionnalité."
          }
        ],
        pointsCles: [
          "Proportionnalité = « fois plus » sur les deux grandeurs",
          "3 fois plus de pains → 3 fois plus cher",
          "On raisonne avec des mots : « fois plus », « fois moins »"
        ]
      },
      {
        id: "math-quiz-proportionnalite",
        type: "quiz",
        titre: "Problèmes de proportionnalité",
        niveau: 3,
        resume: "10 situations concrètes avec « fois plus » ou « fois moins ».",
        generateur: "proportionnalite"
      },
      {
        id: "math-quiz-donnees",
        type: "quiz",
        titre: "Données, tableaux et probabilités",
        niveau: 2,
        resume: "Lire un tableau ou un graphique ; événements certains, impossibles, possibles.",
        questions: [
          { q: "Dans un tableau de données, à quoi sert la première ligne ?", choix: ["À décorer", "À indiquer ce que représentent les colonnes", "À compter les cases", "À rien"], reponse: 1, explication: "La ligne d'en-tête dit ce que contient chaque colonne (exemple : « nombre de livres »)." },
          { q: "Dans un diagramme en bâtons, la hauteur d'un bâton représente…", choix: ["une couleur", "la valeur de la donnée", "le nombre de pages", "la date"], reponse: 1, explication: "Plus le bâton est haut, plus la valeur est grande." },
          { q: "Je lance une pièce de monnaie. « Obtenir pile » est un événement…", choix: ["certain", "impossible", "possible", "interdit"], reponse: 2, explication: "La pièce peut tomber sur pile ou sur face : c'est possible, sans être certain." },
          { q: "Je lance un dé classique à 6 faces. « Obtenir un 7 » est un événement…", choix: ["certain", "impossible", "possible", "très probable"], reponse: 1, explication: "Un dé n'a que les chiffres 1 à 6 : obtenir 7 est impossible." },
          { q: "« Le Soleil se lève demain » est un événement…", choix: ["impossible", "possible", "certain", "interdit"], reponse: 2, explication: "Le Soleil se lève chaque jour : c'est certain !" },
          { q: "Dans une urne, il y a 3 boules rouges et 3 boules bleues. Tirer une boule rouge est…", choix: ["certain", "impossible", "possible, avec une chance sur deux", "interdit"], reponse: 2, explication: "3 rouges sur 6 boules : il y a une chance sur deux de tirer une rouge." }
        ]
      }
    ]
  },
  {
    id: "francais",
    nom: "Français",
    emoji: "📚",
    couleur: "#ff8a5c",
    description: "Grammaire, conjugaison, orthographe grammaticale et vocabulaire.",
    activites: [
      {
        id: "fr-lecon-phrase",
        type: "lecon",
        titre: "La phrase simple",
        niveau: 2,
        resume: "Sujet, verbe, compléments et types de phrases.",
        illustration: "sujet",
        intro: "Une phrase simple a deux constituants obligatoires : le groupe sujet (GS) et le groupe verbal (GV). Autour, on peut trouver des compléments.",
        sections: [
          {
            titre: "🎯 Sujet, verbe et compléments",
            texte: "Dans « Les enfants jouent dans la cour », le sujet est « les enfants » (qui joue ?) et le verbe est « joue ». « Dans la cour » est un complément circonstanciel de lieu : on peut le déplacer ou le supprimer. Le complément d'objet direct (COD) répond à « quoi ? » ou « qui ? » : « Elle mange une pomme » (COD = une pomme). L'attribut du sujet décrit le sujet après le verbe être : « Il est grand. »"
          },
          {
            titre: "❓ Les types de phrases",
            texte: "Une phrase peut être déclarative (elle raconte quelque chose, elle se termine par un point), interrogative (elle pose une question, elle se termine par un point d'interrogation ?) ou impérative (elle donne un ordre, elle se termine par un point ou un point d'exclamation). Elle peut aussi être à la forme négative (« ne… pas ») ou exclamative (« Comme c'est beau ! »)."
          }
        ],
        pointsCles: [
          "Phrase simple = groupe sujet + groupe verbal",
          "COD répond à « quoi ? / qui ? » · complément circonstanciel : on peut le déplacer",
          "Attribut du sujet : après le verbe être",
          "3 types : déclarative, interrogative, impérative"
        ]
      },
      {
        id: "fr-quiz-phrase",
        type: "quiz",
        titre: "Les constituants de la phrase",
        niveau: 2,
        resume: "Repérer le sujet, le verbe et les compléments.",
        questions: [
          { q: "Dans « Le chat dort sur le canapé », quel est le sujet ?", choix: ["Le chat", "dort", "sur le canapé", "le canapé"], reponse: 0, explication: "Qui dort ? Le chat : c'est le sujet." },
          { q: "Dans « Marie lit un livre », « un livre » est…", choix: ["le sujet", "le verbe", "un complément d'objet direct", "un complément circonstanciel"], reponse: 2, explication: "Marie lit quoi ? Un livre : c'est le COD." },
          { q: "Dans « Nous allons à la piscine samedi », « samedi » est…", choix: ["un complément circonstanciel de temps", "un COD", "le sujet", "le verbe"], reponse: 0, explication: "« Samedi » dit quand : c'est un complément circonstanciel de temps." },
          { q: "Dans « Elle est contente », « contente » est…", choix: ["un COD", "un attribut du sujet", "un adverbe", "une préposition"], reponse: 1, explication: "Après le verbe être, « contente » décrit le sujet : c'est l'attribut du sujet." },
          { q: "Quelle phrase est interrogative ?", choix: ["Ferme la porte.", "Où vas-tu ?", "Il fait beau.", "Quelle belle journée !"], reponse: 1, explication: "« Où vas-tu ? » pose une question et se termine par ?" },
          { q: "Quelle phrase donne un ordre ?", choix: ["Il mange une pomme.", "Regarde là-bas !", "Tu viens demain ?", "Le chien aboie."], reponse: 1, explication: "« Regarde là-bas ! » donne un ordre : c'est une phrase impérative (ou exclamative)." }
        ]
      },
      {
        id: "fr-lecon-classes",
        type: "lecon",
        titre: "Les classes de mots",
        niveau: 2,
        resume: "Nom, déterminant, adjectif, verbe, pronom, adverbe, préposition, conjonction.",
        illustration: "mots",
        intro: "Chaque mot a une nature (sa « classe grammaticale »). Au cycle 3, on apprend à reconnaître les principales classes de mots.",
        sections: [
          {
            titre: "🧱 Les classes de mots",
            texte: "Le nom (commun ou propre) désigne une personne, un animal, une chose ou une idée. Le déterminant accompagne le nom : article défini (le, la, les), indéfini (un, une), possessif (mon, ton) ou démonstratif (ce, cette). L'adjectif décrit le nom. Le verbe exprime une action ou un état. Le pronom remplace un nom (je, tu, il, elle, le, la, lui…). L'adverbe est invariable et précise un verbe, un adjectif ou une phrase (vite, bien, ici, demain). La préposition introduit un complément (à, de, dans, sur, avec…). La conjonction de coordination relie des mots ou des phrases (mais, ou, et, donc, or, ni, car)."
          },
          {
            titre: "🔎 Nature ou fonction ?",
            texte: "La nature d'un mot, c'est ce qu'il est (un nom, un verbe…). Sa fonction, c'est le rôle qu'il joue dans la phrase (sujet, COD…). Un même mot peut être nom dans une phrase et adjectif dans une autre !"
          }
        ],
        pointsCles: [
          "Nom commun/propre · déterminant · adjectif · verbe",
          "Pronom personnel (je, tu, il…) · adverbe (invariable)",
          "Préposition (à, de, dans…) · conjonction de coordination (mais, ou, et, donc, or, ni, car)",
          "Nature = ce que le mot est · fonction = son rôle dans la phrase"
        ]
      },
      {
        id: "fr-quiz-classes",
        type: "quiz",
        titre: "Quelle est la nature de ce mot ?",
        niveau: 2,
        resume: "Repérer le mot en gras et trouver sa classe grammaticale.",
        questions: [
          { q: "Le <b>chien</b> aboie.", choix: ["Un verbe", "Un nom commun", "Un adjectif", "Un déterminant"], reponse: 1, explication: "Chien désigne un animal : c'est un nom commun. On peut dire « il aboie » !" },
          { q: "<b>Mon</b> frère dort.", choix: ["Un déterminant possessif", "Un nom", "Un adjectif", "Un pronom"], reponse: 0, explication: "Mon accompagne le nom « frère » et montre à qui il appartient : c'est un déterminant possessif." },
          { q: "Elle chante <b>bien</b>.", choix: ["Un adjectif", "Un nom", "Un adverbe", "Un verbe"], reponse: 2, explication: "Bien précise comment elle chante : c'est un adverbe (il est invariable)." },
          { q: "Il <b>part</b> à l'école.", choix: ["Un nom", "Un adjectif", "Un verbe", "Une préposition"], reponse: 2, explication: "Partir, c'est une action : c'est un verbe." },
          { q: "Le chat est <b>sur</b> la table.", choix: ["Une préposition", "Un adverbe", "Une conjonction", "Un déterminant"], reponse: 0, explication: "Sur introduit le complément « la table » : c'est une préposition." },
          { q: "Nous allons <b>mais</b> il pleut.", choix: ["Une conjonction de coordination", "Une préposition", "Un adverbe", "Un nom"], reponse: 0, explication: "Mais relie deux phrases : c'est une conjonction de coordination." },
          { q: "<b>Paris</b> est une belle ville.", choix: ["Un nom propre", "Un nom commun", "Un adjectif", "Un déterminant"], reponse: 0, explication: "Paris est le nom d'une ville : c'est un nom propre (avec une majuscule)." },
          { q: "<b>Elle</b> lit un livre.", choix: ["Un pronom personnel", "Un déterminant", "Un nom", "Un adjectif"], reponse: 0, explication: "Elle remplace un nom féminin : c'est un pronom personnel sujet." }
        ]
      },
      {
        id: "fr-lecon-accord-gn",
        type: "lecon",
        titre: "L'accord dans le groupe nominal",
        niveau: 2,
        resume: "Le nom donne l'accord : genre et nombre se propagent au déterminant et à l'adjectif.",
        illustration: "mots",
        intro: "Dans un groupe nominal, c'est le nom noyau qui est le « donneur d'accord » : le déterminant et l'adjectif s'accordent avec lui en genre (masculin/féminin) et en nombre (singulier/pluriel).",
        sections: [
          {
            titre: "🔗 La chaîne d'accord",
            texte: "Exemple : « les grandes maisons » — le nom « maisons » est féminin pluriel, donc le déterminant « les » et l'adjectif « grandes » prennent aussi la marque du féminin pluriel (-es). Autre exemple : « un petit chien » — « chien » est masculin singulier, donc « un » et « petit » restent au masculin singulier."
          },
          {
            titre: "⚠️ Attention aux pièges",
            texte: "On accorde avec le nom, pas avec un autre mot de la phrase ! Dans « la petite fille joue », « joue » ne change pas : seul le groupe nominal « la petite fille » s'accorde (féminin singulier)."
          }
        ],
        pointsCles: [
          "Le nom noyau est le donneur d'accord du groupe nominal",
          "Déterminant + adjectif s'accordent en genre et nombre avec le nom",
          "Féminin pluriel : souvent -es (les grandes maisons)",
          "Le verbe, lui, s'accorde avec le sujet, pas avec le nom du groupe nominal"
        ]
      },
      {
        id: "fr-quiz-accord-gn",
        type: "quiz",
        titre: "Accorde le groupe nominal",
        niveau: 2,
        resume: "Choisir la bonne forme du déterminant ou de l'adjectif.",
        questions: [
          { q: "___ petites filles jouent.", choix: ["Le", "La", "Les", "Un"], reponse: 2, explication: "« Filles » est féminin pluriel, donc le déterminant est « les » et l'adjectif « petites » prend -es." },
          { q: "une ___ amie (beau)", choix: ["beau", "bel", "belle", "beaux"], reponse: 2, explication: "« Amie » est féminin singulier : l'adjectif « beau » devient « belle »." },
          { q: "les grandes ___ (maison)", choix: ["maison", "maisons", "maisonn", "maisonss"], reponse: 1, explication: "Féminin pluriel de « maison » : « maisons ». L'adjectif « grandes » porte déjà la marque -es." },
          { q: "des ___ amis (petit)", choix: ["petit", "petite", "petits", "petites"], reponse: 2, explication: "« Amis » est masculin pluriel : l'adjectif prend -s → « petits »." },
          { q: "une ___ voiture (rouge)", choix: ["rouges", "rouge", "roug", "rougen"], reponse: 1, explication: "« Voiture » est féminin singulier : « rouge » reste au singulier." },
          { q: "les ___ garçons (gentil)", choix: ["gentil", "gentils", "gentille", "gentilles"], reponse: 1, explication: "Masculin pluriel : « gentils » prend un -s." }
        ]
      },
      {
        id: "fr-lecon-accord-sujet-verbe",
        type: "lecon",
        titre: "Accorder le sujet et le verbe",
        niveau: 2,
        resume: "Le verbe s'accorde avec son sujet ; le participe passé avec être s'accorde aussi.",
        illustration: "sujet",
        intro: "Le verbe change de terminaison selon son sujet : « L'enfant joue » (singulier) mais « Les enfants jouent » (pluriel).",
        sections: [
          {
            titre: "🤝 L'accord sujet-verbe",
            texte: "Avec un sujet singulier, le verbe en -er prend souvent -e à la 3e personne : « il joue ». Avec un sujet pluriel, il prend -ent : « ils jouent ». Le participe passé employé avec l'auxiliaire être s'accorde avec le sujet : « Elle est arrivée », « Ils sont partis »."
          },
          {
            titre: "🔍 Trouver le sujet",
            texte: "Pour accorder, on se demande « qui ? » ou « quoi ? » fait l'action. Le sujet peut être un pronom (je, tu, il…), un groupe nominal (« les oiseaux ») ou plusieurs noms (« Marie et Paul »)."
          }
        ],
        pointsCles: [
          "Le verbe s'accorde en nombre avec son sujet",
          "Sujet pluriel → souvent -ent : « ils jouent »",
          "Participe passé avec être → accord avec le sujet : « elle est arrivée »",
          "Se demander « qui ? » pour trouver le sujet"
        ]
      },
      {
        id: "fr-quiz-accord-sujet-verbe",
        type: "quiz",
        titre: "Accorde le verbe avec son sujet",
        niveau: 2,
        resume: "Choisir la bonne terminaison du verbe ou du participe passé.",
        questions: [
          { q: "Les chats ___ dans le jardin.", choix: ["dort", "dorment", "dormir", "dors"], reponse: 1, explication: "« Les chats » est au pluriel, donc : dorment." },
          { q: "Ma sœur ___ un livre.", choix: ["lit", "lisez", "lisons", "liront"], reponse: 0, explication: "« Ma sœur » est au singulier : lit." },
          { q: "Nous ___ à l'école à vélo.", choix: ["vas", "allez", "allons", "va"], reponse: 2, explication: "Aller : nous allons." },
          { q: "Elle ___ arrivée en retard.", choix: ["est arrivé", "est arrivée", "sont arrivé", "est arriver"], reponse: 1, explication: "Avec être, le participe passé s'accorde avec le sujet « elle » (féminin) : arrivée." },
          { q: "Les garçons ___ partis tôt.", choix: ["est partis", "sont partis", "sont partie", "est parti"], reponse: 1, explication: "« Les garçons » = ils (masculin pluriel), auxiliaire être → « sont partis »." },
          { q: "Tu ___ très bien !", choix: ["chante", "chantons", "chantes", "chantez"], reponse: 2, explication: "Avec « tu » : chantes." },
          { q: "Je ___ mon cartable ce soir.", choix: ["prépare", "prépares", "préparons", "préparez"], reponse: 0, explication: "Avec « je » : prépare." }
        ]
      },
      {
        id: "fr-lecon-conjugaison",
        type: "lecon",
        titre: "Présent, imparfait, futur, passé composé",
        niveau: 3,
        resume: "Les quatre temps à maîtriser au cycle 3 et leurs marques.",
        illustration: "present",
        intro: "Au cycle 3, on conjugue les verbes à quatre temps de l'indicatif : le présent, l'imparfait, le futur et le passé composé.",
        sections: [
          {
            titre: "⏰ Les marques des temps",
            texte: "Le présent parle du moment présent. L'imparfait décrit une action passée qui durait : sa marque est -ai- (ou -i-) : « je jouais ». Le futur parle de ce qui va arriver : sa marque est -r- : « je jouerai ». Le passé composé raconte une action passée et terminée : il est formé d'un auxiliaire (être ou avoir) et d'un participe passé : « j'ai joué », « je suis allé(e) »."
          },
          {
            titre: "⭐ Les verbes irréguliers à connaître",
            texte: "Être : je suis, j'étais, je serai, j'ai été. Avoir : j'ai, j'avais, j'aurai, j'ai eu. Aller : je vais, j'allais, j'irai, je suis allé(e). Faire : je fais, je faisais, je ferai, j'ai fait. Savoir aussi : dire, venir, pouvoir, voir, vouloir, prendre."
          }
        ],
        pointsCles: [
          "Présent : maintenant · imparfait : -ais (action passée qui dure)",
          "Futur : -rai (ce qui va arriver)",
          "Passé composé = auxiliaire (être/avoir) + participe passé",
          "Verbes irréguliers : être, avoir, aller, faire, dire, venir, pouvoir, voir, vouloir, prendre"
        ]
      },
      {
        id: "fr-quiz-temps",
        type: "quiz",
        titre: "Reconnais le temps du verbe",
        niveau: 3,
        resume: "Identifier le temps des verbes en gras.",
        questions: [
          { q: "Hier, je <b>mangeais</b> une pomme.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 1, explication: "« Mangeais » porte la marque -ais de l'imparfait : action passée qui durait." },
          { q: "Demain, nous <b>irons</b> au cinéma.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 2, explication: "« Irons » contient le -r- du futur : cela parle de demain." },
          { q: "Il <b>a lu</b> ce livre.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 3, explication: "« A lu » = auxiliaire avoir + participe passé : c'est le passé composé." },
          { q: "Chaque matin, elle <b>boit</b> du jus d'orange.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 0, explication: "« Boit » est au présent : une habitude actuelle." },
          { q: "L'année dernière, ils <b>étaient</b> en CE1.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 1, explication: "« Étaient » est l'imparfait du verbe être : une description dans le passé." },
          { q: "La semaine prochaine, je <b>ferai</b> mes devoirs.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 2, explication: "« Ferai » porte la marque -r- du futur." },
          { q: "Elle <b>est partie</b> en vacances.", choix: ["présent", "imparfait", "futur", "passé composé"], reponse: 3, explication: "Être + participe passé « partie » : passé composé (accord avec « elle »)." }
        ]
      },
      {
        id: "fr-quiz-conjugue",
        type: "quiz",
        titre: "Conjugue au bon temps",
        niveau: 3,
        resume: "Trouver la bonne forme du verbe au temps demandé.",
        questions: [
          { q: "Présent — je ___ (aller) à l'école.", choix: ["vais", "allais", "irai", "suis allé"], reponse: 0, explication: "Présent de aller : je vais." },
          { q: "Imparfait — nous ___ (être) en CE2.", choix: ["sommes", "serons", "étions", "avons été"], reponse: 2, explication: "Imparfait de être : nous étions." },
          { q: "Futur — tu ___ (avoir) 10 ans.", choix: ["as", "avais", "auras", "as eu"], reponse: 2, explication: "Futur de avoir : tu auras." },
          { q: "Passé composé — ils ___ (faire) du vélo.", choix: ["font", "faisaient", "feront", "ont fait"], reponse: 3, explication: "Passé composé de faire : ils ont fait." },
          { q: "Présent — elle ___ (finir) son exercice.", choix: ["finit", "finissait", "finira", "a fini"], reponse: 0, explication: "Présent de finir : elle finit." },
          { q: "Imparfait — il ___ souvent.", choix: ["pleut", "pleuvait", "pleuvra", "a plu"], reponse: 1, explication: "Imparfait impersonnel : il pleuvait." },
          { q: "Futur — vous ___ (manger) à la cantine.", choix: ["mangez", "mangiez", "mangerez", "avez mangé"], reponse: 2, explication: "Futur : vous mangerez." }
        ]
      },
      {
        id: "fr-quiz-vocabulaire",
        type: "quiz",
        titre: "Synonymes, antonymes et familles de mots",
        niveau: 2,
        resume: "Établir des relations entre les mots.",
        questions: [
          { q: "Quel mot est synonyme de « heureux » ?", choix: ["Triste", "Joyeux", "Fatigué", "Fâché"], reponse: 1, explication: "Heureux et joyeux veulent dire la même chose : ce sont des synonymes." },
          { q: "Quel mot est l'antonyme de « grand » ?", choix: ["Énorme", "Haut", "Petit", "Gros"], reponse: 2, explication: "L'antonyme de « grand » est « petit » : ce sont des contraires." },
          { q: "« Chanter » et « chant » appartiennent à la même…", choix: ["famille de mots", "paire de synonymes", "paire d'antonymes", "phrase"], reponse: 0, explication: "Ils partagent le même radical « chant » : c'est la même famille de mots." },
          { q: "Synonyme de « rapide » ?", choix: ["Lent", "Vite", "Froid", "Lourd"], reponse: 1, explication: "Rapide = vite." },
          { q: "Antonyme de « jour » ?", choix: ["Soleil", "Nuit", "Matin", "Semaine"], reponse: 1, explication: "Le contraire du jour, c'est la nuit." },
          { q: "« Nager », « nageur » et « natation » sont de la même…", choix: ["famille de mots", "paire d'antonymes", "conjonction", "préposition"], reponse: 0, explication: "Tous viennent du radical « nag » : même famille de mots." },
          { q: "Synonyme de « beau » ?", choix: ["Laid", "Joli", "Sale", "Triste"], reponse: 1, explication: "Beau et joli sont des synonymes." }
        ]
      }
    ]
  },
  {
    id: "sciences",
    nom: "Sciences",
    emoji: "🔬",
    couleur: "#2fbf71",
    description: "Le vivant, la matière, la Terre, les mouvements et les objets techniques.",
    activites: [
      {
        id: "sci-lecon-vivant-animaux",
        type: "lecon",
        titre: "La reproduction et le développement des animaux",
        niveau: 2,
        resume: "De la fécondation à la naissance : ovipares et vivipares.",
        illustration: "animaux",
        intro: "Chez les animaux, un nouvel individu naît de la rencontre entre une cellule mâle et une cellule femelle : c'est la fécondation.",
        sections: [
          {
            titre: "🥚 Ovipares et vivipares",
            texte: "Les animaux ovipares pondent des œufs dans lesquels l'embryon se développe : la poule, le papillon, la grenouille… Les animaux vivipares portent le bébé dans leur ventre jusqu'à la naissance : le chien, le chat, l'être humain… Certains animaux, comme la chenille qui devient papillon, changent beaucoup d'apparence en grandissant : c'est la métamorphose."
          },
          {
            titre: "🌱 Croissance et développement",
            texte: "Après la naissance, le jeune animal grandit, se développe et apprend à vivre seul. Chez les mammifères, la mère nourrit son petit avec son lait."
          }
        ],
        pointsCles: [
          "Fécondation = rencontre cellule mâle + cellule femelle",
          "Ovipare : pond des œufs (poule, papillon)",
          "Vivipare : le bébé naît du ventre de sa mère (chien, humain)",
          "Métamorphose : la chenille devient papillon"
        ]
      },
      {
        id: "sci-quiz-animaux",
        type: "quiz",
        titre: "Quiz : les animaux",
        niveau: 2,
        resume: "Ovipares, vivipares et développement des animaux.",
        questions: [
          { q: "Qu'est-ce que la fécondation ?", choix: ["La naissance d'un bébé", "La rencontre entre une cellule mâle et une cellule femelle", "Quand un animal mange", "La ponte des œufs"], reponse: 1, explication: "La fécondation, c'est la rencontre entre une cellule mâle et une cellule femelle, qui donne un nouvel individu." },
          { q: "La poule est un animal…", choix: ["vivipare", "ovipare", "ni l'un ni l'autre", "les deux à la fois"], reponse: 1, explication: "La poule pond des œufs : c'est un animal ovipare." },
          { q: "Lequel de ces animaux est vivipare ?", choix: ["La grenouille", "Le papillon", "Le chien", "La poule"], reponse: 2, explication: "Le chien porte ses petits dans son ventre jusqu'à la naissance : c'est un vivipare." },
          { q: "La chenille qui se transforme en papillon, cela s'appelle…", choix: ["la fécondation", "la métamorphose", "la ponte", "la croissance"], reponse: 1, explication: "Ce changement complet d'apparence s'appelle la métamorphose." },
          { q: "Chez les mammifères, comment la mère nourrit-elle son petit ?", choix: ["Avec des graines", "Avec son lait", "Avec des insectes", "Elle ne le nourrit pas"], reponse: 1, explication: "Les mammifères nourrissent leurs petits avec leur lait." },
          { q: "Une espèce, c'est…", choix: ["un seul animal", "un ensemble d'individus capables de se reproduire entre eux", "tous les animaux de la Terre", "un bébé animal"], reponse: 1, explication: "Une espèce regroupe des individus capables de se reproduire entre eux." }
        ]
      },
      {
        id: "sci-lecon-plantes",
        type: "lecon",
        titre: "Le cycle de vie d'une plante à fleurs",
        niveau: 1,
        resume: "De la graine au fruit : les étapes de la vie d'une plante.",
        illustration: "plante",
        intro: "Chaque plante à fleurs commence par une graine. Découvre les étapes de sa vie !",
        sections: [
          {
            titre: "🌱 Les étapes du cycle de vie",
            texte: "1) La graine germe quand elle reçoit de l'eau, de la chaleur et de la lumière. 2) Elle fait sortir une petite plantule. 3) La plantule grandit et devient une plante adulte avec des feuilles, une tige et des racines. 4) La plante fait des fleurs. 5) Les fleurs se transforment en fruits qui contiennent de nouvelles graines : le cycle recommence !"
          },
          {
            titre: "☀️ La plante se nourrit toute seule",
            texte: "Grâce à la lumière du soleil, à l'eau absorbée par les racines et à l'air, la plante fabrique sa propre nourriture : c'est la photosynthèse."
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
        id: "sci-lecon-matiere",
        type: "lecon",
        titre: "La matière : états de l'eau et mélanges",
        niveau: 2,
        resume: "Les trois états de l'eau, les mélanges homogènes/hétérogènes et leur séparation.",
        illustration: "eau",
        intro: "La matière qui nous entoure existe sous trois états : solide, liquide et gazeux. On peut aussi mélanger des matières !",
        sections: [
          {
            titre: "❄️💧💨 L'eau et ses trois états",
            texte: "L'eau solide, c'est la glace. L'eau liquide, c'est l'eau que l'on boit. L'eau gazeuse, c'est la vapeur. Quand la glace fond, c'est la fusion. Quand l'eau bout à 100 °C, c'est l'évaporation. Quand la vapeur redevient liquide, c'est la condensation. Quand l'eau refroidit et devient glace, c'est la solidification."
          },
          {
            titre: "🥣 Les mélanges",
            texte: "Un mélange homogène est uniforme : on ne voit qu'un seul constituant (l'eau salée, l'air). Un mélange hétérogène montre plusieurs constituants (l'eau et l'huile, le sable dans l'eau). Pour séparer un mélange, on utilise le tamisage (tamis), la filtration (filtre) ou la décantation (on laisse reposer). La masse se mesure avec une balance, en grammes ou kilogrammes."
          }
        ],
        pointsCles: [
          "Solide = glace · liquide = eau · gazeux = vapeur",
          "Fusion, évaporation, condensation, solidification",
          "Mélange homogène : uniforme · hétérogène : on voit les constituants",
          "Tamisage, filtration, décantation pour séparer"
        ]
      },
      {
        id: "sci-quiz-matiere",
        type: "quiz",
        titre: "Quiz : la matière et l'eau",
        niveau: 2,
        resume: "États de l'eau, changements d'état et mélanges.",
        questions: [
          { q: "L'eau solide s'appelle…", choix: ["La vapeur", "La buée", "La glace", "La pluie"], reponse: 2, explication: "L'eau à l'état solide, c'est la glace." },
          { q: "Quand la glace fond, cela s'appelle…", choix: ["La condensation", "La solidification", "La fusion", "L'évaporation"], reponse: 2, explication: "Le passage de la glace à l'eau liquide s'appelle la fusion." },
          { q: "L'eau qui se transforme en vapeur s'appelle…", choix: ["L'évaporation", "La fusion", "La condensation", "La congélation"], reponse: 0, explication: "L'eau qui devient vapeur, c'est l'évaporation (à 100 °C)." },
          { q: "La vapeur qui redevient liquide s'appelle…", choix: ["La condensation", "La fusion", "L'évaporation", "La pluie seule"], reponse: 0, explication: "La vapeur qui redevient de l'eau liquide, c'est la condensation." },
          { q: "L'eau et l'huile forment un mélange…", choix: ["homogène", "hétérogène", "impossible", "solide"], reponse: 1, explication: "On voit bien les deux liquides séparés : c'est un mélange hétérogène." },
          { q: "Pour séparer du sable dans de l'eau, on peut utiliser…", choix: ["un tamis seul", "une filtration ou une décantation", "un aimant", "rien du tout"], reponse: 1, explication: "On laisse le sable se déposer (décantation) ou on filtre : l'eau devient claire." },
          { q: "Avec quoi mesure-t-on une masse ?", choix: ["Une règle", "Une balance", "Un thermomètre", "Un verre doseur"], reponse: 1, explication: "La masse se mesure avec une balance, en grammes (g) ou kilogrammes (kg)." }
        ]
      },
      {
        id: "sci-quiz-terre",
        type: "quiz",
        titre: "Quiz : la Terre, une planète active",
        niveau: 3,
        resume: "Volcans, séismes et plaques terrestres.",
        questions: [
          { q: "Un volcan est…", choix: ["une montagne qui crache de la lave", "un nuage de cendres", "une rivière de glace", "une étoile filante"], reponse: 0, explication: "Un volcan est une ouverture de la croûte terrestre d'où sort du magma devenu lave." },
          { q: "Un séisme, c'est…", choix: ["un orage très fort", "un tremblement de terre", "une grosse pluie", "un vent violent"], reponse: 1, explication: "Un séisme est un tremblement de terre, causé par le mouvement des plaques terrestres." },
          { q: "La surface de la Terre est formée de…", choix: ["une seule plaque fixe", "plusieurs plaques qui bougent lentement", "de l'eau uniquement", "de lave uniquement"], reponse: 1, explication: "La croûte terrestre est découpée en plaques qui se déplacent très lentement : c'est ce qui cause volcans et séismes." },
          { q: "Où se trouvent la plupart des volcans ?", choix: ["Au milieu des océans uniquement", "Aux limites des plaques terrestres", "N'importe où au hasard", "Uniquement au pôle Nord"], reponse: 1, explication: "Les volcans et les séismes se situent surtout aux frontières des plaques." }
        ]
      },
      {
        id: "sci-quiz-ecosysteme",
        type: "quiz",
        titre: "Quiz : écosystèmes et réseaux alimentaires",
        niveau: 2,
        resume: "Qui mange qui dans un milieu de vie ?",
        questions: [
          { q: "Dans un réseau alimentaire, les plantes sont…", choix: ["des consommateurs", "des producteurs", "des décomposeurs", "des prédateurs"], reponse: 1, explication: "Les plantes fabriquent leur propre nourriture grâce au soleil : ce sont les producteurs." },
          { q: "Le lapin mange de l'herbe : c'est…", choix: ["un producteur", "un consommateur", "un décomposeur", "un carnivore"], reponse: 1, explication: "Le lapin mange des végétaux : c'est un consommateur (herbivore)." },
          { q: "Une chaîne alimentaire commence toujours par…", choix: ["un prédateur", "un producteur (une plante)", "un décomposeur", "le Soleil seul"], reponse: 1, explication: "La chaîne commence par une plante (producteur), par exemple : herbe → lapin → renard." },
          { q: "Quel est le rôle des décomposeurs (champignons, bactéries) ?", choix: ["Manger les vivants", "Recycler la matière des êtres vivants morts", "Produire de l'oxygène", "Faire du bruit"], reponse: 1, explication: "Les décomposeurs transforment les êtres vivants morts en matière recyclée pour le sol." },
          { q: "Un écosystème, c'est…", choix: ["un seul animal", "l'ensemble des êtres vivants d'un milieu et leur environnement", "une forêt uniquement", "un océan uniquement"], reponse: 1, explication: "Un écosystème, c'est un milieu de vie (forêt, mare, prairie…) avec tous les êtres vivants qui y interagissent." }
        ]
      },
      {
        id: "sci-quiz-corps",
        type: "quiz",
        titre: "Quiz : le corps humain",
        niveau: 1,
        resume: "Les sens, les organes et le cerveau.",
        questions: [
          { q: "Combien de sens avons-nous ?", choix: ["3", "4", "5", "6"], reponse: 2, explication: "Nous avons 5 sens : la vue, l'ouïe, l'odorat, le goût et le toucher." },
          { q: "Quel organe nous permet de voir ?", choix: ["Les oreilles", "Le nez", "Les yeux", "La langue"], reponse: 2, explication: "Ce sont les yeux qui nous permettent de voir." },
          { q: "Quel muscle pompe le sang dans tout le corps ?", choix: ["L'estomac", "Le cœur", "Les poumons", "Le cerveau"], reponse: 1, explication: "Le cœur est un muscle qui envoie le sang partout dans le corps." },
          { q: "Avec quel organe respirons-nous ?", choix: ["Le cœur", "Les poumons", "L'estomac", "Les reins"], reponse: 1, explication: "Ce sont les poumons qui nous permettent de respirer." },
          { q: "Quel organe nous sert à réfléchir, mémoriser et commander le corps ?", choix: ["Le cœur", "Les poumons", "Le cerveau", "L'estomac"], reponse: 2, explication: "Le cerveau est le chef d'orchestre du corps : il pense, mémorise et commande." },
          { q: "Quel organe aide à digérer les aliments ?", choix: ["Le cœur", "Les poumons", "L'estomac", "Les yeux"], reponse: 2, explication: "L'estomac transforme les aliments pour que le corps puisse s'en nourrir." }
        ]
      },
      {
        id: "sci-quiz-signaux",
        type: "quiz",
        titre: "Quiz : mouvements, lumière et son",
        niveau: 2,
        resume: "Les différents types de mouvement et les signaux autour de nous.",
        questions: [
          { q: "Le mouvement d'une toupie ou d'une roue est un mouvement…", choix: ["rectiligne", "circulaire", "en ligne droite uniquement", "impossible"], reponse: 1, explication: "La toupie tourne sur elle-même : c'est un mouvement circulaire." },
          { q: "Une voiture qui roule en ligne droite a un mouvement…", choix: ["circulaire", "rectiligne", "aléatoire", "vertical"], reponse: 1, explication: "En ligne droite : c'est un mouvement rectiligne." },
          { q: "L'ombre d'un objet se forme quand la lumière est…", choix: ["bloquée par l'objet", "absorbée par le soleil", "transformée en son", "éteinte"], reponse: 0, explication: "La lumière se propage en ligne droite : quand un objet la bloque, il se forme une ombre derrière." },
          { q: "Le son est produit par…", choix: ["la lumière", "des vibrations", "le vent seul", "le vide"], reponse: 1, explication: "Un son naît d'une vibration (corde de guitare, cordes vocales…) qui se propage dans l'air." },
          { q: "La lumière du Soleil met environ… pour arriver sur Terre.", choix: ["8 secondes", "8 minutes", "8 heures", "8 jours"], reponse: 1, explication: "La lumière du Soleil met environ 8 minutes pour nous parvenir !" }
        ]
      },
      {
        id: "sci-quiz-objets",
        type: "quiz",
        titre: "Quiz : les objets techniques",
        niveau: 2,
        resume: "Les objets du quotidien et la programmation simple.",
        questions: [
          { q: "Un objet technique sert à…", choix: ["répondre à un besoin des humains", "décorer uniquement", "ne sert à rien", "faire joli dans la nature"], reponse: 0, explication: "Un objet technique (vélo, lunettes, réfrigérateur…) répond à un besoin : se déplacer, voir, conserver les aliments…" },
          { q: "Un algorithme, c'est…", choix: ["une suite d'instructions précises pour résoudre un problème", "une chanson", "un dessin", "un jouet"], reponse: 0, explication: "Un algorithme est une suite d'étapes ordonnées, comme une recette ou un programme informatique." },
          { q: "Dans un programme, une « boucle » sert à…", choix: ["répéter plusieurs fois la même action", "arrêter l'ordinateur", "changer la couleur de l'écran", "effacer des fichiers"], reponse: 0, explication: "La boucle répète une action un certain nombre de fois : « avance 4 fois »." },
          { q: "Quel objet technique aide à conserver les aliments au froid ?", choix: ["Le réfrigérateur", "Le ventilateur", "La lampe", "Le vélo"], reponse: 0, explication: "Le réfrigérateur garde les aliments frais grâce au froid." }
        ]
      },
      {
        id: "sci-quiz-espace",
        type: "quiz",
        titre: "Quiz : la Terre dans le système solaire",
        niveau: 2,
        resume: "Le Soleil, les planètes et la Lune.",
        questions: [
          { q: "Combien de planètes tournent autour du Soleil ?", choix: ["5", "7", "8", "12"], reponse: 2, explication: "Il y a 8 planètes dans le système solaire." },
          { q: "Quelle est la planète la plus proche du Soleil ?", choix: ["Vénus", "La Terre", "Mercure", "Mars"], reponse: 2, explication: "Mercure est la planète la plus proche du Soleil." },
          { q: "Sur quelle planète vivons-nous ?", choix: ["Mars", "Vénus", "La Terre", "Jupiter"], reponse: 2, explication: "Nous vivons sur la Terre, la planète bleue !" },
          { q: "La Terre est la ___ planète la plus proche du Soleil.", choix: ["deuxième", "troisième", "quatrième", "huitième"], reponse: 1, explication: "Ordre depuis le Soleil : Mercure, Vénus, puis la Terre : la 3e." },
          { q: "Le Soleil est…", choix: ["une planète", "une étoile", "un satellite", "une lune"], reponse: 1, explication: "Le Soleil est une étoile : c'est lui qui produit la lumière et la chaleur." },
          { q: "Comment s'appelle le satellite naturel de la Terre ?", choix: ["Mars", "Le Soleil", "La Lune", "Vénus"], reponse: 2, explication: "La Lune tourne autour de la Terre : c'est son satellite naturel." }
        ]
      }
    ]
  }
];
