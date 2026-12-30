let angle = 0;
let x_center,  y_center;
let R_hitbox;
let R_log; 
let knifes = [];
let current_lvl = 1;
let best_lvl = 1;
let plugged_knifes = 0;
let btn_start_posx, btn_start_posy, btn_start_size_x, btn_start_size_y;
let btn_pause_posx, btn_pause_posy, btn_pause_size_x, btn_pause_size_y;
let btn_pause_menu_posx, btn_pause_menu_posy, btn_pause_menu_size_x, btn_pause_menu_size_y;
let btn_lvl_menu_hitbox = [];
let start = false;
let level_completed = false;
let pause = false;
let stop = false;
let win = false;
let lose = false;
let lvlmap = false;
let cosmetics = false;
let all_done = false;
let sword_styles = {}
let current_sword_style = 150;
let scroll_y = 0;
let target_scroll_y = 0;
let dragging = false;
let drag_offset = 0;
let levels =  {
  1: {
      KNIFE_AMOUNT: 7,
      STARTING_KNIFES_ANGLES: [30,135,270],
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 1,
      COMPLETE: false,
    },
  2: {
      KNIFE_AMOUNT: 10,
      STARTING_KNIFES_ANGLES: [60,180,360],
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 2,
      COMPLETE: false,
    },
  3: {
      KNIFE_AMOUNT: 7,
      STARTING_KNIFES_ANGLES: [0, 45, 225],
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 3,
      COMPLETE: false,
    },
  4: {
      KNIFE_AMOUNT: 10,
      STARTING_KNIFES_ANGLES: [30,135,270],
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 4,
      COMPLETE: false,
    },
  5: {
      KNIFE_AMOUNT: 7,
      STARTING_KNIFES_ANGLES: [60,180,360],
      LOG_STYLE: 0,
      LOG_DIFFICULTY: 5,
      COMPLETE: false,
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

function preload() {
  Log1 = loadImage("Log-1.png");
  menu_bg = loadImage("MENU_BG.png");

  default_sword = loadImage("swords/sword-150.png");

  for (let i = 1; i <= 191; i++) {
    sword_styles[i] = i === 150
      ? default_sword
      : loadImage(`swords/sword-${i}.png`);
  }
}

function Start(lvl){
  current_lvl = lvl

  start = true;
  pause = false;
  stop = false;
  lose = false;
  win = false;
  lvlmap = false;
  cosmetics = false;
  all_done = false;
  level_completed = false;
  angle = 0;
  plugged_knifes = 0;
  knifes = [];

  log_D = levels[lvl].LOG_DIFFICULTY;
  log_S = levels[lvl].LOG_STYLE;
  knife_amount = levels[lvl].KNIFE_AMOUNT;
  starting_pluggged_knides_angles = levels[lvl].STARTING_KNIFES_ANGLES;

  RollingLog = new RollingLogs(log_S, log_D);
  R_log = RollingLog.size / 2 * 0.96;

  for (let i = 0; i < knife_amount; i++) {
    knifes.push(new Knife(sword_styles[current_sword_style], 1));
  }

  R_hitbox = R_log - knifes[0].sizey / 2 + 5;

  for (let a of starting_pluggged_knides_angles){
    let k = new Knife(default_sword, 0);
    k.plugged = true;
    k.angle2 = a;
    k.r = R_hitbox + k.sizey / 2;
    knifes.push(k);
  }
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

}

function draw() {
  background(14, 14, 38);
  if (start == false && lvlmap == false && cosmetics == false){
    stop = true;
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
          best_lvl = max(best_lvl, current_lvl);
          levels[current_lvl-1].COMPLETE = true;
        } else {
          all_done = true;
          levels[current_lvl].COMPLETE = true;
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
    stop = true;
    LvlMap();
  }
  if (cosmetics == true){
    stop = true;
    Cosmetics();
  }

}

function mousePressed(){
  if (cosmetics == true){
    let a = width * 0.95;
    let sizey = height / 8;

    if (MouseInside(a, scroll_y, width * 0.05, sizey)) {
      dragging = true;
      drag_offset = mouseY - scroll_y;
    }

    let count = 0;
    let delta = 0.03 * width;
    let offset = 2 * delta;
    let size = 0.225 * width;

    for (let i = 0; i < 64; i++) {
      for (let j = 0; j < 3; j++) {
        if (count < 191) {
          count++;

          let a = 1.25 * offset + j * (size + offset);
          let b = 4.2 * offset + i * (size + offset);
          let y = b - (68.65 * (size + offset)) * (scroll_y / height);

          if (MouseInside(a, y, size, size) && !MouseInside(0,0,width*0.95, height*0.16)) {
            current_sword_style = count;
            return;
          }
        }
      }
    }
  }
  if (lvlmap == true){
    if (MouseInside(0.3*width, 0.03*height, 0.4*width, 0.1*height)){
        lvlmap = false;
        stop = false;
    }
    for (let i = 0; i < btn_lvl_menu_hitbox.length; i++){
      if (isUnlocked(i + 1) && MouseInside(btn_lvl_menu_hitbox[i][0], btn_lvl_menu_hitbox[i][1], btn_lvl_menu_hitbox[i][2], btn_lvl_menu_hitbox[i][2])){
        Start(i + 1)
      }
    }
    return;
  }
  if (cosmetics == true){
    if (MouseInside(0.3*width, 0.03*height, 0.4*width, 0.1*height)){
        cosmetics = false;
        stop = false;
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
  if(start == true && stop == true && pause == false && (win == true || lose == true)){
    if (MouseInside(0.245*width, 0.497*height, 0.5*width, 0.08*height)){
      if (all_done) { start = false; lvlmap = true; }
      else Start(current_lvl);
    }
  }
  if (start == false){
    if (MouseInside(btn_start_posx, btn_start_posy[0], btn_start_size_x, btn_start_size_y)){
      Start(best_lvl);
    }
    if (MouseInside(btn_start_posx, btn_start_posy[1], btn_start_size_x, btn_start_size_y)){
      lvlmap = true;
    }
    if (MouseInside(btn_start_posx, btn_start_posy[2], btn_start_size_x, btn_start_size_y)){
      cosmetics = true;
      //scroll_y = 0;
      //target_scroll_y = 0;
    }
  }
  else{
    let offset = 0.03*width
    if (MouseInside(btn_pause_posx-offset, btn_pause_posy-offset, btn_pause_size_x+2*offset, btn_pause_size_y+2*offset) && win == false && lose == false && stop == false){
      pause = true;
      stop = true;
    }
    if (pause == true){
      if (MouseInside(btn_pause_menu_posx, btn_pause_menu_posy[0], btn_pause_menu_size_x, btn_pause_menu_size_y)){
        pause = false;
        stop = false;
      }
      if (MouseInside(btn_pause_menu_posx, btn_pause_menu_posy[1], btn_pause_menu_size_x, btn_pause_menu_size_y)){
        pause = false;
        stop = true;
        lvlmap = true;
      }
      if (MouseInside(btn_pause_menu_posx, btn_pause_menu_posy[2], btn_pause_menu_size_x, btn_pause_menu_size_y)){
        pause = false;
        stop = false;
        start = false;
      }
    }
  }
}
function mouseReleased() {
  dragging = false;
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
    this.sizey = round(height/3);
    this.sizex = this.sizey * (112/288);
    this.y = height - this.sizey/3;
    this.ready = ready;
    this.v = 0;
    this.a = 0;
    this.fly = false;
    this.plugged = false;
    this.angle2 = 0;
    this.r = 0;
    this.style = style
  }
  show(){
    image(this.style, this.x, this.y, this.sizex, this.sizey);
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

      const edge = y_center + R_log + this.sizey / 2;
      if (this.y <= edge) {
        this.fly = false;
        this.plugged = true;
        this.r = R_hitbox + this.sizey / 2;
        this.angle2 = 0;
        plugged_knifes += 1;
      }
    }
  }
  rotation() {
    push();
    translate(x_center, y_center);
    rotate(this.angle2);
    image(this.style, 0, this.r, this.sizex, this.sizey);
    pop();

    if (stop == false){
      this.angle2 += RollingLog.speed;
    }
  }
}

//////////////////

function Start_Menu(){
  let size = height*0.06
  image(menu_bg, x_center, height/2, width, height)
  
  fill(255);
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

  let Rsize = height*0.06;

  let delta = 0.03 * width;
  let offset = 2*delta;
  let size = 0.225*width;

  fill(255);
  rect(0.3*width, 0.03*height, 0.4*width, 0.1*height, Rsize, Rsize);
  push();
  textSize(Rsize);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('BACK', x_center, 0.03*height+height*0.055);
  pop();
  
  let count = 0;
  for (let i = 0; i < 4; i++){
    for (let j = 0; j < 3; j++){
      count += 1
      let completed;
      if (levels[count]) completed = levels[count].COMPLETE;
      else completed = false;
      
      if (completed) fill(0,255,0);
      else if (isUnlocked(count)) fill(255);
      else fill(90);

      rect(1.7*offset + j*(size+offset), 4.2*offset + i*(size+offset), size, size, Rsize/2, Rsize/2);
      push();
      textSize(Rsize);
      textStyle(BOLD);
      fill(0, 0, 0);
      textAlign(CENTER, CENTER);
      text(count, 1.7*offset + j*(size+offset) + size/2, 4.2*offset + i*(size+offset) + size/2);
      pop();
      let a = 1.7*offset + j*(size+offset);
      let b = 4.2*offset + i*(size+offset);
      if (btn_lvl_menu_hitbox.length < count){
        btn_lvl_menu_hitbox.push([a,b,size])
      }
    }
  }
}

function Cosmetics(){
  background(14, 14, 38);
  scroll_y = lerp(scroll_y, target_scroll_y, 0.1);
  let Rsize = height*0.06;
  let delta = 0.03 * width;
  let offset = 2*delta;
  let size = 0.225*width;

  fill(100,100,100,67);
  rect(width*0.95, 0, width*0.05, height);

  let a = width * 0.95;
  let sizex = width * 0.05;
  let sizey = height / 8;

  if (dragging) {
    scroll_y = constrain(mouseY - drag_offset, 0, height - sizey);
    target_scroll_y = scroll_y;
  }

  fill(200);
  rect(a, scroll_y, sizex, sizey);

  let count = 0;
  for (let i = 0; i < 64; i++){
    for (let j = 0; j < 3; j++){
      if(count < 191){
        count += 1
        let a = 1.25*offset + j*(size+offset);
        let b = 4.2*offset + i*(size+offset);
        fill(255);
        rect(a, b-(68.65*(size+offset))*(scroll_y/height), size, size, Rsize/2, Rsize/2);
        push();
        translate(a + size/2, b - (68.65*(size+offset))*(scroll_y/height) + size/2);
        rotate(45);
        image(sword_styles[count], 0, 0, size*(112/288), size);
        pop();
        if (count == current_sword_style){
          push();
          fill(0,255,0,77);
          rect(a, b-(68.65*(size+offset))*(scroll_y/height), size, size, Rsize/2, Rsize/2);
          fill(0);
          textSize(Rsize/2);
          textStyle(BOLD);
          textAlign(CENTER, CENTER);
          text('EQUIPPED', a + size/2,  b - (68.65*(size+offset))*(scroll_y/height) + size/2);
          pop();
        }
      }
    }
  }

  push();
  noStroke();
  fill(14, 14, 38);
  rect(0,0,width*0.95, height*0.16)
  pop();

  push();
  fill(255);
  rect(0.3*width, 0.03*height, 0.4*width, 0.1*height, Rsize, Rsize);
  textSize(Rsize);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('BACK', x_center, 0.03*height+height*0.055);
  pop();

}


//////////////////

function Victory(){
  let size = height*0.08
  rect(0.245*width, 0.497*height, 0.5*width, 0.08*height, size, size)
  push();
  textSize(size);
  textStyle(BOLD);
  fill(83, 194, 96);
  textAlign(CENTER, CENTER);
  text('VICTORY \n',x_center, height/2);
  textSize(size/2);
  fill(0);
  text('CONTINUE',x_center, height/2 + size/2)
  pop();
}

function GameOver(){
  let size = height*0.08
  rect(0.245*width, 0.497*height, 0.5*width, 0.08*height, size, size)
  push();
  textSize(size);
  textStyle(BOLD);
  fill(255, 41, 0);
  textAlign(CENTER, CENTER);
  text('GAME OVER \n',x_center, height/2);
  textSize(size/2);
  fill(0);
  text('RESTART',x_center, height/2 + size/2)
  pop();
}

function Pause(){
  let size = height*0.06
  
  push();
  noStroke()
  fill(70,70,70,95)
  rect(0.1*width, 0.27*height, 0.8*width, 0.52*height, size)
  fill(255,255,255)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[0], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[1], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  rect(btn_pause_menu_posx, btn_pause_menu_posy[2], btn_pause_menu_size_x, btn_pause_menu_size_y, size, size)
  
  textSize(size);
  textStyle(BOLD);
  fill(0, 0, 0);
  textAlign(CENTER, CENTER);
  text('CONTINUE', x_center, btn_pause_menu_posy[0]+height*0.055);
  text('LEVELS', x_center, btn_pause_menu_posy[1]+height*0.055);
  text('EXIT', x_center, btn_pause_menu_posy[2]+height*0.055);
  pop();

}

//////////////////

function KnifeAmountIndicator(){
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

function KnifeCollision(){
  let collision_distance = width * 0.045;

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

function MouseInside(x, y, s1, s2){
  return (mouseX > x && mouseX < x + s1 && mouseY > y && mouseY < y + s2);
}

function isUnlocked(n){
  return levels[n] !== undefined && n <= best_lvl;
}

function mouseWheel(event) {
  target_scroll_y = constrain(target_scroll_y + event.delta * 0.2, 0, height - height / 8);

  return false;
}