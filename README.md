# 🌟 Ma Classe Virtuelle — CE2 · CM1

Application web **réactive** (responsive, utilisable sur ordinateur, tablette et téléphone)
conçue pour des élèves de **CE2-CM1** (moins de 12 ans). Les contenus sont **alignés sur les
programmes officiels de l'Éducation nationale** (cycles 2 et 3).

## Organisation en cartes

- 🧮 **Mathématiques** (22 activités) — grands nombres jusqu'à 999 999 et divisibilité (2, 5, 10),
  tables et calcul mental, multiplications/additions/soustractions posées, problèmes du quotidien,
  fractions (dénominateurs ≤ 20, fraction d'une quantité), nombres décimaux et monnaie,
  géométrie plane (figures usuelles, parallèles, perpendiculaires, symétrie axiale), solides,
  grandeurs et mesures (dont lecture de l'heure et durées), proportionnalité, données et probabilités
- 📚 **Français** (12 activités) — la phrase simple (sujet, verbe, COD, attribut, compléments,
  types de phrases), classes de mots, accord dans le groupe nominal, accord sujet-verbe et
  participe passé avec être, conjugaison (présent, imparfait, futur, passé composé),
  synonymes/antonymes/familles de mots
- 🔬 **Sciences** (12 activités) — reproduction et développement des animaux (ovipares/vivipares),
  cycle de vie des plantes à fleurs, matière (états de l'eau, mélanges, séparation), la Terre active
  (volcans, séismes, plaques), écosystèmes et réseaux alimentaires, corps humain, mouvements/lumière/son,
  objets techniques et initiation à la programmation, système solaire

## Fonctionnalités

- Leçons textuelles illustrées (SVG intégrées, aucune ressource externe) avec points clés à retenir
- Quiz interactifs : feedback immédiat bienveillant avec explication, questions de calcul
  générées aléatoirement à chaque essai (8 générateurs)
- Système d'étoiles ⭐ (1 à 3 par activité), sauvegardé en `localStorage` — aucune donnée
  envoyée sur Internet, aucun compte requis, fonctionne hors ligne
- Design adapté aux enfants : gros boutons tactiles, couleurs douces, ton toujours motivant

## Lancer l'application

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
classe-virtuelle/
├── index.html      # page unique
├── styles.css      # design responsive et bienveillant
├── content.js      # tous les contenus pédagogiques (alignés programmes officiels cycles 2 et 3)
└── app.js          # moteur : navigation, quiz, générateurs, progression
```

## Ajouter des contenus

Tout se passe dans `content.js` : chaque discipline possède une liste `activites`. Une activité
est une **leçon** (`type: "lecon"` avec `intro`, `sections`, `pointsCles`) ou un **quiz**
(`type: "quiz"` avec `questions` ou un `generateur` : `tables`, `multiplications`, `additions`,
`soustractions`, `problemes`, `fractions`, `monnaie`, `proportionnalite`).
