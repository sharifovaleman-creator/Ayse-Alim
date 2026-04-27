const images = [
   "img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg",
   "img5.jpg", "img6.jpg", "img7.jpg", "img8.jpg",
   "img9.jpg", "img10.jpg", "img11.jpg", "img12.jpg"
];

const texts = [
   "Gülüşündə həyat tapdım 😊",
   "Hər şey bir baxışla başladı ❤️",
   "Səninlə hər gün bayram 🎉",
   "Birlikdə daha güclüyük 💪",
   "Sevgi budur 💖",
   "Əllərimiz ayrılmasın 🤝",
   "Xatirələrimiz sonsuz 📸",
   "Sən mənim taleyimsən ✨",
   "Hər anın dəyərli ⏳",
   "Qəlbim səninlə döyünür 💓",
   "Bu yol birlikdə 💍",
   "Ayşe ❤️ Alim əbədi"
];

let i = 0;

/* SLIDER */
function nextSlide() {
   i = (i + 1) % images.length;
   changeSlide();
}

function prevSlide() {
   i = (i - 1 + images.length) % images.length;
   changeSlide();
}

function changeSlide() {
   const img = document.getElementById("slide");
   const text = document.getElementById("textBox");
   
   img.style.animation = "none";
   text.style.animation = "none";
   
   setTimeout(() => {
      img.src = images[i];
      text.innerText = texts[i];
      
      img.style.animation = "imgIn 0.8s ease";
      text.style.animation = "fadeInUp 0.8s ease";
   }, 50);
}

/* ❤️ HEART EFFECT */
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function createHeart() {
   hearts.push({
      x: Math.random() * canvas.width,
      y: canvas.height,
      size: Math.random() * 20 + 10,
      speed: Math.random() * 2 + 1
   });
}

function drawHearts() {
   ctx.clearRect(0, 0, canvas.width, canvas.height);
   
   hearts.forEach((h, index) => {
      ctx.fillStyle = "pink";
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.size / 2, 0, Math.PI * 2);
      ctx.fill();
      
      h.y -= h.speed;
      
      if (h.y < 0) hearts.splice(index, 1);
   });
}

setInterval(() => {
   createHeart();
   drawHearts();
}, 50);

/* 🎵 MUSIC (only once) */
const music = document.getElementById("music");

document.body.addEventListener("click", () => {
   music.play();
}, { once: true });