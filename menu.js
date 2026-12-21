(function () {
  var html =
    '<div id="menuOverlay" onclick="closeMenu()" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:50"></div>' +
    '<div id="sideMenu" style="position:fixed;top:0;left:-75%;width:75%;max-width:300px;height:100%;background:#fff;z-index:60;transition:left 0.3s ease;box-shadow:5px 0 20px rgba(0,0,0,0.2);padding:20px 0;overflow-y:auto">' +
    '<div style="padding:0 20px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee"><b style="font-size:16px">Menu</b><button onclick="closeMenu()" style="background:#f0f0f0;border:none;width:32px;height:32px;border-radius:50%;font-size:16px;cursor:pointer">X</button></div>' +
    '<button onclick="openEditProfile()" style="width:100%;display:flex;align-items:center;gap:14px;padding:16px 20px;background:none;border:none;text-align:left;cursor:pointer"><span><b style="font-size:15px;display:block">Edit Profile</b><span style="font-size:12px;color:#888">Change Name, Bio, Photo</span></span></button>' +
    '<button onclick="menuGoSettings()" style="width:100%;display:flex;align-items:center;gap:14px;padding:16px 20px;background:none;border:none;text-align:left;cursor:pointer"><span><b style="font-size:15px;display:block">Settings</b><span style="font-size:12px;color:#888">Professional Account</span></span></button>' +
    '<button onclick="shareProfile()" style="width:100%;display:flex;align-items:center;gap:14px;padding:16px 20px;background:none;border:none;text-align:left;cursor:pointer"><span><b style="font-size:15px;display:block">Share Profile</b><span style="font-size:12px;color:#888">Send Link To Friends</span></span><span style="margin-left:auto;color:#999">></span></button>' +
    '<div style="height:1px;background:#eee;margin:12px 20px"></div>' +
    '<button onclick="doLogout()" style="width:100%;display:flex;align-items:center;gap:14px;padding:16px 20px;background:none;border:none;text-align:left;cursor:pointer"><span><b style="font-size:15px;display:block;color:#e11d48">Log Out</b><span style="font-size:12px;color:#888">Sign Out</span></span></button>' +
    '</div>';
  document.body.insertAdjacentHTML("beforeend", html);

  window.openMenu = function () {
    document.getElementById("sideMenu").style.left = "0";
    document.getElementById("menuOverlay").style.display = "block";
  };
  window.closeMenu = function () {
    document.getElementById("sideMenu").style.left = "-75%";
    document.getElementById("menuOverlay").style.display = "none";
  };
  window.openEditProfile = function () {
    sessionStorage.setItem("returnToMenu", "1");
    location.href = "edit-profile.html";
  };
  window.menuGoSettings = function () {
    sessionStorage.setItem("returnToMenu", "1");
    location.href = "settings.html";
  };
  window.shareProfile = function () {
    var uid = "";
    if (window.firebase && firebase.auth && firebase.auth().currentUser)
      uid = firebase.auth().currentUser.uid;
    if (!uid && typeof myUid !== "undefined") uid = myUid;
    if (!uid) return;
    var link = location.origin + location.pathname.replace(/[^/]*$/, "") + "user-profile.html?id=" + uid;
    if (navigator.share) {
      navigator.share({ title: "My Mulberry Profile", text: "Check My Profile", url: link });
    } else {
      navigator.clipboard.writeText(link);
      alert("Profile Link Copied!");
    }
    closeMenu();
  };
  window.doLogout = async function () {
    if (!confirm("Do You want to logout?")) return;
    try {
      if (window.firebase && firebase.auth) await firebase.auth().signOut();
    } catch (e) {}
    localStorage.removeItem("mulberry_username");
    localStorage.removeItem("mulberry_bio");
    localStorage.removeItem("mulberry_photo");
    sessionStorage.removeItem("returnToMenu");
    window.location.href = "login.html";
  };

  function checkReturn() {
    if (sessionStorage.getItem("returnToMenu") === "1") {
      sessionStorage.removeItem("returnToMenu");
      openMenu();
    }
  }
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) checkReturn();
  });
  var nav = performance.getEntriesByType("navigation")[0];
  if (nav && nav.type === "back_forward") checkReturn();
})();
