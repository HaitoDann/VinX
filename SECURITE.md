# VinX Labs — Mise en production & comptes

Même fonctionnement qu'ARCHI : Firebase Authentication + règles Firestore.
Tant que `apiKey` est vide dans `assets/config.js`, l'app tourne en **mode démo local**.

## 1. Créer le projet Firebase (~10 min, une fois)

1. https://console.firebase.google.com → **Ajouter un projet** (ex. `vinx-labs`).
2. **Authentication** → *Commencer* → **Sign-in method** → activer **E-mail/Mot de passe**.
   (C'est lui qui gère la connexion par pseudo : l'app envoie `pseudo@vinx.local`.)
3. **Firestore Database** → *Créer une base* (mode production, région `europe-west`).
4. **Paramètres du projet** → *Tes applications* → icône **Web** → copier l'objet de config
   dans `assets/config.js` (`firebase: { apiKey: …, … }`).

## 2. Publier les règles

Firestore → **Règles** → coller tout [`firestore.rules`](firestore.rules) → **Publier**.

## 3. Créer le premier administrateur

1. Authentication → **Users** → *Add user* : e-mail `admin@vinx.local` + un mot de passe → copier l'**UID**.
2. Firestore → collection **`users`** → document dont l'ID = l'UID, avec les champs :

| Champ | Type | Valeur |
|---|---|---|
| `name` | string | Ton nom |
| `username` | string | `admin` |
| `role` | string | `admin` |
| `disabled` | boolean | `false` |

Connecte-toi ensuite avec `admin` : la page **Comptes** permet de créer tous les autres comptes.

## Mot de passe oublié

Sans e-mail réel, pas de lien de réinitialisation : l'admin supprime le compte dans
Authentication → Users (`pseudo@vinx.local`), retire le profil dans **Comptes**, puis le recrée
avec le même nom d'utilisateur et un mot de passe provisoire.

## Notes

- La clé API Firebase est publique par nature : ce sont les **règles** qui protègent les données.
- Un membre ne peut jamais modifier son propre profil (rôle/droits) : écriture `users/*` réservée aux admins.
- Le mode démo n'est **pas** sécurisé (tout est dans le navigateur) : il sert à essayer l'outil.
