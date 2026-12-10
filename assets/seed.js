/* Données d'exemple — chargées une seule fois, en MODE DÉMO uniquement. */
window.VX_SEED = function (LS) {
  const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  const clients = [
    { id: 'c1', name: 'Domaine Belair', contact: 'Claire Martin', email: 'claire@belair.fr', phone: '06 12 34 56 78', status: 'actif', sector: 'Viticulture' },
    { id: 'c2', name: 'Nova Studio', contact: 'Hugo Bernard', email: 'hugo@nova.studio', phone: '07 22 11 09 87', status: 'actif', sector: 'Design' },
    { id: 'c3', name: 'Atelier Lumen', contact: 'Sarah Petit', email: 'sarah@lumen.co', phone: '', status: 'prospect', sector: 'Artisanat' },
    { id: 'c4', name: 'Kairos Sport', contact: 'Yanis Roux', email: 'y.roux@kairos.fr', phone: '06 55 44 33 22', status: 'inactif', sector: 'Sport' }
  ];
  const projects = [
    { id: 'p1', name: 'Refonte site e-commerce', clientId: 'c1', status: 'en cours', budget: 12000, start: d(-40), deadline: d(25), progress: 60 },
    { id: 'p2', name: 'Application mobile', clientId: 'c2', status: 'en cours', budget: 28000, start: d(-20), deadline: d(70), progress: 25 },
    { id: 'p3', name: 'Identité visuelle', clientId: 'c3', status: 'cadrage', budget: 4500, start: d(5), deadline: d(40), progress: 0 },
    { id: 'p4', name: 'Dashboard data', clientId: 'c4', status: 'livré', budget: 8000, start: d(-120), deadline: d(-30), progress: 100 }
  ];
  const tasks = [
    { id: 't1', title: 'Maquettes page produit', projectId: 'p1', assignee: 'admin', status: 'done', priority: 'haute', due: d(-5) },
    { id: 't2', title: 'Intégration paiement Stripe', projectId: 'p1', assignee: 'admin', status: 'doing', priority: 'haute', due: d(4) },
    { id: 't3', title: 'Tests de charge', projectId: 'p1', assignee: '', status: 'todo', priority: 'normale', due: d(15) },
    { id: 't4', title: 'Architecture API', projectId: 'p2', assignee: 'admin', status: 'review', priority: 'normale', due: d(2) },
    { id: 't5', title: 'Écrans onboarding', projectId: 'p2', assignee: '', status: 'todo', priority: 'basse', due: d(20) },
    { id: 't6', title: 'Atelier de cadrage', projectId: 'p3', assignee: 'admin', status: 'todo', priority: 'haute', due: d(6) }
  ];
  const L = (label, qty, price) => ({ label, qty, price });
  const invoices = [];
  const months = [-150, -120, -90, -60, -30, -5];
  months.forEach((m, i) => invoices.push({ id: 'f' + i, type: 'facture', number: 'F-2026-' + String(i + 1).padStart(3, '0'), clientId: ['c1', 'c2', 'c4'][i % 3], date: d(m), due: d(m + 30), status: i < 4 ? 'payée' : i === 4 ? 'en retard' : 'envoyée', vat: 20, lines: [L('Développement', 6 + i, 550), L('Gestion de projet', 2, 450)] }));
  invoices.push({ id: 'q1', type: 'devis', number: 'D-2026-001', clientId: 'c3', date: d(-3), due: d(27), status: 'envoyé', vat: 20, lines: [L('Atelier identité', 1, 900), L('Logo & charte', 1, 3600)] });
  const expenses = [];
  months.forEach((m, i) => {
    expenses.push({ id: 'e' + i, label: 'Loyer bureau', category: 'Locaux', amount: 1100, date: d(m), supplier: 'SCI Lumière' });
    expenses.push({ id: 'g' + i, label: 'Abonnements logiciels', category: 'Logiciels', amount: 240 + i * 15, date: d(m + 2), supplier: 'Divers' });
  });
  expenses.push({ id: 'h1', label: 'MacBook Pro', category: 'Matériel', amount: 2600, date: d(-70), supplier: 'Apple' });
  LS.set('vx-data-clients', clients); LS.set('vx-data-projects', projects); LS.set('vx-data-tasks', tasks);
  LS.set('vx-data-invoices', invoices); LS.set('vx-data-expenses', expenses);
};
