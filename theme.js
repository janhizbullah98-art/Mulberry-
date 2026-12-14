// GLOBAL THEME - Controls Whole App
// PROJECT: Mulberry App

(function(){
  // 1. Check Dark Mode - If ON then Apply Dark
  if(localStorage.getItem('darkMode') === 'on'){
    document.body.classList.add('dark-mode');
  }

  // 2. Dark Mode Style - For All Pages
  var style = document.createElement('style');
  style.innerHTML = `
    body.dark-mode{background:#000 !important;color:#fff !important}
    body.dark-mode *{background-color:transparent !important;border-color:#222 !important;color:#fff !important}
    body.dark-mode a{color:#fff !important}
    body.dark-mode input, body.dark-mode textarea{background:#111 !important;color:#fff !important}
  `;
  document.head.appendChild(style);

  // 3. Load Privacy Settings
  window.privacySettings = {
    accountPrivate: localStorage.getItem('privacy_accountPrivate') === 'on',
    savedPrivate: localStorage.getItem('privacy_savedPrivate') === 'on',
    allowFollowing: localStorage.getItem('privacy_allowFollowing') !== 'off'
  };
})();
