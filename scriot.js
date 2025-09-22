// Fungsi hati berjatuhan
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Interval jatuhnya hati
setInterval(createHeart, 500);

// Musik auto play saat user klik layar (untuk bypass aturan browser)
const music = document.getElementById("music");
document.body.addEventListener("click", () => {
  if (music.paused) {
    music.play();
  }
});
