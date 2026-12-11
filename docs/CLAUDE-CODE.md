# Relier VinX, GitHub et Claude Code

But : passer d'un projet à l'autre (un tunnel par jour) sans perdre le fil, avec
VinX comme tableau de bord et Claude Code comme copilote dans chaque dépôt.

## La boucle d'une session

1. **Le matin, dans VinX** : Accueil → choisis le *Focus du jour*.
2. **Contexte Claude** (bouton dans la carte Focus ou l'onglet Aperçu du projet) :
   copie un résumé du projet (note de reprise, ligne d'arrivée, blocage, tâches
   ouvertes, idées).
3. **Dans Claude Code** (session sur le dépôt du projet) : colle ce texte en
   premier message. Claude repart directement de ta « prochaine action ».
4. **Pendant la session** : une idée pour un autre projet → le champ
   « Une idée pour un autre projet ? » de la carte Focus, et tu restes dans ton tunnel.
5. **En fin de session** : demande à Claude « donne-moi le CSV VinX de fin de session ».
   Il renvoie un bloc comme :

   ```
   type;titre;statut;priorite;date;details;source;version;debut
   projet;Nilo;;;;;;;
   reprise;Brancher le bouton d'achat Polar;;;;Page licence faite, reste le paiement;Clé API Polar à créer;;
   tache;Tester l'achat en mode test;a faire;haute;;;;;
   idee;Remise étudiants;nouveau;basse;;;;;
   ```

   Enregistre-le en `.csv` → VinX → projet → **Importer CSV**. La ligne `reprise`
   remplit la note de reprise (titre = prochaine action, details = où j'en suis,
   source = ce qui bloque) ; les tâches et idées s'ajoutent.
   Sans CSV : bouton **Je m'arrête** et tu remplis les 3 champs toi-même.

## Faire corriger tout un projet par Claude (état JSON)

1. Espace du projet → **Exporter l'état** → Copier (ou Télécharger .json).
2. Dans Claude Code : colle-le avec ta demande, ex. « Réorganise mes tâches pour viser la 1.0.2, supprime les doublons, ajoute ce qui manque ».
3. Claude renvoie le JSON complet mis à jour.
4. VinX → **Importer l'état** → colle sa réponse : l'aperçu montre chaque ajout (+), modification (~) et suppression (−) avant d'appliquer.

Règles (rappelées dans le fichier) : garder les `id` existants, pas d'`id` pour un nouvel élément, un élément retiré du fichier est supprimé.

## GitHub dans VinX

- Mets l'URL GitHub dans le champ **Dépôt** de chaque projet (« Modifier le projet »).
- Pour les dépôts **publics**, la vue *Rotation* utilise la date du dernier push
  pour « dernière session » (rafraîchie toutes les 6 h, sans jeton).
  Les dépôts privés ne sont pas lus (pas de jeton stocké dans le navigateur, par sécurité).

## À mettre dans le CLAUDE.md de chaque dépôt

Copie ce bloc dans le `CLAUDE.md` de Nilo, Sat'each, Robin's colors, VinX OS, Leyomi… :

```markdown
## Organisation (VinX Labs)

- Je travaille en focus profond, un projet par jour, et je reviens par vagues.
  Au début d'une session, je colle le « Contexte Claude » exporté de VinX : pars
  de la « prochaine action » et du blocage éventuel.
- Ne propose pas d'élargir le périmètre : vise la « ligne d'arrivée » indiquée.
  Range les idées hors sujet dans une liste, ne les code pas.
- En fin de session (ou quand je dis « on s'arrête »), donne-moi un bloc CSV VinX
  (séparateur `;`, colonnes `type;titre;statut;priorite;date;details;source;version;debut`) :
  une ligne `projet`, une ligne `reprise` (titre = prochaine action, details = où j'en suis,
  source = ce qui bloque), puis les nouvelles `tache` et `idee`.
```

## Plus tard (si tu veux aller plus loin)

- **Récap global** : « Exporter le récap » sur l'Accueil → donne le fichier à Claude
  pour un point de pilotage multi-projets (ce qu'on fait déjà ensemble).
- **Automatique** : une GitHub Action par dépôt qui pousse la note de reprise dans
  Firestore à chaque commit (demande un compte de service Firebase en secret GitHub).
