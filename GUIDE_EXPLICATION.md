# Guide d'explication – Les 5 projets du TP

Ce guide explique le code des cinq projets. Règles communes : HTML sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`), aucun `style=` ni `onclick=` dans le HTML, un fichier CSS et un fichier JS par projet, `lang="fr"`, `meta viewport`, `alt` sur les images et `<label>` sur les champs.

## Barre de navigation entre les projets

Chaque projet commence par `<nav class="tp-nav" aria-label="Projets du TP">` : une liste de liens relatifs (`../`, `../todo-list/`…) vers l'accueil et les cinq projets. Le lien du projet courant porte `aria-current="page"` (annoncé par les lecteurs d'écran) et le sélecteur CSS `.tp-nav a[aria-current="page"]` le surligne. Les liens sont relatifs, donc ils fonctionnent en local comme sur GitHub Pages. La liste est en Flexbox avec `flex-wrap: wrap` pour passer sur deux lignes sur mobile.

# Projet 2 – Restaurant « Dar Yasmine »

## 1. HTML (`restaurant/index.html`)

- `<html lang="fr">` et `<meta name="viewport">` : langue (accessibilité) et affichage correct sur mobile.
- Structure sémantique : `<header>` + `<nav>` (menu), `<main>` avec quatre `<section>` (`#accueil`, `#carte`, `#a-propos`, `#reservation`), chaque plat est un `<article>`, et `<footer>` contient horaires et `<address>`.
- Le bouton hamburger est un vrai `<button>` avec `aria-expanded` et `aria-controls` : un lecteur d'écran sait s'il est ouvert.
- Chaque `<img>` a un `alt` descriptif ; chaque `<input>` a un `<label for="...">`.
- Le formulaire a `novalidate` : la validation du navigateur est désactivée pour que ce soit **notre JavaScript** qui valide (exigence du TP). Les `<p class="error">` avec `aria-live` annoncent les erreurs.
- Aucun attribut `style` ni `onclick` : séparation stricte HTML / CSS / JS.

## 2. CSS (`restaurant/css/style.css`)

- **Variables** (`:root { --primary: ... }`) : couleurs centralisées.
- **Flexbox** : barre de navigation (`.navbar`, `.nav-menu`) et pied de page.
- **Grid** : `.menu-grid` utilise `repeat(auto-fill, minmax(16rem, 1fr))` → le nombre de colonnes s'adapte seul à la largeur (3 sur ordinateur, 2 sur tablette, 1 sur mobile). La section « À propos » est en grille `2fr 1fr`.
- **Effets au survol** : `.dish:hover` déplace la carte (`translateY`) et renforce l'ombre ; `.dish:hover img` zoome l'image (`scale(1.05)`). `transition` rend ces changements fluides.
- **Media query** `@media (max-width: 48rem)` (768 px) :
  - le bouton hamburger apparaît (`display: flex`) ;
  - le menu devient une colonne sous la barre, fermée par `max-height: 0` + `overflow: hidden` ;
  - la classe `.open` met `max-height: 20rem`, et `transition: max-height` crée l'animation d'ouverture ;
  - les trois barres du hamburger se transforment en « X » (`rotate(45deg)`).
- Unités relatives (`rem`, `%`, `vh`) et `img { max-width: 100% }` pour le responsive.

## 3. JavaScript (`restaurant/js/script.js`)

### Menu hamburger
- `setMenuOpen(isOpen)` ajoute/retire la classe `open` sur le menu et le bouton, et met à jour `aria-expanded` et `aria-label`.
- Au clic sur le bouton, on inverse l'état ; au clic sur un lien du menu, on le ferme (utile sur mobile).

### Validation de la réservation
- `todayIso()` construit la date du jour au format `AAAA-MM-JJ` en heure locale ; elle sert de `min` au champ date et à refuser une date passée (comparaison de chaînes possible grâce à ce format).
- `setError(input, message)` écrit le message dans le `<p>` d'erreur associé (`id + "-error"`) et ajoute la classe `invalid` (bordure rouge).
- À la soumission : `event.preventDefault()` empêche le rechargement, puis trois contrôles :
  1. nom : `trim()` puis au moins 2 caractères ;
  2. date : non vide et ≥ aujourd'hui ;
  3. personnes : nombre entier entre 1 et 12 (`Number.isInteger`).
- Si tout est valide : message de confirmation (date affichée en français avec `toLocaleDateString("fr-FR")`) et `reset()` du formulaire.

## 4. Questions possibles à l'oral

- *Pourquoi `novalidate` ?* Pour que la validation soit faite et contrôlée en JavaScript, avec nos propres messages.
- *Pourquoi `max-height` plutôt que `display: none` ?* `display` ne s'anime pas ; `max-height` permet une transition.
- *Pourquoi `auto-fill` / `minmax` ?* Grille responsive sans media query supplémentaire.
- *Pourquoi `"T00:00"` dans `new Date(date + "T00:00")` ?* Sans heure, la date est lue en UTC et peut afficher la veille selon le fuseau.

# Projet 1 – CV / Portfolio (`cv-portfolio/`)

- **Navigation** : liens d'ancrage (`href="#formation"`…) ; `scroll-behavior: smooth` donne le défilement doux, `scroll-margin-top` évite que le titre passe sous la barre collante (`position: sticky`).
- **Mise en page** : en-tête en Flexbox (photo + texte, passe en colonne sous 768 px) ; formation, expériences et projets en Grid `repeat(auto-fit, minmax(...))`.
- **Mode sombre** : les couleurs sont des variables CSS ; la classe `dark` sur `<body>` les redéfinit. Le choix est mémorisé dans `localStorage` (`cv-theme`) et réappliqué au chargement.
- **Retour en haut** : sur l'événement `scroll`, le bouton reçoit la classe `visible` dès que `scrollY > 300` ; au clic, `window.scrollTo({ top: 0, behavior: "smooth" })`.
- **Compétences animées** : chaque barre porte son niveau dans `data-level`. Un `IntersectionObserver` détecte l'arrivée de la section à l'écran et fixe alors la largeur ; la `transition: width 1.2s` anime le remplissage.
- **Formulaire de contact** : `preventDefault()`, puis nom ≥ 2 caractères, e-mail vérifié par une expression régulière, message ≥ 10 caractères. Erreurs sous chaque champ, message de succès puis `reset()`.

# Projet 3 – To-Do List (`todo-list/`)

- **Données** : un tableau `tasks` d'objets `{ id, text, completed }`. `saveTasks()` l'enregistre en JSON dans `localStorage` ; `loadTasks()` le relit au chargement (avec `try/catch` si la donnée est corrompue).
- **Affichage** : `render()` vide la liste et recrée chaque `<li>` à partir du tableau (source unique de vérité), met à jour le compteur (« 1 tâche restante » / « 3 tâches restantes ») et le message « Aucune tâche ».
- **Ajout** : l'ajout passe par l'événement `submit` du formulaire, donc le bouton **et** la touche Entrée fonctionnent. `trim()` puis refus d'une tâche vide.
- **Sécurité** : le texte est inséré avec `textContent` et non `innerHTML`, ce qui empêche l'injection de HTML.
- **Délégation d'événements** : un seul écouteur sur la `<ul>` gère la case à cocher (terminée → classe `completed`, texte barré en CSS), le bouton 🗑️ (suppression) et ✏️ (modification).
- **Bonus** : filtres Toutes / Actives / Terminées (`currentFilter`), modification (✏️ ou double-clic : Entrée valide, Échap annule, une valeur vide est refusée), « Supprimer les terminées ».

# Projet 4 – Convertisseur (`convertisseur/`)

- **Objet `categories`** : pour la longueur, la masse et les devises, chaque unité a un `factor` vers une unité de référence (mètre, kilogramme, dinar). Conversion : `valeur × facteurDépart ÷ facteurArrivée`. Les taux de change sont saisis dans cet objet, comme demandé.
- **Température** : pas de facteur simple, donc passage par le Celsius (`toCelsius` puis `fromCelsius`).
- **Résultat dynamique** : `updateResult()` est appelée sur `input` (chaque frappe) et sur `change` des listes.
- **Erreurs** : valeur vide, valeur non numérique (`Number("12abc")` donne `NaN`, contrairement à `parseFloat`), température sous le zéro absolu. La virgule est acceptée comme séparateur décimal.
- **Arrondi** : `toLocaleString("fr-FR")` avec 2 décimales pour les devises, jusqu'à 4 sinon.
- **Inversion** : le bouton ⇄ échange les valeurs des deux `<select>` puis recalcule.

# Projet 5 – Pierre-Feuille-Ciseaux (`pierre-feuille-ciseaux/`)

- **Règles** : l'objet `BEATS = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" }` dit ce que chaque coup bat ; `getOutcome()` renvoie `win`, `lose` ou `draw`.
- **Ordinateur** : `CHOICES[Math.floor(Math.random() * 3)]`.
- **Scores et résultat** : mis à jour à chaque manche ; la couleur du message dépend de la classe `win` / `lose` / `draw`.
- **Bonus** : premier à 5 points (les boutons sont alors désactivés), historique des manches (`<ul>`, la plus récente en haut), animations CSS (`@keyframes shake` pour les mains, `bump` pour le score). `restartAnimation()` retire la classe, force un recalcul (`offsetWidth`) et la remet, pour rejouer l'animation à chaque manche.
- **Rejouer / Réinitialiser** : remet scores, mains, message et historique à zéro et réactive les boutons.
