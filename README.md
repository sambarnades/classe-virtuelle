# 🌟 Ma Classe Virtuelle — CE2 · CM1

Application web **réactive** (responsive, utilisable sur ordinateur, tablette et téléphone)
conçue pour des élèves de **CE2-CM1** (moins de 12 ans). Elle propose des **leçons textuelles
illustrées** et des **quiz interactifs** organisés sous forme de **cartes par discipline** :

- 🧮 **Mathématiques** — tables de multiplication, additions/soustractions, géométrie, mesures
- 📚 **Français** — accord sujet-verbe, nature des mots, présent de l'indicatif, synonymes
- 🔬 **Sciences** — cycle de vie des plantes, états de l'eau, corps humain, système solaire

## Fonctionnalités

- Cartes de disciplines puis cartes d'activités (📖 leçon ou ✏️ quiz)
- Quiz avec feedback immédiat, explications et **messages bienveillants et motivants**
- Questions de calcul générées aléatoirement (10 questions à chaque essai)
- Système d'étoiles ⭐ (1 à 3 par activité) sauvegardé localement (`localStorage`)
- Aucune donnée envoyée sur Internet : tout fonctionne hors ligne, aucune compte requis
- Design adapté aux enfants : gros boutons tactiles, couleurs douces, illustrations SVG intégrées

## Lancer l'application

Aucune installation nécessaire : ouvrir `index.html` dans un navigateur,
ou servir le dossier statiquement, par exemple :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
classe-virtuelle/
├── index.html      # page unique
├── styles.css      # design responsive et bienveillant
├── content.js      # tous les contenus pédagogiques (à compléter par l'enseignant)
└── app.js          # moteur : navigation, quiz, progression
```

## Ajouter des contenus

Tout se passe dans `content.js` : chaque discipline possède une liste `activites`.
Une activité est soit une **leçon** (`type: "lecon"` avec `intro`, `sections`, `pointsCles`),
soit un **quiz** (`type: "quiz"` avec `questions` ou un `generateur` : `tables`, `additions`, `soustractions`).
