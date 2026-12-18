// profile.js - Global Profile Opener
// Home, Comment, Search, Alerts - Everywhere
// Click on name or DP -> user-profile.html?uid=UID

document.addEventListener("click", function(e){
  // Follow / Like / Comment button hai to profile mat kholo
  if(e.target.closest('[data-action="follow"]')) return;
  if(e.target.closest('[data-action="like"]')) return;
  if(e.target.closest('[data-action="comment"]')) return;
  if(e.target.closest('[data-action="share"]')) return;

  var p = e.target.closest('[data-action="profile"]');
  if(p){
    var uid = p.getAttribute("data-uid");
    if(uid) openUserProfile(uid);
    return;
  }

  // Comment / Search wali DP
  var ava = e.target.closest('.c-ava, .post-ava, .search-ava');
  if(ava){
    var uid2 = ava.getAttribute("data-uid");
    if(uid2) openUserProfile(uid2);
    return;
  }
});

function openUserProfile(uid){
  if(!uid) return;
  if(typeof myUid !== "undefined" && uid === myUid){
    window.location.href = 'profile.html';
  } else {
    window.location.href = 'user-profile.html?uid=' + uid;
  }
      }
