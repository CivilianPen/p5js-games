blocks = []
spikes = []
portals = []
gameover = false
pause = false
victory = false
delay = false
BestScore = 0
time = 0
timer_after_pause = 0
ProgressBar = 0
Progress = 0
f = true
 
// ===== Физика в стиле Geometry Dash (значения GD 2.2) =====
// В GD 1 блок = 30 единиц, скорости заданы в единицах за тик (1/60 с).
// Здесь блок = 100 px, поэтому 1 единица GD = 100/30 px.
var GD = {
  UNIT: 100 / 30,              // px в одной единице GD
  STEPS_PER_SEC: 240,          // GD 2.2 считает физику 240 раз в секунду
  SPEED_X: 1 * 5.77000189,   // скорость 1x: ≈5.19 ед./тик ≈ 10.39 блока/с
 
  // куб
  CUBE_JUMP: 11.1800318,       // скорость в момент прыжка, ед./тик
  CUBE_GRAVITY: 0.958199024,   // ед./тик²
  CUBE_MAX_FALL: 15,           // предельная скорость падения, ед./тик
  CUBE_SNAP: 10,               // допуск посадки на блок, ед.
  CUBE_SPIN_START: -0.25,      // куб, сорвавшийся с края, начинает вращаться при такой скорости
  CUBE_LAND_TURN: 0.9 * 0.175 * 3, // доворот к грани на земле: доля оставшегося угла за тик
 
  // НЛО
  UFO_GRAVITY: 0.9582,         // ед./тик²
  UFO_JUMP: 7,                 // скорость вверх после клика, ед./тик
  UFO_MAX_UP: 8,               // ограничение скорости вверх
  UFO_MAX_FALL: 6.4,           // ограничение скорости падения
  UFO_SNAP: 6,                 // допуск посадки/упора в потолок, ед.
  UFO_TILT_TURN: 0.07,         // скорость поворота к нужному наклону: доля за тик
 
  // хитбоксы
  INNER_HITBOX: 0.3,           // внутренний хитбокс игрока (30% размера) — смерть от блоков
  SPIKE_W: 6,                  // хитбокс шипа 6×12 ед. в центре клетки
  SPIKE_H: 12
}
// куб в воздухе поворачивается на 180° за прыжок по ровной земле
GD.CUBE_SPIN = 180 / (2 * GD.CUBE_JUMP / GD.CUBE_GRAVITY)   // °/тик
// GD считает игрока «падающим», когда скорость вверх меньше 2g
GD.FALLING = 2 * GD.CUBE_GRAVITY
 
function preload() {
  CubeSkin = loadImage("cube.png");
  UfoSkin = loadImage("ufo.png");
  myFont = loadFont("font.ttf");
}
function keyPressed(){
  if (key === 'Escape'){
    if (gameover == true){
      frameRate(120)
      gameover = false
      setup()
    }
    else if(victory == true){
      frameRate(120)
      victory = false
      setup()
    }
    else if(pause == true){
      frameRate(120)
      pause = false
      //delay = true
      timer_after_pause=0
    }
    else if (pause == false){
      Pause()
    }
  }
}
function setup() {
  createCanvas(1920, 1000);
  frameRate(60);
  //textFont(myFont);
  player = new Player(0);
  blocks = []
  spikes = []
  portals = []
  time = 0
  timer_after_pause=0
  level = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,2,2,2,1,2,2,2,1,1,1,2,2,2,2,2,1,1,1,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ]
  for(let y = 0; y<level.length; y+=1){
    for(let x = 0; x<level[y].length; x+=1){
      if(level[y][x]==1){
        blocks.push(new Block(x*100, y*100))
      }
      if(level[y][x]==2){
        spikes.push(new Spike(x*100, y*100))
      }
      if(level[y][x]==3){
        portals.push(new Portal(x*100, y*100, 0))
      }
      if(level[y][x]==4){
        portals.push(new Portal(x*100, y*100, 1))
      }
    }
  }
  Progress = 0
  ProgressBar = level[0].length*100-width
 
}
 
function draw() {
  background(220);
  if (gameover == false){
    updatePhysics()
  }
  for (let i = 0; i < blocks.length; i++) {
    blocks[i].show();
  }
  for (let i = 0; i < spikes.length; i++) {
    spikes[i].show();
  }
  for (let i = 0; i < portals.length; i++) {
    portals[i].show();
  }
  player.show();
 
  trueblocks = []
  for(let i = 0; i<blocks.length; i++){
    if (blocks[i].x >= -180){
      trueblocks.push(blocks[i])
    }
  }
  blocks = trueblocks
 
  truespikes = []
  for(let i = 0; i<spikes.length; i++){
    if (spikes[i].x >= -180){
      truespikes.push(spikes[i])
    }
  }
  spikes = truespikes
 
  trueportals = []
  for(let i = 0; i<portals.length; i++){
    if (blocks[i].x >= -180){
      trueportals.push(portals[i])
    }
  }
  portals = trueportals
 
  if (gameover == false){
    fill(255)
    stroke(0);
    strokeWeight(8);
    textSize(80)
    //text(Score,(width/2),(height/3)-(1.5*textSize()))
    fill(0)
    noStroke(0);
    textSize(30)
    //text('Best:  '+BestScore,15,35)
 
  }
 else{
   GameOver()
 }
  if (delay == true){
    frameRate(1)
    timer_after_pause += 1
    if (timer_after_pause>=2){
      frameRate(60)
      timer_after_pause=0
      delay = false
    }
  }
  fill('gray')
  rect(100,40,width-300,30)
  fill('green')
  rect(100,40,Progress*(width-300)/ProgressBar,30)
  text(round(Progress*100/ProgressBar)+'%',width-180,65)
  if(Progress>=ProgressBar){
    Victory()
  }
}
 
// Физика идёт фиксированными шагами 1/240 с — одинаково при любом FPS
function updatePhysics(){
  let holding = keyIsDown(32) || keyIsDown(UP_ARROW) || mouseIsPressed
  if (holding && !player.holding){
    player.clickQueued = true    // новое нажатие (нужно НЛО)
  }
  if (!holding){
    player.clickQueued = false
  }
  player.holding = holding
  // не больше 50 мс за кадр: после паузы игра не «догоняет» пропущенное время
  player.timeAcc += Math.min(deltaTime, 50) / 1000
  let stepSec = 1 / GD.STEPS_PER_SEC
  while (player.timeAcc >= stepSec && gameover == false){
    player.timeAcc -= stepSec
    player.update(60 * stepSec)  // длина шага в тиках GD (0.25)
  }
}
 
// Уровень едет влево, игрок стоит на месте по X
function scrollWorld(dx){
  for (let i = 0; i < blocks.length; i++) {
    blocks[i].x -= dx
  }
  for (let i = 0; i < spikes.length; i++) {
    spikes[i].x -= dx
  }
  for (let i = 0; i < portals.length; i++) {
    portals[i].x -= dx
  }
}
 
function collide(x, y, w, h, x2, y2, w2, h2){
  if (x + w >= x2 &&    // r1 right edge past r2 left
      x <= x2 + w2 &&    // r1 left edge past r2 right
      y + h >= y2 &&    // r1 top edge past r2 bottom
      y <= y2 + h2) {    // r1 bottom edge past r2 top
        return true;
  }
  return false;
}
// Строгое пересечение (касание краями не считается) — для твёрдых блоков
function overlaps(x, y, w, h, x2, y2, w2, h2){
  return x < x2 + w2 && x + w > x2 && y < y2 + h2 && y + h > y2
}
 
class Player{
  constructor(start_gamemode){
    this.x = 250;
    this.y = 550;
    this.size = 100;
    this.speed = GD.SPEED_X * GD.UNIT; // px за тик GD (1/60 с)
    this.yVel = 0;            // вертикальная скорость, ед. GD за тик, вверх — плюс
    this.rotation = 0;        // градусы
    this.gamemode = start_gamemode; //0-cube, 1-ufo
    this.onGround = false;
    this.rising = false;      // куб: фаза подъёма после прыжка
    this.spinning = false;    // куб: вращается в воздухе
    this.holding = false;     // кнопка прыжка зажата
    this.clickQueued = false; // новое нажатие, ещё не использованное
    this.timeAcc = 0;         // накопитель времени для шагов физики
  }
 
  // Один шаг физики; dt — в тиках GD (1 тик = 1/60 с)
  update(dt){
    let prevY = this.y
    if (this.gamemode == 0){
      this.updateCube(dt)
    }
    else {
      this.updateUfo(dt)
    }
    let dx = this.speed * dt
    scrollWorld(dx)
    Progress += dx
    this.y -= this.yVel * dt * GD.UNIT
    this.collide(prevY)
    if (gameover == true){
      return
    }
    this.animate(dt, dx, this.y - prevY)
  }
 
  updateCube(dt){
    if (this.onGround && this.holding){
      // прыжок; пока кнопка зажата, куб прыгает при каждом касании земли
      this.yVel = GD.CUBE_JUMP
      this.onGround = false
      this.rising = true
      this.spinning = true
      this.clickQueued = false
      return
    }
    this.yVel -= GD.CUBE_GRAVITY * dt
    if (this.rising){
      if (this.yVel < GD.FALLING){
        this.rising = false
      }
    }
    else if (this.yVel < -GD.CUBE_MAX_FALL){
      this.yVel = -GD.CUBE_MAX_FALL
    }
  }
 
  updateUfo(dt){
    if (this.clickQueued){
      // каждый новый клик — толчок вверх; удержание кнопки ничего не даёт
      this.clickQueued = false
      if (this.yVel < GD.UFO_JUMP){
        this.yVel = GD.UFO_JUMP
      }
    }
    // на подъёме тянет вниз сильнее, при падении слабее — НЛО «парит»
    let k = this.yVel < GD.FALLING ? 0.8 : 1.2
    this.yVel -= GD.UFO_GRAVITY * k * 0.5 * dt
    this.yVel = Math.min(Math.max(this.yVel, -GD.UFO_MAX_FALL), GD.UFO_MAX_UP)
  }
 
  collide(prevY){
    let s = this.size
    let snap = (this.gamemode == 0 ? GD.CUBE_SNAP : GD.UFO_SNAP) * GD.UNIT
    let inner = s * GD.INNER_HITBOX
    this.onGround = false
 
    // твёрдые блоки
    for (let i = 0; i < blocks.length; i++){
      let b = blocks[i]
      if (!overlaps(this.x, this.y, s, s, b.x, b.y, b.size, b.size)){
        continue
      }
      // низ игрока у верхней грани блока (сейчас или шаг назад) — посадка
      if (this.y + s - snap <= b.y || prevY + s - snap <= b.y){
        if (this.yVel > 0){
          continue      // ещё летит вверх — пролетает мимо края без посадки
        }
        this.y = b.y - s
        this.land()
        continue
      }
      // верх игрока у нижней грани — НЛО упирается в потолок (куб так не умеет)
      let bBottom = b.y + b.size
      if (this.gamemode == 1 && this.yVel >= 0 && (this.y + snap >= bBottom || prevY + snap >= bBottom)){
        this.y = bBottom
        this.yVel = 0
        continue
      }
      // иначе удар: смерть, если блок задел внутренний хитбокс
      if (overlaps(this.x + (s - inner)/2, this.y + (s - inner)/2, inner, inner, b.x, b.y, b.size, b.size)){
        gameover = true
        return
      }
    }
 
    // пол уровня и потолок экрана для НЛО (как границы режима полёта в GD)
    if (this.y + s > height){
      this.y = height - s
      this.land()
    }
    if (this.gamemode == 1 && this.y < 0){
      this.y = 0
      if (this.yVel > 0){
        this.yVel = 0
      }
    }
 
    // шипы — по основному хитбоксу игрока
    for (let i = 0; i < spikes.length; i++){
      if (spikes[i].hits(this.x, this.y, s, s)){
        gameover = true
        return
      }
    }
 
    // порталы
    for (let i = 0; i < portals.length; i++){
      let p = portals[i]
      if (collide(this.x, this.y, s, s, p.x, p.y, p.size, p.size*3)){
        this.setMode(p.type)
      }
    }
  }
 
  land(){
    if (this.yVel < 0){
      this.yVel = 0
    }
    this.onGround = true
    this.rising = false
  }
 
  setMode(mode){
    if (this.gamemode == mode){
      return
    }
    this.gamemode = mode
    this.rotation = 0
    this.rising = false
    this.spinning = false
  }
 
  // Анимация поворота; dx, dy — смещение за шаг в px (dy вниз — плюс)
  animate(dt, dx, dy){
    if (this.gamemode == 0){
      if (this.onGround){
        // на земле: быстро доворачивается к ближайшей грани
        this.spinning = false
        this.rotation = ((this.rotation % 360) + 360) % 360
        let target = Math.round(this.rotation / 90) * 90
        this.rotation += (target - this.rotation) * Math.min(1, GD.CUBE_LAND_TURN * dt)
        if (Math.abs(target - this.rotation) < 0.01){
          this.rotation = target % 360
        }
      }
      else {
        // в воздухе: равномерное вращение по часовой
        if (this.yVel < GD.CUBE_SPIN_START){
          this.spinning = true    // сорвался с края — тоже крутится
        }
        if (this.spinning){
          this.rotation += GD.CUBE_SPIN * dt
        }
      }
    }
    else {
      // НЛО: лёгкий наклон против направления движения
      let move = Math.atan2(dy, dx)
      let target = Math.max(-0.4 * move, -0.1) * 180 / Math.PI
      this.rotation += (target - this.rotation) * Math.min(1, GD.UFO_TILT_TURN * dt)
    }
  }
 
  show(){
    angleMode(DEGREES);
    push();
    translate(this.x+this.size*0.5,this.y+this.size*0.5);
    rotate(this.rotation);
    if (this.gamemode == 0){
      image(CubeSkin,-this.size*0.5,-this.size*0.5,this.size,this.size)
    }
    else {
      image(UfoSkin,-this.size*0.5,-this.size*0.5,this.size,this.size)
    }
    pop();
    //fill('yellow')
    //rect(player.x, player.y, player.size, player.size)
  }
}
class Block {
  constructor(x,y) {
    this.x = x;
    this.y = y;
    this.size = 100
  }
  show() {
    fill('darkblue')
    rect(this.x, this.y, this.size, this.size);
  }
}
class Spike {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 100
  }
  show() {
    fill('black')
    triangle(this.x, this.y+this.size, this.x+(this.size/2), this.y, this.x+this.size, this.y+this.size);
  }
  // хитбокс шипа: узкий прямоугольник 6×12 ед. GD в центре клетки
  hits(x, y, w, h){
    let hw = GD.SPIKE_W * GD.UNIT
    let hh = GD.SPIKE_H * GD.UNIT
    return collide(x, y, w, h, this.x + (this.size - hw)/2, this.y + (this.size - hh)/2, hw, hh)
  }
}
class Portal{
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.size = 100
    this.type = type //0-cube, 1-ufo
  }
  show() {
    rect(this.x,this.y,this.size,this.size*3)
    if(this.type == 0){
      fill('green')
    }
    if(this.type == 1){
      fill('orange')
    }
    rect(this.x,this.y,this.size,this.size*3)
  }
}
function GameOver(){
  gameover = true
  if (Progress*100/ProgressBar>BestScore){
    BestScore = round(Progress*100/ProgressBar)
  }
  frameRate(0)
  fill(255)
  textSize(80)
  stroke(0);
  strokeWeight(8);
  text('GAME OVER',(width/2)-(3*textSize()),(height/2)-(3*textSize()))
  strokeWeight(5);
  textSize(50)
  text('Current:   '+round(Progress*100/ProgressBar)+'%',(width/2)-(4*textSize())-5,(height/3))
  textSize(50)
  text('Best:        '+BestScore+'%',(width/2)-(4*textSize())-5,(height/3)+50)
  textSize(30)
  strokeWeight(3);
  text('press esc button to resume the game',(width/2)-(11*textSize()),(height/2)-(1*textSize()))
  noStroke();
}
function Victory(){
  victory = true
  if (Progress*100/ProgressBar>BestScore){
    BestScore = round(Progress*100/ProgressBar)
  }
  frameRate(0)
  fill(255)
  textSize(80)
  stroke(0);
  strokeWeight(8);
  text('LEVEL COMPLETE',(width/2)-(4*textSize()),(height/2)-(3*textSize()))
  strokeWeight(5);
  textSize(50)
  text('Current:   '+round(Progress*100/ProgressBar)+'%',(width/2)-(4*textSize())-5,(height/3))
  textSize(50)
  text('Best:        '+BestScore+'%',(width/2)-(4*textSize())-5,(height/3)+50)
  textSize(30)
  strokeWeight(3);
  text('press esc button to resume the game',(width/2)-(11*textSize()),(height/2)-(1*textSize()))
  noStroke();
}
function Pause(){
  pause = true
  frameRate(0)
  fill(0,0,0,187)
  rect(0,0,width,height)
  fill(255)
  textSize(80)
  text('PAUSE',(width/2)-(1.47*textSize()),(height/2)-(3*textSize()))
  textSize(30)
  text('press esc button to resume the game',(width/2)-(8*textSize()),(height/2)-(1*textSize()))
}
function Menu(){
 
}
 