// notify.js
async function sendNotification(toUid, type, text, postId, commentId){
  try{
    if(!toUid || typeof myUid === "undefined" || !myUid || toUid === myUid) return;
    await db.collection("notifications").add({
      toUid: toUid,
      fromUid: myUid,
      fromName: (typeof myName !== "undefined" && myName) ? myName : "User",
      fromPhoto: (typeof myPhoto !== "undefined" && myPhoto) ? myPhoto : "",
      type: type,
      text: text,
      postId: postId || "",
      commentId: commentId || "",
      isRead: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }catch(err){ console.log("NOTIFY ERROR", err); }
}

function listenAlertsBadge(){
  if(typeof myUid === "undefined" || !myUid) return;
  db.collection("notifications")
    .where("toUid", "==", myUid)
    .where("isRead", "==", false)
    .onSnapshot(function(snap){
      var count = snap.size;
      document.querySelectorAll(".alerts-badge").forEach(function(el){
        if(count === 0){ el.style.display = "none"; }
        else {
          el.style.display = "flex";
          el.innerText = count > 9 ? "9+" : count;
        }
      });
    });
}
