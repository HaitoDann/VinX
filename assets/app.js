/* ============================================================
   VinX Labs — Application (routeur + modules)
   ============================================================ */
(function () {
  'use strict';
  const { Auth, Accounts, Store, MODULES, PRESETS, CFG } = VX;
  const $ = s => document.querySelector(s);

  // ---------------- Icônes (SVG ligne) ----------------
  const P = {
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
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
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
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
  const ui = { q: {}, filter: {}, week: 0, note: {}, taskView: localStorage.getItem('vx-taskview') || 'list', planMode: localStorage.getItem('vx-planmode') || 'week' };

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
  //   projet | tache | idee | retour | bug | note | version | creneau | reprise
  const CSV_COLS = ['type', 'titre', 'statut', 'priorite', 'date', 'details', 'source', 'version', 'debut'];
  const CSV_TEMPLATE = [
    'type;titre;statut;priorite;date;details;source;version;debut',
    'projet;Mon projet;en dev;;;Pitch en une phrase;Tauri, Rust;1.0.0;',
    'tache;Écrire la page de vente;à faire;haute;2027-01-15;Texte + captures;;;2027-01-08',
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
      body: '<p class="dim" style="margin-top:0;font-size:13px">Une ligne par élément, colonne <b>type</b> : <span class="mono">projet, tache, idee, retour, bug, note, version, creneau, reprise</span>. Colonnes : <span class="mono">' + CSV_COLS.join(' ; ') + '</span>. <span class="mono">date</span> = échéance, <span class="mono">debut</span> = début (facultatif, pour le Gantt). Dates en <span class="mono">AAAA-MM-JJ</span> ou <span class="mono">JJ/MM/AAAA</span>. <span class="mono">reprise</span> : titre = prochaine action, details = où j\'en suis, source = ce qui bloque. Si un projet du même nom existe, les éléments y sont ajoutés.</p>' +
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
              if (t === 'tache' || t === 'tâche' || t === 'task') await Store.save('tasks', { title: r.titre, productId: pid, status: mapTask(r.statut), priority: mapPrio(r.priorite), due: mapDate(r.date), start: mapDate(r.debut), notes: r.details, assignee: Auth.me.username });
              else if (t === 'idee' || t === 'retour' || t === 'bug') await Store.save('items', { productId: pid, kind: t === 'idee' ? 'idea' : t === 'retour' ? 'feedback' : 'bug', title: r.titre, status: mapItemSt(r.statut), priority: mapPrio(r.priorite), body: r.details, source: r.source });
              else if (t === 'note') await Store.save('notes', { productId: pid, title: r.titre, content: r.details });
              else if (t === 'version') await Store.save('releases', { productId: pid, version: r.titre || r.version, date: mapDate(r.date), notes: r.details });
              else if (t === 'reprise') { const cur = byId(D.products, pid) || p; await Store.save('products', Object.assign({}, cur, { resume: { next: r.titre, where: r.details, at: Date.now() }, blocker: r.source || '', lastSession: Date.now() })); }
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
        L.push('- [' + (s === 'done' ? 'x' : ' ') + '] ' + t.title + ' — ' + tl[s] + ', priorité ' + (t.priority || 'normale') + (t.start ? ', début ' + t.start : '') + (t.due ? ', pour le ' + t.due + (s !== 'done' && t.due < t0 ? ' **(EN RETARD)**' : '') : '') + (t.notes ? ' — ' + t.notes.replace(/\n/g, ' ') : ''))));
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
    sub: () => 'Salut ' + esc((Auth.profile.name || '').split(' ')[0]) + ' — ' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
    actions: () => '<button class="btn" id="exR" title="Fichier Markdown à donner à Claude">' + ic('download') + 'Exporter le récap</button>',
    bind() { $('#exR').onclick = exportRecap; },
    render(v) {
      const t0 = today(), W = Auth.canWrite('tasks'), now = nowLocal();
      const mine = t => !t.assignee || t.assignee === Auth.me.username;
      const open = D.tasks.filter(t => t.status !== 'done');
      const prio = { haute: 0, normale: 1, basse: 2 };
      const byP = (a, b) => (a.status === 'doing' ? -1 : 0) - (b.status === 'doing' ? -1 : 0) || (prio[a.priority] ?? 1) - (prio[b.priority] ?? 1);
      const fp = focusPid(), inF = t => !fp || !t.productId || t.productId === fp;
      const late = open.filter(t => t.due && t.due < t0 && !isSleeping(t.productId) && inF(t)).sort(byP);
      const todayT = open.filter(t => !late.includes(t) && inF(t) && (t.status === 'doing' || t.due === t0)).sort(byP);
      const fProd = fp && prod(fp);
      const fTasks = fProd ? open.filter(t => t.productId === fp && !late.includes(t) && !todayT.includes(t)).sort((a, b) => (a.due || '9').localeCompare(b.due || '9') || byP(a, b)) : [];
      ghRefresh();
      const doneToday = D.tasks.filter(t => t.status === 'done' && t.doneAt && new Date(t.doneAt).toDateString() === new Date().toDateString());
      const evOf = d => D.events.filter(e => e.date === d).sort((a, b) => (a.start || '').localeCompare(b.start || ''));
      const evRow = e => '<div class="ev-row" data-e="' + esc(e.id) + '"><span class="ev-time">' + esc(e.start || 'journée') + (e.end ? '<small>' + esc(e.end) + '</small>' : '') + '</span><div class="grow"><b>' + esc(e.title) + '</b>' + (e.productId ? '<div class="meta">' + esc(prodName(e.productId)) + '</div>' : '') + '</div>' + (e.remind ? '<span class="due">' + ic('bell') + esc(e.remind.slice(11)) + '</span>' : '') + '</div>';
      const opts = { W };
      const total = late.length + todayT.length + doneToday.length, pct = total ? Math.round(doneToday.length / total * 100) : 0;
      // semaine
      const days = [1, 2, 3, 4, 5, 6].map(isoIn);
      const week = days.map(d => [d, open.filter(t => t.due === d && t.status !== 'doing' && inF(t)).sort(byP), evOf(d)]);
      const weekN = week.reduce((n, w) => n + w[1].length + w[2].length, 0);
      const dayName = d => d === isoIn(1) ? 'Demain' : new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' });
      // rappels
      const rem = allReminders().filter(r => r.mine);
      const fired = rem.filter(r => r.at <= now), next = rem.filter(r => r.at > now).slice(0, 6);
      const remRow = (r, due) => '<div class="rem' + (due ? ' due-now' : '') + '" data-r="' + esc(r.col + ':' + r.id) + '"><span class="rem-ic">' + ic('bell') + '</span><div class="grow"><b>' + esc(r.title) + '</b><div class="meta">' + esc(fmtRemind(r.at)) + (r.sub ? ' · ' + esc(r.sub) : '') + '</div></div>' +
        (due ? '<button class="btn sm" data-sn="10">+10 min</button><button class="btn sm" data-sn="60">+1 h</button><button class="btn sm" data-sn="tm">Demain</button>' + (r.col === 'tasks' ? '<button class="btn sm primary" data-rd>' + ic('ok') + 'Fait</button>' : '<button class="btn sm primary" data-rx>OK</button>') : '<button class="icon-btn hover-only" data-rx title="Supprimer le rappel">' + ic('x') + '</button>') + '</div>';
      const bugs = D.items.filter(i => i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté');
      const inbox = D.items.filter(i => i.status === 'nouveau').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const notif = 'Notification' in window ? Notification.permission : 'unsupported';
      const focusBlock = fProd
        ? '<div class="card focus-card" style="--pc:' + esc(fProd.color || '#10de8c') + '"><div class="fc-hd">' + pico(fProd, 40) + '<div class="grow"><div class="muted" style="font-size:12px;text-transform:uppercase;letter-spacing:.06em">Focus du jour</div><h2 style="margin:0">' + esc(fProd.name) + '</h2></div>' +
            '<button class="btn" id="fcClaude" title="Copier le contexte pour Claude Code">' + ic('chat') + 'Contexte Claude</button><button class="btn" id="fcBlk">' + (fProd.blocker ? 'Débloquer' : 'Bloqué ?') + '</button><button class="btn primary" id="fcStop">Je m\'arrête</button><button class="icon-btn" id="fcOff" title="Quitter le focus">' + ic('x') + '</button></div>' +
            '<div class="grid cols-2" style="gap:16px;margin-top:14px"><div>' + resumeHTML(fProd) + '</div><div>' + finishHTML(fProd) + '</div></div>' +
            (fTasks.length ? '<div class="group-h" style="margin-top:14px">Les autres tâches du projet <span class="num">' + fTasks.length + '</span></div><div class="list-card">' + fTasks.slice(0, 8).map(t => taskRowHTML(t, { W, productId: fp })).join('') + '</div>' : '') +
            captureHTML(fp) + '</div>'
        : '<div class="card pick-card"><div class="sec-h"><h3>' + ic('sun') + 'Sur quoi tu te concentres aujourd\'hui ?</h3><span class="muted">un projet, une journée</span></div>' + rotationHTML(true) + '</div>';
      v.innerHTML = focusBlock +
        '<div class="hero card">' +
          '<div class="ring" style="--p:' + pct + '"><b>' + doneToday.length + '/' + total + '</b><span>du jour</span></div>' +
          '<div class="grow"><h2>' + (total === 0 ? 'Journée libre ✨' : pct === 100 ? 'Tout est fait, bravo 🎉' : late.length ? late.length + ' en retard, ' + todayT.length + ' prévue(s) aujourd\'hui' : todayT.length + ' tâche(s) au programme') + '</h2>' +
          '<div class="muted">' + (evOf(t0).length ? evOf(t0).length + ' créneau(x) dans l\'agenda · ' : '') + (fired.length ? fired.length + ' rappel(s) à traiter · ' : '') + weekN + ' chose(s) dans la semaine · ' + bugs.length + ' bug(s) ouverts</div></div>' +
        '</div>' +
        '<div class="grid dash-grid">' +
          '<div>' +
            '<div class="sec-h"><h3>' + ic('sun') + 'Aujourd\'hui</h3><span class="muted">' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric' }) + '</span></div>' +
            (W ? '<div class="quick"><span class="quick-ic">' + ic('plus') + '</span><input id="qt" placeholder="Ajouter pour aujourd\'hui…  (! = priorité, « demain », « lundi »)" autocomplete="off"><select id="qp">' + prodOpts().map(([k, l]) => '<option value="' + esc(k) + '">' + esc(l) + '</option>').join('') + '</select></div>' : '') +
            (evOf(t0).length ? '<div class="list-card evs">' + evOf(t0).map(evRow).join('') + '</div>' : '') +
            (late.length ? '<div class="group-h late">En retard <span class="num">' + late.length + '</span><button class="btn sm ghost" id="mvLate" style="margin-left:auto">Tout reporter à aujourd\'hui</button></div><div class="list-card">' + late.map(t => taskRowHTML(t, opts)).join('') + '</div>' : '') +
            '<div class="list-card" style="margin-top:8px">' + (todayT.map(t => taskRowHTML(t, opts)).join('') || '<div class="empty-sm">Rien de prévu aujourd\'hui. Ajoute une tâche ou tire-en une de la semaine.</div>') +
              (doneToday.length ? doneToday.map(t => taskRowHTML(t, opts)).join('') : '') + '</div>' +
            '<div class="sec-h" style="margin-top:24px"><h3>' + ic('cal') + 'Cette semaine</h3><a href="#/planning" class="muted">Planning →</a></div>' +
            (weekN ? week.filter(w => w[1].length || w[2].length).map(([d, ts, es]) => '<div class="group-h">' + esc(dayName(d)) + ' <span class="num">' + (ts.length + es.length) + '</span></div><div class="list-card">' + es.map(evRow).join('') + ts.map(t => taskRowHTML(t, opts)).join('') + '</div>').join('')
              : '<div class="list-card"><div class="empty-sm">Rien de daté ces 6 prochains jours.</div></div>') +
          '</div>' +
          '<div style="display:grid;gap:16px;align-content:start">' +
            '<div class="card"><div class="sec-h"><h3>' + ic('bell') + 'Rappels</h3>' + (notif === 'default' ? '<button class="btn sm" id="notifOn">Activer les notifications</button>' : notif === 'denied' ? '<span class="muted" title="Autorise-les dans les réglages du navigateur">notifs bloquées</span>' : '') + '</div>' +
              (W ? '<div class="rem-add"><input id="rt" placeholder="Me rappeler de…" autocomplete="off"><input id="rw" type="datetime-local" value="' + esc(defaultRemind()) + '"><button class="btn primary sm" id="ra">' + ic('plus') + '</button></div>' : '') +
              '<div class="rems">' + fired.map(r => remRow(r, true)).join('') + next.map(r => remRow(r, false)).join('') + (rem.length ? '' : '<div class="muted" style="font-size:13px">Aucun rappel. Ajoute-en un ici ou dans une tâche / un créneau (champ « Rappel »).</div>') + '</div></div>' +
            (fProd ? '<div class="card"><div class="sec-h"><h3>Rotation</h3><span class="muted">dernière session</span></div>' + rotationHTML(true) + '</div>' : '') +
            '<div class="card"><div class="sec-h"><h3>À trier</h3><span class="muted">idées, retours, bugs</span></div><div class="list">' + (inbox.length ? inbox.slice(0, 6).map(i => '<div class="it" data-ib="' + esc(i.id) + '"><span class="muted">' + ic(ITEM_KINDS[i.kind][1]) + '</span><div class="grow" style="min-width:0"><b style="font-size:13px">' + esc(i.title) + '</b><div class="muted" style="font-size:12px">' + esc(prodName(i.productId)) + (i.source ? ' · ' + esc(i.source) : '') + '</div></div>' + (Auth.canWrite('products') ? '<button class="icon-btn" data-keep title="Retenir">' + ic('ok') + '</button><button class="icon-btn" data-drop title="Rejeter">' + ic('x') + '</button>' : '') + '</div>').join('') : '<div class="muted" style="font-size:13px">Boîte vide. 👌</div>') + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="sec-h" style="margin-top:26px"><h3>Projets</h3><a href="#/products" class="muted">Tous →</a></div><div class="grid prods">' + D.products.filter(p => p.status !== 'abandonné').map(prodCard).join('') + '</div>';
      bindProdCards(v); bindTaskRows(v, W); bindRemRows(v); bindRotation(v); bindCapture(v);
      if (fProd) {
        v.querySelector('#fcStop').onclick = () => stopModal(fp);
        v.querySelector('#fcBlk').onclick = () => blockModal(fp);
        v.querySelector('#fcOff').onclick = () => setFocus(null);
        v.querySelector('#fcClaude').onclick = () => copyClaude(fp);
      }
      v.querySelectorAll('.ev-row[data-e]').forEach(r => r.onclick = () => { const x = byId(D.events, r.dataset.e); if (x) editModal({ col: 'events', title: x.title, fields: evF(), doc: x, required: 'title', section: 'planning' }); });
      const ml = v.querySelector('#mvLate'); if (ml) ml.onclick = () => safe(() => Promise.all(late.map(t => Store.save('tasks', Object.assign({}, t, { due: t0 })))), 'Reporté à aujourd\'hui');
      const no = v.querySelector('#notifOn'); if (no) no.onclick = () => Notification.requestPermission().then(() => draw());
      const ra = v.querySelector('#ra');
      if (ra) {
        const addR = () => {
          const ti = v.querySelector('#rt').value.trim(), at = v.querySelector('#rw').value;
          if (!ti || !at) return toast('Indique quoi et quand', true);
          safe(() => Store.save('tasks', { title: ti, productId: '', status: 'todo', priority: 'normale', due: at.slice(0, 10), remind: at, assignee: Auth.me.username }), 'Rappel programmé ' + fmtRemind(at));
        };
        ra.onclick = addR; v.querySelector('#rt').onkeydown = e => { if (e.key === 'Enter') addR(); };
      }
      const qt = v.querySelector('#qt');
      if (qt) qt.onkeydown = async e => {
        if (e.key !== 'Enter' || !qt.value.trim()) return;
        const q = parseQuick(qt.value); qt.value = '';
        await safe(() => Store.save('tasks', { title: q.title, productId: v.querySelector('#qp').value, status: 'todo', priority: q.priority, due: q.due || t0, assignee: Auth.me.username }), q.due && q.due !== t0 ? 'Ajoutée (' + q.due + ')' : 'Ajoutée à aujourd\'hui');
      };
      v.querySelectorAll('[data-ib]').forEach(r => {
        const it = byId(D.items, r.dataset.ib);
        const k = r.querySelector('[data-keep]'), d = r.querySelector('[data-drop]');
        if (k) k.onclick = () => safe(() => Store.save('items', Object.assign({}, it, { status: 'retenu' })), 'Retenu');
        if (d) d.onclick = () => safe(() => Store.save('items', Object.assign({}, it, { status: 'rejeté' })), 'Rejeté');
      });
    }
  };

  // ---------- Focus du jour, reprise, rotation (v1.7) ----------
  const SLEEP = ['en pause', 'idée', 'abandonné'];
  const isSleeping = pid => { const p = prod(pid); return !!p && SLEEP.includes(p.status); };
  const FKEY = () => 'vx-focus-' + (Auth.me && Auth.me.username);
  function focusPid() { try { const f = JSON.parse(localStorage.getItem(FKEY()) || 'null'); return f && f.date === today() && prod(f.pid) ? f.pid : null; } catch (e) { return null; } }
  function setFocus(pid) {
    if (!pid) localStorage.removeItem(FKEY());
    else { localStorage.setItem(FKEY(), JSON.stringify({ date: today(), pid })); const p = prod(pid); if (p && Auth.canWrite('products')) Store.save('products', Object.assign({}, p, { lastSession: Date.now() })).catch(() => {}); }
    location.hash = '#/dashboard'; draw();
  }
  function lastTouch(p) {
    const ts = [p.lastSession || 0, p.resume && p.resume.at || 0, p.ghPush || 0].concat(D.tasks.filter(t => t.productId === p.id && t.doneAt).map(t => t.doneAt));
    return Math.max.apply(null, ts);
  }
  function agoTxt(ms) {
    if (!ms) return 'jamais';
    const d = Math.floor((Date.now() - ms) / 864e5);
    return d <= 0 ? 'aujourd\'hui' : d === 1 ? 'hier' : d < 30 ? 'il y a ' + d + ' j' : 'il y a ' + Math.round(d / 30) + ' mois';
  }
  function goalProgress(p) {
    const all = D.tasks.filter(t => t.productId === p.id), g = all.filter(t => t.goal === 'oui'), L = g.length ? g : all;
    const dn = L.filter(t => t.status === 'done').length;
    return { done: dn, total: L.length, pct: L.length ? Math.round(dn / L.length * 100) : 0, scoped: !!g.length };
  }
  function projState(p) {
    if (p.blocker) return ['bloqué', 'warn'];
    if (SLEEP.includes(p.status)) return ['en sommeil', ''];
    return ['actif', 'ok'];
  }
  function resumeHTML(p) {
    const r = p.resume || {};
    if (!p.blocker && !r.where && !r.next) return '<div class="muted" style="font-size:13px">Pas encore de note de reprise. Clique « Je m\'arrête » en fin de session.</div>';
    return '<div class="resume">' +
      (p.blocker ? '<div class="rs blk"><span>Bloqué par</span><b>' + esc(p.blocker) + '</b></div>' : '') +
      (r.next ? '<div class="rs nx"><span>Prochaine action</span><b>' + esc(r.next) + '</b></div>' : '') +
      (r.where ? '<div class="rs"><span>Où j\'en étais</span><div>' + esc(r.where).replace(/\n/g, '<br>') + '</div></div>' : '') +
      (r.at ? '<div class="muted" style="font-size:11.5px">Note du ' + new Date(r.at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + '</div>' : '') + '</div>';
  }
  function finishHTML(p) {
    const g = goalProgress(p);
    return '<div class="finish"><div class="fl"><span class="muted">Ligne d\'arrivée</span><b>' + esc(p.finish || 'À définir — « Modifier le projet »') + '</b></div>' +
      (g.total ? '<div class="bar"><i style="width:' + g.pct + '%"></i></div><div class="muted" style="font-size:12px">' + g.done + '/' + g.total + ' tâches ' + (g.scoped ? 'du jalon' : 'du projet') + ' · ' + g.pct + ' %</div>' : '') + '</div>';
  }
  // « Je m'arrête » : note de reprise en 3 champs
  function stopModal(pid, after) {
    const p = prod(pid); if (!p) return;
    const r = p.resume || {};
    modal({
      title: 'Je m\'arrête sur ' + p.name,
      body: '<p class="dim" style="margin-top:0;font-size:13px">2 minutes pour que la prochaine reprise soit facile.</p>' +
        '<div class="form">' + field({ k: 'where', l: 'Où j\'en suis', type: 'textarea', full: true }, r.where || '') +
        field({ k: 'next', l: 'Prochaine action (la toute première chose au retour)', full: true }, r.next || '') +
        field({ k: 'block', l: 'Ce qui bloque (vide si rien)', full: true }, p.blocker || '') + '</div>',
      foot: '<button class="btn" data-c>Annuler</button><button class="btn primary" data-ok>Enregistrer</button>',
      onMount(m, close) {
        m.querySelector('[data-c]').onclick = close;
        m.querySelector('[data-ok]').onclick = async () => {
          const where = m.querySelector('#f_where').value.trim(), next = m.querySelector('#f_next').value.trim(), block = m.querySelector('#f_block').value.trim();
          const ok = await safe(async () => {
            await Store.save('products', Object.assign({}, p, { resume: { where, next, at: Date.now() }, blocker: block, lastSession: Date.now() }));
            if (next && !D.tasks.some(t => t.productId === pid && t.status !== 'done' && t.title === next)) await Store.save('tasks', { title: next, productId: pid, status: 'todo', priority: 'haute', assignee: Auth.me.username, notes: 'Prochaine action (note de reprise)' });
            if (block && block !== p.blocker) await Store.save('tasks', { title: 'Débloquer : ' + block, productId: pid, status: 'todo', priority: 'haute', assignee: Auth.me.username });
          }, 'Note de reprise enregistrée');
          if (ok) { close(); if (after) after(); }
        };
      }
    });
  }
  function blockModal(pid) {
    const p = prod(pid); if (!p) return;
    modal({
      title: p.blocker ? 'Débloquer ' + p.name : 'Marquer ' + p.name + ' comme bloqué',
      body: '<div class="form">' + field({ k: 'bt', l: 'Qu\'est-ce qui bloque, précisément ?', full: true }, p.blocker || '') + '</div><p class="dim" style="font-size:13px">Le blocage devient la première tâche au retour. Vide le champ pour débloquer.</p>',
      foot: '<button class="btn" data-c>Annuler</button><button class="btn primary" data-ok>Enregistrer</button>',
      onMount(m, close) {
        m.querySelector('[data-c]').onclick = close;
        m.querySelector('[data-ok]').onclick = async () => {
          const b = m.querySelector('#f_bt').value.trim();
          const ok = await safe(async () => {
            await Store.save('products', Object.assign({}, p, { blocker: b }));
            if (b && b !== p.blocker) await Store.save('tasks', { title: 'Débloquer : ' + b, productId: pid, status: 'todo', priority: 'haute', assignee: Auth.me.username });
          }, b ? 'Bloqué — tu peux changer de projet sans culpabiliser' : 'Débloqué');
          if (ok) close();
        };
      }
    });
  }
  function rotationHTML(compact) {
    const ps = D.products.filter(p => p.status !== 'abandonné').map(p => ({ p, last: lastTouch(p), st: projState(p) }))
      .sort((a, b) => (a.st[0] === 'en sommeil') - (b.st[0] === 'en sommeil') || a.last - b.last);
    const fp = focusPid();
    return '<div class="rot">' + ps.map(({ p, last, st }) => '<div class="rot-row' + (fp === p.id ? ' on' : '') + '" data-rp="' + esc(p.id) + '">' + pico(p, 26) +
      '<div class="grow" style="min-width:0"><b>' + esc(p.name) + '</b><div class="meta">' + esc(agoTxt(last)) + (p.resume && p.resume.next ? ' · ➜ ' + esc(p.resume.next) : '') + '</div></div>' +
      '<span class="tag ' + st[1] + '">' + st[0] + '</span>' +
      (compact ? '' : '<button class="btn sm ghost" data-blk>' + (p.blocker ? 'Débloquer' : 'Bloqué ?') + '</button>') +
      '<button class="btn sm" data-fx>' + (fp === p.id ? 'En focus' : 'Focus') + '</button></div>').join('') + '</div>';
  }
  function bindRotation(host) {
    host.querySelectorAll('[data-rp]').forEach(r => {
      const pid = r.dataset.rp;
      r.onclick = () => { location.hash = '#/products/' + pid; };
      const f = r.querySelector('[data-fx]'); if (f) f.onclick = e => { e.stopPropagation(); setFocus(pid); };
      const b = r.querySelector('[data-blk]'); if (b) b.onclick = e => { e.stopPropagation(); blockModal(pid); };
    });
  }
  // Petite capture d'idée sans quitter son tunnel
  function captureHTML(fp) {
    return '<div class="capture"><input id="cpT" placeholder="Une idée pour un autre projet ? Note-la et reste concentré…" autocomplete="off"><select id="cpP">' +
      D.products.filter(p => p.id !== fp).map(p => '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>').join('') + (fp ? '<option value="' + esc(fp) + '">' + esc(prodName(fp)) + '</option>' : '') + '</select></div>';
  }
  function bindCapture(v) {
    const i = v.querySelector('#cpT'); if (!i) return;
    i.onkeydown = e => {
      if (e.key !== 'Enter' || !i.value.trim()) return;
      const title = i.value.trim(), pid = v.querySelector('#cpP').value; i.value = '';
      safe(() => Store.save('items', { productId: pid, kind: 'idea', title, status: 'nouveau', priority: 'normale', source: 'capture focus' }), 'Idée rangée dans « ' + prodName(pid) + ' » — retour au focus');
    };
  }
  // Contexte à coller dans Claude Code
  function claudeContext(p) {
    const r = p.resume || {}, g = goalProgress(p);
    const open = D.tasks.filter(t => t.productId === p.id && t.status !== 'done').sort((a, b) => ({ haute: 0, normale: 1, basse: 2 }[a.priority] ?? 1) - ({ haute: 0, normale: 1, basse: 2 }[b.priority] ?? 1));
    const ideas = D.items.filter(i => i.productId === p.id && i.status !== 'fait' && i.status !== 'rejeté');
    return ['# Contexte VinX — ' + p.name, '',
      'Je reprends ce projet après une pause (je fonctionne en sessions de focus profond, un projet à la fois).',
      'Aide-moi à me remettre dedans vite, puis à avancer sur la prochaine action.', '',
      '- Statut : ' + (p.status || '—') + (p.version ? ' · v' + p.version : ''),
      '- Ligne d\'arrivée : ' + (p.finish || 'à définir') + (g.total ? ' (' + g.done + '/' + g.total + ' tâches)' : ''),
      p.blocker ? '- BLOQUÉ PAR : ' + p.blocker : '',
      r.next ? '- Prochaine action : ' + r.next : '',
      r.where ? '- Où j\'en étais : ' + r.where.replace(/\n/g, ' / ') : '', '',
      '## Tâches ouvertes', open.map(t => '- [' + (t.priority || 'normale') + '] ' + t.title + (t.due ? ' (échéance ' + t.due + ')' : '')).join('\n') || '- aucune', '',
      ideas.length ? '## Idées / retours / bugs\n' + ideas.slice(0, 15).map(i => '- (' + i.kind + ') ' + i.title).join('\n') + '\n' : '',
      '## En fin de session',
      'Donne-moi un bloc CSV VinX (séparateur ;, colonnes type;titre;statut;priorite;date;details;source;version;debut) avec :',
      '- une ligne `projet;' + p.name + ';;;;;;;` en premier,',
      '- une ligne `reprise;<prochaine action>;;;;<où j\'en suis>;<ce qui bloque>;;` ,',
      '- les nouvelles tâches (`tache`) et idées (`idee`) apparues pendant la session.'
    ].filter(x => x !== '').join('\n');
  }
  function copyClaude(pid) {
    const p = prod(pid); if (!p) return;
    const txt = claudeContext(p);
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Contexte copié — colle-le dans Claude Code'), () => {
      modal({ title: 'Contexte pour Claude', body: '<textarea style="width:100%;min-height:320px" class="mono">' + esc(txt) + '</textarea>' });
    });
  }
  // Dernier push GitHub (dépôts publics, sans jeton) — sert à la vue Rotation
  const GH_SEEN = {};
  function ghRefresh() {
    D.products.forEach(p => {
      const m = String(p.repo || '').match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
      if (!m || GH_SEEN[p.id]) return;
      GH_SEEN[p.id] = 1;
      const k = 'vx-gh-' + m[1] + '/' + m[2];
      const c = JSON.parse(localStorage.getItem(k) || 'null');
      if (c && Date.now() - c.t < 6 * 3600e3) { p.ghPush = c.v; return; }
      fetch('https://api.github.com/repos/' + m[1] + '/' + m[2].replace(/\.git$/, '')).then(r => r.ok ? r.json() : null).then(j => {
        if (!j || !j.pushed_at) return;
        const v = Date.parse(j.pushed_at); localStorage.setItem(k, JSON.stringify({ t: Date.now(), v }));
        p.ghPush = v; if (current.section === 'dashboard') draw();
      }).catch(() => {});
    });
  }

  // ---------- État du projet (JSON) : export → Claude Code → réimport synchronisé (v1.8) ----------
  const ST_COLS = { tasks: 'tâches', items: 'idées / retours / bugs', notes: 'notes', releases: 'versions', events: 'créneaux' };
  const ST_SKIP = ['productId', 'createdAt', 'updatedAt', 'updatedBy', 'logo', 'ghPush'];
  const stClean = o => { const r = {}; Object.keys(o).forEach(k => { if (!ST_SKIP.includes(k) && o[k] !== '' && o[k] != null) r[k] = o[k]; }); return r; };
  function projectState(p) {
    const s = {
      format: 'vinx-project-state', version: 1, exportedAt: new Date().toISOString(),
      _instructions: [
        'État complet du projet « ' + p.name + ' » exporté de VinX (outil de gestion de VinX Labs).',
        'Corrige / mets à jour cet état puis renvoie le JSON COMPLET (même structure) dans un seul bloc ```json.',
        'Règles : garde le champ "id" des éléments existants ; un nouvel élément = sans "id" ; un élément retiré du fichier sera SUPPRIMÉ à l\'import.',
        'tasks.status : todo | doing | done · priority : basse | normale | haute · goal : "oui" si la tâche compte pour la ligne d\'arrivée.',
        'items.kind : idea | feedback | bug · items.status : nouveau | retenu | en cours | fait | rejeté.',
        'Dates en AAAA-MM-JJ, rappels (remind) en AAAA-MM-JJTHH:MM. project.resume = note de reprise { where, next }, project.blocker = ce qui bloque.'
      ],
      project: stClean(p)
    };
    Object.keys(ST_COLS).forEach(c => { s[c] = D[c].filter(x => x.productId === p.id).map(stClean); });
    return s;
  }
  function exportStateModal(pid) {
    const p = prod(pid); if (!p) return;
    const json = JSON.stringify(projectState(p), null, 2);
    const fname = 'vinx-etat-' + normS(p.name).replace(/[^a-z0-9]+/g, '-') + '-' + today() + '.json';
    modal({
      title: 'Exporter l\'état de ' + p.name, width: 720,
      body: '<p class="dim" style="margin-top:0;font-size:13px">Envoie ce JSON à Claude Code (copie ou fichier) en lui disant ce qu\'il doit corriger. Il te renverra le JSON mis à jour : bouton <b>Importer l\'état</b> pour l\'appliquer.</p><textarea class="mono" style="width:100%;min-height:340px;font-size:12px" readonly>' + esc(json) + '</textarea>',
      foot: '<button class="btn" data-dl>' + ic('download') + 'Télécharger .json</button><button class="btn primary" data-cp>Copier</button>',
      onMount(m) {
        m.querySelector('[data-cp]').onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(json) : Promise.reject()).then(() => toast('État copié — colle-le dans Claude Code'), () => { m.querySelector('textarea').select(); toast('Sélectionné : Ctrl+C pour copier'); });
        m.querySelector('[data-dl]').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = fname; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
      }
    });
  }
  function parseStateText(txt) {
    const src = String(txt), a = src.indexOf('{'), b = src.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('Aucun JSON trouvé');
    const s = JSON.parse(src.slice(a, b + 1));
    if (s.format !== 'vinx-project-state' || !s.project) throw new Error('Ce n\'est pas un état de projet VinX');
    return s;
  }
  const stCanon = v => Array.isArray(v) ? '[' + v.map(stCanon).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stCanon(v[k])).join(',') + '}' : JSON.stringify(v);
  const stSame = (a, b) => stCanon(stClean(a)) === stCanon(stClean(b));
  function stateDiff(p, s) {
    const plan = { project: null, ops: [] };
    const np = Object.assign({}, s.project); delete np.id;
    const merged = Object.assign({}, p, np);
    if (!stSame(Object.assign({}, p, { id: '' }), Object.assign({}, merged, { id: '' }))) plan.project = merged;
    Object.keys(ST_COLS).forEach(c => {
      const cur = D[c].filter(x => x.productId === p.id), list = Array.isArray(s[c]) ? s[c] : null;
      if (!list) return; // collection absente du fichier : on n'y touche pas
      const seen = new Set();
      list.forEach(x => {
        const ex = x.id && cur.find(y => y.id === x.id);
        if (ex) { seen.add(ex.id); const nd = Object.assign({}, ex, x, { productId: p.id }); if (c === 'tasks' && nd.status === 'done' && ex.status !== 'done') nd.doneAt = Date.now(); if (!stSame(ex, nd)) plan.ops.push({ op: 'mod', c, doc: nd, label: nd.title || nd.version }); }
        else { const nd = Object.assign({}, x, { productId: p.id }); delete nd.id; plan.ops.push({ op: 'add', c, doc: nd, label: nd.title || nd.version }); }
      });
      cur.filter(y => !seen.has(y.id)).forEach(y => plan.ops.push({ op: 'del', c, doc: y, label: y.title || y.version }));
    });
    return plan;
  }
  function importStateModal(pid) {
    const p = prod(pid); if (!p) return;
    modal({
      title: 'Importer l\'état de ' + p.name, width: 720,
      body: '<p class="dim" style="margin-top:0;font-size:13px">Colle la réponse de Claude Code (le bloc JSON suffit, le texte autour est ignoré) ou choisis un fichier .json. Tu verras les changements avant de les appliquer.</p>' +
        '<textarea id="stIn" class="mono" style="width:100%;min-height:200px;font-size:12px" placeholder="{ &quot;format&quot;: &quot;vinx-project-state&quot;, … }"></textarea>' +
        '<label class="btn sm" style="margin-top:8px">' + ic('upload') + 'Choisir un fichier<input type="file" accept=".json,application/json,text/plain" id="stF" hidden></label><div id="stPrev" style="margin-top:14px"></div>',
      foot: '<button class="btn" data-c>Annuler</button><button class="btn primary" data-ok disabled>Appliquer</button>',
      onMount(m, close) {
        m.querySelector('[data-c]').onclick = close;
        let plan = null;
        const ok = m.querySelector('[data-ok]'), prev = m.querySelector('#stPrev'), inp = m.querySelector('#stIn');
        const analyse = () => {
          plan = null; ok.disabled = true;
          if (!inp.value.trim()) { prev.innerHTML = ''; return; }
          try {
            const s = parseStateText(inp.value);
            if (s.project.name && normS(s.project.name) !== normS(p.name) && !confirm('Ce fichier concerne « ' + s.project.name + ' », pas « ' + p.name + ' ». L\'appliquer quand même ici ?')) { prev.innerHTML = ''; return; }
            plan = stateDiff(p, s);
            const n = { add: 0, mod: 0, del: 0 }; plan.ops.forEach(o => n[o.op]++);
            const lab = { add: ['+', 'ok'], mod: ['~', 'info'], del: ['−', 'warn'] };
            prev.innerHTML = (!plan.project && !plan.ops.length) ? '<div class="muted">Aucun changement : l\'état est identique.</div>' :
              '<div class="sec-h"><h3>Changements</h3><span class="muted">' + n.add + ' ajout(s) · ' + n.mod + ' modification(s) · ' + n.del + ' suppression(s)</span></div><div class="list-card st-prev">' +
              (plan.project ? '<div class="row"><span class="st-op info">~</span><div class="grow">Fiche du projet (statut, ligne d\'arrivée, note de reprise…)</div></div>' : '') +
              plan.ops.map(o => '<div class="row"><span class="st-op ' + lab[o.op][1] + '">' + lab[o.op][0] + '</span><div class="grow">' + esc(o.label || '(sans titre)') + '</div><span class="muted" style="font-size:12px">' + ST_COLS[o.c] + '</span></div>').join('') + '</div>' +
              (n.del ? '<p style="font-size:12.5px;color:var(--warn)">Les ' + n.del + ' élément(s) absents du fichier seront supprimés.</p>' : '');
            ok.disabled = !plan.project && !plan.ops.length;
          } catch (e) { prev.innerHTML = '<div style="color:var(--err);font-size:13px">' + esc(e.message) + '</div>'; }
        };
        inp.oninput = analyse;
        m.querySelector('#stF').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { inp.value = t; analyse(); }); };
        ok.onclick = async () => {
          if (!plan) return; ok.disabled = true; ok.textContent = 'Application…';
          const done = await safe(async () => {
            if (plan.project) await Store.save('products', plan.project);
            for (const o of plan.ops) { if (o.op === 'del') await Store.remove(o.c, o.doc.id); else await Store.save(o.c, o.doc); }
          }, 'État appliqué : ' + plan.ops.length + ' changement(s)' + (plan.project ? ' + fiche projet' : ''));
          if (done) close(); else { ok.disabled = false; ok.textContent = 'Appliquer'; }
        };
      }
    });
  }

  // ---------- Rappels ----------
  const pad = n => String(n).padStart(2, '0');
  const toLocal = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  const nowLocal = () => toLocal(new Date());
  function defaultRemind() { const d = new Date(); d.setMinutes(0, 0, 0); d.setHours(d.getHours() + 1); return toLocal(d); }
  function fmtRemind(at) {
    const d = at.slice(0, 10), h = at.slice(11, 16);
    return (d === today() ? 'aujourd\'hui' : d === isoIn(1) ? 'demain' : d === isoIn(-1) ? 'hier' : new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })) + ' à ' + h;
  }
  function allReminders() {
    const me = Auth.me.username, out = [];
    D.tasks.forEach(t => { if (t.remind && t.status !== 'done') out.push({ col: 'tasks', id: t.id, at: t.remind, title: t.title, sub: t.productId ? prodName(t.productId) : '', mine: !t.assignee || t.assignee === me }); });
    D.events.forEach(e => { if (e.remind) out.push({ col: 'events', id: e.id, at: e.remind, title: e.title, sub: (e.start ? 'créneau à ' + e.start : 'créneau'), mine: true }); });
    return out.sort((a, b) => a.at.localeCompare(b.at));
  }
  function remDoc(key) { const [col, id] = key.split(':'); return { col, doc: byId(D[col], id) }; }
  function snoozeTo(k) { if (k === 'tm') { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); return toLocal(d); } return toLocal(new Date(Date.now() + (+k) * 60000)); }
  function remAction(key, act) {
    const { col, doc } = remDoc(key); if (!doc) return;
    if (act === 'done') return safe(() => Store.save(col, Object.assign({}, doc, { status: 'done', doneAt: Date.now(), remind: '' })), 'Terminé');
    if (act === 'clear') return safe(() => Store.save(col, Object.assign({}, doc, { remind: '' })), 'Rappel retiré');
    const at = snoozeTo(act);
    return safe(() => Store.save(col, Object.assign({}, doc, { remind: at })), 'Rappel repoussé : ' + fmtRemind(at));
  }
  function bindRemRows(host) {
    host.querySelectorAll('[data-r]').forEach(r => {
      const k = r.dataset.r;
      r.querySelectorAll('[data-sn]').forEach(b => b.onclick = e => { e.stopPropagation(); remAction(k, b.dataset.sn); closeRemPop(k); });
      const d = r.querySelector('[data-rd]'); if (d) d.onclick = e => { e.stopPropagation(); remAction(k, 'done'); closeRemPop(k); };
      const x = r.querySelector('[data-rx]'); if (x) x.onclick = e => { e.stopPropagation(); remAction(k, 'clear'); closeRemPop(k); };
      r.onclick = () => { const { col, doc } = remDoc(k); if (doc) editModal(col === 'tasks' ? { col, title: doc.title, fields: taskF(), doc, required: 'title', section: 'tasks' } : { col, title: doc.title, fields: evF(), doc, required: 'title', section: 'planning' }); };
    });
  }
  const FIRED = 'vx-fired';
  function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .6); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .6); } catch (e) {} }
  function closeRemPop(k) { const p = document.querySelector('.rem-pop[data-r="' + k + '"]'); if (p) p.remove(); }
  function checkReminders() {
    if (!Auth.me) return;
    const now = nowLocal(); let seen; try { seen = JSON.parse(localStorage.getItem(FIRED) || '{}'); } catch (e) { seen = {}; }
    const due = allReminders().filter(r => r.mine && r.at <= now);
    document.title = (due.length ? '(' + due.length + ') ' : '') + 'VinX Labs';
    due.forEach(r => {
      const key = r.col + ':' + r.id;
      if (seen[key] === r.at) return;
      seen[key] = r.at;
      if (r.at < toLocal(new Date(Date.now() - 864e5))) return; // trop ancien : pas de popup
      beep();
      if ('Notification' in window && Notification.permission === 'granted') { try { const n = new Notification('⏰ ' + r.title, { body: fmtRemind(r.at) + (r.sub ? ' · ' + r.sub : ''), icon: 'assets/logo.svg', tag: key }); n.onclick = () => { window.focus(); location.hash = '#/dashboard'; n.close(); }; } catch (e) {} }
      closeRemPop(key);
      const p = document.createElement('div'); p.className = 'rem-pop'; p.dataset.r = key;
      p.innerHTML = '<div class="rem due-now" data-r="' + esc(key) + '"><span class="rem-ic">' + ic('bell') + '</span><div class="grow"><b>' + esc(r.title) + '</b><div class="meta">' + esc(fmtRemind(r.at)) + '</div></div></div><div class="rem-pop-a"><button class="btn sm" data-sn="10">+10 min</button><button class="btn sm" data-sn="60">+1 h</button><button class="btn sm" data-sn="tm">Demain 9h</button>' + (r.col === 'tasks' ? '<button class="btn sm primary" data-rd>Fait</button>' : '<button class="btn sm primary" data-rx>OK</button>') + '<button class="icon-btn" data-cl title="Fermer">' + ic('x') + '</button></div>';
      document.body.appendChild(p);
      p.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => { remAction(key, b.dataset.sn); p.remove(); });
      const d = p.querySelector('[data-rd]'); if (d) d.onclick = () => { remAction(key, 'done'); p.remove(); };
      const x = p.querySelector('[data-rx]'); if (x) x.onclick = () => { remAction(key, 'clear'); p.remove(); };
      p.querySelector('[data-cl]').onclick = () => p.remove();
    });
    localStorage.setItem(FIRED, JSON.stringify(seen));
  }
  setInterval(checkReminders, 20000);

  // ---------- Projets (espaces) ----------
  function prodCard(p) {
    const ot = D.tasks.filter(t => t.productId === p.id && t.status !== 'done').length;
    const ideas = D.items.filter(i => i.productId === p.id && i.kind !== 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length;
    const bugs = D.items.filter(i => i.productId === p.id && i.kind === 'bug' && i.status !== 'fait' && i.status !== 'rejeté').length;
    return '<div class="card prod" data-p="' + esc(p.id) + '"><div class="hd">' + pico(p) + '<div style="min-width:0;flex:1"><b>' + esc(p.name) + '</b><div class="muted" style="font-size:12px">' + esc(p.kind || '') + (p.version ? ' · v' + esc(p.version) : '') + '</div></div>' + tag(p.status) + '</div>' +
      '<div class="dim" style="font-size:13px;min-height:20px">' + esc(p.pitch || '') + '</div>' +
      (function () { const all = D.tasks.filter(t => t.productId === p.id), dn = all.filter(t => t.status === 'done').length; return all.length ? '<div class="bar" style="margin-top:12px" title="' + dn + '/' + all.length + ' tâches faites"><i style="width:' + Math.round(dn / all.length * 100) + '%"></i></div>' : ''; })() +
      '<div class="stats"><span><b>' + ot + '</b> tâches</span><span><b>' + ideas + '</b> idées/retours</span><span><b>' + bugs + '</b> bugs</span></div></div>';
  }
  const bindProdCards = v => v.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { location.hash = '#/products/' + c.dataset.p; });
  const PROD_F = [
    { k: 'name', l: 'Nom', full: true }, { k: 'logo', l: 'Logo', type: 'image', full: true }, { k: 'pitch', l: 'En une phrase', full: true },
    { k: 'kind', l: 'Type', type: 'select', opts: ['logiciel', 'jeu', 'outil', 'site', 'autre'], def: 'logiciel' },
    { k: 'status', l: 'Statut', type: 'select', opts: ['idée', 'en dev', 'publié', 'en pause', 'abandonné'], def: 'idée' },
    { k: 'version', l: 'Version actuelle' }, { k: 'color', l: 'Couleur', type: 'color', def: '#10de8c' },
    { k: 'stack', l: 'Technos' }, { k: 'price', l: 'Prix licence (€)', type: 'number', step: '0.01' },
    { k: 'finish', l: 'Ligne d\'arrivée (prochain jalon « fini »)', full: true },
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
      v.innerHTML = D.products.length ? '<div class="card" style="margin-bottom:18px"><div class="sec-h"><h3>Rotation</h3><span class="muted">tu avances par vagues : du plus ancien au plus récent</span></div>' + rotationHTML(false) + '</div><div class="grid prods">' + D.products.map(prodCard).join('') + '</div>' : '<div class="card empty">Aucun projet. Crée le premier !</div>';
      bindProdCards(v); bindRotation(v);
    }
  };
  const TABS = [['overview', 'Aperçu'], ['tasks', 'Tâches'], ['ideas', 'Idées & retours'], ['bugs', 'Bugs'], ['notes', 'Notes'], ['releases', 'Versions']];
  function renderSpace(v, id, tab) {
    const p = prod(id);
    if (!p) { v.innerHTML = '<div class="card empty">Projet introuvable. <a href="#/products">Retour</a></div>'; return; }
    $('#title').innerHTML = '<span style="display:inline-flex;gap:12px;align-items:center">' + pico(p, 30) + esc(p.name) + '</span>';
    const pt = D.tasks.filter(t => t.productId === id), pdone = pt.filter(t => t.status === 'done').length;
    $('#subtitle').innerHTML = '<span class="crumbs"><a href="#/products">Projets</a> / ' + esc(p.name) + '</span> ' + tag(p.status) + (p.version ? ' <span class="vx-ver">v' + esc(p.version) + '</span>' : '') + (pt.length ? ' <span class="mini-prog" title="' + pdone + '/' + pt.length + ' tâches faites"><span class="bar"><i style="width:' + Math.round(pdone / pt.length * 100) + '%"></i></span>' + Math.round(pdone / pt.length * 100) + '%</span>' : '');
    const W = Auth.canWrite('products');
    $('#actions').innerHTML = '<button class="btn" id="stEx" title="Exporter l\'état complet (JSON) pour Claude Code">' + ic('download') + 'Exporter l\'état</button>' + (W ? '<button class="btn" id="stIm" title="Réimporter l\'état corrigé par Claude Code">' + ic('upload') + 'Importer l\'état</button><button class="btn" id="imP">' + ic('upload') + 'Importer CSV</button><button class="btn" id="editP">Modifier le projet</button>' : '');
    const imP = $('#imP'); if (imP) imP.onclick = () => importCSVModal(id);
    $('#stEx').onclick = () => exportStateModal(id);
    const stIm = $('#stIm'); if (stIm) stIm.onclick = () => importStateModal(id);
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
    t.innerHTML = '<div class="card focus-card" style="--pc:' + esc(p.color || '#10de8c') + ';margin-bottom:16px"><div class="fc-hd"><h3 class="grow" style="margin:0">Reprise</h3>' + (W ? '<button class="btn" id="spClaude">' + ic('chat') + 'Contexte Claude</button><button class="btn" id="spBlk">' + (p.blocker ? 'Débloquer' : 'Bloqué ?') + '</button><button class="btn" id="spStop">Je m\'arrête</button>' : '') + '<button class="btn primary" id="spFocus">' + (focusPid() === id ? 'En focus' : 'Focus aujourd\'hui') + '</button></div><div class="grid cols-2" style="gap:16px;margin-top:12px"><div>' + resumeHTML(p) + '</div><div>' + finishHTML(p) + '</div></div></div>' +
      '<div class="grid cols-2"><div class="card"><h3>Fiche</h3><div class="list">' +
      [['Pitch', esc(p.pitch || '—')], ['Technos', esc(p.stack || '—')], ['Modèle', esc(p.model || '—')], ['Prix licence', p.price ? money(p.price) : '—'], ['Version', p.version ? 'v' + esc(p.version) : '—'], ['Liens', [link(p.repo, 'Dépôt'), link(p.site, 'Site')].filter(Boolean).join(' · ') || '—']]
        .map(([k, val]) => '<div class="it"><span class="muted" style="width:110px;font-size:12.5px">' + k + '</span><div class="grow">' + val + '</div></div>').join('') + '</div></div>' +
      '<div style="display:grid;gap:16px;align-content:start">' +
        '<div class="card kpi"><div class="l">À faire</div><div class="v">' + cnt.tasks + '</div><div class="d">' + cnt.ideas + ' idées/retours · ' + cnt.bugs + ' bugs ouverts</div></div>' +
        (Auth.canRead('finances') ? '<div class="card kpi"><div class="l">Revenus cumulés</div><div class="v">' + money(rev, false) + '</div><div class="d">' + D.revenues.filter(r => r.productId === id).length + ' ventes</div></div>' : '') +
        '<div class="card"><h3>Dernière version</h3>' + (last ? '<b class="mono">v' + esc(last.version) + '</b> <span class="muted">· ' + fdate(last.date) + '</span><div class="md dim" style="font-size:13px">' + md(last.notes) + '</div>' : '<div class="muted">Aucune version publiée.</div>') + '</div>' +
      '</div></div>';
    t.querySelector('#spFocus').onclick = () => setFocus(id);
    const sc = t.querySelector('#spClaude'); if (sc) sc.onclick = () => copyClaude(id);
    const sb = t.querySelector('#spBlk'); if (sb) sb.onclick = () => blockModal(id);
    const ss = t.querySelector('#spStop'); if (ss) ss.onclick = () => stopModal(id);
  }

  // ---------- Tâches (liste simple « au feeling ») ----------
  const taskF = () => [
    { k: 'title', l: 'Titre', full: true },
    { k: 'productId', l: 'Projet', type: 'select', opts: prodOpts() },
    { k: 'status', l: 'Statut', type: 'select', opts: TASK_ST, def: 'todo' },
    { k: 'priority', l: 'Priorité', type: 'select', opts: ['basse', 'normale', 'haute'], def: 'normale' },
    { k: 'start', l: 'Début (pour le Gantt)', type: 'date' }, { k: 'due', l: 'Échéance', type: 'date' },
    { k: 'remind', l: 'Rappel', type: 'datetime-local' },
    { k: 'assignee', l: 'Pour qui', type: 'select', opts: [['', '—']].concat(D.users.map(u => [u.username, u.name])), def: Auth.me.username },
    { k: 'goal', l: 'Compte pour la ligne d\'arrivée', type: 'select', opts: [['', 'non'], ['oui', 'oui']] },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  // ---------- Kanban ----------
  function renderKanban(host, list, opts) {
    const cols = [['todo', 'À faire'], ['doing', 'En cours'], ['done', 'Fait']];
    const prio = { haute: 0, normale: 1, basse: 2 };
    host.innerHTML = '<div class="kanban k3">' + cols.map(([k, l]) => {
      let ts = list.filter(t => t.status === k);
      ts = k === 'done' ? ts.sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 30) : ts.sort((a, b) => (prio[a.priority] ?? 1) - (prio[b.priority] ?? 1) || (a.due || '9').localeCompare(b.due || '9'));
      return '<div class="col" data-st="' + k + '"><h4><span><span class="dot st-' + k + '"></span>' + l + '</span><span class="num">' + list.filter(t => t.status === k).length + '</span></h4>' +
        ts.map(t => { const p = prod(t.productId); return '<div class="kcard' + (k === 'done' ? ' kdone' : '') + '" draggable="' + opts.W + '" data-id="' + esc(t.id) + '"><div class="tt">' + esc(t.title) + '</div><div class="mt">' + prioIcon(t.priority) + (!opts.productId && p ? '<span class="pchip">' + pico(p, 14) + esc(p.name) + '</span>' : '') + dueLabel(t.due, k === 'done') + '</div></div>'; }).join('') +
        (opts.W && k !== 'done' ? '<button class="kadd" data-add="' + k + '">' + ic('plus') + 'Ajouter</button>' : '') + '</div>';
    }).join('') + '</div>';
    host.querySelectorAll('.kcard').forEach(c => {
      c.onclick = () => { const t = byId(D.tasks, c.dataset.id); editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title', section: 'tasks' }); };
      c.ondragstart = e => { e.dataTransfer.setData('text/plain', c.dataset.id); c.classList.add('dragging'); };
      c.ondragend = () => c.classList.remove('dragging');
    });
    host.querySelectorAll('.col').forEach(col => {
      col.ondragover = e => { e.preventDefault(); col.classList.add('drop'); };
      col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('drop'); };
      col.ondrop = e => {
        e.preventDefault(); col.classList.remove('drop');
        const t = byId(D.tasks, e.dataTransfer.getData('text/plain'));
        if (t && t.status !== col.dataset.st && opts.W) safe(() => Store.save('tasks', Object.assign({}, t, { status: col.dataset.st }, col.dataset.st === 'done' ? { doneAt: Date.now() } : {})));
      };
    });
    host.querySelectorAll('[data-add]').forEach(b => b.onclick = () => editModal({ col: 'tasks', title: 'Tâche', fields: taskF(), doc: { status: b.dataset.add, productId: opts.productId || '', assignee: Auth.me.username }, required: 'title', section: 'tasks' }));
  }

  // ---------- Gantt ----------
  function renderGantt(v) {
    const DW = ui.ganttZoom === 'month' ? 12 : 30;            // largeur d'un jour (px)
    const weeks = ui.ganttZoom === 'month' ? 26 : 10;
    const start = new Date(); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7 + (ui.ganttOff || 0) * 7);
    const days = Array.from({ length: weeks * 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
    const iso = d => d.toISOString().slice(0, 10);
    const first = iso(days[0]), last = iso(days[days.length - 1]), t0 = today();
    const idx = s => Math.round((new Date(s + 'T12:00') - start) / 864e5);
    const W = days.length * DW;
    const showDone = !!ui.ganttDone;
    // En-tête : mois + jours
    let months = '', m0 = -1, mStart = 0;
    days.forEach((d, i) => { if (d.getMonth() !== m0) { if (m0 >= 0) months += '<div class="gm" style="left:' + mStart * DW + 'px;width:' + (i - mStart) * DW + 'px">' + days[mStart].toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) + '</div>'; m0 = d.getMonth(); mStart = i; } });
    months += '<div class="gm" style="left:' + mStart * DW + 'px;width:' + (days.length - mStart) * DW + 'px">' + days[mStart].toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) + '</div>';
    const dayCells = days.map((d, i) => '<div class="gd' + (d.getDay() === 0 || d.getDay() === 6 ? ' we' : '') + (iso(d) === t0 ? ' td' : '') + '" style="left:' + i * DW + 'px;width:' + DW + 'px">' + (DW >= 24 || d.getDay() === 1 ? d.getDate() : '') + '</div>').join('');
    const grid = '<div class="ggrid" style="width:' + W + 'px">' + days.map((d, i) => (d.getDay() === 0 || d.getDay() === 6) ? '<i style="left:' + i * DW + 'px;width:' + DW + 'px"></i>' : '').join('') + (t0 >= first && t0 <= last ? '<b class="gnow" style="left:' + (idx(t0) * DW + DW / 2) + 'px"></b>' : '') + '</div>';
    let rows = '', hidden = 0;
    const groups = D.products.map(p => ({ p, id: p.id })).concat([{ p: { name: 'Général', color: '#6f7787' }, id: '' }]);
    groups.forEach(({ p, id }) => {
      const ts = D.tasks.filter(t => (t.productId || '') === id && (showDone || t.status !== 'done'));
      const dated = ts.filter(t => t.due || t.start);
      hidden += ts.length - dated.length;
      const rel = id ? D.releases.filter(r => r.productId === id && r.date >= first && r.date <= last) : [];
      if (!dated.length && !rel.length) return;
      // Ligne projet : étendue des tâches + jalons (versions)
      const s = dated.map(t => t.start || t.due).sort()[0], e = dated.map(t => t.due || t.start).sort().pop();
      const span = s ? '<div class="gspan" style="left:' + Math.max(0, idx(s)) * DW + 'px;width:' + Math.max(1, Math.min(idx(e), days.length - 1) - Math.max(0, idx(s)) + 1) * DW + 'px;--pc:' + esc(p.color || '#10de8c') + '"></div>' : '';
      const ms = rel.map(r => '<div class="gms" style="left:' + (idx(r.date) * DW + DW / 2) + 'px" title="v' + esc(r.version) + ' — ' + fdate(r.date) + '"><span>v' + esc(r.version) + '</span></div>').join('');
      rows += '<div class="grow-r gproj"><div class="glab">' + (id ? pico(p, 18) : '') + '<b>' + esc(p.name) + '</b><span class="muted">' + dated.length + '</span></div><div class="gtl" style="width:' + W + 'px">' + span + ms + '</div></div>';
      dated.sort((a, b) => (a.start || a.due).localeCompare(b.start || b.due)).forEach(t => {
        const a = t.start || t.due, b = t.due || t.start;
        let i0 = idx(a), i1 = idx(b); if (i1 < i0) [i0, i1] = [i1, i0];
        const out = i1 < 0 || i0 >= days.length;
        const left = Math.max(0, i0), right = Math.min(days.length - 1, i1);
        const late = t.status !== 'done' && t.due && t.due < t0;
        rows += '<div class="grow-r" data-t="' + esc(t.id) + '"><div class="glab"><span class="prio-wrap">' + prioIcon(t.priority) + '</span><span class="gname' + (t.status === 'done' ? ' gdone' : '') + '">' + esc(t.title) + '</span></div><div class="gtl" style="width:' + W + 'px">' +
          (out ? '<div class="gout">' + (i1 < 0 ? '← ' : '') + fdate(b) + (i0 >= days.length ? ' →' : '') + '</div>' :
            '<div class="gbar st-' + t.status + (late ? ' late' : '') + (t.start ? '' : ' single') + '" style="left:' + left * DW + 'px;width:' + Math.max(DW, (right - left + 1) * DW) + 'px;--pc:' + esc(prodColor(t.productId)) + '" title="' + esc(t.title) + ' — ' + (t.start ? fdate(t.start) + ' → ' : '') + fdate(b) + '">' + ((right - left + 1) * DW > 90 ? '<span>' + esc(t.title) + '</span>' : '') + '</div>') +
          '</div></div>';
      });
    });
    v.innerHTML = '<div class="toolbar"><div class="seg"><button data-z="week" class="' + (ui.ganttZoom !== 'month' ? 'on' : '') + '">Semaines</button><button data-z="month" class="' + (ui.ganttZoom === 'month' ? 'on' : '') + '">Mois</button></div>' +
      '<button class="btn sm" id="gp">←</button><button class="btn sm" id="gt">Aujourd\'hui</button><button class="btn sm" id="gn">→</button>' +
      '<span style="flex:1"></span><label class="dim switch"><input type="checkbox" id="gdn"' + (showDone ? ' checked' : '') + '> Tâches faites</label></div>' +
      (rows ? '<div class="gantt"><div class="ghead"><div class="glab ghl">Tâche</div><div class="gtl" style="width:' + W + 'px"><div class="gmonths">' + months + '</div><div class="gdays">' + dayCells + '</div></div></div><div class="gbody">' + grid + rows + '</div></div>'
        : '<div class="card empty">Aucune tâche datée sur cette période. Donne une <b>date de début</b> et une <b>échéance</b> à tes tâches pour les voir ici.</div>') +
      '<p class="muted" style="font-size:12px;margin-top:10px">Barre = du <b>début</b> à l\'<b>échéance</b> (champs de la tâche). Losange = version publiée. Ligne verte = aujourd\'hui.' + (hidden ? ' ' + hidden + ' tâche(s) sans date non affichée(s).' : '') + '</p>';
    v.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { ui.ganttZoom = b.dataset.z; renderGantt(v); });
    v.querySelector('#gp').onclick = () => { ui.ganttOff = (ui.ganttOff || 0) - (ui.ganttZoom === 'month' ? 8 : 4); renderGantt(v); };
    v.querySelector('#gn').onclick = () => { ui.ganttOff = (ui.ganttOff || 0) + (ui.ganttZoom === 'month' ? 8 : 4); renderGantt(v); };
    v.querySelector('#gt').onclick = () => { ui.ganttOff = 0; renderGantt(v); };
    v.querySelector('#gdn').onchange = e => { ui.ganttDone = e.target.checked; renderGantt(v); };
    v.querySelectorAll('.grow-r[data-t]').forEach(r => r.onclick = () => { const t = byId(D.tasks, r.dataset.t); editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title', section: 'tasks' }); });
    const g = v.querySelector('.gantt'); if (g && t0 >= first) g.scrollLeft = Math.max(0, idx(t0) * DW - 140);
  }

  // ---------- Tâches : liste façon Things/Linear ----------
  // Ajout rapide : « Appeler X demain ! » → date = demain, priorité haute.
  const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const isoIn = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  function parseQuick(txt) {
    let title = ' ' + txt.trim() + ' ', priority = 'normale', due = '';
    if (/\s!{1,3}(?=\s)/.test(title)) { priority = 'haute'; title = title.replace(/\s!{1,3}(?=\s)/g, ' '); }
    const rules = [[/\s(aujourd'hui|auj|today)(?=\s)/i, () => isoIn(0)], [/\s(demain)(?=\s)/i, () => isoIn(1)], [/\s(après-demain|apres-demain)(?=\s)/i, () => isoIn(2)], [/\s(semaine pro(?:chaine)?)(?=\s)/i, () => isoIn(7)]];
    for (const [re, f] of rules) if (re.test(title)) { due = f(); title = title.replace(re, ' '); break; }
    if (!due) {
      const m = title.match(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?=\s)/i);
      if (m) { const target = DAYS.indexOf(m[1].toLowerCase()); let n = (target - new Date().getDay() + 7) % 7 || 7; due = isoIn(n); title = title.replace(m[0], ' '); }
      const dm = title.match(/\s(\d{1,2})\/(\d{1,2})(?=\s)/);
      if (dm) { const y = new Date().getFullYear(); let d = y + '-' + dm[2].padStart(2, '0') + '-' + dm[1].padStart(2, '0'); if (d < today()) d = (y + 1) + d.slice(4); due = d; title = title.replace(dm[0], ' '); }
    }
    return { title: title.replace(/\s+/g, ' ').trim(), priority, due };
  }
  const PRIO_NEXT = { basse: 'normale', normale: 'haute', haute: 'basse' };
  const prioIcon = p => '<span class="prio p-' + (p || 'normale') + '" title="Priorité ' + esc(p || 'normale') + ' (clic pour changer)"><i></i><i></i><i></i></span>';
  function dueLabel(d, done) {
    if (!d) return '';
    const t = today(), tm = isoIn(1);
    const txt = d === t ? 'Aujourd\'hui' : d === tm ? 'Demain' : d === isoIn(-1) ? 'Hier' : new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: d <= isoIn(6) && d > t ? 'long' : undefined, day: 'numeric', month: 'short' });
    return '<span class="due' + (!done && d < t ? ' late' : !done && d === t ? ' today' : '') + '">' + ic('cal') + esc(txt) + '</span>';
  }
  function taskRowHTML(t, opts) {
    const done = t.status === 'done', p = prod(t.productId);
    return '<div class="row task-row' + (done ? ' done' : '') + (t.status === 'doing' ? ' doing' : '') + '" data-t="' + esc(t.id) + '">' +
      '<button class="tick' + (done ? ' on' : '') + '" data-chk title="Terminer"' + (opts.W ? '' : ' disabled') + '>' + (done ? ic('ok') : '') + '</button>' +
      '<button class="pbtn" data-prio' + (opts.W ? '' : ' disabled') + '>' + prioIcon(t.priority) + '</button>' +
      '<div class="grow"><div class="ttl">' + esc(t.title) + (t.status === 'doing' ? ' <span class="pill-doing">en cours</span>' : '') + '</div>' + (t.notes ? '<div class="meta">' + esc(t.notes.split('\n')[0].slice(0, 100)) + '</div>' : '') + '</div>' +
      (!opts.productId && p ? '<span class="pchip">' + pico(p, 16) + esc(p.name) + '</span>' : '') +
      (t.remind && !done ? '<span class="due rem-tag" title="Rappel ' + esc(fmtRemind(t.remind)) + '">' + ic('bell') + esc(t.remind.slice(11, 16)) + '</span>' : '') +
      dueLabel(t.due, done || isSleeping(t.productId)) +
      (opts.W && !done ? '<button class="btn sm ghost hover-only" data-go>' + (t.status === 'doing' ? 'Pause' : 'Commencer') + '</button>' : '') + '</div>';
  }
  function bindTaskRows(v, W) {
    v.querySelectorAll('[data-t]').forEach(r => {
      const t = byId(D.tasks, r.dataset.t); if (!t) return;
      r.onclick = e => {
        if (e.target.closest('[data-chk]')) { if (W) { r.classList.add('done'); safe(() => Store.save('tasks', Object.assign({}, t, { status: t.status === 'done' ? 'todo' : 'done', doneAt: Date.now() }))); } return; }
        if (e.target.closest('[data-prio]')) { if (W) safe(() => Store.save('tasks', Object.assign({}, t, { priority: PRIO_NEXT[t.priority || 'normale'] }))); return; }
        if (e.target.closest('[data-go]')) { safe(() => Store.save('tasks', Object.assign({}, t, { status: t.status === 'doing' ? 'todo' : 'doing' }))); return; }
        editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title', section: 'tasks' });
      };
    });
  }
  function renderTaskList(v, { productId }) {
    const W = Auth.canWrite('tasks');
    const showDone = !!ui.filter.showDone;
    const fp = productId != null ? productId : (ui.filter.taskProd || '');
    const list = D.tasks.filter(t => (!fp || (fp === '__none' ? !t.productId : t.productId === fp)));
    const prio = { haute: 0, normale: 1, basse: 2 };
    const sort = a => a.sort((x, y) => (x.due || '9').localeCompare(y.due || '9') || (prio[x.priority] ?? 1) - (prio[y.priority] ?? 1));
    const t0 = today(), w = isoIn(7);
    const open = list.filter(t => t.status !== 'done');
    const groups = [
      ['En cours', open.filter(t => t.status === 'doing')],
      ['En retard', open.filter(t => t.status !== 'doing' && t.due && t.due < t0 && !isSleeping(t.productId)), 'late'],
      ['Passées, projets en sommeil', open.filter(t => t.status !== 'doing' && t.due && t.due < t0 && isSleeping(t.productId))],
      ['Aujourd\'hui', open.filter(t => t.status !== 'doing' && t.due === t0)],
      ['7 prochains jours', open.filter(t => t.status !== 'doing' && t.due > t0 && t.due <= w)],
      ['Plus tard', open.filter(t => t.status !== 'doing' && t.due > w)],
      ['Sans date', open.filter(t => t.status !== 'doing' && !t.due)]
    ].filter(g => g[1].length);
    if (showDone) groups.push(['Fait', list.filter(t => t.status === 'done').sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0))]);
    const opts = { W, productId };
    v.innerHTML = (W ? '<div class="quick"><span class="quick-ic">' + ic('plus') + '</span><input id="qt" placeholder="Ajouter une tâche…  ex. « Corriger l\'export demain ! »" autocomplete="off">' + (productId ? '' : '<select id="qp">' + prodOpts().map(([k, l]) => '<option value="' + esc(k) + '"' + (k === fp ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>') + '</div><div class="quick-hint" id="qh">Astuces : <b>!</b> = priorité haute · <b>aujourd\'hui</b>, <b>demain</b>, <b>lundi</b>, <b>24/12</b> = date</div>' : '') +
      '<div class="toolbar">' + (productId ? '' : '<div class="seg" id="fpSeg"><button data-p="" class="' + (!fp ? 'on' : '') + '">Tous</button>' + D.products.map(p => '<button data-p="' + esc(p.id) + '" class="' + (fp === p.id ? 'on' : '') + '">' + esc(p.name) + '</button>').join('') + '<button data-p="__none" class="' + (fp === '__none' ? 'on' : '') + '">Général</button></div>') +
      '<span style="flex:1"></span>' + (ui.taskView === 'kanban' ? '' : '<label class="dim switch"><input type="checkbox" id="sd"' + (showDone ? ' checked' : '') + '> Tâches faites (' + list.filter(t => t.status === 'done').length + ')</label>') +
      '<div class="seg" id="tv"><button data-v="list" class="' + (ui.taskView !== 'kanban' ? 'on' : '') + '">' + ic('menu') + 'Liste</button><button data-v="kanban" class="' + (ui.taskView === 'kanban' ? 'on' : '') + '">' + ic('grid') + 'Kanban</button></div></div>' +
      (ui.taskView === 'kanban' ? '<div id="kb"></div>' : groups.length ? groups.map(([l, g, cls]) => '<div class="group-h ' + (cls || '') + '">' + l + ' <span class="num">' + g.length + '</span></div><div class="list-card">' + sort(g).map(t => taskRowHTML(t, opts)).join('') + '</div>').join('')
        : '<div class="card empty">' + ic('check') + '<div style="margin-top:8px">Rien à faire ici. Ajoute une tâche ci-dessus.</div></div>');
    const rerender = () => renderTaskList(v, { productId });
    const add = async () => {
      const inp = v.querySelector('#qt'); if (!inp.value.trim()) return;
      const q = parseQuick(inp.value); if (!q.title) return;
      const pid = productId || (v.querySelector('#qp') || {}).value || '';
      inp.value = '';
      await safe(() => Store.save('tasks', { title: q.title, productId: pid, status: 'todo', priority: q.priority, due: q.due, assignee: Auth.me.username }), 'Tâche ajoutée' + (q.due ? ' · ' + fdate(q.due) : ''));
    };
    if (W) { v.querySelector('#qt').onkeydown = e => { if (e.key === 'Enter') add(); }; }
    v.querySelectorAll('#fpSeg [data-p]').forEach(b => b.onclick = () => { ui.filter.taskProd = b.dataset.p; rerender(); });
    if (fp === '__none') { /* filtre « Général » */ }
    const sd = v.querySelector('#sd'); if (sd) sd.onchange = e => { ui.filter.showDone = e.target.checked; rerender(); };
    v.querySelectorAll('#tv [data-v]').forEach(b => b.onclick = () => { ui.taskView = b.dataset.v; localStorage.setItem('vx-taskview', b.dataset.v); rerender(); });
    if (ui.taskView === 'kanban') renderKanban(v.querySelector('#kb'), list, opts);
    bindTaskRows(v, W);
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
    { k: 'remind', l: 'Rappel', type: 'datetime-local', full: true },
    { k: 'notes', l: 'Notes', type: 'textarea', full: true }
  ];
  function weekDays(offset) {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
    return Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() + i); return x.toISOString().slice(0, 10); });
  }
  VIEWS.planning = {
    title: 'Planning',
    sub: () => { if (ui.planMode === 'gantt') return 'Vue Gantt — tâches datées par projet, versions en jalons'; const w = weekDays(ui.week); return 'Semaine du ' + fdate(w[0]) + ' au ' + fdate(w[6]); },
    action: () => editModal({ col: 'events', title: 'Créneau', fields: evF(), required: 'title' }), actionLabel: 'Nouveau créneau',
    extraActions: () => '<div class="seg" id="pm"><button data-m="week" class="' + (ui.planMode !== 'gantt' ? 'on' : '') + '">Semaine</button><button data-m="gantt" class="' + (ui.planMode === 'gantt' ? 'on' : '') + '">Gantt</button></div>' + (ui.planMode === 'gantt' ? '' : '<button class="btn" id="wp">←</button><button class="btn" id="wt">Aujourd\'hui</button><button class="btn" id="wn">→</button>' + (Auth.canRead('planning') ? '<button class="btn" id="wd">' + ic('send') + 'Discord</button>' : '')),
    bind() {
      document.querySelectorAll('#pm [data-m]').forEach(b => b.onclick = () => { ui.planMode = b.dataset.m; localStorage.setItem('vx-planmode', b.dataset.m); draw(); });
      if (ui.planMode === 'gantt') return;
      $('#wp').onclick = () => { ui.week--; draw(); }; $('#wn').onclick = () => { ui.week++; draw(); }; $('#wt').onclick = () => { ui.week = 0; draw(); };
      const wd = $('#wd'); if (wd) wd.onclick = () => {
        const days = weekDays(ui.week);
        const txt = days.map(d => { const ev = D.events.filter(e => e.date === d).sort((a, b) => (a.start || '').localeCompare(b.start || '')); return ev.length ? '**' + new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' }) + '**\n' + ev.map(e => '• ' + (e.start ? e.start + (e.end ? '–' + e.end : '') + ' ' : '') + e.title + (e.productId ? ' (' + prodName(e.productId) + ')' : '')).join('\n') : ''; }).filter(Boolean).join('\n\n');
        discordPublish({ title: 'Planning — semaine du ' + fdate(days[0]), content: txt || 'Rien de prévu cette semaine.' });
      };
    },
    render(v) {
      if (ui.planMode === 'gantt') return renderGantt(v);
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

  // ======================= ERGONOMIE : palette, raccourcis, création rapide =======================
  // Création rapide depuis n'importe où (bouton « Nouveau », palette, raccourcis C / I / B / P).
  function quickCreate(kind, preset) {
    const pid = preset && preset.productId != null ? preset.productId : (current.section === 'products' && current.params[0]) || '';
    if (kind === 'task') return editModal({ col: 'tasks', title: 'Tâche', fields: taskF(), doc: { productId: pid, assignee: Auth.me.username }, required: 'title', section: 'tasks' });
    if (kind === 'project') return editModal({ col: 'products', title: 'Projet', fields: PROD_F, required: 'name', section: 'products' });
    if (kind === 'event') return editModal({ col: 'events', title: 'Créneau', fields: evF(), doc: { productId: pid }, required: 'title', section: 'planning' });
    if (!D.products.length) return toast('Crée d\'abord un projet', true);
    const fields = [
      { k: 'title', l: 'Titre', full: true },
      { k: 'productId', l: 'Projet', type: 'select', opts: D.products.map(p => [p.id, p.name]) },
      { k: 'kind', l: 'Type', type: 'select', opts: Object.entries(ITEM_KINDS).map(([k, x]) => [k, x[0]]) },
      { k: 'priority', l: 'Priorité', type: 'select', opts: ['basse', 'normale', 'haute'], def: kind === 'bug' ? 'haute' : 'normale' },
      { k: 'source', l: 'Source (qui / où)' }, { k: 'body', l: 'Détails', type: 'textarea', full: true }
    ];
    editModal({ col: 'items', title: kind === 'bug' ? 'Bug' : 'Idée ou retour', fields, doc: { productId: pid || D.products[0].id, kind, status: 'nouveau' }, required: 'title', section: 'products' });
  }
  function newMenu(anchor) {
    const old = document.querySelector('.pop'); if (old) { old.remove(); return; }
    const can = s => Auth.canWrite(s);
    const items = [['task', 'Tâche', 'check', 'C', can('tasks')], ['idea', 'Idée / retour', 'bulb', 'I', can('products')], ['bug', 'Bug', 'bug', 'B', can('products')], ['event', 'Créneau', 'cal', '', can('planning')], ['project', 'Projet', 'box', 'P', can('products')]].filter(x => x[4]);
    const r = anchor.getBoundingClientRect();
    const pop = document.createElement('div'); pop.className = 'pop';
    pop.style.cssText = 'left:' + r.left + 'px;top:' + (r.bottom + 6) + 'px;width:' + Math.max(r.width, 220) + 'px';
    pop.innerHTML = items.map(([k, l, i, kb]) => '<button data-k="' + k + '">' + ic(i) + l + (kb ? '<kbd>' + kb + '</kbd>' : '') + '</button>').join('');
    document.body.appendChild(pop);
    pop.onclick = e => { const b = e.target.closest('[data-k]'); if (b) { pop.remove(); quickCreate(b.dataset.k); } };
    setTimeout(() => document.addEventListener('click', function off(e) { if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener('click', off); } }), 0);
  }

  // Palette de commandes (Ctrl+K) — navigation + actions + recherche globale
  function openPalette() {
    if (document.querySelector('.cmdk')) return;
    const nav = navItems().filter(i => i.key).map(i => ({ g: 'Aller à', l: i.label, i: i.icon, run: () => { location.hash = '#/' + i.key; } }));
    const acts = [
      Auth.canWrite('tasks') && { g: 'Créer', l: 'Nouvelle tâche', i: 'plus', k: 'C', run: () => quickCreate('task') },
      Auth.canWrite('products') && { g: 'Créer', l: 'Nouvelle idée / retour', i: 'bulb', k: 'I', run: () => quickCreate('idea') },
      Auth.canWrite('products') && { g: 'Créer', l: 'Signaler un bug', i: 'bug', k: 'B', run: () => quickCreate('bug') },
      Auth.canWrite('products') && { g: 'Créer', l: 'Nouveau projet', i: 'box', k: 'P', run: () => quickCreate('project') },
      Auth.canWrite('planning') && { g: 'Créer', l: 'Nouveau créneau', i: 'cal', run: () => quickCreate('event') },
      { g: 'Actions', l: 'Exporter le récap (pour Claude)', i: 'download', run: exportRecap },
      { g: 'Actions', l: 'Changer de thème', i: 'sun', run: toggleTheme },
      { g: 'Actions', l: 'Raccourcis clavier', i: 'key', k: '?', run: shortcutsHelp }
    ].filter(Boolean);
    const projs = D.products.map(p => ({ g: 'Projets', l: p.name, html: pico(p, 18), run: () => { location.hash = '#/products/' + p.id; } }));
    const searchables = () => [].concat(
      D.tasks.filter(t => t.status !== 'done').map(t => ({ g: 'Tâches', l: t.title, sub: prodName(t.productId), i: 'check', run: () => editModal({ col: 'tasks', title: t.title, fields: taskF(), doc: t, required: 'title', section: 'tasks' }) })),
      D.items.map(it => ({ g: ITEM_KINDS[it.kind][0] + 's', l: it.title, sub: prodName(it.productId), i: ITEM_KINDS[it.kind][1], run: () => { location.hash = '#/products/' + it.productId + '/' + (it.kind === 'bug' ? 'bugs' : 'ideas'); } })),
      D.notes.map(n => ({ g: 'Notes', l: n.title, sub: prodName(n.productId), i: 'file', run: () => { ui.note[n.productId] = n.id; location.hash = '#/products/' + n.productId + '/notes'; } }))
    );
    const ov = document.createElement('div'); ov.className = 'cmdk';
    ov.innerHTML = '<div class="cmdk-box"><div class="cmdk-in">' + ic('search') + '<input placeholder="Rechercher ou lancer une action…" autocomplete="off"><kbd>Échap</kbd></div><div class="cmdk-list"></div></div>';
    document.body.appendChild(ov);
    const inp = ov.querySelector('input'), listEl = ov.querySelector('.cmdk-list');
    let shown = [], sel = 0;
    const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const render = () => {
      const q = norm(inp.value.trim());
      const pool = q ? acts.concat(projs, nav, searchables()) : acts.concat(projs, nav);
      shown = (q ? pool.filter(x => norm(x.l + ' ' + (x.sub || '')).includes(q)) : pool).slice(0, 40);
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      let g = '';
      listEl.innerHTML = shown.map((x, i) => (x.g !== g ? '<div class="cmdk-g">' + esc(g = x.g) + '</div>' : '') + '<div class="cmdk-it' + (i === sel ? ' on' : '') + '" data-i="' + i + '">' + (x.html || ic(x.i)) + '<span class="grow">' + esc(x.l) + (x.sub ? ' <span class="muted">· ' + esc(x.sub) + '</span>' : '') + '</span>' + (x.k ? '<kbd>' + x.k + '</kbd>' : '') + '</div>').join('') || '<div class="cmdk-empty">Aucun résultat</div>';
      const on = listEl.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    };
    const close = () => ov.remove();
    const go = i => { const x = shown[i]; if (!x) return; close(); x.run(); };
    inp.oninput = () => { sel = 0; render(); };
    inp.onkeydown = e => {
      if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
      else if (e.key === 'Enter') go(sel);
      else if (e.key === 'Escape') close();
    };
    listEl.onclick = e => { const it = e.target.closest('[data-i]'); if (it) go(+it.dataset.i); };
    ov.onmousedown = e => { if (e.target === ov) close(); };
    render(); inp.focus();
  }
  function toggleTheme() { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = t; localStorage.setItem('vx-theme', t); }
  function shortcutsHelp() {
    const rows = [['Ctrl K', 'Palette : rechercher, naviguer, créer'], ['C', 'Nouvelle tâche'], ['I', 'Nouvelle idée / retour'], ['B', 'Signaler un bug'], ['P', 'Nouveau projet'], ['/', 'Aller au champ d\'ajout rapide'], ['G puis A', 'Accueil'], ['G puis P', 'Projets'], ['G puis T', 'Tâches'], ['G puis L', 'Planning'], ['G puis F', 'Finances'], ['?', 'Cette aide']];
    modal({ title: 'Raccourcis clavier', width: 440, body: '<div class="list">' + rows.map(([k, l]) => '<div class="it"><span class="grow">' + l + '</span>' + k.split(' ').map(x => x === 'puis' ? '<span class="muted" style="font-size:12px">puis</span>' : '<kbd>' + x + '</kbd>').join(' ') + '</div>').join('') + '</div>' });
  }
  let gPending = 0;
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
    const tg = e.target, typing = tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable);
    if (typing || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.modal,.cmdk') || !Auth.me) return;
    const k = e.key.toLowerCase();
    if (gPending && Date.now() - gPending < 1200) {
      gPending = 0;
      const map = { a: 'dashboard', p: 'products', t: 'tasks', l: 'planning', f: 'finances', e: 'team' };
      if (map[k]) { location.hash = '#/' + map[k]; e.preventDefault(); }
      return;
    }
    if (k === 'g') { gPending = Date.now(); return; }
    if (k === 'c' && Auth.canWrite('tasks')) { e.preventDefault(); quickCreate('task'); }
    else if (k === 'i' && Auth.canWrite('products')) { e.preventDefault(); quickCreate('idea'); }
    else if (k === 'b' && Auth.canWrite('products')) { e.preventDefault(); quickCreate('bug'); }
    else if (k === 'p' && Auth.canWrite('products')) { e.preventDefault(); quickCreate('project'); }
    else if (k === '/') { const q = document.querySelector('#qt,#qi,#q'); if (q) { e.preventDefault(); q.focus(); } }
    else if (e.key === '?') shortcutsHelp();
  });

  // Barre latérale : liste des projets (façon Linear/Notion)
  function renderSideProjects() {
    const el = $('#sideProj'); if (!el) return;
    if (!Auth.canRead('products')) { el.innerHTML = ''; return; }
    const act = current.section === 'products' ? current.params[0] : null;
    const order = { 'en dev': 0, 'publié': 1, 'idée': 2, 'en pause': 3, 'abandonné': 4 };
    const ps = [...D.products].sort((a, b) => (order[a.status] ?? 5) - (order[b.status] ?? 5) || a.name.localeCompare(b.name));
    el.innerHTML = '<div class="sep">Projets' + (Auth.canWrite('products') ? '<button class="icon-btn sm" id="sideNewP" title="Nouveau projet (P)">' + ic('plus') + '</button>' : '') + '</div>' +
      ps.map(p => { const n = D.tasks.filter(t => t.productId === p.id && t.status !== 'done').length; return '<a href="#/products/' + esc(p.id) + '" class="' + (act === p.id ? 'on' : '') + (p.status === 'en pause' || p.status === 'abandonné' ? ' faded' : '') + '">' + pico(p, 18) + '<span class="grow">' + esc(p.name) + '</span>' + (n ? '<span class="cnt">' + n + '</span>' : '') + '</a>'; }).join('') +
      (!ps.length ? '<div class="muted" style="font-size:12px;padding:4px 10px">Aucun projet</div>' : '');
    const b = $('#sideNewP'); if (b) b.onclick = e => { e.preventDefault(); quickCreate('project'); };
  }

  // ======================= SHELL =======================
  function navItems() {
    const items = MODULES.filter(m => Auth.canRead(m.key)).map(m => ({ key: m.key, label: m.label, icon: m.icon }));
    if (Auth.isAdmin()) items.push({ sep: 'Administration' }, { key: 'admin', label: 'Comptes', icon: 'shield' }, { key: 'settings', label: 'Réglages', icon: 'gear' });
    return items;
  }
  function renderShell() {
    const p = Auth.profile;
    $('#brandName').innerHTML = esc(CFG.company.name) + '<span class="vx-ver" title="Version de VinX Labs">v' + esc(window.VX_VERSION || '') + '</span><small>Studio</small>';
    const main = navItems(), admin = main.findIndex(i => i.sep);
    const link = i => '<a href="#/' + i.key + '" data-k="' + i.key + '">' + ic(i.icon) + esc(i.label) + '</a>';
    $('#nav').innerHTML = '<div class="side-actions"><button class="btn new-btn" id="newBtn">' + ic('plus') + 'Nouveau</button><button class="btn search-btn" id="cmdBtn" title="Rechercher (Ctrl K)">' + ic('search') + '<kbd>Ctrl K</kbd></button></div>' +
      (admin < 0 ? main : main.slice(0, admin)).map(link).join('') + '<div id="sideProj"></div>' +
      (admin < 0 ? '' : '<div class="sep">Administration</div>' + main.slice(admin + 1).map(link).join(''));
    $('#newBtn').onclick = e => { e.stopPropagation(); newMenu($('#newBtn')); };
    $('#cmdBtn').onclick = openPalette;
    $('#me').innerHTML = '<div class="av">' + esc(initials(p.name)) + '</div><div><div class="n">' + esc(p.name) + '</div><div class="t">' + esc(p.title || (p.role === 'admin' ? 'Administrateur' : 'Membre')) + '</div></div>' +
      '<div class="menu" id="meMenu"><button data-m="theme">' + ic('sun') + 'Changer de thème</button><button data-m="keys">' + ic('key') + 'Raccourcis clavier</button><button data-m="pw">' + ic('key') + 'Changer mon mot de passe</button><button data-m="out">' + ic('out') + 'Se déconnecter</button></div>';
    $('#me').onclick = e => { if (!e.target.closest('.menu')) $('#meMenu').classList.toggle('open'); };
    document.addEventListener('click', e => { if (!e.target.closest('#me')) { const mm = $('#meMenu'); if (mm) mm.classList.remove('open'); } });
    $('#meMenu').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      $('#meMenu').classList.remove('open');
      if (b.dataset.m === 'out') Auth.logout();
      if (b.dataset.m === 'theme') toggleTheme();
      if (b.dataset.m === 'keys') shortcutsHelp();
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
    document.querySelectorAll('#nav a[data-k]').forEach(a => a.classList.toggle('on', a.dataset.k === key && !(key === 'products' && current.params[0])));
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
    const ae = document.activeElement, fid = ae && ae.id && v.contains(ae) && /^(INPUT|TEXTAREA)$/.test(ae.tagName) ? ae.id : null, fval = fid ? ae.value : '';
    view.render(v, current.params || []);
    renderSideProjects();
    if (fid) { const q = document.getElementById(fid); if (q) { q.value = fval; q.focus(); try { q.setSelectionRange(fval.length, fval.length); } catch (e) {} } }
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
    COLS.forEach(col => Store.subscribe(col, list => { D[col] = list; schedule(); clearTimeout(window.__vxRem); window.__vxRem = setTimeout(checkReminders, 800); }));
    Accounts.subscribe(list => { D.users = list; schedule(); });
    window.addEventListener('hashchange', route);
    route();
  });
})();
