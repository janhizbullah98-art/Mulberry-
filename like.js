// like.js v9 - No increment, direct count
document.addEventListener("click", async function(e){
  var btn = e.target.closest(".like-btn");
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();

  var postId = btn.getAttribute("data-post");
  var countEl = btn.querySelector(".like-count");
  console.log("LIKE CLICK", postId, countEl);

  if(!postId){ showToast("Post id missing"); return; }
  if(!myUid){ showToast("Login first"); return; }
  if(!countEl){ showToast("Count missing"); return; }

  var isLiked = btn.classList.contains("liked");
  var oldText = countEl.innerText;
  var oldCount = parseInt(oldText) || 0;
  if(oldText.includes("k")) oldCount = Math.round(parseFloat(oldText)*1000);
  if(oldText.includes("M")) oldCount = Math.round(parseFloat(oldText)*1000000);

  var newCount = isLiked ? Math.max(0, oldCount-1) : oldCount+1;

  // Number pehle badlo, Firebase baad me
  btn.classList.toggle("liked", !isLiked);
  countEl.innerText = formatCount(newCount);

  try{
    var ref = db.collection("posts").doc(postId);
    var snap = await ref.get();
    var data = snap.data() || {};
    var likedBy = data.likedBy || [];

    if(isLiked){
      likedBy = likedBy.filter(function(id){ return id !== myUid; });
    } else {
      if(!likedBy.includes(myUid)) likedBy.push(myUid);
    }

    await ref.update({
      likedBy: likedBy,
      likesCount: likedBy.length
    });

    countEl.innerText = formatCount(likedBy.length);
    btn.classList.toggle("liked", likedBy.includes(myUid));
    console.log("LIKE SAVED", likedBy.length);

  }catch(err){
    console.log("LIKE ERROR", err);
    showToast("Error: " + err.message);
    // Wapas mat karo, number dikhne do taake pata chale
  }
}, true);
