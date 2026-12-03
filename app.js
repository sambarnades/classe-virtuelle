/* ============================================================
   Ma Classe Virtuelle — moteur de l'application (SPA vanilla)
   ============================================================ */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var headerStars = document.getElementById("header-stars");
  var PROGRESS_KEY = "classeVirtuelle.progres.v1";

  /* ---------- Progression locale (localStorage) ---------- */
  function chargerProgres() {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  var progres = chargerProgres();
  function sauvegarder() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progres));
    } catch (e) { /* navigation privée : on continue sans sauvegarder */ }
  }
  function etoilesPour(activiteId) {
    var p = progres[activiteId];
    return p && typeof p.etoiles === "number" ? p.etoiles : 0;
  }
  function totalEtoiles() {
    var total = 0;
    Object.keys(progres).forEach(function (k) {
      total += progres[k].etoiles || 0;
    });
    return total;
  }
  function majHeader() {
    headerStars.textContent = "⭐ " + totalEtoiles();
  }

  /* ---------- Messages bienveillants ---------- */
  var MESSAGES_BRAVO = [
    "Bravo, c'est juste ! 🎉",
    "Super réponse ! ⭐",
    "Tu es sur la bonne voie ! 🌟",
    "Excellent travail ! 💪",
    "Génial, continue comme ça ! 🚀",
    "Tu progresses à vue d'œil ! 🌈"
  ];
  var MESSAGES_RETRY = [
    "Ce n'est pas grave, l'erreur fait partie de l'apprentissage ! 💛",
    "Presque ! Encore un petit effort ! 🌱",
    "On y est presque, courage ! ⭐",
    "Chaque essai te rend plus fort ! 💪"
  ];
  var MESSAGES_FINAL = {
    3: ["Incroyable ! Tu es une vraie star ! 🌟", "Mission accomplie avec brio, bravo champion ! 🏆"],
    2: ["Très beau travail, continue comme ça ! 👏", "Bien joué ! Encore un petit effort et ce sera parfait ! 🌻"],
    1: ["Tu as terminé, c'est déjà ça ! 💛", "Chaque quiz te fait progresser, ne lâche rien ! 🌱"]
  };

  /* ---------- Utilitaires ---------- */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function melanger(tableau) {
    var t = tableau.slice();
    for (var i = t.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = t[i]; t[i] = t[j]; t[j] = tmp;
    }
    return t;
  }
  function piocher(tableau) {
    return tableau[Math.floor(Math.random() * tableau.length)];
  }
  function echapper(texte) {
    return String(texte).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function etoilesTexte(n) {
    if (n <= 0) return "☆ ☆ ☆";
    return "★ ".repeat(n).trim() + " ☆ ".repeat(3 - n).trim();
  }

  /* ---------- Générateurs de questions (maths) ---------- */
  function distracteurs(correct, candidats) {
    var vus = {};
    vus[correct] = true;
    var out = [];
    candidats.forEach(function (c) {
      if (out.length < 3 && c > 0 && !vus[c]) {
        vus[c] = true;
        out.push(c);
      }
    });
    var k = 1;
    while (out.length < 3) {
      var c = correct + k;
      if (c > 0 && !vus[c]) { vus[c] = true; out.push(c); }
      k++;
    }
    return out;
  }
  function questionCalcul(texte, correct, candidats, explication) {
    var choix = melanger([correct].concat(distracteurs(correct, candidats)));
    return { q: texte, choix: choix, reponse: choix.indexOf(correct), explication: explication };
  }
  function genererQuestions(type, nombre) {
    var qs = [];
    for (var i = 0; i < nombre; i++) {
      if (type === "tables") {
        var a = randInt(2, 10), b = randInt(2, 10);
        qs.push(questionCalcul(
          "Combien font " + a + " × " + b + " ?",
          a * b,
          [a * b + a, a * b - a, a * b + b, a * b - b, a * b + 1, a * b - 1, a * b + 10],
          a + " × " + b + " = " + (a * b) + " — pense à la table de " + a + " !"
        ));
      } else if (type === "multiplications") {
        var m = randInt(12, 987), n = randInt(2, 9), p = m * n;
        qs.push(questionCalcul(
          "Combien font " + m + " × " + n + " ?",
          p,
          [p + m, p - m, p + n, p - n, p + 10, p - 10, p + m * 10],
          m + " × " + n + " = " + p + " — pose la multiplication !"
        ));
      } else if (type === "additions") {
        var c = randInt(120, 4999), d = randInt(120, 4999);
        qs.push(questionCalcul(
          "Combien font " + c + " + " + d + " ?",
          c + d,
          [c + d + 1, c + d - 1, c + d + 10, c + d - 10, c + d + 100, c + d - 100, c + d + c],
          c + " + " + d + " = " + (c + d) + " — pose l'addition, colonne par colonne !"
        ));
      } else if (type === "soustractions") {
        var e = randInt(500, 9999), f = randInt(50, e - 50);
        qs.push(questionCalcul(
          "Combien font " + e + " − " + f + " ?",
          e - f,
          [e - f + 1, e - f - 1, e - f + 10, e - f - 10, e - f + 100, e - f - 100, e + f],
          e + " − " + f + " = " + (e - f) + " — n'oublie pas les retenues !"
        ));
      } else if (type === "fractions") {
        var denoms = [2, 3, 4, 5, 6, 8, 10, 12, 20];
        var den = denoms[randInt(0, denoms.length - 1)];
        var k = randInt(3, 15), q = den * k;
        qs.push(questionCalcul(
          "Combien font 1/" + den + " de " + q + " ?",
          k,
          [k + 1, k - 1, k + den, 2 * k, den, q],
          "1/" + den + " de " + q + " = " + q + " ÷ " + den + " = " + k + " — partage " + q + " en " + den + " parts égales !"
        ));
      } else if (type === "monnaie") {
        var euros = randInt(1, 9), centimes = [0, 10, 20, 25, 50, 75][randInt(0, 5)];
        var prixCents = euros * 100 + centimes, nb = randInt(2, 6);
        var total = prixCents * nb;
        var fmt = function (c) { return (c / 100).toFixed(2).replace(".", ",") + " €"; };
        qs.push(questionCalcul(
          "Un objet coûte " + fmt(prixCents) + ". Combien coûtent " + nb + " objets ?",
          fmt(total),
          [fmt(total + 10), fmt(total - 10), fmt(total + 50), fmt(total - 50), fmt(euros * 100 * nb), fmt(prixCents * (nb + 1))],
          "Prix total = " + fmt(prixCents) + " × " + nb + " = " + fmt(total) + " — pense aux centimes !"
        ));
      } else if (type === "problemes") {
        var choixType = randInt(0, 2);
        if (choixType === 0) {
          var a1 = randInt(3, 9), b1 = randInt(4, 12);
          qs.push(questionCalcul(
            "Léa achète " + a1 + " paquets de " + b1 + " crayons. Combien de crayons en tout ?",
            a1 * b1,
            [a1 + b1, a1 * b1 + b1, a1 * b1 - b1, a1 * b1 + 1],
            a1 + " × " + b1 + " = " + (a1 * b1) + " crayons."
          ));
        } else if (choixType === 1) {
          var x = randInt(20, 200), y = randInt(5, x - 5);
          qs.push(questionCalcul(
            "Tom a " + x + " €. Il achète un livre à " + y + " €. Combien lui reste-t-il ?",
            x - y,
            [x + y, x - y + 5, x - y - 5, x - y + 1],
            x + " − " + y + " = " + (x - y) + " € restants."
          ));
        } else {
          var g = randInt(2, 8), parGroupe = randInt(3, 12), tot = g * parGroupe;
          qs.push(questionCalcul(
            g + " enfants se partagent " + tot + " bonbons équitablement. Combien chacun ?",
            parGroupe,
            [parGroupe + 1, parGroupe - 1, tot, g],
            tot + " ÷ " + g + " = " + parGroupe + " bonbons par enfant."
          ));
        }
      } else if (type === "proportionnalite") {
        if (randInt(0, 1) === 0) {
          var m2 = randInt(5, 40), f2 = [2, 3, 4, 5][randInt(0, 3)];
          qs.push(questionCalcul(
            "Un ruban mesure " + m2 + " cm. Un autre ruban mesure " + f2 + " fois plus long. Quelle est sa longueur ?",
            f2 * m2 + " cm",
            [(m2 + f2) + " cm", (f2 * m2 + m2) + " cm", m2 + " cm", (f2 * m2 - m2) + " cm"],
            f2 + " fois plus long que " + m2 + " cm = " + m2 + " × " + f2 + " = " + (f2 * m2) + " cm."
          ));
        } else {
          var p2 = randInt(2, 15), f3 = randInt(2, 6);
          qs.push(questionCalcul(
            "Un gâteau coûte " + p2 + " €. Combien coûtent " + f3 + " gâteaux ?",
            (p2 * f3) + " €",
            [(p2 + f3) + " €", (p2 * f3 + p2) + " €", p2 + " €", (p2 * f3 - 1) + " €"],
            f3 + " fois plus de gâteaux = " + f3 + " fois plus cher : " + p2 + " × " + f3 + " = " + (p2 * f3) + " €."
          ));
        }
      }
    }
    return qs;
  }
  function preparerQuestions(activite) {
    var source = activite.generateur
      ? genererQuestions(activite.generateur, 10)
      : activite.questions;
    return melanger(source.map(function (q) {
      var ordre = melanger(q.choix.map(function (_, i) { return i; }));
      return {
        q: q.q,
        choix: ordre.map(function (i) { return q.choix[i]; }),
        reponse: ordre.indexOf(q.reponse),
        explication: q.explication || ""
      };
    }));
  }

  /* ---------- Illustrations SVG ---------- */
  function illustration(cle) {
    var svgs = {
      tables: '<svg class="illustration" width="260" height="120" viewBox="0 0 260 120" role="img" aria-label="Grille de multiplication 3 fois 4"><text x="10" y="30" font-size="22" font-weight="bold" fill="#2d3a4a">3 × 4 = ?</text>' +
        [0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){ var x = 30 + (i % 4) * 45, y = 45 + Math.floor(i / 4) * 25; return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="' + (i % 2 ? "#4f7cff" : "#ffc93c") + '"/>'; }).join("") + "</svg>",
      calcul: '<svg class="illustration" width="280" height="110" viewBox="0 0 280 110" role="img" aria-label="Addition"><rect x="10" y="20" width="260" height="70" rx="14" fill="#eef6ff"/><text x="140" y="66" font-size="30" font-weight="bold" text-anchor="middle" fill="#2d3a4a">247 + 135 = ?</text></svg>',
      formes: '<svg class="illustration" width="300" height="120" viewBox="0 0 300 120" role="img" aria-label="Figures géométriques"><rect x="10" y="25" width="60" height="60" rx="6" fill="#4f7cff"/><rect x="85" y="35" width="80" height="40" rx="6" fill="#ff8a5c"/><polygon points="205,85 235,30 265,85" fill="#2fbf71"/><circle cx="290" cy="55" r="24" fill="#ffc93c"/></svg>',
      mesures: '<svg class="illustration" width="280" height="90" viewBox="0 0 280 90" role="img" aria-label="Règle graduée"><rect x="10" y="25" width="260" height="40" rx="10" fill="#ffc93c"/>' +
        [0,1,2,3,4,5,6,7,8,9,10].map(function(i){ var x = 30 + i * 22; return '<line x1="' + x + '" y1="25" x2="' + x + '" y2="' + (i % 5 === 0 ? "45" : "38") + '" stroke="#2d3a4a" stroke-width="2"/>'; }).join("") +
        '<text x="140" y="82" font-size="14" text-anchor="middle" fill="#5b6b7c">1 m = 100 cm</text></svg>',
      sujet: '<svg class="illustration" width="320" height="110" viewBox="0 0 320 110" role="img" aria-label="Sujet et verbe dans une phrase"><rect x="15" y="30" width="130" height="46" rx="12" fill="#e8efff"/><rect x="160" y="30" width="110" height="46" rx="12" fill="#e4f8ee"/><text x="80" y="59" font-size="17" font-weight="bold" text-anchor="middle" fill="#3a5fd9">Les enfants</text><text x="215" y="59" font-size="17" font-weight="bold" text-anchor="middle" fill="#1d8a52">jouent</text><text x="80" y="100" font-size="13" text-anchor="middle" fill="#5b6b7c">sujet (qui ?)</text><text x="215" y="100" font-size="13" text-anchor="middle" fill="#5b6b7c">verbe (action)</text></svg>',
      mots: '<svg class="illustration" width="320" height="100" viewBox="0 0 320 100" role="img" aria-label="Les natures des mots"><rect x="10" y="20" width="90" height="56" rx="12" fill="#e8efff"/><rect x="115" y="20" width="90" height="56" rx="12" fill="#e4f8ee"/><rect x="220" y="20" width="90" height="56" rx="12" fill="#fff3d6"/><text x="55" y="54" font-size="16" font-weight="bold" text-anchor="middle" fill="#3a5fd9">NOM</text><text x="160" y="54" font-size="16" font-weight="bold" text-anchor="middle" fill="#1d8a52">VERBE</text><text x="265" y="54" font-size="16" font-weight="bold" text-anchor="middle" fill="#b07d10">ADJECTIF</text></svg>',
      plante: '<svg class="illustration" width="340" height="120" viewBox="0 0 340 120" role="img" aria-label="Cycle de vie d\'une plante"><ellipse cx="35" cy="95" rx="14" ry="9" fill="#a9713d"/><path d="M75 95 q0 -30 12 -40 q2 25 -12 40" fill="#2fbf71"/><path d="M120 95 v-45 M120 60 q-14 -6 -18 -20 M120 60 q14 -6 18 -20" stroke="#2fbf71" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="200" cy="45" r="16" fill="#ff8a5c"/><circle cx="200" cy="45" r="6" fill="#ffc93c"/><rect x="192" y="60" width="16" height="35" rx="6" fill="#2fbf71"/><ellipse cx="270" cy="80" rx="22" ry="15" fill="#e05b5b"/><circle cx="264" cy="78" r="3" fill="#7a2d2d"/><circle cx="276" cy="82" r="3" fill="#7a2d2d"/><text x="170" y="115" font-size="12" fill="#5b6b7c" text-anchor="middle">graine → plantule → fleur → fruit</text></svg>',
      eau: '<svg class="illustration" width="320" height="110" viewBox="0 0 320 110" role="img" aria-label="Les trois états de l\'eau"><circle cx="55" cy="55" r="30" fill="#bfe3ff"/><text x="55" y="60" font-size="13" font-weight="bold" text-anchor="middle" fill="#2d3a4a">GLACE</text><circle cx="160" cy="55" r="30" fill="#4f9dff"/><text x="160" y="60" font-size="13" font-weight="bold" text-anchor="middle" fill="#ffffff">EAU</text><circle cx="265" cy="55" r="30" fill="#d9c9f5"/><text x="265" y="60" font-size="13" font-weight="bold" text-anchor="middle" fill="#2d3a4a">VAPEUR</text><path d="M88 55 h38 M193 55 h38" stroke="#5b6b7c" stroke-width="3" marker-end="url(#fleche)"/><defs><marker id="fleche" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#5b6b7c"/></marker></defs></svg>',
      corps: '<svg class="illustration" width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Corps humain"><circle cx="80" cy="30" r="18" fill="#ffd9b3"/><rect x="62" y="50" width="36" height="55" rx="14" fill="#4f7cff"/><rect x="40" y="55" width="14" height="42" rx="7" fill="#4f7cff"/><rect x="106" y="55" width="14" height="42" rx="7" fill="#4f7cff"/><rect x="62" y="105" width="14" height="40" rx="7" fill="#2d3a4a"/><rect x="84" y="105" width="14" height="40" rx="7" fill="#2d3a4a"/><path d="M80 66 c-6 -8 -16 -2 -10 6 l10 9 l10 -9 c6 -8 -4 -14 -10 -6z" fill="#e05b5b"/></svg>',
      espace: '<svg class="illustration" width="300" height="130" viewBox="0 0 300 130" role="img" aria-label="Système solaire"><circle cx="150" cy="65" r="22" fill="#ffc93c"/><circle cx="70" cy="65" r="8" fill="#c9c2b8"/><circle cx="105" cy="65" r="10" fill="#e8a15c"/><circle cx="195" cy="65" r="11" fill="#4f9dff"/><circle cx="230" cy="65" r="9" fill="#e05b5b"/><circle cx="262" cy="65" r="13" fill="#d9a05c"/><ellipse cx="150" cy="65" rx="130" ry="45" fill="none" stroke="#c5d3e8" stroke-width="2" stroke-dasharray="6 6"/></svg>',
      nombres: '<svg class="illustration" width="300" height="110" viewBox="0 0 300 110" role="img" aria-label="Tableau des classes : milliers et unités"><rect x="20" y="15" width="120" height="60" rx="10" fill="#e8efff"/><rect x="150" y="15" width="130" height="60" rx="10" fill="#e4f8ee"/><text x="80" y="40" font-size="14" font-weight="bold" text-anchor="middle" fill="#3a5fd9">MILLIERS</text><text x="215" y="40" font-size="14" font-weight="bold" text-anchor="middle" fill="#1d8a52">UNITÉS</text><text x="80" y="65" font-size="20" text-anchor="middle" fill="#2d3a4a">3 4 7</text><text x="215" y="65" font-size="20" text-anchor="middle" fill="#2d3a4a">5 8 2</text><text x="150" y="98" font-size="15" text-anchor="middle" fill="#5b6b7c">347 582</text></svg>',
      fractions: '<svg class="illustration" width="200" height="130" viewBox="0 0 200 130" role="img" aria-label="Un quart d\'un cercle"><circle cx="100" cy="65" r="45" fill="#ffd9a8" stroke="#2d3a4a" stroke-width="3"/><line x1="100" y1="65" x2="100" y2="20" stroke="#2d3a4a" stroke-width="3"/><line x1="100" y1="65" x2="145" y2="65" stroke="#2d3a4a" stroke-width="3"/><line x1="100" y1="65" x2="100" y2="110" stroke="#2d3a4a" stroke-width="3"/><path d="M100 65 L100 20 A45 45 0 0 1 145 65 Z" fill="#ff8a5c"/><text x="100" y="127" font-size="14" text-anchor="middle" fill="#5b6b7c">1 part sur 4 = 1/4</text></svg>',
      monnaie: '<svg class="illustration" width="240" height="110" viewBox="0 0 240 110" role="img" aria-label="Pièces en euros"><circle cx="60" cy="55" r="30" fill="#ffc93c" stroke="#d9a520" stroke-width="3"/><text x="60" y="63" font-size="24" font-weight="bold" text-anchor="middle" fill="#8a6410">2 €</text><circle cx="140" cy="55" r="24" fill="#e8c56a" stroke="#d9a520" stroke-width="3"/><text x="140" y="62" font-size="18" font-weight="bold" text-anchor="middle" fill="#8a6410">50 c</text><circle cx="200" cy="55" r="18" fill="#f0d68a" stroke="#d9a520" stroke-width="3"/><text x="200" y="61" font-size="14" font-weight="bold" text-anchor="middle" fill="#8a6410">10 c</text><text x="120" y="103" font-size="13" text-anchor="middle" fill="#5b6b7c">2,50 € = 2 € et 50 centimes</text></svg>',
      solides: '<svg class="illustration" width="320" height="130" viewBox="0 0 320 130" role="img" aria-label="Cube et cylindre"><polygon points="40,40 90,25 140,40 90,55" fill="#b8ccff" stroke="#3a5fd9" stroke-width="2"/><line x1="40" y1="40" x2="40" y2="90" stroke="#3a5fd9" stroke-width="2"/><line x1="90" y1="55" x2="90" y2="105" stroke="#3a5fd9" stroke-width="2"/><line x1="140" y1="40" x2="140" y2="90" stroke="#3a5fd9" stroke-width="2"/><line x1="40" y1="90" x2="90" y2="105" stroke="#3a5fd9" stroke-width="2"/><line x1="90" y1="105" x2="140" y2="90" stroke="#3a5fd9" stroke-width="2"/><line x1="40" y1="40" x2="90" y2="25" stroke="#3a5fd9" stroke-width="2" stroke-dasharray="4 3"/><ellipse cx="230" cy="35" rx="35" ry="12" fill="#b8f5d8" stroke="#1d8a52" stroke-width="2"/><line x1="195" y1="35" x2="195" y2="95" stroke="#1d8a52" stroke-width="2"/><line x1="265" y1="35" x2="265" y2="95" stroke="#1d8a52" stroke-width="2"/><ellipse cx="230" cy="95" rx="35" ry="12" fill="#b8f5d8" stroke="#1d8a52" stroke-width="2"/><text x="90" y="125" font-size="13" text-anchor="middle" fill="#5b6b7c">cube</text><text x="230" y="125" font-size="13" text-anchor="middle" fill="#5b6b7c">cylindre</text></svg>',
      proportionnalite: '<svg class="illustration" width="280" height="120" viewBox="0 0 280 120" role="img" aria-label="Proportionnalité : 1 fois puis 3 fois"><rect x="40" y="70" width="40" height="30" fill="#4f7cff"/><rect x="110" y="30" width="40" height="70" fill="#7aa5ff"/><rect x="180" y="30" width="40" height="70" fill="#7aa5ff"/><rect x="250" y="30" width="0" height="0" fill="none"/><text x="60" y="115" font-size="13" text-anchor="middle" fill="#5b6b7c">1 part</text><text x="160" y="115" font-size="13" text-anchor="middle" fill="#5b6b7c">3 parts = 3 fois plus</text><path d="M110 20 h110" stroke="#5b6b7c" stroke-width="2" marker-end="url(#fleche2)"/><defs><marker id="fleche2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#5b6b7c"/></marker></defs></svg>',
      animaux: '<svg class="illustration" width="340" height="120" viewBox="0 0 340 120" role="img" aria-label="Cycle de vie d\'un animal : œuf, poussin, poule"><ellipse cx="45" cy="85" rx="20" ry="26" fill="#fff3d6" stroke="#b07d10" stroke-width="2"/><circle cx="120" cy="88" r="16" fill="#ffc93c"/><polygon points="136,84 146,88 136,92" fill="#ff8a5c"/><circle cx="126" cy="84" r="2" fill="#2d3a4a"/><path d="M230 95 v-30 M230 75 q-12 -4 -16 -16 M230 75 q12 -4 16 -16" stroke="#e05b5b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="230" cy="38" r="12" fill="#e05b5b"/><ellipse cx="230" cy="95" rx="16" ry="10" fill="#e05b5b"/><text x="170" y="115" font-size="12" text-anchor="middle" fill="#5b6b7c">œuf → poussin → poule</text></svg>',
      present: '<svg class="illustration" width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="Horloge : le temps qui passe"><circle cx="70" cy="70" r="55" fill="#ffffff" stroke="#4f7cff" stroke-width="6"/><line x1="70" y1="70" x2="70" y2="38" stroke="#2d3a4a" stroke-width="5" stroke-linecap="round"/><line x1="70" y1="70" x2="95" y2="80" stroke="#ff8a5c" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="70" r="5" fill="#2d3a4a"/><text x="70" y="135" font-size="12" text-anchor="middle" fill="#5b6b7c">présent · imparfait · futur · passé composé</text></svg>'
    };
    return svgs[cle] || "";
  }

  /* ---------- État de navigation ---------- */
  var route = { view: "accueil" };
  var sessionQuiz = null;

  function trouverDiscipline(id) {
    return DISCIPLINES.find(function (d) { return d.id === id; });
  }
  function trouverActivite(disc, id) {
    return disc.activites.find(function (a) { return a.id === id; });
  }

  /* ---------- Vues ---------- */
  function renderAccueil() {
    var html = '<section class="hero">' +
      "<h2>Bienvenue dans ta classe virtuelle ! 👋</h2>" +
      "<p>Choisis une discipline, lis les leçons et amuse-toi avec les quiz. Il n'y a pas de mauvaise note ici, que des progrès ! 🌱</p>" +
      "</section><section class='grid'>";
    DISCIPLINES.forEach(function (d) {
      var etoiles = d.activites.reduce(function (s, a) { return s + etoilesPour(a.id); }, 0);
      html += '<button class="card" style="--couleur:' + d.couleur + '" data-action="ouvrir-discipline" data-id="' + d.id + '">' +
        '<span class="emoji">' + d.emoji + "</span>" +
        '<span class="nom">' + d.nom + "</span>" +
        '<span class="desc">' + d.description + "</span>" +
        '<span class="meta">' + d.activites.length + " activités · ⭐ " + etoiles + "</span>" +
        "</button>";
    });
    html += "</section>";
    app.innerHTML = html;
  }

  function renderDiscipline(discId) {
    var d = trouverDiscipline(discId);
    if (!d) { route = { view: "accueil" }; return render(); }
    var html = '<div class="titre-page"><span class="emoji">' + d.emoji + '</span><h2 style="color:' + d.couleur + '">' + d.nom + "</h2></div>";
    html += '<p class="sous-titre">' + d.description + "</p>";
    html += '<div class="barre-actions"><button class="btn btn-doux" data-action="retour-accueil">← Toutes les disciplines</button></div>';
    html += '<section class="grid">';
    d.activites.forEach(function (a) {
      var badge = a.type === "lecon" ? '<span class="badge badge-lecon">📖 Leçon</span>' : '<span class="badge badge-quiz">✏️ Quiz</span>';
      var niveau = '<span class="badge badge-niveau">Niveau ' + "★".repeat(a.niveau) + "</span>";
      var etoiles = etoilesPour(a.id);
      html += '<div class="card carte-activite" style="--couleur:' + d.couleur + '">' +
        '<div class="badges">' + badge + niveau + "</div>" +
        '<span class="nom">' + a.titre + "</span>" +
        '<span class="desc">' + a.resume + "</span>" +
        '<span class="etoiles-gagnees">' + (etoiles > 0 ? etoilesTexte(etoiles) : "Pas encore d'étoile") + "</span>" +
        '<button class="btn btn-primaire" data-action="ouvrir-activite" data-disc="' + d.id + '" data-id="' + a.id + '">' +
        (a.type === "lecon" ? "📖 Lire la leçon" : "✏️ Faire le quiz") + "</button>" +
        "</div>";
    });
    html += "</section>";
    app.innerHTML = html;
  }

  function renderLecon(d, a) {
    var html = '<div class="barre-actions"><button class="btn btn-doux" data-action="retour-discipline" data-id="' + d.id + '">← ' + echapper(d.nom) + "</button></div>";
    html += '<article class="lecon">' +
      "<h2>" + a.titre + "</h2>" +
      illustration(a.illustration) +
      '<p class="intro">' + a.intro + "</p>";
    a.sections.forEach(function (s) {
      html += "<h3>" + s.titre + "</h3><p>" + s.texte + "</p>";
    });
    html += '<div class="points-cles"><h3>🌟 Les points clés à retenir</h3><ul>';
    a.pointsCles.forEach(function (p) { html += "<li>" + p + "</li>"; });
    html += "</ul></div>";
    html += '<div class="barre-actions"><button class="btn btn-vert" data-action="retour-discipline" data-id="' + d.id + '">✅ J\'ai bien compris !</button></div>';
    html += "</article>";
    app.innerHTML = html;
  }

  function renderQuizIntro(d, a) {
    var nb = a.generateur ? 10 : a.questions.length;
    var html = '<div class="barre-actions"><button class="btn btn-doux" data-action="retour-discipline" data-id="' + d.id + '">← ' + echapper(d.nom) + "</button></div>";
    html += '<section class="quiz resultat">' +
      "<h2>" + a.titre + " ✏️</h2>" +
      '<p class="motivation">' + a.resume + "</p>" +
      '<p class="score">' + nb + " questions t'attendent !</p>" +
      "<p class=\"motivation\">Prends ton temps, il n'y a pas de piège. Après chaque réponse, tu verras une petite explication. 💡</p>" +
      '<div class="barre-actions" style="justify-content:center"><button class="btn btn-vert" data-action="demarrer-quiz" data-disc="' + d.id + '" data-id="' + a.id + '">🚀 C\'est parti !</button></div>' +
      "</section>";
    app.innerHTML = html;
  }

  function renderActivite(discId, actId) {
    var d = trouverDiscipline(discId);
    var a = d && trouverActivite(d, actId);
    if (!a) { route = { view: "accueil" }; return render(); }
    if (a.type === "lecon") renderLecon(d, a);
    else renderQuizIntro(d, a);
  }

  /* ---------- Quiz ---------- */
  function demarrerQuiz(discId, actId) {
    var d = trouverDiscipline(discId);
    var a = trouverActivite(d, actId);
    sessionQuiz = {
      discId: discId,
      activite: a,
      questions: preparerQuestions(a),
      index: 0,
      score: 0,
      verrou: false
    };
    afficherQuestion();
  }

  function afficherQuestion() {
    var s = sessionQuiz;
    var q = s.questions[s.index];
    var total = s.questions.length;
    var pct = Math.round((s.index / total) * 100);
    var html = '<section class="quiz">' +
      '<div class="quiz-progression"><span>Question ' + (s.index + 1) + " / " + total + '</span><span>⭐ ' + s.score + " bonne" + (s.score > 1 ? "s" : "") + " réponse" + (s.score > 1 ? "s" : "") + "</span></div>" +
      '<div class="barre"><div style="width:' + pct + '%"></div></div>' +
      '<p class="question">' + q.q + "</p>" +
      '<div class="choix">';
    q.choix.forEach(function (c, i) {
      html += '<button class="btn" data-action="choix" data-index="' + i + '">' + c + "</button>";
    });
    html += "</div><div id='feedback'></div></section>";
    app.innerHTML = html;
    s.verrou = false;
  }

  function repondre(index) {
    var s = sessionQuiz;
    if (!s || s.verrou) return;
    s.verrou = true;
    var q = s.questions[s.index];
    var correct = index === q.reponse;
    if (correct) s.score++;

    var boutons = app.querySelectorAll('[data-action="choix"]');
    boutons.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.reponse) b.classList.add("correct");
      else if (i === index) b.classList.add("incorrect");
    });

    var message = correct ? piocher(MESSAGES_BRAVO) : piocher(MESSAGES_RETRY);
    var html = '<div class="feedback ' + (correct ? "ok" : "ko") + '">' +
      '<span class="message">' + message + "</span>" +
      (q.explication ? "<span>💡 " + q.explication + "</span>" : "") +
      "</div>";
    if (s.index + 1 < s.questions.length) {
      html += '<div class="barre-actions"><button class="btn btn-primaire" data-action="question-suivante">Question suivante ➜</button></div>';
    } else {
      html += '<div class="barre-actions"><button class="btn btn-vert" data-action="voir-resultat">🏁 Voir mon résultat</button></div>';
    }
    document.getElementById("feedback").innerHTML = html;
  }

  function afficherResultat() {
    var s = sessionQuiz;
    var total = s.questions.length;
    var pct = s.score / total;
    var etoiles = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;

    var precedente = progres[s.activite.id] ? progres[s.activite.id].etoiles : 0;
    if (etoiles > precedente) {
      progres[s.activite.id] = { etoiles: etoiles, termine: true };
      sauvegarder();
    }
    majHeader();

    var etoilesHtml = "";
    for (var i = 0; i < 3; i++) {
      etoilesHtml += i < etoiles ? "★" : "☆";
    }
    var html = '<section class="quiz resultat">' +
      "<h2>" + s.activite.titre + " — Résultat 🏁</h2>" +
      '<div class="grosses-etoiles" style="color:var(--jaune)">' + etoilesHtml + "</div>" +
      '<p class="score">' + s.score + " / " + total + " bonnes réponses</p>" +
      '<p class="motivation">' + piocher(MESSAGES_FINAL[etoiles]) + "</p>" +
      (etoiles > precedente ? '<p class="motivation">🎊 Nouveau record d\'étoiles pour cette activité !</p>' : "") +
      '<div class="barre-actions" style="justify-content:center">' +
      '<button class="btn btn-primaire" data-action="recommencer" data-disc="' + s.discId + '" data-id="' + s.activite.id + '">🔄 Recommencer le quiz</button>' +
      '<button class="btn btn-doux" data-action="retour-discipline" data-id="' + s.discId + '">📚 Retour aux activités</button>' +
      "</div></section>";
    app.innerHTML = html;
    sessionQuiz = null;
  }

  function render() {
    majHeader();
    if (route.view === "discipline") renderDiscipline(route.disciplineId);
    else if (route.view === "activite") renderActivite(route.disciplineId, route.activiteId);
    else renderAccueil();
    window.scrollTo(0, 0);
  }

  /* ---------- Délégation d'événements ---------- */
  app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");
    var id = el.getAttribute("data-id");
    var disc = el.getAttribute("data-disc");
    var index = el.getAttribute("data-index");

    if (action === "ouvrir-discipline") {
      route = { view: "discipline", disciplineId: id };
    } else if (action === "retour-accueil") {
      route = { view: "accueil" };
    } else if (action === "ouvrir-activite") {
      route = { view: "activite", disciplineId: disc, activiteId: id };
    } else if (action === "retour-discipline") {
      route = { view: "discipline", disciplineId: id };
    } else if (action === "demarrer-quiz") {
      demarrerQuiz(disc, id);
      window.scrollTo(0, 0);
      return;
    } else if (action === "choix") {
      repondre(parseInt(index, 10));
      return;
    } else if (action === "question-suivante") {
      sessionQuiz.index++;
      afficherQuestion();
      window.scrollTo(0, 0);
      return;
    } else if (action === "voir-resultat") {
      afficherResultat();
      window.scrollTo(0, 0);
      return;
    } else if (action === "recommencer") {
      demarrerQuiz(disc, id);
      window.scrollTo(0, 0);
      return;
    }
    render();
  });

  render();
})();
