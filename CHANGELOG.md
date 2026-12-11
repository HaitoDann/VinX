# Changelog — VinX Labs

Versions au format MAJEUR.MINEUR.CORRECTIF. À chaque mise à jour : incrémenter
`VX_VERSION` dans `assets/config.js` **et** les `?v=` dans `index.html` / `login.html`.

## 1.8.0 — 11 déc. 2026

- **Exporter l'état** (espace d'un projet) : tout le projet en JSON (fiche, tâches, idées/bugs, notes, versions, créneaux), à copier ou télécharger pour Claude Code. Le fichier contient les consignes pour Claude.
- **Importer l'état** : colle la réponse de Claude (le texte autour du JSON est ignoré) ou choisis le fichier ; aperçu des ajouts / modifications / suppressions, puis application en un clic. Les éléments sont reconnus par leur id ; ceux absents du fichier sont supprimés.

## 1.7.0 — 10 déc. 2026

Adapté au travail en focus profond (un projet par jour, retours par vagues).

- **Focus du jour** : l'Accueil demande « Sur quoi tu te concentres aujourd'hui ? » ; une fois choisi, il ne montre que ce projet (et les tâches générales).
- **Note de reprise** : bouton « Je m'arrête » (où j'en suis, prochaine action, ce qui bloque), affichée en premier au retour ; la prochaine action devient une tâche prioritaire.
- **Ligne d'arrivée** par projet (champ du projet) avec progression ; une tâche peut « compter pour la ligne d'arrivée ».
- **Rotation** : projets triés par dernière session (activité VinX ou dernier push GitHub public), état actif / en sommeil / bloqué, bouton Focus.
- **Bloqué** : on note précisément le blocage, il devient la première tâche (« Débloquer : … »).
- **Capture d'idée** sans quitter son focus.
- **Moins d'alertes** : pas de « en retard » rouge pour les projets en pause / idée.
- **Contexte Claude** : copie un résumé du projet à coller dans Claude Code ; ligne CSV `reprise` pour réimporter la fin de session. Guide : docs/CLAUDE-CODE.md.

## 1.6.0 — 10 déc. 2026

- Nouvel Accueil : anneau de progression du jour, « Aujourd'hui » (créneaux du jour, en retard avec « Tout reporter à aujourd'hui », tâches du jour et déjà faites), « Cette semaine » jour par jour (tâches + créneaux).
- Rappels : champ « Rappel » (date + heure) sur les tâches et les créneaux, ajout rapide « Me rappeler de… » sur l'Accueil.
- À l'heure dite : popup dans l'app avec son, notification du navigateur (si autorisée), compteur dans l'onglet ; actions +10 min, +1 h, Demain 9h, Fait.

## 1.5.0 — 10 déc. 2026
- **Kanban** : bascule Liste / Kanban dans les Tâches (global et par projet), glisser-déposer entre À faire / En cours / Fait.
- **Gantt** : onglet dans le Planning — tâches par projet du début à l'échéance, versions en jalons,
  ligne « aujourd'hui », zoom semaines / mois, retards encadrés en rouge.
- Champ **Début** sur les tâches ; colonne `debut` facultative dans l'import CSV ; `docs/nilo.csv` daté pour le Gantt.

## 1.4.0 — 10 déc. 2026
Refonte de l'ergonomie, inspirée de Linear (clavier, palette) et Things 3 (Aujourd'hui / À venir) :
- Palette de commandes **Ctrl K** : naviguer, créer, rechercher dans tâches, idées, bugs et notes.
- Raccourcis : C tâche, I idée, B bug, P projet, / ajout rapide, G puis A/P/T/L/F, ? aide.
- Bouton **Nouveau** et liste des projets (logo, nb de tâches) dans la barre latérale.
- Accueil « Aujourd'hui » : focus du jour, à venir, agenda, boîte à trier (retenir / rejeter en un clic).
- Tâches groupées par échéance (en retard, aujourd'hui, 7 jours, plus tard, sans date), filtre par projet,
  priorité cliquable, ajout rapide en langage naturel (« demain », « lundi », « 24/12 », « ! »).
- Projets : barre d'avancement, fil d'Ariane, version.

## 1.3.1 — 10 déc. 2026
- Correctif : textes illisibles (sombre sur sombre) dans les fenêtres — conflit de style avec les cases à cocher.

## 1.3.0 — 10 déc. 2026
- Badge de version (menu et page de connexion), cache-busting des fichiers.

## 1.2.0 — 10 déc. 2026
- Import de projet par CSV (tâches, idées, retours, bugs, notes, versions, créneaux) + modèle.
- Logo par projet.
- Export du récap Markdown de tous les projets.
- Branchement Firebase (projet vinx-labs).

## 1.1.0 — 10 déc. 2026
- Refonte « studio » : espaces projet (idées, retours, bugs, notes, versions), tâches simples,
  planning hebdo, finances, Discord, logo VinX.

## 1.0.0 — 10 déc. 2026
- Première version : comptes et droits par module repris d'Archi.
