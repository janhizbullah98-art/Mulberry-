// like.js - Like Button Logic For New index.html
// Works with SVG heart + like-count + Firebase

document.addEventListener("click", async function(e){
  var btn = e.target.closest('.like-btn');
  if(!btn) return;

  var postId = btn.getAttribute("data-post");
  if(!postId) return;

  if(typeof myUid === "undefined" || !myUid){
    showToast("Login first");
    return;
  }

  var isLiked = btn.classList.contains("liked");

  // 1. Dil ka color turant badlo
  if(isLiked){
    btn.classList.remove("liked");
  } else {
    btn.classList.add("liked");
  }

  // 2. Firebase me save karo - sab ko same number milega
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

    // 3. Firebase se taza number le ke dikhao
    var fresh = await ref.get();
    var data = fresh.data();
    var countEl = btn.querySelector(".like-count");
    if(countEl && data){
      countEl.innerText = formatCount(data.likesCount || 0);
    }

  }catch(err){
    // Fail ho to wapas kar do
    if(isLiked) btn.classList.add("liked");
    else btn.classList.remove("liked");
    showToast("Try again");
    console.log(err);
  }
});
