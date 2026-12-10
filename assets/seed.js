/* Données d'exemple — MODE DÉMO uniquement. */
window.VX_SEED = function (LS) {
  const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  const products = [
    { id: 'p1', name: 'Gestion de projet', kind: 'logiciel', status: 'publié', color: '#10de8c', pitch: 'Outil de gestion de projet local, en Tauri.', stack: 'Tauri, Rust, TypeScript', model: 'Gratuit pour les particuliers · licence perpétuelle pour les entreprises', price: 49, repo: '', site: '', version: '1.2.0' },
    { id: 'p2', name: 'Projet jeu', kind: 'jeu', status: 'idée', color: '#f5a524', pitch: 'Premier prototype de jeu — à définir.', stack: 'Godot ?', model: '', price: 0, repo: '', site: '', version: '' }
  ];
  const tasks = [
    { id: 't1', title: 'Corriger l\'export CSV', productId: 'p1', status: 'doing', priority: 'haute', due: d(2) },
    { id: 't2', title: 'Page de vente licence entreprise', productId: 'p1', status: 'todo', priority: 'normale', due: d(9) },
    { id: 't3', title: 'Signer l\'exécutable Windows', productId: 'p1', status: 'todo', priority: 'normale' },
    { id: 't4', title: 'Choisir le moteur (Godot / Bevy)', productId: 'p2', status: 'todo', priority: 'basse' },
    { id: 't5', title: 'Mise à jour auto (tauri-updater)', productId: 'p1', status: 'done', priority: 'normale', due: d(-4) }
  ];
  const items = [
    { id: 'i1', productId: 'p1', kind: 'idea', title: 'Vue Gantt des projets', status: 'nouveau', priority: 'normale', body: 'Beaucoup demandé, à étudier après la 1.3.' },
    { id: 'i2', productId: 'p1', kind: 'feedback', title: 'Le thème sombre est trop contrasté', status: 'retenu', priority: 'basse', source: 'Utilisateur Discord', body: '' },
    { id: 'i3', productId: 'p1', kind: 'bug', title: 'Crash à l\'ouverture d\'un fichier vide', status: 'en cours', priority: 'haute', source: 'Mail entreprise', body: 'Reproduit sur Windows 11.' },
    { id: 'i4', productId: 'p2', kind: 'idea', title: 'Roguelite coop à 2 joueurs', status: 'nouveau', priority: 'normale', body: '' }
  ];
  const notes = [
    { id: 'n1', productId: 'p1', title: 'Architecture', content: '# Architecture\n\n- Front : **TypeScript**\n- Back : **Rust** via commandes Tauri\n- Stockage : SQLite local\n\n> Garder l\'appli 100 % hors-ligne.' },
    { id: 'n2', productId: 'p1', title: 'Licences', content: '## Modèle\n\n- Particuliers : gratuit\n- Entreprises : licence perpétuelle\n\n## À faire\n- Générer des clés de licence\n- Vérification hors-ligne (signature)' }
  ];
  const releases = [
    { id: 'r1', productId: 'p1', version: '1.0.0', date: d(-90), notes: 'Première version publique.' },
    { id: 'r2', productId: 'p1', version: '1.2.0', date: d(-12), notes: '- Mise à jour automatique\n- Export CSV\n- Corrections diverses' }
  ];
  const events = [
    { id: 'e1', title: 'Session dev : export CSV', date: d(0), start: '14:00', end: '17:00', productId: 'p1' },
    { id: 'e2', title: 'Appel client entreprise', date: d(1), start: '10:30', end: '11:00', productId: 'p1' },
    { id: 'e3', title: 'Prototype jeu', date: d(3), start: '20:00', end: '23:00', productId: 'p2' }
  ];
  const revenues = [
    { id: 'v1', productId: 'p1', label: 'Licence entreprise', customer: 'Atelier Lumen', amount: 49, date: d(-40) },
    { id: 'v2', productId: 'p1', label: 'Licence entreprise ×3', customer: 'Nova Studio', amount: 147, date: d(-10) }
  ];
  const expenses = [
    { id: 'x1', label: 'Certificat de signature de code', category: 'Logiciels', amount: 180, date: d(-30), supplier: '' },
    { id: 'x2', label: 'Nom de domaine', category: 'Hébergement', amount: 12, date: d(-60), supplier: '' }
  ];
  Object.entries({ products, tasks, items, notes, releases, events, revenues, expenses })
    .forEach(([k, v]) => LS.set('vx-data-' + k, v));
};
