// UNIVERSAL DARK MODE - V6 FINAL
function applyTheme(){
  var isDark = localStorage.getItem('darkMode') === 'on' || localStorage.getItem('setting_dark') === 'on';
  if(isDark){ document.body.classList.add('dark-mode'); }
  else { document.body.classList.remove('dark-mode'); }
}
(function(){
  var style = document.createElement('style');
  style.innerHTML = `
    body.dark-mode{background:#000 !important}

    /* SAB KUCH DARK */
    body.dark-mode *:not(img):not(video){
      background-color:#111 !important;
      color:#fff !important;
      border-color:#222 !important;
    }

    /* Menu, Header, Bottom - Pura Black */
    body.dark-mode .menu, body.dark-mode .sidebar, body.dark-mode .drawer,
    body.dark-mode header, body.dark-mode .topbar, body.dark-mode .bottomnav,
    body.dark-mode .menu *, body.dark-mode .sidebar *, body.dark-mode header *{
      background-color:#000 !important;
    }

    /* BACK ARROW + ICONS - Ab dikhenge */
    body.dark-mode i, body.dark-mode svg, body.dark-mode .back-btn,
    body.dark-mode .back-arrow, body.dark-mode .back, body.dark-mode .arrow{
      color:#fff !important;
      fill:#fff !important;
      background-color:#000 !important;
    }

    /* Buttons */
    body.dark-mode button{ background-color:#222 !important; color:#fff !important; }
    body.dark-mode input, body.dark-mode textarea{
      background-color:#111 !important; color:#fff !important;
    }
  `;
  document.head.appendChild(style);
  if(document.body){ applyTheme(); } else { document.addEventListener('DOMContentLoaded', applyTheme); }
})();
