// like.js - Works on Home + Profile Post Modal
// Number turant badlega + Firebase se bhi same aayega

function parseCount(text){
  if(!text) return 0;
  text = String(text).trim();
  if(text.endsWith("k")) return Math.round(parseFloat(text) * 1000);
  if(text.endsWith("M")) return Math.round(parseFloat(text) * 1000000);
  return parseInt(text) || 0;
}

document.addEventListener("click", async function(e){
  var btn = e.target.closest('.like-btn');
  if(!btn) return;

  var postId = btn.getAttribute("data-post");
  if(!postId) return;
  if(typeof myUid === "undefined" || !myUid){
    showToast("Login first");
    return;
  }

  var countEl = btn.querySelector(".like-count");
  var oldCount = countEl ? parseCount(countEl.innerText) : 0;
  var isLiked = btn.classList.contains("liked");

  // 1. Rang + Number dono turant badlo
  if(isLiked){
    btn.classList.remove("liked");
    if(countEl) countEl.innerText = formatCount(oldCount - 1);
  } else {
    btn.classList.add("liked");
    if(countEl) countEl.innerText = formatCount(oldCount + 1);
  }

  // 2. Firebase me save karo
  try{
    var ref = db.collection("posts").doc(postId);
    if(isLiked){
      await ref.update({
        likedBy: firebase.firestore.FieldValue.arrayRemove(myUid),
        likesCount: firebase.firestore.FieldValue.increment(-1)
      });
    } else {
      await ref.update({
        likedBy: firebase.firestore.FieldValue.arrayUnion(myUid),
        likesCount: firebase.firestore.FieldValue.increment(1)
      });
    }

    // 3. Firebase se taza number le ke pakka karo
    var fresh = await ref.get();
    var data = fresh.data();
    if(countEl && data){
      var realCount = data.likesCount;
      if(realCount === undefined) realCount = (data.likedBy || []).length;
      countEl.innerText = formatCount(realCount || 0);
      // Dil bhi Firebase se pakka karo
      var realLiked = (data.likedBy || []).includes(myUid);
      btn.classList.toggle("liked", !!realLiked);
    }

  }catch(err){
    // Fail ho to wapas kar do
    if(isLiked){
      btn.classList.add("liked");
      if(countEl) countEl.innerText = formatCount(oldCount);
    } else {
      btn.classList.remove("liked");
      if(countEl) countEl.innerText = formatCount(oldCount);
    }
    showToast("Try again");
    console.log(err);
  }
});
