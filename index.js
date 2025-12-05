/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("canvas");
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalMessage = document.getElementById("finalMessage");
const restartBtn = document.getElementById("restartBtn");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
restartBtn.addEventListener("click", () => {
  player1BulletsArray = [];
  player2BulletsArray = [];
  gameOver = false;
  player1Health = 5;
  player2Health = 5;
  gameOverScreen.style.display = "none";
  player.radius = 60;
  player2.radius = 60;
  player.x = 200;
  player.y = 300;
  player2.x = canvas.width - 200;
  player2.y = 300;
});
let playersSpeed = 7;
let player1Health = 5;
let player2Health = 5;
let gameOver = false;
let player1BulletsArray = [];
let player2BulletsArray = [];
let playerMoveLeft = false;
let playerMoveRight = false;
let playerMoveUp = false;
let playerMoveDown = false;
let player2MoveLeft = false;
let player2MoveRight = false;
let player2MoveUp = false;
let player2MoveDown = false;
window.addEventListener("keydown", (e) => {
  if (e.key === "w") {
    playerMoveUp = true;
  }
  if (e.key === "a") {
    playerMoveLeft = true;
  }
  if (e.key === "s") {
    playerMoveDown = true;
  }
  if (e.key === "d") {
    playerMoveRight = true;
  }

  if (e.key === "ArrowUp") {
    player2MoveUp = true;
  }
  if (e.key === "ArrowLeft") {
    player2MoveLeft = true;
  }
  if (e.key === "ArrowRight") {
    player2MoveRight = true;
  }
  if (e.key === "ArrowDown") {
    player2MoveDown = true;
  }
  if (e.key === " ") {
    if (player1Health > 0 && !gameOver) {
      player1BulletsArray.push(
        new Bullet(player.x, player.y, 8, player.color, 10)
      );
    }
  }
  if (e.key === "p") {
    if (player2Health > 0 && !gameOver) {
      player2BulletsArray.push(
        new Bullet(player2.x, player2.y, 8, player2.color, -10)
      );
    }
  }
});
window.addEventListener("keyup", (e) => {
  if (e.key === "w") {
    playerMoveUp = false;
  }
  if (e.key === "a") {
    playerMoveLeft = false;
  }
  if (e.key === "s") {
    playerMoveDown = false;
  }
  if (e.key === "d") {
    playerMoveRight = false;
  }
  if (e.key === "ArrowUp") {
    player2MoveUp = false;
  }
  if (e.key === "ArrowLeft") {
    player2MoveLeft = false;
  }
  if (e.key === "ArrowRight") {
    player2MoveRight = false;
  }
  if (e.key === "ArrowDown") {
    player2MoveDown = false;
  }
});

class Player {
  constructor(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  update() {
    if (this.x - this.radius < 10) {
      this.x = 0 + this.radius + 10;
    }
    if (this.x + this.radius > canvas.width - 10) {
      this.x = canvas.width - this.radius - 10;
    }
    if (this.y - this.radius < 10) {
      this.y = 0 + this.radius + 10;
    }
    if (this.y + this.radius > canvas.height - 10) {
      this.y = canvas.height - this.radius - 10;
    }
  }
}
const player = new Player(200, 300, 60, "blue");
const player2 = new Player(canvas.width - 200, 300, 60, "red");
class Bullet {
  constructor(x, y, radius, color, vx) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.vx = vx;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  update() {
    this.x += this.vx;
  }
}
class Particle {
  constructor(x, y, radius, color, vx, vy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.vx = vx;
    this.vy = vy;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  update() {
    this.y += this.vy;
    this.x += this.vx;
    this.radius *= 0.99;
  }
}
let player1ParticlesArray = [];
let player2ParticlesArray = [];
let animationID;
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  ctx.fillRect(canvas.width / 2 - 10, 0, 20, canvas.height); // x, y, width, height
  if (player1Health > 0) {
    player.draw();
    player.update();
  }
  if (player2Health > 0) {
    player2.draw();
    player2.update();
  }
  if (player.x + player.radius > canvas.width / 2 - 20) {
    player.x = canvas.width / 2 - player.radius - 20;
  }
  if (player2.x - player2.radius < canvas.width / 2 + 20) {
    player2.x = canvas.width / 2 + player2.radius + 20;
  }
  ctx.fillStyle = "black";
  ctx.font = "30px Arial";
  ctx.fillText(
    `${player.color.toUpperCase()} health: ${player1Health}`,
    60,
    40
  );
  ctx.fillStyle = "black";
  ctx.font = "30px Arial";
  ctx.fillText(
    `${player2.color.toUpperCase()} health: ${player2Health}`,
    canvas.width - 250,
    40
  );
  player1BulletsArray.forEach((bullet, index) => {
    if (
      bullet.x + bullet.radius > canvas.width ||
      bullet.y - bullet.radius < 0 ||
      bullet.y + bullet.radius > canvas.height ||
      bullet.x - bullet.radius < 0
    ) {
      player1BulletsArray.splice(index, 1);
    }
    if (player1Health > 0) {
      bullet.draw();
      bullet.update();
    }
    let dx = player2.x - bullet.x;
    let dy = player2.y - bullet.y;
    let distance = Math.hypot(dx, dy);
    if (distance <= player2.radius + bullet.radius) {
      player1BulletsArray.splice(index, 1);
      for (let i = 0; i < 30; i++) {
        let particleRadius = Math.random() * 10 + 5;
        let vx =
          Math.random() > 0.5  ? Math.random() * 1 + 2  : -(Math.random() * 1 + 2);
        let vy =  Math.random() > 0.5  ? Math.random() * 1 + 2  : -(Math.random() * 1 + 2);
        player2ParticlesArray.push( new Particle(  player2.x, player2.y, particleRadius, player2.color, vx,  vy ));
      }
      if (player2Health > 0) {
        player2Health--;
        if (player2Health !== 1 && player2.radius > 30) {
          player2.radius -= player2.radius / player2Health;
        }
      }
    }
  });
  player2BulletsArray.forEach((bullet, index) => {
    if (
      bullet.x + bullet.radius > canvas.width ||
      bullet.y - bullet.radius < 0 ||
      bullet.y + bullet.radius > canvas.height ||
      bullet.x - bullet.radius < 0
    ) {
      player2BulletsArray.splice(index, 1);
    }
    if (player2Health > 0) {
      bullet.draw();
      bullet.update();
    }
    let dx = player.x - bullet.x;
    let dy = player.y - bullet.y;
    let distance = Math.hypot(dx, dy);
    if (distance <= player.radius + bullet.radius) {
      for (let i = 0; i < 30; i++) {
        let particleRadius = Math.random() * 10 + 5;
        let vx =  Math.random() > 0.5 ? Math.random() * 1 + 2 : -(Math.random() * 1 + 2);
        let vy =  Math.random() > 0.5 ? Math.random() * 1 + 2  : -(Math.random() * 1 + 2);
        player1ParticlesArray.push(new Particle(player.x, player.y, particleRadius, player.color, vx, vy)
        );
      }
      player2BulletsArray.splice(index, 1);
      if (player1Health > 0) {
        player1Health--;
        if (player1Health !== 1 && player.radius > 30) {
          player.radius -= player.radius / player1Health;
        }
      }
    }
  });
  for (let i = player1ParticlesArray.length - 1; i >= 0; i--) {
    let particle = player1ParticlesArray[i];
    particle.draw();
    particle.update();
    if (particle.radius < 1) {
      player1ParticlesArray.splice(i, 1);
    }
    if (
      particle.x + particle.radius > canvas.width + 20 ||
      particle.y - particle.radius < -20 ||
      particle.y + particle.radius > canvas.height + 20 ||
      particle.x - particle.radius < -20
    ) {
      player1ParticlesArray.splice(i, 1);
    }
  }
  for (let i = player2ParticlesArray.length - 1; i >= 0; i--) {
    let particle = player2ParticlesArray[i];
    particle.draw();
    particle.update();
    if (particle.radius < 1) {
      player2ParticlesArray.splice(i, 1);
    }
    if (
      particle.x + particle.radius > canvas.width + 20 ||
      particle.y - particle.radius < -20 ||
      particle.y + particle.radius > canvas.height + 20 ||
      particle.x - particle.radius < -20
    ) {
      player2ParticlesArray.splice(i, 1);
    }
  }
  if (playerMoveUp) {
    player.y -= playersSpeed;
  }
  if (playerMoveDown) {
    player.y += playersSpeed;
  }
  if (playerMoveLeft) {
    player.x -= playersSpeed;
  }
  if (playerMoveRight) {
    player.x += playersSpeed;
  }
  if (player2MoveUp) {
    player2.y -= playersSpeed;
  }
  if (player2MoveDown) {
    player2.y += playersSpeed;
  }
  if (player2MoveLeft) {
    player2.x -= playersSpeed;
  }
  if (player2MoveRight) {
    player2.x += playersSpeed;
  }
  if (player1Health <= 0 && player2Health <= 0) {
    gameOver = true;
    gameOverScreen.style.display = "flex";
    finalMessage.textContent = "Draw - Both players killed each other";
  } else if (player1Health <= 0) {
    gameOver = true;
    gameOverScreen.style.display = "flex";
    finalMessage.textContent = `${player2.color.toUpperCase()} WON!`;
  } else if (player2Health <= 0) {
    gameOver = true;
    gameOverScreen.style.display = "flex";
    finalMessage.textContent = `${player.color.toUpperCase()} WON!`;
    // if (
    //   gameOver &&
    //   player1ParticlesArray.length === 0 &&
    //   player2ParticlesArray.length === 0
    // ) {
    //   return;
    // }
  }
  animationID = requestAnimationFrame(loop);
}
loop();
