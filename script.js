const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const catImg = new Image();
catImg.src = "images/min2.png"; // ảnh mèo
const combImg = new Image();
combImg.src = "images/luoc3.png"; // ảnh lược PNG nền trong suốt

let isDragging = false;
let mouseX = 300;
let mouseY = 200;

let furParticles = [];

// Sự kiện chuột
canvas.addEventListener("mousedown", (event) => {
  if (event.button === 0) {
    isDragging = true;
  }
});

canvas.addEventListener("mouseup", () => {
  isDragging = false;
});

canvas.addEventListener("mousemove", (event) => {
  if (isDragging) {
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;

    // Nếu lược nằm trong vùng mèo thì tạo lông
    if (mouseX > 200 && mouseX < 400 && mouseY > 200 && mouseY < 290) {
      createFur(mouseX, mouseY);
    }
  }
});

// Hàm tạo lông mới
function createFur(x, y) {
  furParticles.push({
    x: x,
    y: y,
    speedY: 2 + Math.random() * 2,
    radius: 6 + Math.random() * 4,
    angle: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.05 // xoay nhẹ khi rơi
  });
}

// Vẽ lông rơi
function drawFur() {
  ctx.fillStyle = "gray";
  furParticles.forEach((p, index) => {
    p.y += p.speedY;
    p.angle += p.rotationSpeed;

    ctx.beginPath();
    // Vẽ cong như lưỡi liềm
    ctx.arc(p.x, p.y, p.radius, p.angle, p.angle + Math.PI / 25);
    ctx.arc(p.x + 2, p.y, p.radius, p.angle + Math.PI / 1, p.angle + Math.PI, true);
    ctx.closePath();
    ctx.fill();

    // Xóa nếu rơi ra ngoài khung
    if (p.y > canvas.height) {
      furParticles.splice(index, 1);
    }
  });
}

// Hàm vẽ lại
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Vẽ khung
  ctx.strokeStyle = "black";
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 50, 500, 300);

  ctx.save();
  ctx.beginPath();
  ctx.rect(50, 50, 500, 300);
  ctx.clip();

  // Vẽ mèo
  ctx.drawImage(catImg, 50, 20, 500, 300);

  // Vẽ lược
  ctx.drawImage(combImg, mouseX - 50, mouseY - 50, 100, 100);

  // Vẽ lông rơi
  drawFur();

  ctx.restore();

  requestAnimationFrame(draw);
}

let catLoaded = false;
let combLoaded = false;

catImg.onload = () => {
  catLoaded = true;
  if (combLoaded) draw();
};
combImg.onload = () => {
  combLoaded = true;
  if (catLoaded) draw();
};
