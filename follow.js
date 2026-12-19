// follow.js
document.addEventListener("click", async function(e){
  var btn = e.target.closest('[data-action="follow"]');
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();

  var targetUid = btn.getAttribute("data-uid");
  if(!targetUid){ showToast("User id missing"); return; }
  if(typeof myUid === "undefined" || !myUid){ showToast("Login first"); return; }
  if(targetUid === myUid) return;
  if(btn.dataset.busy === "1") return;
  btn.dataset.busy = "1";

  var isFollowing = false;
  if(typeof myFollowing !== "undefined" && myFollowing.has){
    isFollowing = myFollowing.has(targetUid);
  } else if(btn.classList.contains("following") || btn.innerText.trim() === "Following"){
    isFollowing = true;
  }
  var willFollow = !isFollowing;

  function paintButtons(){
    document.querySelectorAll('[data-action="follow"][data-uid="'+targetUid+'"]').forEach(function(b){
      if(willFollow){
        b.innerText = "Following";
        b.classList.add("following");
        b.classList.remove("follow");
      } else {
        b.innerText = (b.id === "stripFollow" || b.classList.contains("follow-plus")) ? "Follow+" : "Follow";
        b.classList.remove("following");
        b.classList.add("follow");
      }
    });
  }

  function paintCounts(delta){
    if(typeof profileUid !== "undefined" && profileUid === targetUid){
      var el = document.getElementById("cFollowers");
      if(el) el.innerText = Math.max(0, (parseInt(el.innerText) || 0) + delta);
    }
    if(typeof profileUid !== "undefined" && profileUid === myUid){
      var el2 = document.getElementById("cFollowing");
      if(el2) el2.innerText = Math.max(0, (parseInt(el2.innerText) || 0) + delta);
    }
  }

  paintButtons();
  paintCounts(willFollow ? 1 : -1);

  if(typeof myFollowing !== "undefined" && myFollowing.has){
    if(willFollow) myFollowing.add(targetUid);
    else myFollowing.delete(targetUid);
  }

  try{
    var myRef = db.collection("users").doc(myUid);
    var targetRef = db.collection("users").doc(targetUid);
    var mySnap = await myRef.get();
    var targetSnap = await targetRef.get();

    var myFollowingList = (mySnap.data() && mySnap.data().following) || [];
    var targetFollowersList = (targetSnap.data() && targetSnap.data().followers) || [];

    if(willFollow){
      if(!myFollowingList.includes(targetUid)) myFollowingList.push(targetUid);
      if(!targetFollowersList.includes(myUid)) targetFollowersList.push(myUid);
    } else {
      myFollowingList = myFollowingList.filter(function(id){ return id !== targetUid; });
      targetFollowersList = targetFollowersList.filter(function(id){ return id !== myUid; });
    }

    await myRef.update({ following: myFollowingList, followingCount: myFollowingList.length });
    await targetRef.update({ followers: targetFollowersList, followersCount: targetFollowersList.length });

    if(typeof profileUid !== "undefined" && profileUid === targetUid){
      var el = document.getElementById("cFollowers");
      if(el) el.innerText = targetFollowersList.length;
    }
    if(typeof profileUid !== "undefined" && profileUid === myUid){
      var el2 = document.getElementById("cFollowing");
      if(el2) el2.innerText = myFollowingList.length;
    }

    if(willFollow && typeof sendNotification === "function"){
      sendNotification(targetUid, "follow", "followed you");
    }

    showToast(willFollow ? "Followed" : "Unfollowed");
  }catch(err){
    console.log("FOLLOW ERROR", err);
    showToast("Error: " + err.message);
    willFollow = isFollowing;
    paintButtons();
    paintCounts(isFollowing ? 1 : -1);
  }

  btn.dataset.busy = "";
}, true);
