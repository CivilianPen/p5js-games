// Пример игры для шаблона: круг идёт за мышью, стрелки двигают квадрат.
let bestScore = 0;
let x = 200, y = 200;

function setup() {
  createCanvas(800, 450);
}

function draw() {
  background(40, 44, 52);
  if (keyIsDown(LEFT_ARROW)) x -= 4;
  if (keyIsDown(RIGHT_ARROW)) x += 4;
  if (keyIsDown(UP_ARROW)) y -= 4;
  if (keyIsDown(DOWN_ARROW)) y += 4;
  fill(255, 200, 0);
  rect(x - 20, y - 20, 40, 40);
  fill(255);
  circle(mouseX, mouseY, 30);
  bestScore = max(bestScore, frameCount / 60 | 0);
  text('Секунд в игре: ' + bestScore, 20, 30);
}
