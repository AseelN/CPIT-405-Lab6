// ---------- Cookie Helpers ----------
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

// ---------- DOM Elements ----------
const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const resetBtn = document.getElementById("resetBtn");
const commentsList = document.getElementById("comments-list");

// ---------- Load State from Cookies ----------
let like = parseInt(getCookie("likeCount")) || 0;
let dislike = parseInt(getCookie("dislikeCount")) || 0;
let voted = getCookie("voted");
let commentCookie = getCookie("comment");
let comments = commentCookie ? JSON.parse(commentCookie) : [];

likeCount.textContent = like;
dislikeCount.textContent = dislike;
comments.forEach((c) => addCommentToDOM(c));

// ---------- Like Button ----------
likeBtn.addEventListener("click", () => {
  if (voted) {
    alert("You have already voted!");
    return;
  }
  like++;
  likeCount.textContent = like;
  setCookie("likeCount", like, 7);
  setCookie("voted", "like", 7);
  voted = "like";
});

// ---------- Dislike Button ----------
dislikeBtn.addEventListener("click", () => {
  if (voted) {
    alert("You have already voted!");
    return;
  }
  dislike++;
  dislikeCount.textContent = dislike;
  setCookie("dislikeCount", dislike, 7);
  setCookie("voted", "dislike", 7);
  voted = "dislike";
});

// ---------- Submit Comment ----------
submitBtn.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text) return alert("Please write a comment!");
  if (getCookie("commented")) return alert("You already submitted a comment!");

  comments.push(text);
  setCookie("comment", JSON.stringify(comments), 7);
  setCookie("commented", "true", 7);
  addCommentToDOM(text);
  commentInput.value = "";
});

// ---------- Clear Comment Box ----------
clearBtn.addEventListener("click", () => {
  commentInput.value = "";
});

// ---------- Reset ----------
resetBtn.addEventListener("click", () => {
  if (!confirm("Are you sure you want to reset your vote and comments?")) return;

  deleteCookie("voted");
  deleteCookie("comment");
  deleteCookie("commented");
  deleteCookie("likeCount");
  deleteCookie("dislikeCount");

  like = 0;
  dislike = 0;
  voted = null;
  comments = [];
  likeCount.textContent = like;
  dislikeCount.textContent = dislike;
  commentsList.innerHTML = "";
  alert("All data has been reset. You can vote and comment again!");
});

// ---------- Helper: Add Comment ----------
function addCommentToDOM(text) {
  const div = document.createElement("div");
  div.classList.add("comment-item");
  div.textContent = text;
  commentsList.appendChild(div);
}
