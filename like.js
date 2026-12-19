// like.js
document.addEventListener("click", async function(e){
  var btn = e.target.closest(".like-btn");
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();

  var postId = btn.getAttribute("data-post");
  var countEl = btn.querySelector(".like-count");
  if(!postId || !countEl) return;
  if(typeof myUid === "undefined" || !myUid){ showToast("Login first"); return; }

  var isLiked = btn.classList.contains("liked");
  var oldText = countEl.innerText;
  var oldCount = parseInt(oldText) || 0;
  if(oldText.includes("k")) oldCount = Math.round(parseFloat(oldText) * 1000);
  if(oldText.includes("M")) oldCount = Math.round(parseFloat(oldText) * 1000000);

  btn.classList.toggle("liked", !isLiked);
  countEl.innerText = formatCount(isLiked ? Math.max(0, oldCount - 1) : oldCount + 1);

  try{
    var ref = db.collection("posts").doc(postId);
    var snap = await ref.get();
    var data = snap.data() || {};
    var likedBy = data.likedBy || [];
    var ownerUid = data.uid || data.userId || data.authorId || "";

    if(isLiked){
      likedBy = likedBy.filter(function(id){ return id !== myUid; });
    } else {
      if(!likedBy.includes(myUid)) likedBy.push(myUid);
    }

    await ref.update({ likedBy: likedBy, likesCount: likedBy.length });
    countEl.innerText = formatCount(likedBy.length);
    btn.classList.toggle("liked", likedBy.includes(myUid));

    if(!isLiked && typeof sendNotification === "function"){
      sendNotification(ownerUid, "like", "liked your post", postId);
    }
  }catch(err){
    console.log("LIKE ERROR", err);
    showToast("Error: " + err.message);
  }
}, true);
