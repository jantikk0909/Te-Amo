const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

let speed = 15;
let message = "Te Amo";
let color = "#ff69b4"; // ашық қызғылт (Hot Pink)

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);
let drops = Array.from({ length: columns }).fill(1);

// 🎚️ Басқару элементтері
document.getElementById("SpeedControl").addEventListener("input", (e) => {
  speed = parseInt(e.target.value);
});

document.getElementById("colorPicker").addEventListener("input", (e) => {
  color = e.target.value;
});

document.getElementById("textoInput").addEventListener("input", (e) => {
  message = e.target.value || "Te Amo";
});

// 💥 Мышьпен жарқыл эффекті
canvas.addEventListener("click", (e) => explosion(e.clientX, e.clientY));

function explosion(x, y) {
  const parts = 25;
  for (let i = 0; i < parts; i++) {
    const angle = (Math.PI * 2 * i) / parts;
    const dx = Math.cos(angle) * 4;
    const dy = Math.sin(angle) * 4;
    animateExplosion(x, y, dx, dy);
  }
}

function animateExplosion(x, y, dx, dy) {
  let alpha = 1;
  function draw() {
    if (alpha <= 0) return;
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
    x += dx;
    y += dy;
    alpha -= 0.02;
    requestAnimationFrame(draw);
  }
  draw();
}

// 🌧️ Matrix анимациясы
function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = color;
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = message[Math.floor(Math.random() * message.length)];
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    ctx.shadowColor = color;
    ctx.shadowBlur = 10;

    ctx.fillText(text, x, y);

    if (y > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i] += 0.5 + Math.random() * (speed / 10);
  }

  drawCenterText();
}

// 💗 Ортасындағы “Te Amo” сөзі
let glowAlpha = 0;
let glowDirection = 1;

function drawCenterText() {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  glowAlpha += 0.02 * glowDirection;
  if (glowAlpha >= 1 || glowAlpha <= 0.3) glowDirection *= -1;

  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 25;
  ctx.fillStyle = `rgba(255, 105, 180, ${glowAlpha})`;
  ctx.font = "bold 90px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.fillText("Te Amo", centerX, centerY);
  ctx.restore();
}

function animate() {
  drawMatrix();
  requestAnimationFrame(animate);
}

animate();

// 🌐 Терезе өлшемі өзгерсе
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
