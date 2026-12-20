// comment.js
let commentUnsub = null;

function ensureCommentModal(){
  var modal = document.getElementById("commentModal");
  if(!modal){
    modal = document.createElement("div");
    modal.id = "commentModal";
    modal.innerHTML =
      '<div class="sheet" id="commentSheet">' +
        '<div class="sheet-head">Comments <span id="commentCloseBtn">✕</span></div>' +
        '<div class="c-list" id="commentList"></div>' +
        '<div class="c-input"><input id="commentInput" placeholder="Write a comment..."><button id="commentSendBtn">Post</button></div>' +
      '</div>';
    document.body.appendChild(modal);
  }
  var wasOpen = modal.classList.contains("open") || modal.style.display === "flex";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:999;display:" + (wasOpen ? "flex" : "none") + ";align-items:flex-end;justify-content:center";
  var sheet = modal.querySelector(".sheet, .c-sheet") || modal.firstElementChild;
  if(sheet){
    sheet.style.cssText = "background:#fff;width:100%;max-width:420px;height:95vh;height:95dvh;border-radius:16px 16px 0 0;display:flex;flex-direction:column;overflow:hidden";
  }
  var list = document.getElementById("commentList");
  if(list) list.style.cssText = "flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px";
  return modal;
}

function openCommentModal(){
  var modal = ensureCommentModal();
  modal.classList.add("open");
  modal.style.display = "flex";
}

function closeCommentModal(){
  var modal = document.getElementById("commentModal");
  if(modal){
    modal.classList.remove("open");
    modal.style.display = "none";
  }
  if(commentUnsub){ commentUnsub(); commentUnsub = null; }
  currentPostId = "";
}

// Comment page khulte hi usi post ke sare purane comment notifications read
async function markPostCommentsRead(postId){
  if(!postId || typeof myUid === "undefined" || !myUid) return;
  try{
    var snap = await db.collection("notifications")
      .where("toUid", "==", myUid)
      .get();
    var batch = db.batch();
    var count = 0;
    snap.forEach(function(doc){
      var n = doc.data();
      if(n.type === "comment" && n.postId === postId && !n.isRead){
        batch.update(doc.ref, { isRead: true });
        count++;
      }
    });
    if(count > 0) await batch.commit();
  }catch(err){
    console.log("READ ERROR", err);
  }
}

document.addEventListener("click", async function(e){
  var btn = e.target.closest('[data-action="comment"]');
  if(!btn) return;
  var postId = btn.getAttribute("data-post");
  if(!postId) return;

  currentPostId = postId;
  openCommentModal();
  markPostCommentsRead(postId);

  currentPostOwnerUid = "";
  var postEl = document.querySelector('.post[data-post="'+postId+'"]');
  if(postEl){
    var profileBtn = postEl.querySelector('[data-action="profile"]');
    if(profileBtn) currentPostOwnerUid = profileBtn.getAttribute("data-uid") || "";
  }
  if(!currentPostOwnerUid && typeof profileUid !== "undefined" && profileUid){
    currentPostOwnerUid = profileUid;
  }
  if(!currentPostOwnerUid){
    try{
      var snap = await db.collection("posts").doc(postId).get();
      var p = snap.data() || {};
      currentPostOwnerUid = p.uid || p.userId || p.authorId || "";
    }catch(err){}
  }
  loadComments(postId);
});

document.addEventListener("click", function(e){
  if(e.target.closest(".sheet-head span") || e.target.closest(".c-head span") || e.target.id === "commentClose" || e.target.id === "commentCloseBtn"){
    closeCommentModal();
  }
  if(e.target.id === "commentModal"){
    closeCommentModal();
  }
});

function loadComments(postId){
  ensureCommentModal();
  var list = document.getElementById("commentList");
  if(!list) return;
  list.innerHTML = "<p style='text-align:center;color:#65676b;font-size:13px'>Loading...</p>";
  if(commentUnsub) commentUnsub();

  commentUnsub = db.collection("posts").doc(postId).collection("comments").orderBy("createdAt","asc").onSnapshot(function(snap){
    list.innerHTML = "";
    if(snap.empty){
      list.innerHTML = "<p style='text-align:center;color:#65676b;font-size:13px'>No comments yet. Be first!</p>";
      return;
    }
    snap.forEach(function(doc){
      renderOneComment(doc.id, doc.data());
    });
  });
}

function renderOneComment(commentId, c){
  var list = document.getElementById("commentList");
  if(!list) return;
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
  div.style.cssText = "display:flex;gap:8px";

  var ava = '<div class="c-ava" style="width:32px;height:32px;border-radius:50%;background:#6a0dad;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex-shrink:0;overflow:hidden">' + name.charAt(0).toUpperCase() + '</div>';
  if(photo) ava = '<div class="c-ava" style="width:32px;height:32px;border-radius:50%;background:#6a0dad;flex-shrink:0;overflow:hidden"><img src="'+photo+'" style="width:100%;height:100%;object-fit:cover"></div>';

  var actions = "";
  if(isMine){
    actions = '<div class="c-actions show" style="display:flex;gap:6px;margin-top:6px"><button data-c-action="edit" data-id="'+commentId+'">Edit</button><button class="del" data-c-action="delete" data-id="'+commentId+'">Delete</button></div>';
  } else if(isPostOwner){
    actions = '<div class="c-actions show" style="display:flex;gap:6px;margin-top:6px"><button class="del" data-c-action="delete" data-id="'+commentId+'">Delete</button></div>';
  }

  div.innerHTML = ava + '<div class="c-wrap" style="flex:1"><div class="c-bubble" style="background:#f0f2f5;padding:8px 10px;border-radius:12px;font-size:13px;line-height:1.4"><b>'+escapeHtml(name)+'</b><br><span class="c-text">'+escapeHtml(text)+'</span></div>'+actions+'</div>';
  list.appendChild(div);
}

document.addEventListener("click", async function(e){
  var sendBtn = e.target.closest("#commentSendBtn");
  if(!sendBtn) return;
  if(isSendingComment) return;
  if(!currentPostId) return;
  if(!myUid){ showToast("Login first"); return; }

  var commentInput = document.getElementById("commentInput");
  var text = commentInput.value.trim();
  if(!text) return;

  var postId = currentPostId;
  isSendingComment = true;
  sendBtn.disabled = true;
  sendBtn.innerText = "Posting...";
  commentInput.disabled = true;

  try{
    var ref = await db.collection("posts").doc(postId).collection("comments").add({
      text: text,
      uid: myUid,
      username: myName || "User",
      userPhoto: myPhoto || "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    await db.collection("posts").doc(postId).update({
      commentsCount: firebase.firestore.FieldValue.increment(1)
    });

    if(typeof sendNotification === "function"){
      var ownerUid = currentPostOwnerUid;
      if(!ownerUid){
        var snap = await db.collection("posts").doc(postId).get();
        var p = snap.data() || {};
        ownerUid = p.uid || p.userId || p.authorId || "";
      }
      sendNotification(ownerUid, "comment", "commented on your post", postId, ref.id);
    }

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

document.addEventListener("keydown", function(e){
  if(e.target.id === "commentInput" && e.key === "Enter" && !isSendingComment){
    var btn = document.getElementById("commentSendBtn");
    if(btn) btn.click();
  }
});

document.addEventListener("click", async function(e){
  var delBtn = e.target.closest('[data-c-action="delete"]');
  var editBtn = e.target.closest('[data-c-action="edit"]');
  var saveBtn = e.target.closest('[data-c-action="save-edit"]');
  var cancelBtn = e.target.closest('[data-c-action="cancel-edit"]');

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

  if(editBtn){
    var cid2 = editBtn.getAttribute("data-id");
    var item2 = document.querySelector('[data-comment="'+cid2+'"]');
    var commentUid2 = item2.getAttribute("data-uid") || "";
    if(commentUid2 !== myUid){ showToast("Not allowed"); return; }
    var oldText = item2.querySelector(".c-text").innerText;
    var bubble = item2.querySelector(".c-bubble");
    bubble.innerHTML = '<input class="c-edit-input" value="'+escapeHtml(oldText)+'"><div style="display:flex;gap:6px;margin-top:6px"><button data-c-action="save-edit" data-id="'+cid2+'">Save</button><button data-c-action="cancel-edit" data-id="'+cid2+'">Cancel</button></div>';
    return;
  }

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

  if(cancelBtn){
    loadComments(currentPostId);
    return;
  }
});
