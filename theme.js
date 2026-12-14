// GLOBAL THEME - FINAL FIX
function applyTheme(){
  var isDark = localStorage.getItem('darkMode') === 'on' || localStorage.getItem('setting_dark') === 'on';
  if(isDark){ document.body.classList.add('dark-mode'); }
  else { document.body.classList.remove('dark-mode'); }
}
(function(){
  var style = document.createElement('style');
  style.innerHTML = `
    body.dark-mode{background:#000 !important;color:#fff !important}
    body.dark-mode .wrap, body.dark-mode .container, body.dark-mode main{background:#000 !important}

    /* 1. HOME - Feed Posts */
    body.dark-mode .post, body.dark-mode .feed-item, body.dark-mode .card{background:#111 !important;border-color:#222 !important;color:#fff !important}
    body.dark-mode .post *, body.dark-mode .card *{color:#fff !important}
    body.dark-mode .post small, body.dark-mode .post span{color:#aaa !important}

    /* 2. CREATE - Photo/Video Buttons */
    body.dark-mode button{background:#222 !important;color:#fff !important;border-color:#333 !important}
    body.dark-mode .upload-btn, body.dark-mode .opt-btn{background:#222 !important;color:#fff !important}
    body.dark-mode textarea, body.dark-mode input{background:#111 !important;color:#fff !important;border-color:#333 !important}

    /* 3. PROFILE - Bio */
    body.dark-mode .bio, body.dark-mode .bio *, body.dark-mode p{color:#fff !important}
    body.dark-mode .bio{color:#ccc !important}
    body.dark-mode .stats span, body.dark-mode .stats b{color:#fff !important}

    /* 4. MENU - Pura Black */
    body.dark-mode .menu{background:#000 !important;width:100% !important;height:100vh !important}
    body.dark-mode .menu button{background:#000 !important;color:#fff !important;border-color:#111 !important}

    /* Bottom Nav */
    body.dark-mode .bottomnav, body.dark-mode .bottom-nav{background:#000 !important;border-color:#222 !important}
    body.dark-mode .bottomnav *, body.dark-mode .bottom-nav *{color:#fff !important}
    body.dark-mode .topbar, body.dark-mode header{background:#000 !important}
  `;
  document.head.appendChild(style);
  if(document.body){ applyTheme(); } else { document.addEventListener('DOMContentLoaded', applyTheme); }
})();
