/* ============================================================
   VinX Labs — Configuration
   ------------------------------------------------------------
   Colle ici la config de TON projet Firebase (console Firebase →
   Paramètres du projet → Tes applications → Web).
   Tant que apiKey est vide, l'application tourne en MODE DÉMO :
   tout est stocké dans le navigateur (localStorage), compte admin/admin.
   ============================================================ */
window.VX_CONFIG = {
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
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
