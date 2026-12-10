/* ============================================================
   VinX Labs — Noyau : authentification, comptes, droits, données
   ------------------------------------------------------------
   Système de comptes repris d'ARCHI (PlaZma) :
   - connexion par NOM D'UTILISATEUR (pseudo → "<pseudo>@vinx.local")
   - profil users/{uid} : { name, username, role:'admin'|'member',
       disabled, title, sections:{ <module>: 'edit'|'view' } }
   - l'admin crée les comptes via une app Firebase secondaire
     (il reste connecté), chacun change son propre mot de passe.
   - la protection réelle = firestore.rules (voir SECURITE.md).
   Sans config Firebase → MODE DÉMO local (localStorage).
   ============================================================ */
(function () {
  'use strict';
  const CFG = window.VX_CONFIG || {};
  const DOMAIN = CFG.userDomain || 'vinx.local';
  const DEMO = !(CFG.firebase && CFG.firebase.apiKey) || !window.firebase;

  // Modules métier (clé = section de droits)
  const MODULES = [
    { key: 'dashboard', label: 'Tableau de bord', icon: 'grid' },
    { key: 'clients',   label: 'Clients',         icon: 'users' },
    { key: 'projects',  label: 'Projets',         icon: 'folder' },
    { key: 'tasks',     label: 'Tâches',          icon: 'check' },
    { key: 'invoices',  label: 'Devis & factures',icon: 'file' },
    { key: 'expenses',  label: 'Dépenses',        icon: 'wallet' },
    { key: 'team',      label: 'Équipe',          icon: 'id' }
  ];
  const SECTION_KEYS = MODULES.map(m => m.key);
  const PRESETS = {
    'Direction':   { dashboard: 'edit', clients: 'edit', projects: 'edit', tasks: 'edit', invoices: 'edit', expenses: 'edit', team: 'edit' },
    'Commercial':  { dashboard: 'view', clients: 'edit', projects: 'view', tasks: 'edit', invoices: 'edit', team: 'view' },
    'Chef de projet': { dashboard: 'view', clients: 'view', projects: 'edit', tasks: 'edit', team: 'view' },
    'Collaborateur':  { projects: 'view', tasks: 'edit', team: 'view' },
    'Comptable':   { dashboard: 'view', clients: 'view', invoices: 'edit', expenses: 'edit' }
  };

  const normUser = u => String(u || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
  const toEmail = u => normUser(u) + '@' + DOMAIN;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  // ---------------- Profil courant & droits ----------------
  let me = null;        // { uid, username }
  let profile = null;
  const isAdmin = () => !!profile && profile.role === 'admin' && !profile.disabled;
  function level(section) {
    if (!profile || profile.disabled) return null;
    if (profile.role === 'admin') return 'edit';
    const v = profile.sections && profile.sections[section];
    return v === 'edit' || v === true ? 'edit' : v === 'view' ? 'view' : null;
  }
  const canRead = s => !!level(s);
  const canWrite = s => level(s) === 'edit';

  // ======================= MODE FIREBASE =======================
  let fb = null, auth = null, db = null;
  if (!DEMO) {
    fb = firebase.apps.length ? firebase.app() : firebase.initializeApp(CFG.firebase);
    auth = firebase.auth(); db = firebase.firestore();
    try { db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}
  }

  // ======================= MODE DÉMO ===========================
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  };
  async function sha(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vx:' + s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function demoEnsureSeed() {
    const users = LS.get('vx-demo-users', null);
    if (users) return;
    LS.set('vx-demo-users', {
      u_admin: { name: 'Administrateur', username: 'admin', role: 'admin', disabled: false, title: 'Fondateur', sections: {}, pw: await sha('admin'), createdAt: Date.now() }
    });
    if (window.VX_SEED) window.VX_SEED(LS);
  }

  // ---------------- API d'authentification ----------------
  const Auth = {
    DEMO, DOMAIN, normUser,
    async login(username, pw) {
      if (DEMO) {
        await demoEnsureSeed();
        const users = LS.get('vx-demo-users', {});
        const id = Object.keys(users).find(k => users[k].username === normUser(username));
        if (!id || users[id].pw !== await sha(pw)) throw { code: 'auth/invalid-credential' };
        if (users[id].disabled) throw { code: 'auth/user-disabled' };
        sessionStorage.setItem('vx-demo-session', id);
        return;
      }
      await auth.signInWithEmailAndPassword(toEmail(username), pw);
    },
    async logout() {
      if (DEMO) sessionStorage.removeItem('vx-demo-session');
      else await auth.signOut();
      location.replace('login.html');
    },
    // Résout la session : renvoie { user, profile } ou null
    ready() {
      if (DEMO) {
        return demoEnsureSeed().then(() => {
          const id = sessionStorage.getItem('vx-demo-session');
          const u = id && LS.get('vx-demo-users', {})[id];
          if (!u) return null;
          me = { uid: id, username: u.username };
          profile = Object.assign({}, u); delete profile.pw;
          return { user: me, profile };
        });
      }
      return new Promise(res => {
        const off = auth.onAuthStateChanged(async u => {
          off();
          if (!u) return res(null);
          me = { uid: u.uid, username: (u.email || '').split('@')[0] };
          try { const s = await db.collection('users').doc(u.uid).get(); profile = s.exists ? s.data() : null; }
          catch (e) { profile = null; }
          res({ user: me, profile });
        });
      });
    },
    async changePassword(cur, nw) {
      if (nw.length < 6) throw { code: 'auth/weak-password' };
      if (DEMO) {
        const users = LS.get('vx-demo-users', {});
        if (users[me.uid].pw !== await sha(cur)) throw { code: 'auth/wrong-password' };
        users[me.uid].pw = await sha(nw); LS.set('vx-demo-users', users); return;
      }
      const u = auth.currentUser;
      await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, cur));
      await u.updatePassword(nw);
    },
    get me() { return me; }, get profile() { return profile; },
    isAdmin, level, canRead, canWrite
  };

  // ---------------- Gestion des comptes (admin) ----------------
  const Accounts = {
    subscribe(cb) {
      if (DEMO) {
        const emit = () => { const u = LS.get('vx-demo-users', {}); cb(Object.keys(u).map(id => { const p = Object.assign({ id }, u[id]); delete p.pw; return p; })); };
        emit(); return Bus.on('users', emit);
      }
      return db.collection('users').onSnapshot(s => cb(s.docs.map(d => Object.assign({ id: d.id }, d.data()))));
    },
    async create({ name, username, password, role, title, sections }) {
      username = normUser(username);
      if (!username) throw new Error('Nom d\'utilisateur invalide.');
      if (!password || password.length < 6) throw new Error('Mot de passe : 6 caractères minimum.');
      const prof = { name: name || username, username, role: role || 'member', title: title || '', disabled: false, sections: sections || {}, createdAt: Date.now() };
      if (DEMO) {
        const users = LS.get('vx-demo-users', {});
        if (Object.values(users).some(u => u.username === username)) throw new Error('Ce nom d\'utilisateur existe déjà.');
        users['u_' + uid()] = Object.assign(prof, { pw: await sha(password) });
        LS.set('vx-demo-users', users); Bus.emit('users'); return;
      }
      // App secondaire : l'admin reste connecté pendant la création.
      const sec = firebase.apps.find(a => a.name === 'secondary') || firebase.initializeApp(CFG.firebase, 'secondary');
      const cred = await sec.auth().createUserWithEmailAndPassword(toEmail(username), password);
      await db.collection('users').doc(cred.user.uid).set(prof);
      await sec.auth().signOut();
    },
    async update(id, patch) {
      if (DEMO) {
        const users = LS.get('vx-demo-users', {});
        if (!users[id]) return;
        Object.assign(users[id], patch); LS.set('vx-demo-users', users); Bus.emit('users'); return;
      }
      await db.collection('users').doc(id).set(patch, { merge: true });
    },
    async resetPassword(id, pw) {   // démo uniquement (Firebase : voir SECURITE.md)
      if (!DEMO) throw new Error('Avec Firebase, recrée le compte (voir SECURITE.md).');
      const users = LS.get('vx-demo-users', {}); users[id].pw = await sha(pw); LS.set('vx-demo-users', users);
    },
    async remove(id) {
      if (DEMO) { const users = LS.get('vx-demo-users', {}); delete users[id]; LS.set('vx-demo-users', users); Bus.emit('users'); return; }
      await db.collection('users').doc(id).delete();
    }
  };

  // ---------------- Bus d'événements (démo) ----------------
  const Bus = {
    h: {},
    on(k, f) { (this.h[k] = this.h[k] || []).push(f); return () => { this.h[k] = this.h[k].filter(x => x !== f); }; },
    emit(k) { (this.h[k] || []).forEach(f => f()); }
  };
  window.addEventListener('storage', e => { if (e.key && e.key.startsWith('vx-')) Bus.emit(e.key === 'vx-demo-users' ? 'users' : e.key.replace('vx-data-', '')); });

  // ---------------- Données métier ----------------
  // Une collection Firestore par module : clients, projects, tasks, invoices, expenses
  const Store = {
    subscribe(col, cb) {
      if (DEMO) { const emit = () => cb(LS.get('vx-data-' + col, [])); emit(); return Bus.on(col, emit); }
      return db.collection(col).onSnapshot(s => cb(s.docs.map(d => Object.assign({ id: d.id }, d.data()))),
        e => { console.error(col, e); cb([]); });
    },
    async save(col, doc) {
      const d = Object.assign({}, doc);
      d.updatedAt = Date.now(); d.updatedBy = me && me.username;
      if (!d.id) { d.id = uid(); d.createdAt = Date.now(); }
      if (DEMO) {
        const arr = LS.get('vx-data-' + col, []);
        const i = arr.findIndex(x => x.id === d.id);
        if (i >= 0) arr[i] = d; else arr.push(d);
        LS.set('vx-data-' + col, arr); Bus.emit(col); return d;
      }
      const id = d.id; delete d.id;
      await db.collection(col).doc(id).set(d); return Object.assign({ id }, d);
    },
    async remove(col, id) {
      if (DEMO) { LS.set('vx-data-' + col, LS.get('vx-data-' + col, []).filter(x => x.id !== id)); Bus.emit(col); return; }
      await db.collection(col).doc(id).delete();
    }
  };

  window.VX = { CFG, DEMO, MODULES, SECTION_KEYS, PRESETS, Auth, Accounts, Store, uid };
})();
