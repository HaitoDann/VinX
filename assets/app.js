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
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
    bug: '<rect x="8" y="6" width="8" height="14" rx="4"/><path d="M12 10v10M4 13h4M16 13h4M5 8l3 2M19 8l-3 2M5 19l3-2M19 19l-3-2M9 6a3 3 0 0 1 6 0"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    ok: '<path d="m5 12 5 5 9-10"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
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
    document.querySelectorAll('.toast').forEach(x => x.remove());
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
    else if (f.type === 'image') input = '<div class="imgf"><div class="imgpv" id="pv_' + f.k + '">' + (val ? '<img src="' + esc(val) + '" alt="">' : '') + '</div><input type="hidden" id="' + id + '" value="' + esc(val) + '"><label class="btn sm">Choisir une image<input type="file" accept="image/*" data-img="' + f.k + '" hidden></label><button type="button" class="btn sm ghost" data-img-rm="' + f.k + '">Retirer</button></div>';
    else input = '<input id="' + id + '" type="' + (f.type || 'text') + '" value="' + esc(val) + '"' + (f.step ? ' step="' + f.step + '"' : '') + (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + '>';
    return '<div class="' + (f.full ? 'full' : '') + '"><label class="f" for="' + id + '">' + esc(f.l) + '</label>' + input + '</div>';
  }
  function readForm(m, fields) {
    const o = {};
    fields.forEach(f => { let v = m.querySelector('#f_' + f.k).value; if (f.type === 'number') v = v === '' ? 0 : +v; o[f.k] = v; });
    return o;
  }
  function editModal({ col, title, fields, doc, required, section, extra, after }) {
    const editable = Auth.canWrite(section || current.section);
    const isNew = !doc || !doc.id;
    modal({
      title: (isNew ? 'Nouveau · ' : '') + title,
      body: '<div class="form">' + fields.map(f => field(f, doc && doc[f.k])).join('') + '</div>',
      foot: editable ? ((!isNew ? '<button class="btn danger ghost left" data-del>' + ic('trash') + 'Supprimer</button>' : '') + (!isNew && extra ? extra.map((x, i) => '<button class="btn" data-ex="' + i + '">' + esc(x.label) + '</button>').join('') : '') + '<button class="btn" data-c>Annuler</button><button class="btn primary" data-s>Enregistrer</button>') : '<button class="btn" data-c>Fermer</button>',
      onMount(m, close) {
        m.querySelector('[data-c]').onclick = close;
        bindImageFields(m);
        if (!editable) { m.querySelectorAll('input,select,textarea').forEach(e => e.disabled = true); return; }
        m.querySelector('[data-s]').onclick = async () => {
          const o = readForm(m, fields);
          if (required && !o[required]) { toast('Champ « ' + fields.find(f => f.k === required).l + ' » requis', true); return; }
          if (await safe(() => Store.save(col, Object.assign({}, doc || {}, o)), 'Enregistré')) { if (after) after(o); close(); }
        };
        m.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => extra[+b.dataset.ex].run(readForm(m, fields), close));
        const del = m.querySelector('[data-del]');
        if (del) del.onclick = async () => { if (await confirmBox('Supprimer définitivement cet élément ?', 'Supprimer')) { await safe(() => Store.remove(col, doc.id), 'Supprimé'); close(); } };
        m.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') m.querySelector('[data-s]').click(); });
      }
    });
  }

  // ---------------- État ----------------
  const COLS = ['products', 'tasks', 'items', 'notes', 'releases', 'events', 'revenues', 'expenses', 'settings'];
  const D = { users: [] }; COLS.forEach(c => D[c] = []);
  let current = { section: null, params: [] };
  const ui = { q: {}, filter: {}, week: 0, note: {} };

  const STATUS_CLS = { 'publié': 'ok', 'fait': 'ok', 'done': 'ok', 'en dev': 'info', 'en cours': 'info', 'doing': 'info', 'retenu': 'info', 'idée': 'warn', 'nouveau': 'warn', 'en pause': '', 'abandonné': 'err', 'rejeté': 'err', 'haute': 'err', 'basse': '' };
  const tag = (s, label) => '<span class="tag ' + (STATUS_CLS[s] || '') + '">' + esc(label || s) + '</span>';
  const userName = u => { const x = D.users.find(y => y.username === u); return x ? x.name : (u || ''); };
  const prod = id => byId(D.products, id);
  const prodName = id => { const p = prod(id); return p ? p.name : '—'; };
  const prodColor = id => { const p = prod(id); return (p && p.color) || 'var(--accent)'; };
  const pico = (p, size) => p.logo ? '<div class="pico logo-img" style="' + (size ? 'width:' + size + 'px;height:' + size + 'px;border-radius:' + (size / 4) + 'px' : '') + '"><img src="' + esc(p.logo) + '" alt=""></div>' : '<div class="pico" style="background:' + esc(p.color || '#10de8c') + (size ? ';width:' + size + 'px;height:' + size + 'px;font-size:' + (size / 2.6) + 'px;border-radius:' + (size / 4) + 'px' : '') + '">' + esc(initials(p.name).slice(0, 1)) + '</div>';
  const prodOpts = () => [['', '— Général']].concat(D.products.map(p => [p.id, p.name]));
  const year = () => String(new Date().getFullYear());
  const sum = (arr, f) => arr.reduce((s, x) => s + (+f(x) || 0), 0);
  const ITEM_KINDS = { idea: ['Idée', 'bulb'], feedback: ['Retour', 'chat'], bug: ['Bug', 'bug'] };
  const ITEM_STATUS = ['nouveau', 'retenu', 'en cours', 'fait', 'rejeté'];
  const TASK_ST = [['todo', 'À faire'], ['doing', 'En cours'], ['done', 'Fait']];

  // Markdown minimal (texte échappé d'abord → sûr)
  function md(src) {
    const blocks = String(src || '').split(/```/);
    return blocks.map((b, i) => {
      if (i % 2) return '<pre><code>' + esc(b.replace(/^\w*\n/, '')) + '</code></pre>';
      let h = esc(b);
      h = h.replace(/^### (.*)$/gm, '<h3>$1</h3>').replace(/^## (.*)$/gm, '<h2>$1</h2>').replace(/^# (.*)$/gm, '<h1>$1</h1>')
        .replace(/^&gt; (.*)$/gm, '<blockquote>$1</blockquote>')
        .replace(/^(?:[-*] .*(?:\n|$))+/gm, m => '<ul>' + m.trim().split('\n').map(l => '<li>' + l.replace(/^[-*] /, '') + '</li>').join('') + '</ul>')
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
        .replace(/\n{2,}/g, '<p></p>').replace(/\n/g, '<br>');
      return h.replace(/<br>(<\/?(h\d|ul|blockquote|pre))/g, '$1').replace(/(<\/(h\d|ul|blockquote)>)<br>/g, '$1');
    }).join('');
  }

  // ======================= DISCORD (repris d'Archi) =======================
  const discordCfg = () => byId(D.settings, 'discord') || { id: 'discord', webhooks: {} };
  async function discordSend(url, payload) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error('Discord a refusé l\'envoi (' + r.status + ')');
  }
  function discordPublish({ title, content, color, url }) {
    const hooks = discordCfg().webhooks || {};
    const names = Object.keys(hooks).filter(k => hooks[k]);
    if (!names.length) { toast(Auth.isAdmin() ? 'Ajoute d\'abord un webhook dans Réglages → Discord' : 'Aucun salon Discord configuré (demande à un admin)', true); return; }
    modal({
      title: 'Publier sur Discord', width: 560,
      body: '<div style="display:grid;gap:12px"><div><label class="f">Salon</label><select id="dc_ch">' + names.map(n => '<option>' + esc(n) + '</option>').join('') + '</select></div>' +
        '<div><label class="f">Titre</label><input id="dc_t" value="' + esc(title || '') + '"></div>' +
        '<div><label class="f">Message</label><textarea id="dc_c" style="min-height:160px">' + esc(content || '') + '</textarea></div></div>',
      foot: '<button class="btn disc" data-s>' + ic('send') + 'Envoyer</button>',
      onMount(m, close) {
        m.querySelector('[data-s]').onclick = async () => {
          const embed = { title: m.querySelector('#dc_t').value.slice(0, 256), description: m.querySelector('#dc_c').value.slice(0, 4000), color: parseInt(String(color || '#10de8c').replace('#', ''), 16) || 0x10de8c, footer: { text: CFG.company.name } };
          if (url) embed.url = url;
          if (await safe(() => discordSend(hooks[m.querySelector('#dc_ch').value], { username: CFG.company.name, embeds: [embed] }), 'Publié sur Discord')) close();
        };
      }
    });
  }

  // ======================= IMPORT CSV / EXPORT RÉCAP =======================
  // Format CSV (séparateur ; ou ,) — une ligne par élément, colonne « type » :
  //   projet | tache | idee | retour | bug | note | version | creneau
  const CSV_COLS = ['type', 'titre', 'statut', 'priorite', 'date', 'details', 'source', 'version'];
  const CSV_TEMPLATE = [
    'type;titre;statut;priorite;date;details;source;version',
    'projet;Mon projet;en dev;;;Pitch en une phrase;Tauri, Rust;1.0.0',
    'tache;Écrire la page de vente;à faire;haute;2027-01-15;Texte + captures;;',
    'tache;Corriger le crash au démarrage;en cours;haute;;;;',
    'idee;Mode sombre;nouveau;normale;;Demandé plusieurs fois;Discord;',
    'retour;L\'installation est trop longue;nouveau;basse;;;Reddit;',
    'bug;Export PDF vide;nouveau;haute;;Windows 11;Mail;',
    'note;Architecture;;;;"Front TS, back Rust. Plusieurs lignes possibles entre guillemets";;',
    'version;1.0.0;;;2026-12-01;Première version publique;;',
    'creneau;Session dev;;;2026-12-15;14:00-17:00;;'
  ].join('\n');
  function parseCSV(text) {
    text = text.replace(/^﻿/, '');
    const first = text.split('\n')[0];
    const sep = (first.match(/;/g) || []).length >= (first.match(/,/g) || []).length ? ';' : ',';
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === sep) { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    const norm = s => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const head = (rows.shift() || []).map(norm);
    return rows.filter(r => r.some(x => x.trim())).map(r => { const o = {}; head.forEach((h, i) => o[h] = (r[i] || '').trim()); o.type = norm(o.type); return o; });
  }
  const normS = s => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const mapPrio = s => { const n = normS(s); return n.startsWith('h') ? 'haute' : n.startsWith('b') ? 'basse' : 'normale'; };
  const mapTask = s => { const n = normS(s); return /cours|doing|wip/.test(n) ? 'doing' : /fait|done|termin|ok/.test(n) ? 'done' : 'todo'; };
  const mapItemSt = s => { const n = normS(s); return ITEM_STATUS.find(x => normS(x) === n) || (/fait|done|corrig|resolu/.test(n) ? 'fait' : 'nouveau'); };
  const mapProdSt = s => { const n = normS(s); return ['idée', 'en dev', 'publié', 'en pause', 'abandonné'].find(x => normS(x) === n) || (/dev|cours/.test(n) ? 'en dev' : /publi|sorti|live/.test(n) ? 'publié' : /pause/.test(n) ? 'en pause' : 'idée'); };
  const mapDate = s => { const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); return m ? m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0') : (/^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''); };

  function importCSVModal(targetId) {
    const dl = (name, txt, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: type || 'text/csv' })); a.download = name; a.click(); };
    modal({
      title: 'Importer un projet (CSV)', width: 640,
      body: '<p class="dim" style="margin-top:0;font-size:13px">Une ligne par élément, colonne <b>type</b> : <span class="mono">projet, tache, idee, retour, bug, note, version, creneau</span>. Colonnes : <span class="mono">' + CSV_COLS.join(' ; ') + '</span>. Dates en <span class="mono">AAAA-MM-JJ</span> ou <span class="mono">JJ/MM/AAAA</span>. Si un projet du même nom existe, les éléments y sont ajoutés.</p>' +
        '<button class="btn sm" id="tpl">' + ic('download') + 'Télécharger le modèle</button>' +
        '<div style="margin-top:14px"><label class="f">Projet cible</label><select id="tg"><option value="">Selon la ligne « projet » du fichier</option>' + D.products.map(p => '<option value="' + esc(p.id) + '"' + (p.id === targetId ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select></div>' +
        '<div style="margin-top:12px"><label class="f">Fichier CSV</label><input type="file" id="fi" accept=".csv,text/csv"></div><div id="pv" style="margin-top:14px"></div>',
      foot: '<button class="btn primary" data-s disabled>Importer</button>',
      onMount(m, close) {
        let rows = [];
        m.querySelector('#tpl').onclick = () => dl('modele-projet-vinx.csv', CSV_TEMPLATE);
        m.querySelector('#fi').onchange = async e => {
          const f = e.target.files[0]; if (!f) return;
          rows = parseCSV(await f.text());
          const c = {}; rows.forEach(r => c[r.type] = (c[r.type] || 0) + 1);
          const pr = rows.find(r => r.type === 'projet');
          m.querySelector('#pv').innerHTML = '<div class="card" style="box-shadow:none;background:var(--surface-2)"><b>' + esc(pr ? pr.titre : 'Aucune ligne « projet »') + '</b><div class="muted" style="font-size:13px;margin-top:4px">' + (Object.entries(c).map(([k, n]) => n + ' ' + esc(k)).join(' · ') || 'Fichier vide') + '</div></div>';
          m.querySelector('[data-s]').disabled = !rows.length || (!pr && !m.querySelector('#tg').value);
        };
        m.querySelector('#tg').onchange = () => { m.querySelector('[data-s]').disabled = !rows.length || (!rows.some(r => r.type === 'projet') && !m.querySelector('#tg').value); };
        m.querySelector('[data-s]').onclick = async () => {
          const btn = m.querySelector('[data-s]'); btn.disabled = true; btn.textContent = 'Import…';
          const ok = await safe(async () => {
            const pr = rows.find(r => r.type === 'projet');
            let p = prod(m.querySelector('#tg').value) || (pr && D.products.find(x => normS(x.name) === normS(pr.titre)));
            if (pr) {
              const patch = { name: pr.titre, status: mapProdSt(pr.statut) };
              if (pr.details) patch.pitch = pr.details; if (pr.source) patch.stack = pr.source; if (pr.version) patch.version = pr.version;
              p = await Store.save('products', Object.assign({ kind: 'logiciel', color: '#10de8c' }, p || {}, patch));
            }
            const pid = p.id; let n = 0;
            for (const r of rows) {
              const t = r.type;
              if (t === 'tache' || t === 'tâche' || t === 'task') await Store.save('tasks', { title: r.titre, productId: pid, status: mapTask(r.statut), priority: mapPrio(r.priorite), due: mapDate(r.date), notes: r.details, assignee: Auth.me.username });
              else if (t === 'idee' || t === 'retour' || t === 'bug') await Store.save('items', { productId: pid, kind: t === 'idee' ? 'idea' : t === 'retour' ? 'feedback' : 'bug', title: r.titre, status: mapItemSt(r.statut), priority: mapPrio(r.priorite), body: r.details, source: r.source });
              else if (t === 'note') await Store.save('notes', { productId: pid, title: r.titre, content: r.details });
              else if (t === 'version') await Store.save('releases', { productId: pid, version: r.titre || r.version, date: mapDate(r.date), notes: r.details });
              else if (t === 'creneau' || t === 'evenement') { const [s, e2] = String(r.details || '').split('-'); await Store.save('events', { productId: pid, title: r.titre, date: mapDate(r.date) || today(), start: (s || '').trim(), end: (e2 || '').trim() }); }
              else continue;
              n++;
            }
            toast(n + ' éléments importés dans « ' + p.name + ' »');
            location.hash = '#/products/' + pid;
          });
          if (ok) close(); else { btn.disabled = false; btn.textContent = 'Importer'; }
        };
      }
    });
  }

  // Récap Markdown de tous les projets — à donner à Claude pour piloter.
  function exportRecap() {
    const t0 = today(), L = [];
    const tl = { todo: 'À faire', doing: 'En cours', done: 'Fait' };
    L.push('# Récap VinX Labs — ' + fdate(t0), '', '_Exporté de VinX Labs v' + window.VX_VERSION + ' le ' + new Date().toLocaleString('fr-FR') + ' par ' + (Auth.profile.name || Auth.me.username) + '._', '');
    const open = D.tasks.filter(t => t.status !== 'done');
    L.push('## Vue d\'ensemble', '',
      '- Projets : ' + D.products.length + ' (' + D.products.map(p => p.name + ' — ' + p.status).join(', ') + ')',
      '- Tâches ouvertes : ' + open.length + ' dont ' + open.filter(t => t.due && t.due < t0).length + ' en retard',
      '- Idées/retours non traités : ' + D.items.filter(i => i.kind !== 'bug' && i.status === 'nouveau').length,
      '- Bugs ouverts : ' + D.items.filter(i => i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length, '');
    D.products.forEach(p => {
      L.push('## Projet : ' + p.name, '');
      [['Statut', p.status], ['Type', p.kind], ['Version', p.version], ['Pitch', p.pitch], ['Technos', p.stack], ['Modèle', p.model], ['Prix licence', p.price ? money(p.price) : ''], ['Dépôt', p.repo], ['Site', p.site]]
        .filter(x => x[1]).forEach(([k, val]) => L.push('- **' + k + '** : ' + val));
      const ts = D.tasks.filter(t => t.productId === p.id);
      L.push('', '### Tâches (' + ts.filter(t => t.status !== 'done').length + ' ouvertes / ' + ts.length + ')');
      ['doing', 'todo', 'done'].forEach(s => ts.filter(t => t.status === s).sort((a, b) => (a.due || '9').localeCompare(b.due || '9')).forEach(t =>
        L.push('- [' + (s === 'done' ? 'x' : ' ') + '] ' + t.title + ' — ' + tl[s] + ', priorité ' + (t.priority || 'normale') + (t.due ? ', pour le ' + t.due + (s !== 'done' && t.due < t0 ? ' **(EN RETARD)**' : '') : '') + (t.notes ? ' — ' + t.notes.replace(/\n/g, ' ') : ''))));
      if (!ts.length) L.push('- (aucune)');
      [['idea', 'Idées'], ['feedback', 'Retours utilisateurs'], ['bug', 'Bugs']].forEach(([k, l]) => {
        const it = D.items.filter(i => i.productId === p.id && i.kind === k);
        if (!it.length) return;
        L.push('', '### ' + l);
        it.forEach(i => L.push('- ' + i.title + ' — ' + i.status + ', priorité ' + (i.priority || 'normale') + (i.source ? ', source : ' + i.source : '') + (i.body ? ' — ' + i.body.replace(/\n/g, ' ') : '')));
      });
      const rs = D.releases.filter(r => r.productId === p.id).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      if (rs.length) { L.push('', '### Versions'); rs.forEach(r => L.push('- v' + r.version + (r.date ? ' (' + r.date + ')' : '') + (r.notes ? ' : ' + r.notes.replace(/\n+/g, ' / ') : ''))); }
      const ns = D.notes.filter(n => n.productId === p.id);
      if (ns.length) { L.push('', '### Notes'); ns.forEach(n => L.push('', '#### ' + n.title, '', n.content || '')); }
      if (Auth.canRead('finances')) { const rv = sum(D.revenues.filter(r => r.productId === p.id), r => r.amount), ex = sum(D.expenses.filter(r => r.productId === p.id), r => r.amount); if (rv || ex) L.push('', '### Finances', '- Revenus cumulés : ' + money(rv), '- Dépenses liées : ' + money(ex)); }
      L.push('');
    });
    const gen = D.tasks.filter(t => !t.productId && t.status !== 'done');
    if (gen.length) { L.push('## Tâches générales', ''); gen.forEach(t => L.push('- [ ] ' + t.title + (t.due ? ' (pour le ' + t.due + ')' : ''))); L.push(''); }
    const t30 = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
    const ev = D.events.filter(e => e.date >= t0 && e.date <= t30).sort((a, b) => (a.date + (a.start || '')).localeCompare(b.date + (b.start || '')));
    if (ev.length) { L.push('## Planning (30 prochains jours)', ''); ev.forEach(e => L.push('- ' + e.date + ' ' + (e.start || '') + (e.end ? '-' + e.end : '') + ' : ' + e.title + (e.productId ? ' (' + prodName(e.productId) + ')' : ''))); L.push(''); }
    if (Auth.canRead('finances')) {
      const y = year(), rv = sum(D.revenues.filter(r => (r.date || '').startsWith(y)), r => r.amount), ex = sum(D.expenses.filter(r => (r.date || '').startsWith(y)), r => r.amount);
      L.push('## Finances ' + y, '', '- Revenus : ' + money(rv), '- Dépenses : ' + money(ex), '- Résultat : ' + money(rv - ex), '');
    }
    L.push('---', 'Aide-moi à piloter : priorités de la semaine, risques sur les échéances, et ce que je devrais arrêter ou repousser.');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([L.join('\n')], { type: 'text/markdown' }));
    a.download = 'vinx-recap-' + t0 + '.md'; a.click();
    toast('Récap exporté');
  }

  // Logo : redimensionné à 160 px max (data URL légère stockée dans le projet)
  function bindImageFields(m) {
    m.querySelectorAll('[data-img]').forEach(inp => inp.onchange = () => {
      const f = inp.files[0]; if (!f) return;
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, 160 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const url = f.type === 'image/png' || f.type === 'image/svg+xml' ? c.toDataURL('image/png') : c.toDataURL('image/webp', 0.9);
        m.querySelector('#f_' + inp.dataset.img).value = url;
        m.querySelector('#pv_' + inp.dataset.img).innerHTML = '<img src="' + url + '" alt="">';
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(f);
    });
    m.querySelectorAll('[data-img-rm]').forEach(b => b.onclick = () => { m.querySelector('#f_' + b.dataset.imgRm).value = ''; m.querySelector('#pv_' + b.dataset.imgRm).innerHTML = ''; });
  }

  // ======================= VUES =======================
  const VIEWS = {};

  // ---------- Accueil ----------
  VIEWS.dashboard = {
    title: 'Accueil',
    actions: () => '<button class="btn" id="exR">' + ic('download') + 'Exporter le récap</button>',
    bind() { $('#exR').onclick = exportRecap; },
    sub: () => 'Salut ' + esc((Auth.profile.name || '').split(' ')[0]) + ' — ' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
    render(v) {
      const open = D.tasks.filter(t => t.status !== 'done');
      const doing = open.filter(t => t.status === 'doing');
      const bugs = D.items.filter(i => i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté');
      const inbox = D.items.filter(i => i.status === 'nouveau').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const t0 = today(), t7 = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
      const agenda = D.events.filter(e => e.date >= t0 && e.date <= t7).sort((a, b) => (a.date + (a.start || '')).localeCompare(b.date + (b.start || '')));
      const late = open.filter(t => t.due && t.due < t0);
      const rev = sum(D.revenues.filter(r => (r.date || '').startsWith(year())), r => r.amount);
      const exp = sum(D.expenses.filter(r => (r.date || '').startsWith(year())), r => r.amount);
      const kpi = (l, val, d) => '<div class="card kpi"><div class="l">' + l + '</div><div class="v">' + val + '</div><div class="d">' + d + '</div></div>';
      const taskRow = t => '<div class="it"><div class="grow"><div style="font-weight:600;font-size:13px">' + esc(t.title) + '</div><div class="muted" style="font-size:12px">' + esc(prodName(t.productId)) + '</div></div>' + (t.due ? '<span class="mono" style="font-size:12px;' + (t.due < t0 ? 'color:var(--err)' : 'color:var(--muted)') + '">' + fdate(t.due) + '</span>' : '') + '</div>';
      v.innerHTML = '<div class="grid kpis">' +
          kpi('Projets actifs', D.products.filter(p => p.status === 'en dev' || p.status === 'publié').length, D.products.length + ' au total') +
          kpi('Tâches ouvertes', open.length, late.length ? '<span style="color:var(--err)">' + late.length + ' en retard</span>' : doing.length + ' en cours') +
          kpi('Bugs ouverts', bugs.length, bugs.filter(b => b.priority === 'haute').length + ' prioritaires') +
          (Auth.canRead('finances') ? kpi('Résultat ' + year(), money(rev - exp, false), money(rev, false) + ' de revenus') : kpi('À trier', inbox.length, 'idées et retours nouveaux')) +
        '</div>' +
        '<div class="grid cols-2" style="margin-top:16px">' +
          '<div class="card"><h3>En cours & à venir</h3><div class="list">' + ((doing.concat(open.filter(t => t.status === 'todo' && t.due).sort((a, b) => a.due.localeCompare(b.due)))).slice(0, 7).map(taskRow).join('') || '<div class="muted">Rien de prévu. Ajoute une tâche.</div>') + '</div></div>' +
          '<div class="card"><h3>Les 7 prochains jours</h3><div class="list">' + (agenda.length ? agenda.map(e => '<div class="it"><div class="mono muted" style="font-size:12px;width:78px">' + new Date(e.date + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) + '<br>' + esc(e.start || '') + '</div><div class="grow"><b style="font-size:13px">' + esc(e.title) + '</b><div class="muted" style="font-size:12px">' + esc(e.productId ? prodName(e.productId) : '') + '</div></div></div>').join('') : '<div class="muted">Agenda libre.</div>') + '</div></div>' +
        '</div>' +
        '<h3 style="margin:26px 0 12px;font-size:14px">Projets</h3><div class="grid prods">' + D.products.map(prodCard).join('') + '</div>' +
        (inbox.length ? '<div class="card" style="margin-top:16px"><h3>Boîte de réception · idées & retours à trier</h3><div class="list">' + inbox.slice(0, 6).map(i => '<div class="it"><span class="muted">' + ic(ITEM_KINDS[i.kind][1]) + '</span><div class="grow"><b style="font-size:13px">' + esc(i.title) + '</b><div class="muted" style="font-size:12px">' + esc(prodName(i.productId)) + (i.source ? ' · ' + esc(i.source) : '') + '</div></div>' + tag(i.kind === 'bug' ? 'haute' : 'nouveau', ITEM_KINDS[i.kind][0]) + '</div>').join('') + '</div></div>' : '');
      bindProdCards(v);
    }
  };

  // ---------- Projets (espaces) ----------
  function prodCard(p) {
    const ot = D.tasks.filter(t => t.productId === p.id && t.status !== 'done').length;
    const ideas = D.items.filter(i => i.productId === p.id && i.kind !== 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length;
    const bugs = D.items.filter(i => i.productId === p.id && i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length;
    return '<div class="card prod" data-p="' + esc(p.id) + '"><div class="hd">' + pico(p) + '<div style="min-width:0;flex:1"><b>' + esc(p.name) + '</b><div class="muted" style="font-size:12px">' + esc(p.kind || '') + (p.version ? ' · v' + esc(p.version) : '') + '</div></div>' + tag(p.status) + '</div>' +
      '<div class="dim" style="font-size:13px;min-height:20px">' + esc(p.pitch || '') + '</div>' +
      '<div class="stats"><span><b>' + ot + '</b> tâches</span><span><b>' + ideas + '</b> idées/retours</span><span><b>' + bugs + '</b> bugs</span></div></div>';
  }
  const bindProdCards = v => v.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { location.hash = '#/products/' + c.dataset.p; });
  const PROD_F = [
    { k: 'name', l: 'Nom', full: true }, { k: 'logo', l: 'Logo', type: 'image', full: true }, { k: 'pitch', l: 'En une phrase', full: true },
    { k: 'kind', l: 'Type', type: 'select', opts: ['logiciel', 'jeu', 'outil', 'site', 'autre'], def: 'logiciel' },
    { k: 'status', l: 'Statut', type: 'select', opts: ['idée', 'en dev', 'publié', 'en pause', 'abandonné'], def: 'idée' },
    { k: 'version', l: 'Version actuelle' }, { k: 'color', l: 'Couleur', type: 'color', def: '#10de8c' },
    { k: 'stack', l: 'Technos' }, { k: 'price', l: 'Prix licence (€)', type: 'number', step: '0.01' },
    { k: 'model', l: 'Modèle économique', full: true },
    { k: 'repo', l: 'Dépôt (URL)' }, { k: 'site', l: 'Site / page (URL)' }
  ];
  VIEWS.products = {
    title: 'Projets',
    sub: () => D.products.length + ' projets',
    actions: () => '<button class="btn" id="exR">' + ic('download') + 'Exporter le récap</button>' + (Auth.canWrite('products') ? '<button class="btn" id="imC">' + ic('upload') + 'Importer CSV</button><button class="btn primary" id="nP">' + ic('plus') + 'Nouveau projet</button>' : ''),
    bind() {
      $('#exR').onclick = exportRecap;
      const im = $('#imC'); if (im) im.onclick = () => importCSVModal();
      const np = $('#nP'); if (np) np.onclick = () => editModal({ col: 'products', title: 'Projet', fields: PROD_F, required: 'name' });
    },
    render(v, params) {
      if (params[0]) return renderSpace(v, params[0], params[1] || 'overview');
      v.innerHTML = D.products.length ? '<div class="grid prods">' + D.products.map(prodCard).join('') + '</div>' : '<div class="card empty">Aucun projet. Crée le premier !</div>';
      bindProdCards(v);
    }
  };
  const TABS = [['overview', 'Aperçu'], ['tasks', 'Tâches'], ['ideas', 'Idées & retours'], ['bugs', 'Bugs'], ['notes', 'Notes'], ['releases', 'Versions']];
  function renderSpace(v, id, tab) {
    const p = prod(id);
    if (!p) { v.innerHTML = '<div class="card empty">Projet introuvable. <a href="#/products">Retour</a></div>'; return; }
    $('#title').innerHTML = '<span style="display:inline-flex;gap:12px;align-items:center">' + pico(p, 30) + esc(p.name) + '</span>';
    $('#subtitle').innerHTML = '<a href="#/products" class="muted" style="text-decoration:none">← Projets</a> · ' + esc(p.kind || '') + ' · ' + esc(p.status);
    const W = Auth.canWrite('products');
    $('#actions').innerHTML = (W ? '<button class="btn" id="imP">' + ic('upload') + 'Importer CSV</button><button class="btn" id="editP">Modifier le projet</button>' : '');
    const imP = $('#imP'); if (imP) imP.onclick = () => importCSVModal(id);
    const ep = $('#editP'); if (ep) ep.onclick = () => editModal({ col: 'products', title: p.name, fields: PROD_F, doc: p, required: 'name' });
    const cnt = {
      tasks: D.tasks.filter(t => t.productId === id && t.status !== 'done').length,
      ideas: D.items.filter(i => i.productId === id && i.kind !== 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length,
      bugs: D.items.filter(i => i.productId === id && i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length,
      notes: D.notes.filter(n => n.productId === id).length, releases: D.releases.filter(r => r.productId === id).length
    };
    v.innerHTML = '<div class="tabs">' + TABS.map(([k, l]) => '<a href="#/products/' + esc(id) + '/' + k + '" class="' + (k === tab ? 'on' : '') + '">' + l + (cnt[k] ? '<span class="num">' + cnt[k] + '</span>' : '') + '</a>').join('') + '</div><div id="tab"></div>';
    const t = $('#tab');
    if (tab === 'tasks') return renderTaskList(t, { productId: id });
    if (tab === 'ideas') return renderItems(t, p, ['idea', 'feedback']);
    if (tab === 'bugs') return renderItems(t, p, ['bug']);
    if (tab === 'notes') return renderNotes(t, p);
    if (tab === 'releases') return renderReleases(t, p);
    // Aperçu
    const rev = sum(D.revenues.filter(r => r.productId === id), r => r.amount);
    const last = D.releases.filter(r => r.productId === id).sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0];
    const link = (u, l) => u ? '<a href="' + esc(/^https?:\/\//.test(u) ? u : 'https://' + u) + '" target="_blank" rel="noopener" style="color:var(--accent)">' + l + '</a>' : '';
    t.innerHTML = '<div class="grid cols-2"><div class="card"><h3>Fiche</h3><div class="list">' +
      [['Pitch', esc(p.pitch || '—')], ['Technos', esc(p.stack || '—')], ['Modèle', esc(p.model || '—')], ['Prix licence', p.price ? money(p.price) : '—'], ['Version', p.version ? 'v' + esc(p.version) : '—'], ['Liens', [link(p.repo, 'Dépôt'), link(p.site, 'Site')].filter(Boolean).join(' · ') || '—']]
        .map(([k, val]) => '<div class="it"><span class="muted" style="width:110px;font-size:12.5px">' + k + '</span><div class="grow">' + val + '</div></div>').join('') + '</div></div>' +
      '<div style="display:grid;gap:16px;align-content:start">' +
        '<div class="card kpi"><div class="l">À faire</div><div class="v">' + cnt.tasks + '</div><div class="d">' + cnt.ideas + ' idées/retours · ' + cnt.bugs + ' bugs ouverts</div></div>' +
        (Auth.canRead('finances') ? '<div class="card kpi"><div class="l">Revenus cumulés</div><div class="v">' + money(rev, false) + '</div><div class="d">' + D.revenues.filter(r => r.productId === id).length + ' ventes</div></div>' : '') +
        '<div class="card"><h3>Dernière version</h3>' + (last ? '<b class="mono">v' + esc(last.version) + '</b> <span class="muted">· ' + fdate(last.date) + '</span><div class="md dim" style="font-size:13px">' + md(last.notes) + '</div>' : '<div class="muted">Aucune version publiée.</div>') + '</div>' +
      '</div></div>';
  }

  // ---------- Tâches (liste simple « au feeling ») ----------
  const taskF = () => [
    { k: 'title', l: 'Titre', full: true },
    { k: 'productId', l: 'Projet', type: 'select', opts: prodOpts() },
    { k: 'status', l: 'Statut', type: 'select', opts: TASK_ST, def: 'todo' },
    { k: 'priority', l: 'Priorité', type: 'select', opts: ['basse', 'normale', 'haute'], def: 'normale' },
    { k: 'due', l: 'Pour le', type: 'date' },
    { k: 'assignee', l: 'Pour qui', type: 'select', opts: [['', '—']].concat(D.users.map(u => [u.username, u.name])), def: Auth.me.username },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  function renderTaskList(v, { productId }) {
    const W = Auth.canWrite('tasks');
    const showDone = !!ui.filter.showDone;
    const fp = productId != null ? productId : (ui.filter.taskProd || '');
    const list = D.tasks.filter(t => (!fp || t.productId === fp));
    const prio = { haute: 0, normale: 1, basse: 2 };
    const sort = a => a.sort((x, y) => (prio[x.priority] ?? 1) - (prio[y.priority] ?? 1) || (x.due || '9').localeCompare(y.due || '9'));
    const row = t => '<div class="row' + (t.status === 'done' ? ' done' : '') + '" data-t="' + esc(t.id) + '">' +
      '<button class="tick' + (t.status === 'done' ? ' on' : '') + '" data-chk title="Terminer"' + (W ? '' : ' disabled') + '>' + (t.status === 'done' ? ic('ok') : '') + '</button>' +
      '<div class="grow"><div class="ttl">' + esc(t.title) + '</div><div class="meta">' + (productId ? '' : esc(prodName(t.productId))) + (t.due ? (productId ? '' : ' · ') + '<span class="mono" style="' + (t.status !== 'done' && t.due < today() ? 'color:var(--err)' : '') + '">' + fdate(t.due) + '</span>' : '') + '</div></div>' +
      (t.priority === 'haute' ? tag('haute') : '') +
      (W && t.status !== 'done' ? '<button class="btn sm ghost" data-go title="Passer en cours / à faire">' + (t.status === 'doing' ? 'Mettre en pause' : 'Commencer') + '</button>' : '') + '</div>';
    const groups = [['doing', 'En cours'], ['todo', 'À faire']].concat(showDone ? [['done', 'Fait']] : []);
    v.innerHTML = (W ? '<div class="quick"><input id="qt" placeholder="Nouvelle tâche… (Entrée pour ajouter)">' + (productId ? '' : '<select id="qp">' + prodOpts().map(([k, l]) => '<option value="' + esc(k) + '"' + (k === fp ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>') + '<button class="btn primary" id="qa">' + ic('plus') + '</button></div>' : '') +
      '<div class="toolbar">' + (productId ? '' : '<select id="fp"><option value="">Tous les projets</option>' + D.products.map(p => '<option value="' + esc(p.id) + '"' + (fp === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select>') +
      '<label class="dim" style="display:flex;gap:6px;align-items:center;font-size:13px;cursor:pointer"><input type="checkbox" id="sd" style="width:auto"' + (showDone ? ' checked' : '') + '> Afficher les tâches faites (' + list.filter(t => t.status === 'done').length + ')</label></div>' +
      groups.map(([k, l]) => { const g = sort(list.filter(t => t.status === k)); return '<div class="group-h">' + l + ' <span class="num">' + g.length + '</span></div><div class="table-wrap">' + (g.map(row).join('') || '<div class="row muted" style="cursor:default">—</div>') + '</div>'; }).join('');
    const rerender = () => renderTaskList(v, { productId });
    const add = async () => {
      const inp = v.querySelector('#qt'); const title = inp.value.trim(); if (!title) return;
      await safe(() => Store.save('tasks', { title, productId: productId || (v.querySelector('#qp') || {}).value || '', status: 'todo', priority: 'normale', assignee: Auth.me.username }));
      ui.filter.taskProd = productId ? ui.filter.taskProd : ((v.querySelector('#qp') || {}).value || '');
      setTimeout(() => { const q = document.querySelector('#qt'); if (q) q.focus(); }, 30);
    };
    if (W) { v.querySelector('#qa').onclick = add; v.querySelector('#qt').onkeydown = e => { if (e.key === 'Enter') add(); }; }
    const fps = v.querySelector('#fp'); if (fps) fps.onchange = e => { ui.filter.taskProd = e.target.value; rerender(); };
    v.querySelector('#sd').onchange = e => { ui.filter.showDone = e.target.checked; rerender(); };
    v.querySelectorAll('[data-t]').forEach(r => {
      const t = byId(D.tasks, r.dataset.t);
      r.onclick = e => {
        if (e.target.closest('[data-chk]')) { if (W) safe(() => Store.save('tasks', Object.assign({}, t, { status: t.status === 'done' ? 'todo' : 'done', doneAt: Date.now() }))); return; }
        if (e.target.closest('[data-go]')) { safe(() => Store.save('tasks', Object.assign({}, t, { status: t.status === 'doing' ? 'todo' : 'doing' }))); return; }
        editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title', section: 'tasks' });
      };
    });
  }
  VIEWS.tasks = {
    title: 'Tâches', sub: () => D.tasks.filter(t => t.status !== 'done').length + ' ouvertes · ' + D.tasks.filter(t => t.status === 'doing').length + ' en cours',
    render(v) { renderTaskList(v, {}); }
  };

  // ---------- Idées, retours, bugs ----------
  function renderItems(v, p, kinds) {
    const W = Auth.canWrite('products');
    const isBug = kinds[0] === 'bug';
    const sf = ui.filter['it' + kinds[0]] || 'ouverts';
    const all = D.items.filter(i => i.productId === p.id && kinds.includes(i.kind));
    const list = all.filter(i => sf === 'tous' || (sf === 'ouverts' ? i.status !== 'fait' && i.status !== 'rejeté' : i.status === sf))
      .sort((a, b) => ({ haute: 0, normale: 1, basse: 2 }[a.priority] ?? 1) - ({ haute: 0, normale: 1, basse: 2 }[b.priority] ?? 1) || (b.createdAt || 0) - (a.createdAt || 0));
    v.innerHTML = (W ? '<div class="quick"><input id="qi" placeholder="' + (isBug ? 'Décris le bug…' : 'Note une idée ou un retour…') + '">' + (isBug ? '' : '<select id="qk"><option value="idea">Idée</option><option value="feedback">Retour</option></select>') + '<button class="btn primary" id="qa">' + ic('plus') + '</button></div>' : '') +
      '<div class="toolbar"><select id="sf">' + ['ouverts', 'tous'].concat(ITEM_STATUS).map(s => '<option' + (s === sf ? ' selected' : '') + '>' + s + '</option>').join('') + '</select><span class="muted" style="font-size:12.5px">' + list.length + ' / ' + all.length + '</span></div>' +
      '<div class="table-wrap">' + (list.map(i => '<div class="row" data-i="' + esc(i.id) + '"><span class="muted">' + ic(ITEM_KINDS[i.kind][1]) + '</span><div class="grow"><div class="ttl">' + esc(i.title) + '</div><div class="meta">' + ITEM_KINDS[i.kind][0] + (i.source ? ' · ' + esc(i.source) : '') + (i.body ? ' · ' + esc(i.body.slice(0, 80)) : '') + '</div></div>' + (i.priority === 'haute' ? tag('haute') : '') + tag(i.status) + '</div>').join('') || '<div class="empty">' + (isBug ? 'Aucun bug. 🎉' : 'Rien pour l\'instant.') + '</div>') + '</div>';
    const fields = [
      { k: 'title', l: 'Titre', full: true },
      { k: 'kind', l: 'Type', type: 'select', opts: Object.entries(ITEM_KINDS).map(([k, x]) => [k, x[0]]), def: kinds[0] },
      { k: 'status', l: 'Statut', type: 'select', opts: ITEM_STATUS, def: 'nouveau' },
      { k: 'priority', l: 'Priorité', type: 'select', opts: ['basse', 'normale', 'haute'], def: 'normale' },
      { k: 'source', l: 'Source (qui / où)' },
      { k: 'body', l: 'Détails', type: 'textarea', full: true }
    ];
    const add = async () => {
      const inp = v.querySelector('#qi'); const title = inp.value.trim(); if (!title) return;
      await safe(() => Store.save('items', { productId: p.id, title, kind: isBug ? 'bug' : v.querySelector('#qk').value, status: 'nouveau', priority: isBug ? 'haute' : 'normale' }), 'Ajouté');
    };
    if (W) { v.querySelector('#qa').onclick = add; v.querySelector('#qi').onkeydown = e => { if (e.key === 'Enter') add(); }; }
    v.querySelector('#sf').onchange = e => { ui.filter['it' + kinds[0]] = e.target.value; renderItems(v, p, kinds); };
    v.querySelectorAll('[data-i]').forEach(r => r.onclick = () => {
      const it = byId(D.items, r.dataset.i);
      editModal({ col: 'items', title: it.title, fields, doc: it, required: 'title', section: 'products',
        extra: Auth.canWrite('tasks') ? [{ label: 'Créer une tâche', run: async (o, close) => { await safe(() => Store.save('tasks', { title: o.title, productId: p.id, status: 'todo', priority: o.priority, notes: o.body, assignee: Auth.me.username })); await safe(() => Store.save('items', Object.assign({}, it, o, { status: 'retenu' })), 'Tâche créée'); close(); } }] : [] });
    });
  }

  // ---------- Notes / wiki ----------
  function renderNotes(v, p) {
    const W = Auth.canWrite('products');
    const list = D.notes.filter(n => n.productId === p.id).sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    let sel = byId(list, ui.note[p.id]) || list[0];
    const editing = ui.note.edit && sel && ui.note.edit === sel.id;
    v.innerHTML = '<div class="notes"><div class="card nl" style="padding:8px">' + list.map(n => '<a data-n="' + esc(n.id) + '" class="' + (sel && n.id === sel.id ? 'on' : '') + '">' + esc(n.title || 'Sans titre') + '</a>').join('') +
      (W ? '<button class="btn sm ghost" id="nn" style="margin-top:6px;width:100%">' + ic('plus') + 'Nouvelle note</button>' : '') + (!list.length && !W ? '<div class="muted" style="padding:8px">Aucune note</div>' : '') + '</div>' +
      '<div class="card">' + (!sel ? '<div class="empty">Pas encore de notes. Specs, idées en vrac, docs techniques… tout va ici.</div>' :
        editing ? '<input id="nt" value="' + esc(sel.title) + '" style="font-weight:700;font-size:16px;margin-bottom:10px"><textarea id="nc" placeholder="Markdown : # titre, **gras**, - liste, `code`, [lien](https://…)">' + esc(sel.content || '') + '</textarea><div style="display:flex;gap:8px;margin-top:10px"><button class="btn danger ghost" id="nd">' + ic('trash') + 'Supprimer</button><span style="flex:1"></span><button class="btn" id="nx">Annuler</button><button class="btn primary" id="ns">Enregistrer</button></div>'
        : '<div style="display:flex;align-items:center;gap:8px"><h2 style="margin:0;font-size:18px;flex:1">' + esc(sel.title) + '</h2>' + (W ? '<button class="btn sm" id="ne">Modifier</button>' : '') + '</div><div class="muted" style="font-size:12px;margin-top:2px">Modifié ' + (sel.updatedAt ? new Date(sel.updatedAt).toLocaleDateString('fr-FR') : '') + (sel.updatedBy ? ' par ' + esc(userName(sel.updatedBy)) : '') + '</div><div class="md" style="margin-top:10px">' + (md(sel.content) || '<span class="muted">Note vide.</span>') + '</div>') +
      '</div></div>';
    const re = () => renderNotes(v, p);
    v.querySelectorAll('[data-n]').forEach(a => a.onclick = () => { ui.note[p.id] = a.dataset.n; ui.note.edit = null; re(); });
    const nn = v.querySelector('#nn'); if (nn) nn.onclick = async () => { const n = await Store.save('notes', { productId: p.id, title: 'Nouvelle note', content: '' }); ui.note[p.id] = n.id; ui.note.edit = n.id; re(); };
    const ne = v.querySelector('#ne'); if (ne) ne.onclick = () => { ui.note.edit = sel.id; re(); };
    const nx = v.querySelector('#nx'); if (nx) nx.onclick = () => { ui.note.edit = null; re(); };
    const ns = v.querySelector('#ns'); if (ns) ns.onclick = async () => { ui.note.edit = null; await safe(() => Store.save('notes', Object.assign({}, sel, { title: v.querySelector('#nt').value.trim() || 'Sans titre', content: v.querySelector('#nc').value })), 'Note enregistrée'); re(); };
    const nd = v.querySelector('#nd'); if (nd) nd.onclick = async () => { if (await confirmBox('Supprimer la note « ' + sel.title + ' » ?', 'Supprimer')) { ui.note.edit = null; await safe(() => Store.remove('notes', sel.id)); } };
  }
  const isEditingNote = () => !!document.querySelector('#nc');

  // ---------- Versions (changelog) ----------
  function renderReleases(v, p) {
    const W = Auth.canWrite('products');
    const list = D.releases.filter(r => r.productId === p.id).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const fields = [{ k: 'version', l: 'Version (ex. 1.3.0)' }, { k: 'date', l: 'Date', type: 'date', def: today() }, { k: 'notes', l: 'Notes de version (markdown)', type: 'textarea', full: true }];
    const pub = r => discordPublish({ title: p.name + ' v' + r.version, content: r.notes, color: p.color, url: p.site });
    v.innerHTML = (W ? '<div class="toolbar"><button class="btn primary" id="nr">' + ic('plus') + 'Nouvelle version</button></div>' : '') +
      (list.map(r => '<div class="card" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><b class="mono" style="font-size:16px">v' + esc(r.version) + '</b><span class="muted">' + fdate(r.date) + '</span><span style="flex:1"></span>' +
        '<button class="btn sm" data-pub="' + esc(r.id) + '">' + ic('send') + 'Discord</button>' + (W ? '<button class="btn sm ghost" data-ed="' + esc(r.id) + '">Modifier</button>' : '') + '</div><div class="md dim" style="font-size:13.5px;margin-top:6px">' + md(r.notes) + '</div></div>').join('') || '<div class="card empty">Aucune version. Note ici chaque release : ça fait ton changelog.</div>');
    const nr = v.querySelector('#nr'); if (nr) nr.onclick = () => editModal({ col: 'releases', title: 'Version', fields, doc: { productId: p.id }, required: 'version', section: 'products',
      after: o => { if (o.version && (!p.version || o.version.localeCompare(p.version, undefined, { numeric: true }) > 0)) Store.save('products', Object.assign({}, p, { version: o.version, status: p.status === 'idée' || p.status === 'en dev' ? 'publié' : p.status })); } });
    v.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { const r = byId(D.releases, b.dataset.ed); editModal({ col: 'releases', title: 'v' + r.version, fields, doc: r, required: 'version', section: 'products' }); });
    v.querySelectorAll('[data-pub]').forEach(b => b.onclick = () => pub(byId(D.releases, b.dataset.pub)));
  }

  // ---------- Planning (semaine) ----------
  const evF = () => [
    { k: 'title', l: 'Titre', full: true }, { k: 'date', l: 'Jour', type: 'date', def: today() },
    { k: 'productId', l: 'Projet', type: 'select', opts: prodOpts() },
    { k: 'start', l: 'Début', type: 'time' }, { k: 'end', l: 'Fin', type: 'time' },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  function weekDays(offset) {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
    return Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() + i); return x.toISOString().slice(0, 10); });
  }
  VIEWS.planning = {
    title: 'Planning',
    sub: () => { const w = weekDays(ui.week); return 'Semaine du ' + fdate(w[0]) + ' au ' + fdate(w[6]); },
    action: () => editModal({ col: 'events', title: 'Créneau', fields: evF(), required: 'title' }), actionLabel: 'Nouveau créneau',
    extraActions: () => '<button class="btn" id="wp">←</button><button class="btn" id="wt">Aujourd\'hui</button><button class="btn" id="wn">→</button>' + (Auth.canRead('planning') ? '<button class="btn" id="wd">' + ic('send') + 'Discord</button>' : ''),
    bind() {
      $('#wp').onclick = () => { ui.week--; draw(); }; $('#wn').onclick = () => { ui.week++; draw(); }; $('#wt').onclick = () => { ui.week = 0; draw(); };
      const wd = $('#wd'); if (wd) wd.onclick = () => {
        const days = weekDays(ui.week);
        const txt = days.map(d => { const ev = D.events.filter(e => e.date === d).sort((a, b) => (a.start || '').localeCompare(b.start || '')); return ev.length ? '**' + new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' }) + '**\n' + ev.map(e => '• ' + (e.start ? e.start + (e.end ? '–' + e.end : '') + ' ' : '') + e.title + (e.productId ? ' (' + prodName(e.productId) + ')' : '')).join('\n') : ''; }).filter(Boolean).join('\n\n');
        discordPublish({ title: 'Planning — semaine du ' + fdate(days[0]), content: txt || 'Rien de prévu cette semaine.' });
      };
    },
    render(v) {
      const days = weekDays(ui.week), t0 = today();
      v.innerHTML = '<div class="week">' + days.map(d => {
        const ev = D.events.filter(e => e.date === d).sort((a, b) => (a.start || '').localeCompare(b.start || ''));
        const ts = D.tasks.filter(t => t.due === d && t.status !== 'done');
        const dt = new Date(d + 'T12:00');
        return '<div class="day' + (d === t0 ? ' today' : '') + '" data-d="' + d + '"><div class="dh"><span>' + dt.toLocaleDateString('fr-FR', { weekday: 'short' }) + '</span><b>' + dt.getDate() + '</b></div>' +
          ev.map(e => '<div class="ev" data-e="' + esc(e.id) + '" style="--pc:' + esc(prodColor(e.productId)) + '"><div class="h">' + esc(e.start || '') + (e.end ? '–' + esc(e.end) : '') + '</div>' + esc(e.title) + '</div>').join('') +
          ts.map(t => '<div class="ev task" data-tk="' + esc(t.id) + '" style="--pc:' + esc(prodColor(t.productId)) + '"><div class="h">tâche</div>' + esc(t.title) + '</div>').join('') + '</div>';
      }).join('') + '</div><p class="muted" style="font-size:12px;margin-top:12px">Clique sur un jour pour ajouter un créneau. Les tâches qui ont une date apparaissent en pointillés.</p>';
      v.querySelectorAll('.day').forEach(dEl => dEl.onclick = e => {
        const ev = e.target.closest('[data-e]'), tk = e.target.closest('[data-tk]');
        if (ev) { const x = byId(D.events, ev.dataset.e); return editModal({ col: 'events', title: x.title, fields: evF(), doc: x, required: 'title' }); }
        if (tk) { const x = byId(D.tasks, tk.dataset.tk); return editModal({ col: 'tasks', title: x.title, fields: taskF(), doc: x, required: 'title', section: 'tasks' }); }
        if (Auth.canWrite('planning')) editModal({ col: 'events', title: 'Créneau', fields: evF(), doc: { date: dEl.dataset.d }, required: 'title' });
      });
    }
  };

  // ---------- Finances (revenus + dépenses) ----------
  const EXP_CATS = ['Logiciels', 'Hébergement', 'Matériel', 'Assets / licences', 'Marketing', 'Formation', 'Impôts & taxes', 'Autre'];
  const revF = () => [
    { k: 'label', l: 'Libellé', full: true, def: 'Licence entreprise' }, { k: 'amount', l: 'Montant (€)', type: 'number', step: '0.01' },
    { k: 'date', l: 'Date', type: 'date', def: today() }, { k: 'productId', l: 'Projet', type: 'select', opts: prodOpts() },
    { k: 'customer', l: 'Client' }, { k: 'notes', l: 'Notes (n° de licence…)', type: 'textarea', full: true }
  ];
  const expF = () => [
    { k: 'label', l: 'Libellé', full: true }, { k: 'amount', l: 'Montant (€)', type: 'number', step: '0.01' },
    { k: 'date', l: 'Date', type: 'date', def: today() }, { k: 'category', l: 'Catégorie', type: 'select', opts: EXP_CATS, def: 'Autre' },
    { k: 'productId', l: 'Projet', type: 'select', opts: prodOpts() }, { k: 'supplier', l: 'Fournisseur' },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  VIEWS.finances = {
    title: 'Finances', sub: () => 'Revenus et dépenses ' + year(),
    actions: () => Auth.canWrite('finances') ? '<button class="btn" id="csv">' + ic('download') + 'CSV</button><button class="btn" id="ne">' + ic('plus') + 'Dépense</button><button class="btn primary" id="nv">' + ic('plus') + 'Revenu</button>' : '<button class="btn" id="csv">' + ic('download') + 'CSV</button>',
    bind() {
      const nv = $('#nv'); if (nv) nv.onclick = () => editModal({ col: 'revenues', title: 'Revenu', fields: revF(), required: 'label' });
      const ne = $('#ne'); if (ne) ne.onclick = () => editModal({ col: 'expenses', title: 'Dépense', fields: expF(), required: 'label' });
      $('#csv').onclick = () => {
        const rows = [['Type', 'Date', 'Libellé', 'Projet', 'Client / fournisseur', 'Catégorie', 'Montant']]
          .concat(D.revenues.map(r => ['Revenu', r.date, r.label, prodName(r.productId), r.customer, '', r.amount]))
          .concat(D.expenses.map(e => ['Dépense', e.date, e.label, prodName(e.productId), e.supplier, e.category, -e.amount]));
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"').join(';')).join('\n')], { type: 'text/csv' })); a.download = 'finances-vinx.csv'; a.click();
      };
    },
    render(v) {
      const y = year();
      const R = D.revenues.filter(r => (r.date || '').startsWith(y)), E = D.expenses.filter(r => (r.date || '').startsWith(y));
      const rv = sum(R, r => r.amount), ex = sum(E, r => r.amount);
      const months = []; const now = new Date();
      for (let k = 11; k >= 0; k--) { const d = new Date(now.getFullYear(), now.getMonth() - k, 1); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); months.push({ key, label: d.toLocaleDateString('fr-FR', { month: 'short' }), rev: sum(D.revenues.filter(r => (r.date || '').startsWith(key)), r => r.amount), exp: sum(D.expenses.filter(r => (r.date || '').startsWith(key)), r => r.amount) }); }
      const max = Math.max(1, ...months.map(m => Math.max(m.rev, m.exp)));
      const byP = {}; R.forEach(r => byP[r.productId || ''] = (byP[r.productId || ''] || 0) + (+r.amount || 0));
      const kpi = (l, val, d) => '<div class="card kpi"><div class="l">' + l + '</div><div class="v">' + val + '</div><div class="d">' + d + '</div></div>';
      v.innerHTML = '<div class="grid kpis">' + kpi('Revenus ' + y, money(rv, false), R.length + ' entrées') + kpi('Dépenses ' + y, money(ex, false), E.length + ' entrées') + kpi('Résultat ' + y, '<span style="color:' + (rv - ex >= 0 ? 'var(--ok)' : 'var(--err)') + '">' + money(rv - ex, false) + '</span>', 'revenus − dépenses') + '</div>' +
        '<div class="grid cols-2" style="margin-top:16px"><div class="card"><div style="display:flex;justify-content:space-between"><h3>12 derniers mois</h3><div class="legend"><span><i style="background:var(--accent)"></i>Revenus</span><span><i style="background:var(--border-2)"></i>Dépenses</span></div></div><div class="chart">' +
        months.map(m => '<div class="c" title="' + esc(m.label) + ' — ' + money(m.rev, false) + ' / ' + money(m.exp, false) + '"><div class="bars"><i style="height:' + (m.rev / max * 100) + '%"></i><i class="exp" style="height:' + (m.exp / max * 100) + '%"></i></div><span>' + esc(m.label) + '</span></div>').join('') + '</div></div>' +
        '<div class="card"><h3>Revenus par projet (' + y + ')</h3><div class="list">' + (Object.entries(byP).sort((a, b) => b[1] - a[1]).map(([k, n]) => '<div class="it"><div class="grow">' + esc(k ? prodName(k) : 'Général') + '<div class="bar" style="margin-top:5px"><i style="width:' + (n / (rv || 1) * 100) + '%"></i></div></div><span class="num">' + money(n, false) + '</span></div>').join('') || '<div class="muted">Pas encore de revenus cette année.</div>') + '</div></div></div>' +
        '<div class="group-h" style="margin-top:22px">Toutes les opérations</div><div id="ops"></div>';
      const ops = D.revenues.map(r => Object.assign({ _t: 'rev' }, r)).concat(D.expenses.map(e => Object.assign({ _t: 'exp' }, e)));
      tableView($('#ops'), {
        key: 'fin', rows: ops.sort((a, b) => (b.date || '').localeCompare(a.date || '')),
        searchFn: r => [r.label, r.customer, r.supplier, r.category, prodName(r.productId)].join(' '), filterOpts: ['Revenus', 'Dépenses'], filterFn: r => r._t === 'rev' ? 'Revenus' : 'Dépenses',
        onRow: r => { const doc = Object.assign({}, r); delete doc._t; editModal(r._t === 'rev' ? { col: 'revenues', title: r.label, fields: revF(), doc, required: 'label' } : { col: 'expenses', title: r.label, fields: expF(), doc, required: 'label' }); },
        cols: [
          { h: 'Date', v: r => '<span class="num">' + fdate(r.date) + '</span>' },
          { h: 'Libellé', v: r => '<b>' + esc(r.label) + '</b><div class="muted" style="font-size:12px">' + esc(r._t === 'rev' ? (r.customer || '') : [r.category, r.supplier].filter(Boolean).join(' · ')) + '</div>' },
          { h: 'Projet', v: r => esc(r.productId ? prodName(r.productId) : '—') },
          { h: 'Montant', r: 1, v: r => '<span class="num" style="color:' + (r._t === 'rev' ? 'var(--ok)' : 'var(--text)') + '">' + (r._t === 'rev' ? '+' : '−') + money(r.amount) + '</span>' }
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

  // ---------- Réglages : Discord (admin) ----------
  VIEWS.settings = {
    title: 'Réglages', sub: () => 'Intégrations', adminOnly: true,
    render(v) {
      const cfg = discordCfg(); const hooks = Object.assign({}, cfg.webhooks || {});
      v.innerHTML = '<div class="card" style="max-width:760px"><h3>Discord</h3><p class="muted" style="margin-top:-4px;font-size:13px">Comme dans Archi : un webhook par salon. Discord → Paramètres du salon → Intégrations → Webhooks → Copier l\'URL. Sert à publier les notes de version et le planning de la semaine.</p>' +
        '<div id="hk" style="display:grid;gap:8px"></div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="ah">' + ic('plus') + 'Ajouter un salon</button><span style="flex:1"></span><button class="btn" id="th">Tester</button><button class="btn primary" id="sh">Enregistrer</button></div></div>';
      const drawH = () => { $('#hk').innerHTML = Object.keys(hooks).map((k, i) => '<div style="display:grid;grid-template-columns:180px 1fr auto;gap:8px" data-h="' + i + '"><input data-k value="' + esc(k) + '" placeholder="Nom du salon"><input data-u value="' + esc(hooks[k]) + '" placeholder="https://discord.com/api/webhooks/…"><button class="icon-btn" data-rm>' + ic('x') + '</button></div>').join('') || '<div class="muted">Aucun salon.</div>'; bindH(); };
      const readH = () => { const o = {}; v.querySelectorAll('[data-h]').forEach(r => { const k = r.querySelector('[data-k]').value.trim(), u = r.querySelector('[data-u]').value.trim(); if (k) o[k] = u; }); return o; };
      const bindH = () => v.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const o = readH(); delete o[Object.keys(o)[+b.closest('[data-h]').dataset.h]]; Object.keys(hooks).forEach(k => delete hooks[k]); Object.assign(hooks, o); drawH(); });
      drawH();
      $('#ah').onclick = () => { const o = readH(); o['salon-' + (Object.keys(o).length + 1)] = ''; Object.keys(hooks).forEach(k => delete hooks[k]); Object.assign(hooks, o); drawH(); };
      $('#sh').onclick = () => { const o = readH(); if (Object.values(o).some(u => u && !/^https:\/\/(\w+\.)?discord(app)?\.com\/api\/webhooks\//.test(u))) { toast('URL de webhook Discord invalide', true); return; } safe(() => Store.save('settings', { id: 'discord', webhooks: o }), 'Réglages enregistrés'); };
      $('#th').onclick = async () => { const o = readH(); const k = Object.keys(o).find(x => o[x]); if (!k) return toast('Aucun webhook', true); safe(() => discordSend(o[k], { username: CFG.company.name, content: 'Test de connexion depuis ' + CFG.company.name + ' ✔' }), 'Message de test envoyé'); };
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
    if (Auth.isAdmin()) items.push({ sep: 'Administration' }, { key: 'admin', label: 'Comptes', icon: 'shield' }, { key: 'settings', label: 'Réglages', icon: 'gear' });
    return items;
  }
  function renderShell() {
    const p = Auth.profile;
    $('#brandName').innerHTML = esc(CFG.company.name) + '<span class="vx-ver" title="Version de VinX Labs">v' + esc(window.VX_VERSION || '') + '</span><small>Studio</small>';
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
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    let key = parts[0];
    const items = navItems().filter(i => i.key);
    if (!key || !VIEWS[key] || (VIEWS[key].adminOnly ? !Auth.isAdmin() : !Auth.canRead(key))) key = items.length ? items[0].key : null;
    $('#side').classList.remove('open');
    const v = $('#view');
    if (!key) { $('#title').textContent = 'Aucun accès'; $('#subtitle').textContent = ''; $('#actions').innerHTML = ''; v.innerHTML = '<div class="card empty">Ton compte n\'a encore accès à aucun module. Demande l\'accès à un administrateur.</div>'; return; }
    current = { section: key, view: VIEWS[key], params: key === parts[0] ? parts.slice(1) : [] };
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
    view.render(v, current.params || []);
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
    const schedule = () => { cancelAnimationFrame(redraw); redraw = requestAnimationFrame(() => { if (!document.querySelector('.modal') && !isEditingNote()) draw(); else pending = true; }); };
    let pending = false;
    new MutationObserver(() => { if (pending && !document.querySelector('.modal')) { pending = false; draw(); } }).observe(document.body, { childList: true });
    COLS.forEach(col => Store.subscribe(col, list => { D[col] = list; schedule(); }));
    Accounts.subscribe(list => { D.users = list; schedule(); });
    window.addEventListener('hashchange', route);
    route();
  });
})();
