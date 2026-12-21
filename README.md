# TP Programmation Web – Mini-projets HTML / CSS / JavaScript

ESEN La Manouba – 2026–2027. Les cinq projets du TP, en HTML5, CSS3 et JavaScript natif, sans framework ni bibliothèque.

## Structure

```
prenom-nom-tp-web/
|-- index.html                 page d'accueil (nom, filière, liens)
|-- css/style.css              style de la page d'accueil
|-- cv-portfolio/              Projet 1 – CV / Portfolio (+ images/)
|-- restaurant/                Projet 2 – Site de restaurant (+ images/)
|-- todo-list/                 Projet 3 – To-Do List
|-- convertisseur/             Projet 4 – Convertisseur
`-- pierre-feuille-ciseaux/    Projet 5 – Pierre-Feuille-Ciseaux
```

Chaque projet contient `index.html`, `css/style.css` et `js/script.js`.

En haut de chaque projet, une barre de navigation permet de passer directement à n'importe quel autre projet ou de revenir à l'accueil (le projet affiché est surligné en jaune).

## Lancement local

Option 1 : double-cliquer sur `index.html`.

Option 2 (identique à GitHub Pages) : ouvrir un terminal dans ce dossier (par ex. le terminal de VS Code) puis lancer

```
python -m http.server 8000
```

et ouvrir http://127.0.0.1:8000/ dans le navigateur. Avec VS Code, l'extension « Live Server » fonctionne aussi (clic droit sur `index.html` → *Open with Live Server*).

## Fonctionnalités

| Projet | Fonctionnalités |
|---|---|
| 1. CV / Portfolio | Navigation par ancres, mode sombre/clair mémorisé, bouton « retour en haut », barres de compétences animées, formulaire de contact validé (nom, e-mail, message) |
| 2. Restaurant | Accueil, carte en Grid (images + prix) avec effets au survol, à propos, menu hamburger sur mobile, réservation validée (nom, date non passée, 1 à 12 personnes), pied de page horaires/coordonnées |
| 3. To-Do List | Ajout (bouton ou Entrée, tâche vide refusée), terminer (barré), supprimer, compteur de tâches restantes, sauvegarde localStorage ; bonus : filtres, modification (✏️ ou double-clic), suppression des terminées |
| 4. Convertisseur | Longueur, masse, température et devises (TND, EUR, USD, GBP, MAD) ; résultat dynamique, bouton d'inversion, erreurs (vide / non numérique / sous le zéro absolu), résultat arrondi |
| 5. Pierre-Feuille-Ciseaux | Choix par boutons, ordinateur aléatoire, résultat, scores, bouton Rejouer ; bonus : premier à 5 points, historique, animations CSS |

## Avant la mise en ligne

1. Remplacer « Prénom Nom » et la filière dans `index.html` et `cv-portfolio/index.html`.
2. Renommer le dossier `prenom-nom-tp-web` avec votre vrai nom (minuscules, sans accents).
3. Créer le dépôt public, pousser, puis activer GitHub Pages (Settings → Pages → branche `main`, dossier `/ (root)`).

Images : illustrations SVG créées pour ce TP (libres de droits).
