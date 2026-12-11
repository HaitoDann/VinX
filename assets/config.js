/* ============================================================
   VinX Labs — Configuration
   ------------------------------------------------------------
   Colle ici la config de TON projet Firebase (console Firebase →
   Paramètres du projet → Tes applications → Web).
   Tant que apiKey est vide, l'application tourne en MODE DÉMO :
   tout est stocké dans le navigateur (localStorage), compte admin/admin.
   ============================================================ */
// Version de VinX Labs (SemVer) — à incrémenter à chaque mise à jour,
// en même temps que les ?v= dans index.html et login.html (cache).
window.VX_VERSION = '1.8.0';  // voir CHANGELOG.md

window.VX_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyDqfK8yypzZ5eKZ_zmZzLaE9rbuj8V0Qlk',
    authDomain: 'vinx-labs.firebaseapp.com',
    projectId: 'vinx-labs',
    storageBucket: 'vinx-labs.firebasestorage.app',
    messagingSenderId: '991842268208',
    appId: '1:991842268208:web:2d566006020832172569f5'
  },
  // Domaine interne : le pseudo devient "<pseudo>@vinx.local" pour Firebase Auth.
  // Aucune vraie adresse e-mail n'est utilisée.
  userDomain: 'vinx.local',
  company: {
    name: 'VinX Labs',
    currency: 'EUR',
    vatRate: 20,
    siret: '',
    address: '',
    email: ''
  }
};
