// like.js - Same Count For All Users
// Count is always from Firebase, not from phone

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

  // 1. Sirf Dil ka color turant badlo, number ko haath mat lagao
  // Number Firebase se khud aa jayega, sab ke paas same
  if(isLiked){
    btn.classList.remove("liked");
  } else {
    btn.classList.add("liked");
  }

  // 2. Firebase me 1 joro ya 1 ghatado - ye sab ke liye same hai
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
    // Number updatePost() se aayega jo onSnapshot se chalta hai
  }catch(err){
    if(isLiked) btn.classList.add("liked");
    else btn.classList.remove("liked");
    showToast("Try again");
  }
});
