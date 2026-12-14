// MULBERRY - UNIVERSAL DARK MODE V7 - FUTURE PROOF
function applyTheme(){
  var isDark = localStorage.getItem('darkMode') === 'on' || localStorage.getItem('setting_dark') === 'on';
  if(isDark){ document.body.classList.add('dark-mode'); }
  else { document.body.classList.remove('dark-mode'); }
}
(function(){
  var style = document.createElement('style');
  style.innerHTML = `
    /* ===== BASE ===== */
    body.dark-mode, body.dark-mode html{background:#000 !important;color:#fff !important}
    body.dark-mode ::-webkit-scrollbar{background:#000 !important}
    body.dark-mode ::placeholder{color:#888 !important;opacity:1 !important}
    body.dark-mode ::selection{background:#333 !important;color:#fff !important}

    /* ===== SAB HTML TAGS - Jo bhi banao ge, Dark hoga ===== */
    body.dark-mode div, body.dark-mode section, body.dark-mode article, body.dark-mode aside,
    body.dark-mode main, body.dark-mode form, body.dark-mode ul, body.dark-mode ol, body.dark-mode li,
    body.dark-mode table, body.dark-mode tr, body.dark-mode td, body.dark-mode th, body.dark-mode thead, body.dark-mode tbody,
    body.dark-mode fieldset, body.dark-mode legend, body.dark-mode label, body.dark-mode span, body.dark-mode p,
    body.dark-mode h1, body.dark-mode h2, body.dark-mode h3, body.dark-mode h4, body.dark-mode h5, body.dark-mode h6,
    body.dark-mode a, body.dark-mode b, body.dark-mode strong, body.dark-mode small, body.dark-mode em, body.dark-mode i{
      background-color:#111 !important;color:#fff !important;border-color:#222 !important;
    }
    body.dark-mode img, body.dark-mode video{background-color:transparent !important}
    body.dark-mode svg, body.dark-mode svg *{fill:#fff !important;background-color:transparent !important;color:#fff !important}
    body.dark-mode path{fill:#fff !important}

    /* ===== HEADER / NAV / MENU / FOOTER - Pura Black ===== */
    body.dark-mode header, body.dark-mode nav, body.dark-mode footer, body.dark-mode .topbar,
    body.dark-mode .navbar, body.dark-mode .bottomnav, body.dark-mode .bottom-nav, body.dark-mode .tabbar,
    body.dark-mode .menu, body.dark-mode .sidebar, body.dark-mode .drawer, body.dark-mode .sidenav,
    body.dark-mode .header, body.dark-mode .footer, body.dark-mode .app-bar, body.dark-mode .toolbar{
      background-color:#000 !important;
    }
    body.dark-mode header *, body.dark-mode nav *, body.dark-mode footer *,
    body.dark-mode .menu *, body.dark-mode .sidebar *, body.dark-mode .drawer *,
    body.dark-mode .topbar *, body.dark-mode .bottomnav *, body.dark-mode .bottom-nav *{
      background-color:#000 !important;color:#fff !important;
    }

    /* ===== CARDS / BOXES / CONTAINERS - Sab ke naam ===== */
    body.dark-mode .card, body.dark-mode .box, body.dark-mode .container, body.dark-mode .wrap,
    body.dark-mode .wrapper, body.dark-mode .panel, body.dark-mode .post, body.dark-mode .feed-item,
    body.dark-mode .feed, body.dark-mode .item, body.dark-mode .list-item, body.dark-mode .row,
    body.dark-mode .setting-card, body.dark-mode .setting-item, body.dark-mode .setting-row,
    body.dark-mode .profile-card, body.dark-mode .user-card, body.dark-mode .comment, body.dark-mode .reply,
    body.dark-mode .notification, body.dark-mode .alert-item, body.dark-mode .message, body.dark-mode .chat-bubble,
    body.dark-mode .story, body.dark-mode .reel, body.dark-mode .video-card, body.dark-mode .grid-item{
      background-color:#111 !important;color:#fff !important;border-color:#222 !important;
    }
    body.dark-mode .card *, body.dark-mode .box *, body.dark-mode .post *, body.dark-mode .item *,
    body.dark-mode .setting-card *, body.dark-mode .setting-item *{
      background-color:#111 !important;color:#fff !important;
    }

    /* ===== BUTTONS / INPUTS / FORMS - Future wale bhi ===== */
    body.dark-mode button, body.dark-mode .btn, body.dark-mode .button, body.dark-mode .btn-primary,
    body.dark-mode .btn-secondary, body.dark-mode .action-btn, body.dark-mode .icon-btn,
    body.dark-mode .upload-btn, body.dark-mode .opt-btn, body.dark-mode .type-btn, body.dark-mode .tab-btn,
    body.dark-mode .chip, body.dark-mode .badge, body.dark-mode .tag, body.dark-mode .pill{
      background-color:#222 !important;color:#fff !important;border-color:#333 !important;
    }
    body.dark-mode input, body.dark-mode textarea, body.dark-mode select, body.dark-mode .input,
    body.dark-mode .search-box, body.dark-mode .search-input, body.dark-mode .form-control{
      background-color:#111 !important;color:#fff !important;border-color:#333 !important;
    }

    /* ===== MODAL / POPUP / DROPDOWN / TOOLTIP / SHEET - Future ===== */
    body.dark-mode .modal, body.dark-mode .popup, body.dark-mode .dialog, body.dark-mode .overlay,
    body.dark-mode .dropdown, body.dark-mode .dropdown-menu, body.dark-mode .menu-popup,
    body.dark-mode .tooltip, body.dark-mode .toast, body.dark-mode .snackbar,
    body.dark-mode .bottom-sheet, body.dark-mode .sheet, body.dark-mode .alert-box,
    body.dark-mode .confirm-box, body.dark-mode .filter-box{
      background-color:#111 !important;color:#fff !important;border-color:#222 !important;
    }
    body.dark-mode .modal *, body.dark-mode .popup *, body.dark-mode .dropdown *{
      background-color:#111 !important;color:#fff !important;
    }

    /* ===== BACK BUTTON / ARROWS / ICONS ===== */
    body.dark-mode .back-btn, body.dark-mode .back-arrow, body.dark-mode .back, body.dark-mode .arrow,
    body.dark-mode .close-btn, body.dark-mode .back-button{
      background-color:#000 !important;color:#fff !important;fill:#fff !important;
    }

    /* ===== PROFILE SPECIFIC ===== */
    body.dark-mode .bio, body.dark-mode .bio *, body.dark-mode .username, body.dark-mode .stats,
    body.dark-mode .stats *, body.dark-mode .followers, body.dark-mode .following{
      background-color:transparent !important;color:#fff !important;
    }
    body.dark-mode .bio{color:#ccc !important}

    /* ===== TOGGLE / SWITCH ===== */
    body.dark-mode .toggle, body.dark-mode .switch, body.dark-mode .toggle-track{
      background-color:#333 !important;
    }
    body.dark-mode .toggle.active, body.dark-mode .switch.active, body.dark-mode .toggle.on{
      background-color:#4CAF50 !important;
    }
  `;
  document.head.appendChild(style);
  if(document.body){ applyTheme(); } else { document.addEventListener('DOMContentLoaded', applyTheme); }
})();
