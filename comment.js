// comment.js - Part 1 - Open + Load + Show

let commentUnsub = null;

// 1. Comment button dabane pe modal 95% kholo
document.addEventListener("click", function(e){
  var btn = e.target.closest('[data-action="comment"]');
  if(!btn) return;

  var postId = btn.getAttribute("data-post");
  if(!postId) return;

  currentPostId = postId;
  var modal = document.getElementById("commentModal");
  modal.classList.add("open");

  // Post owner find karo
  var postEl = document.querySelector('.post[data-post="'+postId+'"]');
  if(postEl){
    var profileBtn = postEl.querySelector('[data-action="profile"]');
    if(profileBtn) currentPostOwnerUid = profileBtn.getAttribute("data-uid") || "";
  }

  loadComments(postId);
});

// 2. Modal band karo - X ya bahar click
document.addEventListener("click", function(e){
  if(e.target.closest(".sheet-head span")){
    closeCommentModal();
  }
  if(e.target.id === "commentModal"){
    closeCommentModal();
  }
});

function closeCommentModal(){
  var modal = document.getElementById("commentModal");
  modal.classList.remove("open");
  if(commentUnsub){ commentUnsub(); commentUnsub = null; }
  currentPostId = "";
}

// 3. Comments load karo - Firebase se live
function loadComments(postId){
  var list = document.getElementById("commentList");
  list.innerHTML = "<p style='text-align:center;color:#65676b;font-size:13px'>Loading...</p>";

  if(commentUnsub) commentUnsub();

  commentUnsub = db.collection("posts").doc(postId).collection("comments").orderBy("createdAt","asc").onSnapshot(function(snap){
    list.innerHTML = "";
    if(snap.empty){
      list.innerHTML = "<p style='text-align:center;color:#65676b;font-size:13px'>No comments yet. Be first!</p>";
      return;
    }
    snap.forEach(function(doc){
      var c = doc.data();
      renderOneComment(doc.id, c);
    });
  });
}

// 4. Ek comment dikhao - Delete + Edit Rules
function renderOneComment(commentId, c){
  var list = document.getElementById("commentList");
  var name = c.username || c.userName || c.name || "User";
  var photo = c.userPhoto || c.photoURL || "";
  var text = c.text || "";
  var uid = c.uid || c.userId || "";
  var isMine = (uid === myUid);
  var isPostOwner = (currentPostOwnerUid === myUid);

  var div = document.createElement("div");
  div.className = "c-item";
  div.setAttribute("data-comment", commentId);
  div.setAttribute("data-uid", uid);

  var ava = '<div class="c-ava">' + name.charAt(0).toUpperCase() + '</div>';
  if(photo) ava = '<div class="c-ava"><img src="'+photo+'"></div>';

  // RULES:
  // Comment Owner = Edit + Delete
  // Post Owner Only = Delete Only
  // Both Owner = Edit + Delete
  // Other = No Button
  var actions = "";
  if(isMine){
    actions = '<div class="c-actions show"><button data-c-action="edit" data-id="'+commentId+'">Edit</button><button class="del" data-c-action="delete" data-id="'+commentId+'">Delete</button></div>';
  } else if(isPostOwner){
    actions = '<div class="c-actions show"><button class="del" data-c-action="delete" data-id="'+commentId+'">Delete</button></div>';
  } else {
    actions = "";
  }

  div.innerHTML = ava + '<div class="c-wrap"><div class="c-bubble"><b>'+escapeHtml(name)+'</b><br><span class="c-text">'+escapeHtml(text)+'</span></div>'+actions+'</div>';

  list.appendChild(div);
}
// comment.js - Part 2 - Send + Delete + Edit

// 5. Comment bhejo - Button ek dafa hi dabega loading ke dauran
var sendBtn = document.getElementById("commentSendBtn");
var commentInput = document.getElementById("commentInput");

if(sendBtn){
  sendBtn.addEventListener("click", async function(){
    if(isSendingComment) return;
    if(!currentPostId) return;
    if(!myUid){ showToast("Login first"); return; }

    var text = commentInput.value.trim();
    if(!text) return;

    isSendingComment = true;
    sendBtn.disabled = true;
    sendBtn.innerText = "Posting...";
    commentInput.disabled = true;

    try{
      await db.collection("posts").doc(currentPostId).collection("comments").add({
        text: text,
        uid: myUid,
        username: myName || "User",
        userPhoto: myPhoto || "",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      await db.collection("posts").doc(currentPostId).update({
        commentsCount: firebase.firestore.FieldValue.increment(1)
      });

      commentInput.value = "";

    }catch(err){
      showToast("Try again");
      console.log(err);
    }

    isSendingComment = false;
    sendBtn.disabled = false;
    sendBtn.innerText = "Post";
    commentInput.disabled = false;
    commentInput.focus();
  });
}

if(commentInput){
  commentInput.addEventListener("keydown", function(e){
    if(e.key === "Enter" && !isSendingComment){
      sendBtn.click();
    }
  });
}

// 6. Delete + Edit button - Active Working
document.addEventListener("click", async function(e){
  var delBtn = e.target.closest('[data-c-action="delete"]');
  var editBtn = e.target.closest('[data-c-action="edit"]');
  var saveBtn = e.target.closest('[data-c-action="save-edit"]');
  var cancelBtn = e.target.closest('[data-c-action="cancel-edit"]');

  // DELETE - Comment Owner ya Post Owner dono kar sakte hain
  if(delBtn){
    var cid = delBtn.getAttribute("data-id");
    var item = document.querySelector('[data-comment="'+cid+'"]');
    if(!item) return;
    var commentUid = item.getAttribute("data-uid") || "";
    var canDelete = (commentUid === myUid) || (currentPostOwnerUid === myUid);
    if(!canDelete){ showToast("Not allowed"); return; }
    if(!confirm("Delete this comment?")) return;
    try{
      await db.collection("posts").doc(currentPostId).collection("comments").doc(cid).delete();
      await db.collection("posts").doc(currentPostId).update({
        commentsCount: firebase.firestore.FieldValue.increment(-1)
      });
      showToast("Comment deleted");
    }catch(err){ showToast("Try again"); console.log(err); }
    return;
  }

  // EDIT - Sirf Comment Owner
  if(editBtn){
    var cid2 = editBtn.getAttribute("data-id");
    var item2 = document.querySelector('[data-comment="'+cid2+'"]');
    var commentUid2 = item2.getAttribute("data-uid") || "";
    if(commentUid2 !== myUid){ showToast("Not allowed"); return; }
    var textEl = item2.querySelector(".c-text");
    var oldText = textEl.innerText;
    var bubble = item2.querySelector(".c-bubble");
    bubble.innerHTML = '<input class="c-edit-input" value="'+escapeHtml(oldText)+'"><div style="display:flex;gap:6px;margin-top:6px"><button data-c-action="save-edit" data-id="'+cid2+'">Save</button><button data-c-action="cancel-edit" data-id="'+cid2+'">Cancel</button></div>';
    return;
  }

  // SAVE EDIT
  if(saveBtn){
    var cid3 = saveBtn.getAttribute("data-id");
    var item3 = document.querySelector('[data-comment="'+cid3+'"]');
    var newText = item3.querySelector(".c-edit-input").value.trim();
    if(!newText) return;
    try{
      await db.collection("posts").doc(currentPostId).collection("comments").doc(cid3).update({ text: newText });
      showToast("Comment updated");
    }catch(err){ showToast("Try again"); }
    return;
  }

  // CANCEL EDIT
  if(cancelBtn){
    loadComments(currentPostId);
    return;
  }
});
