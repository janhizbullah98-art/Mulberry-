// friend.js
function friendConfirm(title, text, onYes){
  var old = document.getElementById("friendConfirmModal");
  if(old) old.remove();

  var modal = document.createElement("div");
  modal.id = "friendConfirmModal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:500;padding:20px";
  modal.innerHTML =
    '<div style="background:#fff;width:100%;max-width:300px;border-radius:14px;padding:20px;text-align:center">' +
      '<h3 style="font-size:16px;margin-bottom:8px">' + title + '</h3>' +
      '<p style="font-size:13px;color:#65676b;margin-bottom:16px">' + text + '</p>' +
      '<div style="display:flex;gap:8px">' +
        '<button id="friendConfirmNo" style="flex:1;padding:10px;border:none;border-radius:8px;font-weight:700;cursor:pointer;background:#e4e6eb">Cancel</button>' +
        '<button id="friendConfirmYes" style="flex:1;padding:10px;border:none;border-radius:8px;font-weight:700;cursor:pointer;background:#e41e3f;color:#fff">Yes</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  document.getElementById("friendConfirmNo").onclick = function(){ modal.remove(); };
  modal.onclick = function(e){ if(e.target === modal) modal.remove(); };
  document.getElementById("friendConfirmYes").onclick = function(){
    modal.remove();
    onYes();
  };
}

async function doFriendAction(btn, targetUid){
  if(btn.dataset.busy === "1") return;
  btn.dataset.busy = "1";

  try{
    var myRef = db.collection("users").doc(myUid);
    var targetRef = db.collection("users").doc(targetUid);
    var mySnap = await myRef.get();
    var targetSnap = await targetRef.get();
    var me = mySnap.data() || {};
    var target = targetSnap.data() || {};

    var myFriends = me.friends || [];
    var targetFriends = target.friends || [];
    var mySent = me.sentRequests || [];
    var targetRequests = target.friendRequests || [];
    var myRequests = me.friendRequests || [];
    var targetSent = target.sentRequests || [];

    var state = "";
    var msg = "";

    if(myFriends.includes(targetUid)){
      state = "none";
      msg = "Unfriended";
      myFriends = myFriends.filter(function(id){ return id !== targetUid; });
      targetFriends = targetFriends.filter(function(id){ return id !== myUid; });
    } else if(mySent.includes(targetUid)){
      state = "none";
      msg = "Request cancelled";
      mySent = mySent.filter(function(id){ return id !== targetUid; });
      targetRequests = targetRequests.filter(function(id){ return id !== myUid; });
    } else if(myRequests.includes(targetUid)){
      state = "friends";
      msg = "You are now friends";
      myRequests = myRequests.filter(function(id){ return id !== targetUid; });
      targetSent = targetSent.filter(function(id){ return id !== myUid; });
      if(!myFriends.includes(targetUid)) myFriends.push(targetUid);
      if(!targetFriends.includes(myUid)) targetFriends.push(myUid);
    } else {
      state = "sent";
      msg = "Request sent";
      if(!mySent.includes(targetUid)) mySent.push(targetUid);
      if(!targetRequests.includes(myUid)) targetRequests.push(myUid);
    }

    document.querySelectorAll('[data-action="friend"][data-uid="'+targetUid+'"]').forEach(function(b){
      if(state === "friends"){ b.innerText = "✓ Friends"; b.className = "friend"; }
      else if(state === "sent"){ b.innerText = "Cancel Request"; b.className = "friend"; }
      else { b.innerText = "+ Add Friend"; b.className = "friend"; }
    });

    if(typeof profileUid !== "undefined" && profileUid === targetUid){
      var el = document.getElementById("cFriends");
      if(el) el.innerText = targetFriends.length;
    }
    if(typeof profileUid !== "undefined" && profileUid === myUid){
      var el2 = document.getElementById("cFriends");
      if(el2) el2.innerText = myFriends.length;
    }

    await myRef.update({
      friends: myFriends,
      friendsCount: myFriends.length,
      sentRequests: mySent,
      friendRequests: myRequests
    });
    await targetRef.update({
      friends: targetFriends,
      friendsCount: targetFriends.length,
      sentRequests: targetSent,
      friendRequests: targetRequests
    });

    if(typeof myData !== "undefined" && myData){
      myData.friends = myFriends;
      myData.sentRequests = mySent;
      myData.friendRequests = myRequests;
    }
    if(typeof userData !== "undefined" && userData && typeof profileUid !== "undefined" && profileUid === targetUid){
      userData.friends = targetFriends;
      userData.friendRequests = targetRequests;
      userData.sentRequests = targetSent;
    }

    showToast(msg);
  }catch(err){
    console.log("FRIEND ERROR", err);
    showToast("Error: " + err.message);
  }

  btn.dataset.busy = "";
}

document.addEventListener("click", function(e){
  var btn = e.target.closest('[data-action="friend"]');
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();

  var targetUid = btn.getAttribute("data-uid");
  if(!targetUid){ showToast("User id missing"); return; }
  if(typeof myUid === "undefined" || !myUid){ showToast("Login first"); return; }
  if(targetUid === myUid) return;

  var label = btn.innerText.trim();

  if(label === "✓ Friends" || label === "Friends"){
    friendConfirm(
      "Do you want to unfriend?",
      "This person will be removed from your friends list.",
      function(){ doFriendAction(btn, targetUid); }
    );
  } else if(label === "Cancel Request"){
    friendConfirm(
      "Do you want to cancel request?",
      "Your friend request will be cancelled.",
      function(){ doFriendAction(btn, targetUid); }
    );
  } else {
    doFriendAction(btn, targetUid);
  }
}, true);
