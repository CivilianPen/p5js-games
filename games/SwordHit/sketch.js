let angle = 0;
let x_center,  y_center
let R_hitbox = 40;
let R_log; 
let knifes = [];
function preload() {
  Log1 = loadImage("Log-1.png");
  sword_diamond = loadImage("SwordDiamond.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(60);
  angleMode(DEGREES);
  imageMode(CENTER);
  x_center = width/2
  y_center = height/3
  RollingLog = new RollingLog(0, 3);
  R_log = RollingLog.size / 2 * 0.96;
  knifes.push(new Knife(0, 1));
}

function draw() {
  background(14, 14, 38);
  for(let i = 0; i < knifes.length; i++){
    knifes[i].update();
    if (knifes[i].plugged) knifes[i].rotation();
    else knifes[i].show();
  }
  RollingLog.show();
  //circle(x_center, y_center, R_hitbox * 2);
  //circle(x_center, y_center, R_log * 2); 
}

class RollingLog{
  constructor(style, speed){
    this.x = x_center;
    this.y = y_center;
    this.size = round((width**2 + height**2)**(1/2)/3.67)
    this.style = style;
    this.speed = speed;
  }
  show(){
    push();
    translate(this.x, this.y);           
    rotate(angle);
    image(Log1, 0, 0, this.size, this.size);
    pop();
    angle += this.speed;
  }
}

class Knife{
  constructor(style, ready){
    this.x = x_center;
    this.size = round((width**2 + height**2)**(1/2)/4.5);
    this.y = height - this.size/3;
    this.ready = ready;
    this.v = 0;
    this.a = 0;
    this.fly = false;
    this.plugged = false;
    this.angle2 = 0;
    this.r = 0;
  }
  show(){
    image(sword_diamond, this.x, this.y, this.size, this.size);
  }
  throw(){
    this.v = 50;
    this.a = 0.2;
    this.fly = true;
  }
  update() {
    if (!this.fly) return;

    this.y -= this.v;
    this.v = max(this.v - this.a, 4);

    const edge = y_center + R_log + this.size / 2;
    if (this.y <= edge) {
      this.fly = false;
      this.plugged = true;
      this.r = this.y - y_center;
      this.angle2 = 0;
    }
  }
  rotation() {
    const rEnd = R_hitbox + this.size / 2;
    if (this.r > rEnd) {
      this.r = max(this.r - this.v, rEnd);
      this.v = max(this.v - this.a, 4);
    }

    push();
    translate(x_center, y_center);
    rotate(this.angle2);
    image(sword_diamond, 0, this.r, this.size, this.size);
    pop();

    this.angle2 += RollingLog.speed;
  }
}

function mouseClicked(){
  for(let i = 0; i < knifes.length; i++){
    if (knifes[i].ready == 1){
      knifes[i].throw();
      knifes[i].ready = 0;
      knifes.push(new Knife(0, 1));
      break
    }
  }
}

function GameOver(){
  push();
  frameRate(0);
  textSize(60);
  textStyle(BOLD);
  fill(255, 41, 0);
  textAlign(CENTER, CENTER);
  text('GAME OVER \n',x_center, height/2);
  textSize(30);
  textStyle(NORMAL);
  fill(255);
  text('press ESC to resume',x_center, height/2 + 30)
  pop();
}

function Reset(){
  
}