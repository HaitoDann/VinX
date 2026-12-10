/* ============================================================
   VinX Labs — Application (routeur + modules)
   ============================================================ */
(function () {
  'use strict';
  const { Auth, Accounts, Store, MODULES, PRESETS, CFG } = VX;
  const $ = s => document.querySelector(s);

  // ---------------- Icônes (SVG ligne) ----------------
  const P = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1.2"/>',
    id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2M17 6l3 3M15 8l2 2"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    print: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'
  };
  const ic = (n, cls) => '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24">' + (P[n] || '') + '</svg>';

  // ---------------- Utilitaires ----------------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const money = (n, dec) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: CFG.company.currency || 'EUR', maximumFractionDigits: dec === false ? 0 : 2 }).format(+n || 0);
  const fdate = s => s ? new Date(s + (String(s).length === 10 ? 'T12:00' : '')).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
  const today = () => new Date().toISOString().slice(0, 10);
  const initials = n => String(n || '?').split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
  const byId = (arr, id) => arr.find(x => x.id === id);
  function toast(msg, err) {
    const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  async function safe(fn, okMsg) {
    try { await fn(); if (okMsg) toast(okMsg); return true; }
    catch (e) { console.error(e); toast(e && (e.message || e.code) ? (e.message || e.code) : 'Erreur', true); return false; }
  }

  // Modale générique
  function modal({ title, body, foot, width, onMount }) {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div class="box" style="' + (width ? 'width:' + width + 'px' : '') + '"><div class="hd"><h2>' + esc(title) + '</h2><button class="icon-btn" data-x>' + ic('x') + '</button></div><div class="bd">' + body + '</div>' + (foot ? '<div class="ft">' + foot + '</div>' : '') + '</div>';
    document.body.appendChild(m);
    const close = () => { m.remove(); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    m.addEventListener('mousedown', e => { if (e.target === m) close(); });
    m.querySelector('[data-x]').onclick = close;
    const f = m.querySelector('input,select,textarea'); if (f) setTimeout(() => f.focus(), 20);
    if (onMount) onMount(m, close);
    return { el: m, close };
  }
  const confirmBox = (text, label) => new Promise(res => {
    modal({ title: 'Confirmer', body: '<p style="margin:0">' + esc(text) + '</p>',
      foot: '<button class="btn" data-c>Annuler</button><button class="btn primary" data-ok>' + esc(label || 'Confirmer') + '</button>',
      onMount: (m, close) => { m.querySelector('[data-c]').onclick = () => { close(); res(false); }; m.querySelector('[data-ok]').onclick = () => { close(); res(true); }; } });
  });

  // Formulaire déclaratif → modale d'édition
  function field(f, v) {
    const id = 'f_' + f.k, val = v == null ? (f.def != null ? f.def : '') : v;
    let input;
    if (f.type === 'select') input = '<select id="' + id + '">' + f.opts.map(o => { const [ov, ol] = Array.isArray(o) ? o : [o, o]; return '<option value="' + esc(ov) + '"' + (String(ov) === String(val) ? ' selected' : '') + '>' + esc(ol) + '</option>'; }).join('') + '</select>';
    else if (f.type === 'textarea') input = '<textarea id="' + id + '">' + esc(val) + '</textarea>';
    else input = '<input id="' + id + '" type="' + (f.type || 'text') + '" value="' + esc(val) + '"' + (f.step ? ' step="' + f.step + '"' : '') + (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + '>';
    return '<div class="' + (f.full ? 'full' : '') + '"><label class="f" for="' + id + '">' + esc(f.l) + '</label>' + input + '</div>';
  }
  function readForm(m, fields) {
    const o = {};
    fields.forEach(f => { let v = m.querySelector('#f_' + f.k).value; if (f.type === 'number') v = v === '' ? 0 : +v; o[f.k] = v; });
    return o;
  }
  function editModal({ col, title, fields, doc, required }) {
    const editable = Auth.canWrite(current.section);
    const isNew = !doc || !doc.id;
    modal({
      title: (isNew ? 'Nouveau · ' : '') + title,
      body: '<div class="form">' + fields.map(f => field(f, doc && doc[f.k])).join('') + '</div>',
      foot: editable ? ((!isNew ? '<button class="btn danger ghost left" data-del>' + ic('trash') + 'Supprimer</button>' : '') + '<button class="btn" data-c>Annuler</button><button class="btn primary" data-s>Enregistrer</button>') : '<button class="btn" data-c>Fermer</button>',
      onMount(m, close) {
        m.querySelector('[data-c]').onclick = close;
        if (!editable) { m.querySelectorAll('input,select,textarea').forEach(e => e.disabled = true); return; }
        m.querySelector('[data-s]').onclick = async () => {
          const o = readForm(m, fields);
          if (required && !o[required]) { toast('Champ « ' + fields.find(f => f.k === required).l + ' » requis', true); return; }
          if (await safe(() => Store.save(col, Object.assign({}, doc || {}, o)), 'Enregistré')) close();
        };
        const del = m.querySelector('[data-del]');
        if (del) del.onclick = async () => { if (await confirmBox('Supprimer définitivement cet élément ?', 'Supprimer')) { await safe(() => Store.remove(col, doc.id), 'Supprimé'); close(); } };
        m.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') m.querySelector('[data-s]').click(); });
      }
    });
  }

  // ---------------- État ----------------
  const D = { clients: [], projects: [], tasks: [], invoices: [], expenses: [], users: [] };
  let current = { section: null };
  const ui = { q: {}, filter: {} };

  // Totaux de facture
  function invTotals(inv) {
    const ht = (inv.lines || []).reduce((s, l) => s + (+l.qty || 0) * (+l.price || 0), 0);
    const tva = ht * (+inv.vat || 0) / 100;
    return { ht, tva, ttc: ht + tva };
  }
  function invStatus(inv) {
    if (inv.type === 'facture' && inv.status === 'envoyée' && inv.due && inv.due < today()) return 'en retard';
    return inv.status;
  }
  const STATUS_CLS = { 'payée': 'ok', 'accepté': 'ok', 'actif': 'ok', 'livré': 'ok', 'done': 'ok', 'envoyée': 'info', 'envoyé': 'info', 'en cours': 'info', 'en retard': 'err', 'refusé': 'err', 'en pause': 'warn', 'prospect': 'warn', 'cadrage': 'warn', 'brouillon': '', 'inactif': '' };
  const tag = s => '<span class="tag ' + (STATUS_CLS[s] || '') + '">' + esc(s) + '</span>';
  const userName = u => { const x = D.users.find(y => y.username === u); return x ? x.name : (u || ''); };
  const clientName = id => { const c = byId(D.clients, id); return c ? c.name : '—'; };
  const projectName = id => { const p = byId(D.projects, id); return p ? p.name : '—'; };

  // ======================= VUES =======================
  const VIEWS = {};

  // ---------- Tableau de bord ----------
  VIEWS.dashboard = {
    title: 'Tableau de bord',
    sub: () => 'Bonjour ' + esc((Auth.profile.name || '').split(' ')[0]) + ' — ' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
    render(v) {
      const y = String(new Date().getFullYear());
      const facts = D.invoices.filter(i => i.type === 'facture');
      const paid = facts.filter(i => i.status === 'payée' && (i.date || '').startsWith(y)).reduce((s, i) => s + invTotals(i).ht, 0);
      const pending = facts.filter(i => i.status === 'envoyée').reduce((s, i) => s + invTotals(i).ttc, 0);
      const late = facts.filter(i => invStatus(i) === 'en retard');
      const exp = D.expenses.filter(e => (e.date || '').startsWith(y)).reduce((s, e) => s + (+e.amount || 0), 0);
      const quotes = D.invoices.filter(i => i.type === 'devis' && i.status === 'envoyé');
      // 6 derniers mois
      const months = []; const now = new Date();
      for (let k = 5; k >= 0; k--) { const d = new Date(now.getFullYear(), now.getMonth() - k, 1); months.push({ key: d.toISOString().slice(0, 7), label: d.toLocaleDateString('fr-FR', { month: 'short' }), rev: 0, exp: 0 }); }
      facts.forEach(i => { const m = months.find(x => (i.date || '').startsWith(x.key)); if (m && i.status !== 'brouillon') m.rev += invTotals(i).ht; });
      D.expenses.forEach(e => { const m = months.find(x => (e.date || '').startsWith(x.key)); if (m) m.exp += +e.amount || 0; });
      const max = Math.max(1, ...months.map(m => Math.max(m.rev, m.exp)));
      const active = D.projects.filter(p => p.status === 'en cours' || p.status === 'cadrage');
      const mine = D.tasks.filter(t => t.assignee === Auth.me.username && t.status !== 'done').sort((a, b) => (a.due || '9').localeCompare(b.due || '9'));
      const show = s => Auth.canRead(s);
      v.innerHTML =
        (show('invoices') || show('expenses') ? '<div class="grid kpis">' +
          (show('invoices') ? kpi('CA encaissé ' + y, money(paid, false), 'hors taxes') + kpi('À encaisser', money(pending, false), late.length ? '<span style="color:var(--err)">' + late.length + ' facture(s) en retard</span>' : 'aucun retard') : '') +
          (show('expenses') ? kpi('Dépenses ' + y, money(exp, false), D.expenses.length + ' opérations') : '') +
          (show('invoices') && show('expenses') ? kpi('Résultat ' + y, money(paid - exp, false), 'encaissé − dépenses') : '') +
        '</div>' : '') +
        '<div class="grid cols-2" style="margin-top:16px">' +
          '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Activité sur 6 mois</h3><div class="legend"><span><i style="background:var(--accent)"></i>Facturé HT</span><span><i style="background:var(--border-2)"></i>Dépenses</span></div></div>' +
            '<div class="chart">' + months.map(m => '<div class="c" title="' + esc(m.label) + ' — facturé ' + money(m.rev, false) + ' · dépenses ' + money(m.exp, false) + '"><div class="bars"><i style="height:' + (m.rev / max * 100) + '%"></i><i class="exp" style="height:' + (m.exp / max * 100) + '%"></i></div><span>' + esc(m.label) + '</span></div>').join('') + '</div></div>' +
          '<div class="card"><h3>Mes tâches</h3><div class="list">' + (mine.length ? mine.slice(0, 6).map(t => '<div class="it"><div class="grow"><div style="font-weight:600;font-size:13px">' + esc(t.title) + '</div><div class="muted" style="font-size:12px">' + esc(projectName(t.projectId)) + '</div></div><span class="mono muted" style="font-size:12px;' + (t.due && t.due < today() ? 'color:var(--err)' : '') + '">' + (t.due ? fdate(t.due) : '') + '</span></div>').join('') : '<div class="muted">Rien à faire. Profites-en.</div>') + '</div></div>' +
        '</div>' +
        '<div class="grid cols-2" style="margin-top:16px">' +
          '<div class="card"><h3>Projets actifs</h3><div class="list">' + (active.length ? active.map(p => '<div class="it"><div class="grow"><div style="font-weight:600;font-size:13px">' + esc(p.name) + '</div><div class="muted" style="font-size:12px">' + esc(clientName(p.clientId)) + ' · échéance ' + fdate(p.deadline) + '</div></div><div style="width:120px"><div class="bar"><i style="width:' + (+p.progress || 0) + '%"></i></div></div><span class="mono" style="width:40px;text-align:right;font-size:12px">' + (+p.progress || 0) + '%</span></div>').join('') : '<div class="muted">Aucun projet actif.</div>') + '</div></div>' +
          '<div class="card"><h3>À suivre</h3><div class="list">' +
            late.map(i => '<div class="it"><div class="grow"><b>' + esc(i.number) + '</b> · ' + esc(clientName(i.clientId)) + '<div class="muted" style="font-size:12px">échue le ' + fdate(i.due) + '</div></div>' + tag('en retard') + '</div>').join('') +
            quotes.map(i => '<div class="it"><div class="grow"><b>' + esc(i.number) + '</b> · ' + esc(clientName(i.clientId)) + '<div class="muted" style="font-size:12px">devis ' + money(invTotals(i).ht, false) + ' HT en attente</div></div>' + tag('envoyé') + '</div>').join('') +
            (!late.length && !quotes.length ? '<div class="muted">Rien en attente.</div>' : '') +
          '</div></div>' +
        '</div>';
      function kpi(l, val, d) { return '<div class="card kpi"><div class="l">' + l + '</div><div class="v">' + val + '</div><div class="d">' + d + '</div></div>'; }
    }
  };

  // ---------- Tableau générique filtrable ----------
  function tableView(v, { key, rows, cols, filterOpts, filterFn, searchFn, onRow, empty }) {
    const q = ui.q[key] || '', fl = ui.filter[key] || '';
    v.innerHTML = '<div class="toolbar"><div class="search">' + ic('search') + '<input data-ro-keep placeholder="Rechercher…" value="' + esc(q) + '" id="q"></div>' +
      (filterOpts ? '<select id="fl"><option value="">Tous</option>' + filterOpts.map(o => '<option' + (o === fl ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>' : '') + '</div>' +
      '<div class="table-wrap"><table class="t"><thead><tr>' + cols.map(c => '<th class="' + (c.r ? 'r' : '') + '">' + c.h + '</th>').join('') + '</tr></thead><tbody id="tb"></tbody></table></div>';
    const draw = () => {
      const qq = (ui.q[key] || '').toLowerCase(), ff = ui.filter[key] || '';
      const list = rows.filter(r => (!qq || searchFn(r).toLowerCase().includes(qq)) && (!ff || filterFn(r) === ff));
      $('#tb').innerHTML = list.length ? list.map(r => '<tr data-id="' + esc(r.id) + '">' + cols.map(c => '<td class="' + (c.r ? 'r' : '') + '">' + c.v(r) + '</td>').join('') + '</tr>').join('')
        : '<tr><td colspan="' + cols.length + '" class="empty">' + (empty || 'Aucun élément') + '</td></tr>';
      $('#tb').querySelectorAll('tr[data-id]').forEach(tr => tr.onclick = () => onRow(byId(rows, tr.dataset.id)));
    };
    $('#q').oninput = e => { ui.q[key] = e.target.value; draw(); };
    if (filterOpts) $('#fl').onchange = e => { ui.filter[key] = e.target.value; draw(); };
    draw();
  }

  // ---------- Clients ----------
  const CLIENT_F = [
    { k: 'name', l: 'Société', full: true }, { k: 'contact', l: 'Contact' }, { k: 'sector', l: 'Secteur' },
    { k: 'email', l: 'E-mail', type: 'email' }, { k: 'phone', l: 'Téléphone' },
    { k: 'status', l: 'Statut', type: 'select', opts: ['prospect', 'actif', 'inactif'], def: 'prospect' },
    { k: 'siret', l: 'SIRET' }, { k: 'address', l: 'Adresse', full: true }, { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  VIEWS.clients = {
    title: 'Clients', sub: () => D.clients.length + ' fiches',
    action: () => editModal({ col: 'clients', title: 'Client', fields: CLIENT_F, required: 'name' }), actionLabel: 'Nouveau client',
    render(v) {
      tableView(v, {
        key: 'clients', rows: [...D.clients].sort((a, b) => a.name.localeCompare(b.name)),
        searchFn: r => [r.name, r.contact, r.email, r.sector].join(' '), filterOpts: ['prospect', 'actif', 'inactif'], filterFn: r => r.status,
        onRow: r => editModal({ col: 'clients', title: r.name, fields: CLIENT_F, doc: r, required: 'name' }),
        cols: [
          { h: 'Société', v: r => '<div style="display:flex;gap:10px;align-items:center"><div class="av">' + esc(initials(r.name)) + '</div><div><b>' + esc(r.name) + '</b><div class="muted" style="font-size:12px">' + esc(r.sector || '') + '</div></div></div>' },
          { h: 'Contact', v: r => esc(r.contact || '—') + '<div class="muted" style="font-size:12px">' + esc(r.email || '') + '</div>' },
          { h: 'Projets', r: 1, v: r => '<span class="num">' + D.projects.filter(p => p.clientId === r.id).length + '</span>' },
          { h: 'CA facturé HT', r: 1, v: r => '<span class="num">' + money(D.invoices.filter(i => i.type === 'facture' && i.clientId === r.id && i.status !== 'brouillon').reduce((s, i) => s + invTotals(i).ht, 0), false) + '</span>' },
          { h: 'Statut', v: r => tag(r.status) }
        ]
      });
    }
  };

  // ---------- Projets ----------
  const projF = () => [
    { k: 'name', l: 'Nom du projet', full: true },
    { k: 'clientId', l: 'Client', type: 'select', opts: [['', '—']].concat(D.clients.map(c => [c.id, c.name])) },
    { k: 'status', l: 'Statut', type: 'select', opts: ['cadrage', 'en cours', 'en pause', 'livré'], def: 'cadrage' },
    { k: 'start', l: 'Début', type: 'date' }, { k: 'deadline', l: 'Échéance', type: 'date' },
    { k: 'budget', l: 'Budget HT (€)', type: 'number', step: '0.01' }, { k: 'progress', l: 'Avancement (%)', type: 'number', min: 0, max: 100, def: 0 },
    { k: 'owner', l: 'Responsable', type: 'select', opts: [['', '—']].concat(D.users.map(u => [u.username, u.name])) },
    { k: 'description', l: 'Description', type: 'textarea', full: true }
  ];
  VIEWS.projects = {
    title: 'Projets', sub: () => D.projects.filter(p => p.status === 'en cours').length + ' en cours',
    action: () => editModal({ col: 'projects', title: 'Projet', fields: projF(), required: 'name' }), actionLabel: 'Nouveau projet',
    render(v) {
      tableView(v, {
        key: 'projects', rows: [...D.projects].sort((a, b) => (a.deadline || '').localeCompare(b.deadline || '')),
        searchFn: r => r.name + ' ' + clientName(r.clientId), filterOpts: ['cadrage', 'en cours', 'en pause', 'livré'], filterFn: r => r.status,
        onRow: r => editModal({ col: 'projects', title: r.name, fields: projF(), doc: r, required: 'name' }),
        cols: [
          { h: 'Projet', v: r => '<b>' + esc(r.name) + '</b><div class="muted" style="font-size:12px">' + esc(clientName(r.clientId)) + '</div>' },
          { h: 'Avancement', v: r => { const t = D.tasks.filter(x => x.projectId === r.id); const dn = t.filter(x => x.status === 'done').length; return '<div style="display:flex;gap:10px;align-items:center;min-width:160px"><div class="bar" style="flex:1"><i style="width:' + (+r.progress || 0) + '%"></i></div><span class="num" style="font-size:12px">' + (+r.progress || 0) + '%</span></div><div class="muted" style="font-size:11.5px">' + dn + '/' + t.length + ' tâches</div>'; } },
          { h: 'Échéance', v: r => '<span class="num" style="' + (r.status !== 'livré' && r.deadline && r.deadline < today() ? 'color:var(--err)' : '') + '">' + fdate(r.deadline) + '</span>' },
          { h: 'Budget HT', r: 1, v: r => '<span class="num">' + money(r.budget, false) + '</span>' },
          { h: 'Statut', v: r => tag(r.status) }
        ]
      });
    }
  };

  // ---------- Tâches (kanban) ----------
  const TASK_COLS = [['todo', 'À faire'], ['doing', 'En cours'], ['review', 'En revue'], ['done', 'Terminé']];
  const taskF = () => [
    { k: 'title', l: 'Titre', full: true },
    { k: 'projectId', l: 'Projet', type: 'select', opts: [['', '—']].concat(D.projects.map(p => [p.id, p.name])) },
    { k: 'assignee', l: 'Assigné à', type: 'select', opts: [['', '—']].concat(D.users.map(u => [u.username, u.name])), def: Auth.me.username },
    { k: 'status', l: 'Statut', type: 'select', opts: TASK_COLS, def: 'todo' },
    { k: 'priority', l: 'Priorité', type: 'select', opts: ['basse', 'normale', 'haute'], def: 'normale' },
    { k: 'due', l: 'Échéance', type: 'date' },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  VIEWS.tasks = {
    title: 'Tâches', sub: () => D.tasks.filter(t => t.status !== 'done').length + ' ouvertes',
    action: () => editModal({ col: 'tasks', title: 'Tâche', fields: taskF(), required: 'title' }), actionLabel: 'Nouvelle tâche',
    render(v) {
      const who = ui.filter.tasks || '', proj = ui.filter.taskProj || '';
      v.innerHTML = '<div class="toolbar"><select id="fw"><option value="">Toute l\'équipe</option><option value="' + esc(Auth.me.username) + '"' + (who === Auth.me.username ? ' selected' : '') + '>Mes tâches</option>' + D.users.filter(u => u.username !== Auth.me.username).map(u => '<option value="' + esc(u.username) + '"' + (who === u.username ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('') + '</select>' +
        '<select id="fp"><option value="">Tous les projets</option>' + D.projects.map(p => '<option value="' + esc(p.id) + '"' + (proj === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select></div>' +
        '<div class="kanban">' + TASK_COLS.map(([k, l]) => {
          const ts = D.tasks.filter(t => t.status === k && (!who || t.assignee === who) && (!proj || t.projectId === proj)).sort((a, b) => (a.due || '9').localeCompare(b.due || '9'));
          return '<div class="col" data-st="' + k + '"><h4>' + l + '<span class="num">' + ts.length + '</span></h4>' + ts.map(t =>
            '<div class="kcard" draggable="' + Auth.canWrite('tasks') + '" data-id="' + esc(t.id) + '"><div class="tt">' + esc(t.title) + '</div><div class="mt">' +
            (t.priority === 'haute' ? '<span class="tag err">haute</span>' : t.priority === 'basse' ? '<span class="tag">basse</span>' : '') +
            '<span>' + esc(projectName(t.projectId)) + '</span>' + (t.due ? '<span class="mono" style="' + (t.status !== 'done' && t.due < today() ? 'color:var(--err)' : '') + '">' + fdate(t.due) + '</span>' : '') +
            (t.assignee ? '<span class="av" style="width:22px;height:22px;font-size:9.5px;margin-left:auto" title="' + esc(userName(t.assignee)) + '">' + esc(initials(userName(t.assignee))) + '</span>' : '') +
            '</div></div>').join('') + '</div>';
        }).join('') + '</div>';
      $('#fw').onchange = e => { ui.filter.tasks = e.target.value; this.render(v); };
      $('#fp').onchange = e => { ui.filter.taskProj = e.target.value; this.render(v); };
      v.querySelectorAll('.kcard').forEach(c => {
        c.onclick = () => { const t = byId(D.tasks, c.dataset.id); editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title' }); };
        c.ondragstart = e => e.dataTransfer.setData('text/plain', c.dataset.id);
      });
      v.querySelectorAll('.col').forEach(col => {
        col.ondragover = e => { e.preventDefault(); col.classList.add('drop'); };
        col.ondragleave = () => col.classList.remove('drop');
        col.ondrop = e => {
          e.preventDefault(); col.classList.remove('drop');
          const t = byId(D.tasks, e.dataTransfer.getData('text/plain'));
          if (t && t.status !== col.dataset.st && Auth.canWrite('tasks')) safe(() => Store.save('tasks', Object.assign({}, t, { status: col.dataset.st })));
        };
      });
    }
  };

  // ---------- Devis & factures ----------
  function nextNumber(type) {
    const y = new Date().getFullYear(), pre = (type === 'devis' ? 'D-' : 'F-') + y + '-';
    const n = D.invoices.filter(i => (i.number || '').startsWith(pre)).map(i => +i.number.slice(pre.length) || 0);
    return pre + String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0');
  }
  function invoiceModal(inv) {
    const editable = Auth.canWrite('invoices');
    const isNew = !inv.id;
    const statuses = inv.type === 'devis' ? ['brouillon', 'envoyé', 'accepté', 'refusé'] : ['brouillon', 'envoyée', 'payée'];
    const fields = [
      { k: 'number', l: 'Numéro' }, { k: 'clientId', l: 'Client', type: 'select', opts: [['', '—']].concat(D.clients.map(c => [c.id, c.name])) },
      { k: 'date', l: 'Date', type: 'date', def: today() }, { k: 'due', l: inv.type === 'devis' ? 'Valable jusqu\'au' : 'Échéance', type: 'date' },
      { k: 'projectId', l: 'Projet', type: 'select', opts: [['', '—']].concat(D.projects.map(p => [p.id, p.name])) },
      { k: 'status', l: 'Statut', type: 'select', opts: statuses, def: 'brouillon' },
      { k: 'vat', l: 'TVA (%)', type: 'number', def: CFG.company.vatRate }
    ];
    let lines = (inv.lines || []).map(l => Object.assign({}, l));
    if (!lines.length) lines.push({ label: '', qty: 1, price: 0 });
    const label = inv.type === 'devis' ? 'Devis' : 'Facture';
    modal({
      title: (isNew ? 'Nouveau · ' : '') + label + (inv.number ? ' ' + inv.number : ''), width: 760,
      body: '<div class="form">' + fields.map(f => field(f, inv[f.k])).join('') + '</div>' +
        '<h3 style="margin:20px 0 8px;font-size:13px">Prestations</h3><table class="lines" style="width:100%"><thead><tr class="muted" style="font-size:12px"><td>Désignation</td><td style="width:80px">Qté</td><td style="width:120px">PU HT</td><td style="width:110px;text-align:right">Total HT</td><td style="width:34px"></td></tr></thead><tbody id="ln"></tbody></table>' +
        (editable ? '<button class="btn sm ghost" id="addLn" style="margin-top:6px">' + ic('plus') + 'Ajouter une ligne</button>' : '') +
        '<div class="totals" id="tot"></div>',
      foot: (!isNew ? '<button class="btn ghost left" data-print>' + ic('print') + 'Imprimer / PDF</button>' : '') +
        (editable && !isNew ? '<button class="btn danger ghost" data-del>' + ic('trash') + '</button>' : '') +
        (editable && !isNew && inv.type === 'devis' ? '<button class="btn" data-conv>Convertir en facture</button>' : '') +
        (editable ? '<button class="btn primary" data-s>Enregistrer</button>' : '<button class="btn" data-x2>Fermer</button>'),
      onMount(m, close) {
        const drawLines = () => {
          m.querySelector('#ln').innerHTML = lines.map((l, i) => '<tr data-i="' + i + '"><td><input data-k="label" value="' + esc(l.label) + '" placeholder="Prestation"></td><td><input data-k="qty" type="number" step="0.25" value="' + esc(l.qty) + '"></td><td><input data-k="price" type="number" step="0.01" value="' + esc(l.price) + '"></td><td class="num" style="text-align:right">' + money((+l.qty || 0) * (+l.price || 0)) + '</td><td>' + (editable ? '<button class="icon-btn" data-rm>' + ic('x') + '</button>' : '') + '</td></tr>').join('');
          m.querySelectorAll('#ln input').forEach(inp => { inp.disabled = !editable; inp.onchange = () => { const i = +inp.closest('tr').dataset.i; lines[i][inp.dataset.k] = inp.dataset.k === 'label' ? inp.value : +inp.value; drawLines(); }; });
          m.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { lines.splice(+b.closest('tr').dataset.i, 1); drawLines(); });
          drawTot();
        };
        const drawTot = () => { const t = invTotals({ lines, vat: +m.querySelector('#f_vat').value }); m.querySelector('#tot').innerHTML = '<div><span class="muted">Total HT</span><span class="num">' + money(t.ht) + '</span></div><div><span class="muted">TVA</span><span class="num">' + money(t.tva) + '</span></div><div class="g"><span>Total TTC</span><span class="num">' + money(t.ttc) + '</span></div>'; };
        m.querySelector('#f_vat').oninput = drawTot;
        drawLines();
        if (!editable) { m.querySelectorAll('.form input,.form select').forEach(e => e.disabled = true); m.querySelector('[data-x2]').onclick = close; }
        const add = m.querySelector('#addLn'); if (add) add.onclick = () => { lines.push({ label: '', qty: 1, price: 0 }); drawLines(); };
        const collect = () => Object.assign({}, inv, readForm(m, fields), { lines: lines.filter(l => l.label || l.price) });
        const s = m.querySelector('[data-s]'); if (s) s.onclick = async () => { if (await safe(() => Store.save('invoices', collect()), 'Enregistré')) close(); };
        const del = m.querySelector('[data-del]'); if (del) del.onclick = async () => { if (await confirmBox('Supprimer ' + inv.number + ' ?', 'Supprimer')) { await safe(() => Store.remove('invoices', inv.id), 'Supprimé'); close(); } };
        const conv = m.querySelector('[data-conv]'); if (conv) conv.onclick = async () => {
          const q = collect(); q.status = 'accepté';
          await safe(() => Store.save('invoices', q));
          const f = { type: 'facture', number: nextNumber('facture'), clientId: q.clientId, projectId: q.projectId, date: today(), due: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), status: 'brouillon', vat: q.vat, lines: q.lines, fromQuote: q.number };
          close(); invoiceModal(f);
        };
        const pr = m.querySelector('[data-print]'); if (pr) pr.onclick = () => printInvoice(collect());
      }
    });
  }
  function printInvoice(inv) {
    const c = byId(D.clients, inv.clientId) || {}, co = CFG.company, t = invTotals(inv);
    const w = window.open('', '_blank');
    w.document.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>' + esc(inv.number) + '</title><style>body{font:13px/1.5 system-ui,sans-serif;color:#111;max-width:760px;margin:40px auto;padding:0 24px}h1{font-size:26px;margin:0}table{width:100%;border-collapse:collapse;margin-top:28px}th,td{padding:8px;border-bottom:1px solid #ddd;text-align:left}.r{text-align:right}.top{display:flex;justify-content:space-between;gap:30px}.tot{margin-left:auto;width:260px;margin-top:16px}.tot div{display:flex;justify-content:space-between;padding:3px 0}.g{font-weight:700;font-size:15px;border-top:2px solid #111;margin-top:6px;padding-top:6px!important}.m{color:#666}</style></head><body>' +
      '<div class="top"><div><h1>' + esc(co.name) + '</h1><div class="m">' + esc(co.address || '') + '<br>' + esc(co.email || '') + (co.siret ? '<br>SIRET ' + esc(co.siret) : '') + '</div></div>' +
      '<div class="r"><h1>' + (inv.type === 'devis' ? 'Devis' : 'Facture') + '</h1><div>N° <b>' + esc(inv.number) + '</b></div><div class="m">Date : ' + fdate(inv.date) + '<br>' + (inv.type === 'devis' ? 'Valable jusqu\'au' : 'Échéance') + ' : ' + fdate(inv.due) + '</div></div></div>' +
      '<div style="margin-top:30px"><div class="m">Adressé à</div><b>' + esc(c.name || '') + '</b><br>' + esc(c.contact || '') + '<br>' + esc(c.address || '') + '</div>' +
      '<table><thead><tr><th>Désignation</th><th class="r">Qté</th><th class="r">PU HT</th><th class="r">Total HT</th></tr></thead><tbody>' +
      (inv.lines || []).map(l => '<tr><td>' + esc(l.label) + '</td><td class="r">' + esc(l.qty) + '</td><td class="r">' + money(l.price) + '</td><td class="r">' + money(l.qty * l.price) + '</td></tr>').join('') +
      '</tbody></table><div class="tot"><div><span>Total HT</span><span>' + money(t.ht) + '</span></div><div><span>TVA ' + esc(inv.vat) + ' %</span><span>' + money(t.tva) + '</span></div><div class="g"><span>Total TTC</span><span>' + money(t.ttc) + '</span></div></div>' +
      '<script>onload=()=>print()<\/script></body></html>');
    w.document.close();
  }
  VIEWS.invoices = {
    title: 'Devis & factures', sub: () => D.invoices.length + ' documents',
    actions: () => Auth.canWrite('invoices') ? '<button class="btn" data-new="devis">' + ic('plus') + 'Devis</button><button class="btn primary" data-new="facture">' + ic('plus') + 'Facture</button>' : '',
    bind() { document.querySelectorAll('[data-new]').forEach(b => b.onclick = () => invoiceModal({ type: b.dataset.new, number: nextNumber(b.dataset.new), date: today(), due: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), status: 'brouillon', vat: CFG.company.vatRate, lines: [] })); },
    render(v) {
      tableView(v, {
        key: 'invoices', rows: [...D.invoices].sort((a, b) => (b.date || '').localeCompare(a.date || '')),
        searchFn: r => r.number + ' ' + clientName(r.clientId), filterOpts: ['devis', 'facture', 'en retard', 'payée', 'brouillon'], filterFn: r => (ui.filter.invoices === 'devis' || ui.filter.invoices === 'facture') ? r.type : invStatus(r),
        onRow: r => invoiceModal(r),
        cols: [
          { h: 'Numéro', v: r => '<b class="mono">' + esc(r.number) + '</b><div class="muted" style="font-size:12px">' + (r.type === 'devis' ? 'Devis' : 'Facture') + '</div>' },
          { h: 'Client', v: r => esc(clientName(r.clientId)) + '<div class="muted" style="font-size:12px">' + esc(r.projectId ? projectName(r.projectId) : '') + '</div>' },
          { h: 'Date', v: r => '<span class="num">' + fdate(r.date) + '</span>' },
          { h: 'Échéance', v: r => '<span class="num">' + fdate(r.due) + '</span>' },
          { h: 'Montant HT', r: 1, v: r => '<span class="num">' + money(invTotals(r).ht) + '</span>' },
          { h: 'TTC', r: 1, v: r => '<span class="num">' + money(invTotals(r).ttc) + '</span>' },
          { h: 'Statut', v: r => tag(invStatus(r)) }
        ]
      });
    }
  };

  // ---------- Dépenses ----------
  const EXP_CATS = ['Locaux', 'Logiciels', 'Matériel', 'Déplacements', 'Sous-traitance', 'Marketing', 'Salaires', 'Impôts & taxes', 'Autre'];
  const EXP_F = [
    { k: 'label', l: 'Libellé', full: true }, { k: 'amount', l: 'Montant HT (€)', type: 'number', step: '0.01' },
    { k: 'date', l: 'Date', type: 'date', def: today() }, { k: 'category', l: 'Catégorie', type: 'select', opts: EXP_CATS, def: 'Autre' },
    { k: 'supplier', l: 'Fournisseur' }, { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  VIEWS.expenses = {
    title: 'Dépenses', sub: () => { const y = String(new Date().getFullYear()); return money(D.expenses.filter(e => (e.date || '').startsWith(y)).reduce((s, e) => s + (+e.amount || 0), 0), false) + ' HT cette année'; },
    action: () => editModal({ col: 'expenses', title: 'Dépense', fields: EXP_F, required: 'label' }), actionLabel: 'Nouvelle dépense',
    extraActions: () => '<button class="btn" id="csv">' + ic('download') + 'CSV</button>',
    bind() { const b = $('#csv'); if (b) b.onclick = () => {
      const rows = [['Date', 'Libellé', 'Catégorie', 'Fournisseur', 'Montant HT']].concat(D.expenses.map(e => [e.date, e.label, e.category, e.supplier, e.amount]));
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"').join(';')).join('\n')], { type: 'text/csv' })); a.download = 'depenses-vinx.csv'; a.click();
    }; },
    render(v) {
      const y = String(new Date().getFullYear());
      const byCat = {}; D.expenses.filter(e => (e.date || '').startsWith(y)).forEach(e => byCat[e.category] = (byCat[e.category] || 0) + (+e.amount || 0));
      const tot = Object.values(byCat).reduce((a, b) => a + b, 0) || 1;
      const host = document.createElement('div');
      v.innerHTML = '<div class="card" style="margin-bottom:16px"><h3>Répartition ' + y + '</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px 24px">' +
        Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([k, n]) => '<div><div style="display:flex;justify-content:space-between;font-size:12.5px"><span>' + esc(k) + '</span><span class="num muted">' + money(n, false) + '</span></div><div class="bar" style="margin-top:5px"><i style="width:' + (n / tot * 100) + '%"></i></div></div>').join('') + '</div></div>';
      v.appendChild(host);
      tableView(host, {
        key: 'expenses', rows: [...D.expenses].sort((a, b) => (b.date || '').localeCompare(a.date || '')),
        searchFn: r => [r.label, r.supplier, r.category].join(' '), filterOpts: EXP_CATS, filterFn: r => r.category,
        onRow: r => editModal({ col: 'expenses', title: r.label, fields: EXP_F, doc: r, required: 'label' }),
        cols: [
          { h: 'Date', v: r => '<span class="num">' + fdate(r.date) + '</span>' },
          { h: 'Libellé', v: r => '<b>' + esc(r.label) + '</b><div class="muted" style="font-size:12px">' + esc(r.supplier || '') + '</div>' },
          { h: 'Catégorie', v: r => '<span class="tag">' + esc(r.category) + '</span>' },
          { h: 'Montant HT', r: 1, v: r => '<span class="num">' + money(r.amount) + '</span>' }
        ]
      });
    }
  };

  // ---------- Équipe (annuaire) ----------
  VIEWS.team = {
    title: 'Équipe', sub: () => D.users.filter(u => !u.disabled).length + ' membres',
    render(v) {
      const list = D.users.filter(u => !u.disabled).sort((a, b) => (a.role === 'admin' ? -1 : 1) - (b.role === 'admin' ? -1 : 1) || a.name.localeCompare(b.name));
      v.innerHTML = '<div class="grid people">' + list.map(u => {
        const open = D.tasks.filter(t => t.assignee === u.username && t.status !== 'done').length;
        return '<div class="card person"><div class="av">' + esc(initials(u.name)) + '</div><div style="min-width:0"><b>' + esc(u.name) + '</b><div class="muted" style="font-size:12.5px">' + esc(u.title || (u.role === 'admin' ? 'Administrateur' : 'Membre')) + '</div><div class="muted mono" style="font-size:11.5px;margin-top:3px">@' + esc(u.username) + ' · ' + open + ' tâche(s)</div></div></div>';
      }).join('') + '</div>';
    }
  };

  // ---------- Comptes (admin) ----------
  function permEditor(sections) {
    return '<div class="perm">' + MODULES.map(m => {
      const l = sections[m.key] === true ? 'edit' : (sections[m.key] || '');
      return '<span>' + esc(m.label) + '</span><div class="seg" data-sec="' + m.key + '">' +
        [['', 'Aucun'], ['view', 'Voir'], ['edit', 'Modifier']].map(([k, t]) => '<button type="button" data-l="' + k + '" class="' + (l === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div>';
    }).join('') + '</div>';
  }
  function bindPerm(m, sections) {
    m.querySelectorAll('.seg').forEach(seg => seg.querySelectorAll('button').forEach(b => b.onclick = () => {
      seg.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
      if (b.dataset.l) sections[seg.dataset.sec] = b.dataset.l; else delete sections[seg.dataset.sec];
    }));
    m.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
      Object.keys(sections).forEach(k => delete sections[k]); Object.assign(sections, PRESETS[b.dataset.preset]);
      m.querySelector('#permBox').innerHTML = permEditor(sections); bindPerm(m, sections);
    });
  }
  const presetChips = () => '<div class="chips" style="margin-bottom:12px">' + Object.keys(PRESETS).map(p => '<button class="btn sm" type="button" data-preset="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>';
  function accountModal(u) {
    const isNew = !u;
    const sections = Object.assign({}, (u && u.sections) || {});
    const self = u && u.id === Auth.me.uid;
    modal({
      title: isNew ? 'Nouveau compte' : u.name, width: 640,
      body: '<div class="form">' +
        '<div><label class="f">Nom affiché</label><input id="a_name" value="' + esc(u ? u.name : '') + '"></div>' +
        '<div><label class="f">Poste</label><input id="a_title" value="' + esc(u ? u.title || '' : '') + '" placeholder="ex. Développeur"></div>' +
        '<div><label class="f">Nom d\'utilisateur</label><input id="a_user" value="' + esc(u ? u.username : '') + '"' + (isNew ? '' : ' disabled') + ' autocapitalize="none"></div>' +
        (isNew ? '<div><label class="f">Mot de passe provisoire</label><input id="a_pw" type="text" placeholder="6 caractères min."></div>'
               : '<div><label class="f">Rôle</label><select id="a_role"' + (self ? ' disabled' : '') + '><option value="member">Membre</option><option value="admin"' + (u.role === 'admin' ? ' selected' : '') + '>Administrateur</option></select></div>') +
        (isNew ? '<div class="full"><label class="f">Rôle</label><select id="a_role"><option value="member">Membre</option><option value="admin">Administrateur (accès total + comptes)</option></select></div>' : '') +
        '</div><h3 style="margin:20px 0 8px;font-size:13px">Accès aux modules <span class="muted" style="font-weight:400">(ignoré pour un administrateur)</span></h3>' + presetChips() + '<div id="permBox">' + permEditor(sections) + '</div>',
      foot: (!isNew && !self ? '<button class="btn ghost danger left" data-rm>Retirer l\'accès</button><button class="btn" data-dis>' + (u.disabled ? 'Réactiver' : 'Désactiver') + '</button>' : '') +
        (!isNew && VX.DEMO ? '<button class="btn" data-rp>' + ic('key') + 'Mot de passe</button>' : '') +
        '<button class="btn primary" data-s>' + (isNew ? 'Créer le compte' : 'Enregistrer') + '</button>',
      onMount(m, close) {
        bindPerm(m, sections);
        m.querySelector('[data-s]').onclick = async () => {
          const name = m.querySelector('#a_name').value.trim(), title = m.querySelector('#a_title').value.trim(), role = m.querySelector('#a_role').value;
          const btn = m.querySelector('[data-s]'); btn.disabled = true;
          const ok = isNew
            ? await safe(() => Accounts.create({ name, title, role, sections, username: m.querySelector('#a_user').value, password: m.querySelector('#a_pw').value }), 'Compte créé')
            : await safe(() => Accounts.update(u.id, { name: name || u.name, title, role: self ? u.role : role, sections }), 'Compte mis à jour');
          btn.disabled = false; if (ok) close();
        };
        const dis = m.querySelector('[data-dis]'); if (dis) dis.onclick = async () => { await safe(() => Accounts.update(u.id, { disabled: !u.disabled }), u.disabled ? 'Compte réactivé' : 'Compte désactivé'); close(); };
        const rm = m.querySelector('[data-rm]'); if (rm) rm.onclick = async () => { if (await confirmBox('Retirer tous les accès de ' + u.name + ' ? Son profil sera supprimé.', 'Retirer')) { await safe(() => Accounts.remove(u.id), 'Accès retiré'); close(); } };
        const rp = m.querySelector('[data-rp]'); if (rp) rp.onclick = async () => { const p = prompt('Nouveau mot de passe provisoire (6 car. min.)'); if (p && p.length >= 6) safe(() => Accounts.resetPassword(u.id, p), 'Mot de passe réinitialisé'); };
      }
    });
  }
  VIEWS.admin = {
    title: 'Comptes', sub: () => D.users.length + ' comptes · connexion par nom d\'utilisateur', adminOnly: true,
    action: () => accountModal(null), actionLabel: 'Nouveau compte',
    render(v) {
      tableView(v, {
        key: 'admin', rows: [...D.users].sort((a, b) => a.name.localeCompare(b.name)),
        searchFn: r => r.name + ' ' + r.username, filterOpts: ['admin', 'member', 'désactivé'], filterFn: r => r.disabled ? 'désactivé' : r.role,
        onRow: r => accountModal(r),
        cols: [
          { h: 'Membre', v: r => '<div style="display:flex;gap:10px;align-items:center"><div class="av">' + esc(initials(r.name)) + '</div><div><b>' + esc(r.name) + '</b><div class="muted mono" style="font-size:12px">@' + esc(r.username) + '</div></div></div>' },
          { h: 'Poste', v: r => esc(r.title || '—') },
          { h: 'Rôle', v: r => r.role === 'admin' ? '<span class="tag info">Administrateur</span>' : '<span class="tag">Membre</span>' },
          { h: 'Accès', v: r => r.role === 'admin' ? '<span class="muted">Tout</span>' : (MODULES.filter(m => r.sections && r.sections[m.key]).map(m => '<span class="tag' + (r.sections[m.key] === 'view' ? '' : ' ok') + '" title="' + (r.sections[m.key] === 'view' ? 'Voir' : 'Modifier') + '">' + esc(m.label) + '</span>').join(' ') || '<span class="muted">Aucun</span>') },
          { h: 'État', v: r => r.disabled ? tag('inactif') : '<span class="tag ok">actif</span>' }
        ]
      });
    }
  };

  // ======================= SHELL =======================
  function navItems() {
    const items = MODULES.filter(m => Auth.canRead(m.key)).map(m => ({ key: m.key, label: m.label, icon: m.icon }));
    if (Auth.isAdmin()) items.push({ sep: 'Administration' }, { key: 'admin', label: 'Comptes', icon: 'shield' });
    return items;
  }
  function renderShell() {
    const p = Auth.profile;
    $('#brandName').innerHTML = esc(CFG.company.name) + '<small>Gestion</small>';
    $('#nav').innerHTML = navItems().map(i => i.sep ? '<div class="sep">' + esc(i.sep) + '</div>' : '<a href="#/' + i.key + '" data-k="' + i.key + '">' + ic(i.icon) + esc(i.label) + '</a>').join('');
    $('#me').innerHTML = '<div class="av">' + esc(initials(p.name)) + '</div><div><div class="n">' + esc(p.name) + '</div><div class="t">' + esc(p.title || (p.role === 'admin' ? 'Administrateur' : 'Membre')) + '</div></div>' +
      '<div class="menu" id="meMenu"><button data-m="theme">' + ic('sun') + 'Changer de thème</button><button data-m="pw">' + ic('key') + 'Changer mon mot de passe</button><button data-m="out">' + ic('out') + 'Se déconnecter</button></div>';
    $('#me').onclick = e => { if (!e.target.closest('.menu')) $('#meMenu').classList.toggle('open'); };
    document.addEventListener('click', e => { if (!e.target.closest('#me')) { const mm = $('#meMenu'); if (mm) mm.classList.remove('open'); } });
    $('#meMenu').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      $('#meMenu').classList.remove('open');
      if (b.dataset.m === 'out') Auth.logout();
      if (b.dataset.m === 'theme') { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = t; localStorage.setItem('vx-theme', t); }
      if (b.dataset.m === 'pw') pwModal();
    };
    $('#burger').innerHTML = ic('menu');
    $('#burger').onclick = () => $('#side').classList.toggle('open');
    $('#demoBanner').hidden = !VX.DEMO;
  }
  function pwModal() {
    modal({ title: 'Changer mon mot de passe', width: 400,
      body: '<div style="display:grid;gap:12px"><div><label class="f">Mot de passe actuel</label><input id="p1" type="password" autocomplete="current-password"></div><div><label class="f">Nouveau mot de passe (6 car. min.)</label><input id="p2" type="password" autocomplete="new-password"></div></div>',
      foot: '<button class="btn primary" data-s>Enregistrer</button>',
      onMount(m, close) {
        m.querySelector('[data-s]').onclick = async () => {
          const map = { 'auth/wrong-password': 'Mot de passe actuel incorrect.', 'auth/invalid-credential': 'Mot de passe actuel incorrect.', 'auth/weak-password': 'Nouveau mot de passe trop court.' };
          try { await Auth.changePassword(m.querySelector('#p1').value, m.querySelector('#p2').value); toast('Mot de passe mis à jour'); close(); }
          catch (e) { toast(map[e.code] || e.message || 'Erreur', true); }
        };
      } });
  }
  function route() {
    let key = (location.hash.match(/^#\/(\w+)/) || [])[1];
    const items = navItems().filter(i => i.key);
    if (!key || !VIEWS[key] || (VIEWS[key].adminOnly ? !Auth.isAdmin() : !Auth.canRead(key))) key = items.length ? items[0].key : null;
    $('#side').classList.remove('open');
    const v = $('#view');
    if (!key) { $('#title').textContent = 'Aucun accès'; $('#subtitle').textContent = ''; $('#actions').innerHTML = ''; v.innerHTML = '<div class="card empty">Ton compte n\'a encore accès à aucun module. Demande l\'accès à un administrateur.</div>'; return; }
    current = { section: key, view: VIEWS[key] };
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.k === key));
    draw();
  }
  function draw() {
    const view = current.view; if (!view) return;
    const writable = view.adminOnly ? Auth.isAdmin() : Auth.canWrite(current.section);
    $('#title').textContent = view.title;
    $('#subtitle').innerHTML = view.sub ? view.sub() : '';
    $('#actions').innerHTML = (!writable && !view.adminOnly && current.section !== 'dashboard' && current.section !== 'team' ? '<span class="tag warn">Lecture seule</span>' : '') +
      (view.extraActions ? view.extraActions() : '') +
      (view.actions ? view.actions() : (view.action && writable ? '<button class="btn primary" id="mainAct">' + ic('plus') + esc(view.actionLabel) + '</button>' : ''));
    const ma = $('#mainAct'); if (ma) ma.onclick = view.action;
    if (view.bind) view.bind();
    const v = $('#view');
    // garde le focus de recherche lors d'un rafraîchissement temps réel
    const focused = document.activeElement && document.activeElement.id === 'q';
    view.render(v);
    if (focused) { const q = $('#q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  }

  // ---------------- Démarrage ----------------
  Auth.ready().then(s => {
    if (!s) { location.replace('login.html'); return; }
    if (!s.profile || s.profile.disabled) {
      document.body.innerHTML = '<div style="min-height:100vh;display:grid;place-items:center;padding:24px"><div class="card" style="max-width:420px;text-align:center"><h3>Accès restreint</h3><p class="muted">Ton compte n\'a pas encore d\'accès à VinX Labs (ou il a été désactivé). Contacte un administrateur.</p><button class="btn primary" onclick="VX.Auth.logout()">Se déconnecter</button></div></div>';
      return;
    }
    $('#app').hidden = false;
    renderShell();
    let redraw = 0;
    const schedule = () => { cancelAnimationFrame(redraw); redraw = requestAnimationFrame(() => { if (!document.querySelector('.modal')) draw(); else pending = true; }); };
    let pending = false;
    new MutationObserver(() => { if (pending && !document.querySelector('.modal')) { pending = false; draw(); } }).observe(document.body, { childList: true });
    ['clients', 'projects', 'tasks', 'invoices', 'expenses'].forEach(col => {
      if (Auth.canRead(col) || Auth.canRead('dashboard')) Store.subscribe(col, list => { D[col] = list; schedule(); });
    });
    Accounts.subscribe(list => { D.users = list; schedule(); });
    window.addEventListener('hashchange', route);
    route();
  });
})();
