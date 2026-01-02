function toggleWhy() {
  const box = document.getElementById("whyBox");
  box.style.display = box.style.display === "block" ? "none" : "block";
}

/* CORAZONES */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "♡";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = 12 + Math.random() * 10 + "px";
  heart.style.animationDuration = 6 + Math.random() * 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 650);

/* CAMBIO DE FONDO */
window.addEventListener("scroll", () => {
  const scroll = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;

  if (scroll > height * 0.3) document.body.classList.add("middle");
  if (scroll > height * 0.7) document.body.classList.add("end");
});