// GLOBAL THEME - Controls Whole App
// PROJECT: Mulberry App

function applyTheme(){
  var isDark = localStorage.getItem('darkMode') === 'on' || localStorage.getItem('setting_dark') === 'on';
  if(isDark){
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

(function(){
  var style = document.createElement('style');
  style.innerHTML = `
    body.dark-mode{background:#000 !important;color:#fff !important}
    body.dark-mode .wrap{background:#000 !important}
    body.dark-mode .menu{background:#111 !important;border-color:#222 !important}
    body.dark-mode .menu button{background:#111 !important;color:#fff !important}
    body.dark-mode .topbar{background:#000 !important}
    body.dark-mode .bottomnav{background:#000 !important;border-color:#222 !important}
    body.dark-mode .card{background:#111 !important;border-color:#222 !important}
    body.dark-mode input, body.dark-mode textarea{background:#111 !important;color:#fff !important}
  `;
  document.head.appendChild(style);

  if(document.body){
    applyTheme();
  } else {
    document.addEventListener('DOMContentLoaded', applyTheme);
  }
})();
