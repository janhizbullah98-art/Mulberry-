// Like Button - Simple Version

document.addEventListener("click", function(e){
  var btn = e.target.closest('.like-btn');
  if(!btn) return;

  var heart = btn.querySelector(".heart");
  var countEl = btn.querySelector(".like-count");
  var count = parseInt(countEl.innerText) || 0;

  if(btn.classList.contains("liked")){
    btn.classList.remove("liked");
    heart.innerText = "🤍";
    countEl.innerText = count - 1;
  } else {
    btn.classList.add("liked");
    heart.innerText = "❤️";
    countEl.innerText = count + 1;
  }
});
