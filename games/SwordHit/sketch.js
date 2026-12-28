let angle = 0;
let x_center,  y_center
let R_hitbox;
let R_log; 
let knifes = [];
let current_lvl = 1;
let best_lvl = 1;
let levels =  {
  1: {
      KNIFE_AMOUNT: 6,
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 1,
    },
  2: {
      KNIFE_AMOUNT: 10,
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 2,
    },
}
let difficulties = {
  1: 2.33,
  2: 2.67,
  3: 3,
  4: 3.33,
  5: 3.67,
  6: 4,
}
let plugged_knifes = 0;
let waiting = false;
let start = false;
let btn_start_posx, btn_start_posy, btn_start_size_x, btn_start_size_y
let btn_pause_posx, btn_pause_posy, btn_pause_size_x, btn_pause_size_y
let btn_pause_menu_posx, btn_pause_menu_posy, btn_pause_menu_size_x, btn_pause_menu_size_y
let level_completed = false;
let pause = false;
let stop = false;
let win = false;
let lose = false;
let lvlmap = false;

function preload() {
  Log1 = loadImage("Log-1.png");
  sword_diamond = loadImage("SwordDiamond.png");
  menu_bg = loadImage("MENU_BG.png");
}

function Start_Menu(){
  let size = height*0.06
  image(menu_bg, x_center, height/2, width, height)
  
  rect(btn_start_posx, btn_start_posy[0], btn_start_size_x, btn_start_size_y, size, size)
  rect(btn_start_posx, btn_start_posy[1], btn_start_size_x, btn_start_size_y, size, size)
  rect(btn_start_posx, btn_start_posy[2], btn_start_size_x, btn_start_size_y, size, size)
  
  push();
  textSize(size);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('START', x_center, btn_start_posy[0]+height*0.055);
  text('LEVELS', x_center, btn_start_posy[1]+height*0.055);
  text('COSMETICS', x_center, btn_start_posy[2]+height*0.055);
  pop();
}

function LvlMap(){
  background(14, 14, 38);

  let delta = 0.05 * width;
  let offset = 2*delta;
  let size = height*0.06;

  rect(0.3*width, 0.05*height, 0.4*width, 0.1*height, size, size);
  push();
  textSize(size);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('BACK', x_center, 0.05*height+height*0.055);
  pop();

  for (let i = 0; i < 3; i++){
    fill(255);
    rect(offset, i*(delta+offset)+3*offset, width-2*offset, 0.05*height);
  }
}

function Start(lvl){
  start = true;
  pause = false;
  stop = false;

  plugged_knifes = 0;
  knifes = [];
  level_completed = false;
  angle = 0;

  log_D = levels[lvl].LOG_DIFFICULTY;
  log_S = levels[lvl].LOG_STYLE;
  knife_amount = levels[lvl].KNIFE_AMOUNT;

  RollingLog = new RollingLogs(log_S, log_D);
  R_log = RollingLog.size / 2 * 0.96;

  for (let i = 0; i < knife_amount; i++) {
    knifes.push(new Knife(0, 1));
  }

  R_hitbox = R_log - knifes[0].size / 2 + 5;
}

function KnifeAmountIndicator() {
  let delta = 0.05 * width;
  let offset = 1*delta;
  for (let i = 0; i < knife_amount; i++) {
    fill(255);
    circle(offset + delta * (knife_amount - i), height * 0.05, width * 0.05);
  }
  for (let i = 0; i < plugged_knifes; i++) {
    fill(100);
    circle(offset + delta * (knife_amount - i), height * 0.05, width * 0.05);
  }
}

function KnifeCollision() {
  if (plugged_knifes < 2) return false;

  let collision_distance = width * 0.08;

  for (let i = 0; i < knifes.length; i++) {
    let a = knifes[i];

    if (!a.plugged) continue;

    let angleA = radians(a.angle2);

    let ax = x_center - Math.sin(angleA) * a.r;
    let ay = y_center + Math.cos(angleA) * a.r;

    for (let j = i + 1; j < knifes.length; j++) {
      let b = knifes[j];

      if (!b.plugged) continue;

      let angleB = radians(b.angle2);

      let bx = x_center - Math.sin(angleB) * b.r;
      let by = y_center + Math.cos(angleB) * b.r;

      let d = dist(ax, ay, bx, by);

      if (d < collision_distance) {
        return true;
      }
    }
  }

  return false;
}

function setup() {
  createCanvas(0.7*windowHeight, windowHeight);
  frameRate(60);
  angleMode(DEGREES);
  imageMode(CENTER);
  x_center = width/2;
  y_center = height/3;
  //console.log(R_hitbox);
  //console.log(levels[1].KNIFE_AMOUNT)
  btn_start_size_x = width/1.7
  btn_start_size_y = width/7
  btn_start_posx = x_center-0.5*btn_start_size_x
  btn_start_posy = [height/1.71 , height/1.71  + width*0.2, height/1.71 + width*0.4]
  
  btn_pause_posx = 0.89*width
  btn_pause_posy = 0.04*height
  btn_pause_size_x = 0.05*width
  btn_pause_size_y = 0.05*width

  btn_pause_menu_size_x = width/1.7
  btn_pause_menu_size_y = width/7
  btn_pause_menu_posx = x_center-0.5*btn_start_size_x
  btn_pause_menu_posy = [height/3 , height/3  + width*0.2, height/3 + width*0.4]

  angle = 0;
  knifes = [];
  plugged_knifes = 0;
  waiting = false;
  start = false;
  level_completed = false;
  pause = false;
}

function draw() {
  background(14, 14, 38);
  if (start == false && lvlmap == false){
    Start_Menu();
  }
  if (start == true){
    for(let i = 0; i < knifes.length; i++){
      knifes[i].update();
      if (knifes[i].plugged) knifes[i].rotation();
      else knifes[i].show();
    }
    RollingLog.show();
    //circle(x_center, y_center, R_hitbox * 2);
    //circle(x_center, y_center, R_log * 2);
    if (plugged_knifes == knife_amount && !KnifeCollision()){
      win = true;
      stop = true;
      if (level_completed == false){
        if (levels[current_lvl + 1]) {
          current_lvl++;
        }
        level_completed = true;
      }
    }
    KnifeAmountIndicator();
  
    //pausebtn
    let offset = 0.03*width
    let Rsize = 0.03*width
    fill(150,150,150,70);
    rect(btn_pause_posx-offset, btn_pause_posy-offset, btn_pause_size_x+2*offset, btn_pause_size_y+2*offset, Rsize ,Rsize);
    fill(255,255,255);
    rect(btn_pause_posx, btn_pause_posy, 0.3*btn_pause_size_x, btn_pause_size_y);
    rect(btn_pause_posx+0.667*btn_pause_size_x, btn_pause_posy, 0.3*btn_pause_size_x, btn_pause_size_y);

    if (KnifeCollision()) {
      stop = true;
      lose = true;
    }

    if (win == true) Victory();
    if (lose == true) GameOver();
    if (pause == true) Pause();

  }
  if (lvlmap == true){
      LvlMap();
  }
  if (current_lvl > best_lvl){
    best_lvl = current_lvl;
  }
}

function mouseClicked(){
  if (lvlmap == true){
    let a = 0.3*width
    let b = 0.05*height
    let s1 = 0.4*width
    let s2 = 0.1*height
    if (mouseX > (a) && mouseX < (a+s1)){
      if (mouseY > (b) && mouseY < (b+s2)){
        lvlmap = false;
        stop = false;
      }
    }
    return;
  }
  if (pause == false && start == true && level_completed == false && lvlmap == false) {
    for(let i = 0; i < knifes.length; i++){
      if (knifes[i].ready == 1 && mouseY>0.1*height){
        knifes[i].throw();
        knifes[i].ready = 0;
        break
      }
    }
  }
  if(start == true && stop == true && pause == false){
    Start(current_lvl);
    lose = false; 
    win = false;
  }
  if (start == false){
    if (mouseX > (btn_start_posx) && mouseX < (btn_start_posx+btn_start_size_x)){
      if (mouseY > (btn_start_posy[0]) && mouseY < (btn_start_posy[0]+btn_start_size_y)){
        Start(current_lvl);
      }
    }
    if (mouseX > (btn_start_posx) && mouseX < (btn_start_posx+btn_start_size_x)){
      if (mouseY > (btn_start_posy[1]) && mouseY < (btn_start_posy[1]+btn_start_size_y)){
        lvlmap = true;
      }
    }
    if (mouseX > (btn_start_posx) && mouseX < (btn_start_posx+btn_start_size_x)){
      if (mouseY > (btn_start_posy[2]) && mouseY < (btn_start_posy[2]+btn_start_size_y)){
        //COSMETICS
      }
    }
  }
  else{
    let offset = 0.03*width
    if (mouseX > (btn_pause_posx-offset) && mouseX < (btn_pause_posx+btn_pause_size_x+offset)){
      if (mouseY > (btn_pause_posy-offset) && mouseY < (btn_pause_posy+btn_pause_size_y+offset)){
          pause = true;
          stop = true;
      }
    }
    if (pause == true){
      if (mouseX > (btn_pause_menu_posx) && mouseX < (btn_pause_menu_posx+btn_pause_menu_size_x)){
        if (mouseY > (btn_pause_menu_posy[0]) && mouseY < (btn_pause_menu_posy[0]+btn_pause_menu_size_y)){
            pause = false;
            stop = false;
        }
      }
      if (mouseX > (btn_pause_menu_posx) && mouseX < (btn_pause_menu_posx+btn_pause_menu_size_x)){
        if (mouseY > (btn_pause_menu_posy[1]) && mouseY < (btn_pause_menu_posy[1]+btn_pause_menu_size_y)){
            pause = false;
            stop = true;
            lvlmap = true;
        }
      }
      if (mouseX > (btn_pause_menu_posx) && mouseX < (btn_pause_menu_posx+btn_pause_menu_size_x)){
        if (mouseY > (btn_pause_menu_posy[2]) && mouseY < (btn_pause_menu_posy[2]+btn_pause_menu_size_y)){
            pause = false;
            stop = false;
            Start_Menu();
            start = false;
        }
      }
    }
  }
}

class RollingLogs{
  constructor(style, difficulty){
    this.x = x_center;
    this.y = y_center;
    this.size = round((width**2 + height**2)**(1/2)/3.67)
    this.style = style;
    this.speed = difficulties[difficulty];
  }
  show(){
    push();
    translate(this.x, this.y);           
    rotate(angle);
    image(Log1, 0, 0, this.size, this.size);
    pop();
    if (stop == false){
      angle += this.speed;
    }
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
    this.v = height/12;
    this.a = height/3000;
    this.fly = true;
  }
  update() {
    if (stop == false){
      if (!this.fly) return;

      this.y -= this.v;
      this.v = max(this.v - this.a, 4);

      const edge = y_center + R_log + this.size / 2;
      if (this.y <= edge) {
        this.fly = false;
        this.plugged = true;
        this.r = R_hitbox + this.size / 2;
        this.angle2 = 0;
        plugged_knifes += 1;
      }
    }
  }
  rotation() {
    const rEnd = R_hitbox + this.size / 2;

    push();
    translate(x_center, y_center);
    rotate(this.angle2);
    image(sword_diamond, 0, this.r, this.size, this.size);
    pop();

    if (stop == false){
      this.angle2 += RollingLog.speed;
    }
  }
}

function Victory(){
  let size = height*0.06
  push();
  textSize(size);
  textStyle(BOLD);
  fill(83, 194, 96);
  textAlign(CENTER, CENTER);
  text('VICTORY \n',x_center, height/2);
  textSize(size/2);
  textStyle(NORMAL);
  fill(255);
  text('continue',x_center, height/2 + size/2)
  pop();
}

function GameOver(){
  let size = height*0.06
  push();
  textSize(size);
  textStyle(BOLD);
  fill(255, 41, 0);
  textAlign(CENTER, CENTER);
  text('GAME OVER \n',x_center, height/2);
  textSize(size/2);
  textStyle(NORMAL);
  fill(255);
  text('restart',x_center, height/2 + 30)
  pop();
}

function Pause(){
  let size = height*0.06
  
  noStroke()
  fill(70,70,70,95)
  rect(0.1*width, 0.27*height, 0.8*width, 0.52*height, size)
  fill(255,255,255)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[0], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[1], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[2], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  
  push();
  textSize(size);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('CONTINUE', x_center, btn_pause_menu_posy[0]+height*0.055);
  text('LEVELS', x_center, btn_pause_menu_posy[1]+height*0.055);
  text('EXIT', x_center, btn_pause_menu_posy[2]+height*0.055);
  pop();

}