# VinX Labs — Outil de gestion interne

Outil de pilotage du studio VinX Labs : un espace par projet (idées, retours, bugs, notes, versions),
tâches, planning, finances — avec le système de comptes et de droits par module repris d'**ARCHI** (PlaZma).

Site 100 % statique (GitHub Pages possible), backend **Firebase** (Auth + Firestore).

## Modules

Pensé pour un studio solo/duo qui crée ses propres logiciels (et bientôt des jeux).

| Module | Contenu |
|---|---|
| **Accueil** | Projets actifs, tâches en cours et à venir, agenda des 7 jours, bugs ouverts, boîte de réception des idées/retours à trier |
| **Projets** | Un **espace par projet** : fiche (pitch, technos, modèle économique, prix de licence, liens), tâches, idées & retours, bugs, notes/wiki en markdown, versions (changelog) |
| **Tâches** | Liste simple « au feeling » : ajout rapide, En cours / À faire / Fait, priorité, date |
| **Planning** | Semaine en 7 colonnes : créneaux + tâches datées, couleur par projet, envoi du planning sur Discord |
| **Finances** | Revenus (ventes de licences…) et dépenses, résultat annuel, 12 derniers mois, revenus par projet, export CSV |
| **Équipe** | Annuaire des membres |
| **Comptes** / **Réglages** (admin) | Comptes et droits par module · webhooks Discord par salon |

Repris d'Archi : comptes par pseudo et droits par module, publication sur Discord par webhook
(notes de version, planning de la semaine).

## Import CSV, logos et récap

- **Importer CSV** (page Projets ou dans un projet) : crée ou complète un projet à partir d'un fichier.
  Une ligne par élément, colonne `type` : `projet, tache, idee, retour, bug, note, version, creneau`.
  Colonnes : `type;titre;statut;priorite;date;details;source;version`. Un modèle est téléchargeable
  depuis la fenêtre d'import ; exemple réel : [`docs/nilo.csv`](docs/nilo.csv).
- **Logo** : « Modifier le projet » → Logo (image réduite automatiquement à 160 px).
- **Exporter le récap** (Accueil ou Projets) : un fichier Markdown avec tous les projets, tâches, retours,
  bugs, versions, notes, planning et finances — à donner à Claude pour t'aider à piloter.

## Comptes & droits (repris d'ARCHI)

- Connexion par **nom d'utilisateur** (pas d'e-mail) : en interne `pseudo@vinx.local`.
- Deux rôles : **Administrateur** (tout + gestion des comptes) et **Membre**.
- Pour chaque module : **Aucun / Voir / Modifier**, avec préréglages
  *Associé, Développeur, Testeur, Comptable*.
- Un module non autorisé disparaît du menu ; en « Voir », l'interface passe en lecture seule.
- L'admin crée les comptes sans être déconnecté ; chacun change son mot de passe (menu en bas à gauche).
- La protection réelle est assurée par [`firestore.rules`](firestore.rules).

## Démarrer

**Mode démo (aucune config)** : ouvre `login.html` via un petit serveur
(`python3 -m http.server 8000` puis http://localhost:8000/login.html) et connecte-toi
avec `admin` / `admin`. Les données d'exemple sont stockées dans le navigateur.

**Production** : voir [SECURITE.md](SECURITE.md) — créer un projet Firebase, coller sa config dans
`assets/config.js`, publier les règles, créer le premier admin. 

## Structure

```
index.html        application (routeur par #/module)
login.html        connexion
assets/config.js  config Firebase + infos entreprise
assets/core.js    auth, comptes, droits, couche de données (Firebase ou démo)
assets/app.js     interface et modules
assets/style.css  thème clair/sombre
assets/seed.js    données d'exemple (mode démo uniquement)
firestore.rules   règles de sécurité
```
