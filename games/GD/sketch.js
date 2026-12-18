mj = false;
j = false;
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
pol = 1000
pot = 0
Rcount = 0
ProgressBar = 0
Progress = 0
f = true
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
  frameRate(120);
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
  if(player.gamemode == 0){
    if ((keyIsDown(32) || keyIsDown(UP_ARROW) ||  mouseIsPressed) && gameover==false && mj == false){
      if(player.js>-4){
        j = true
      }
    }
  }
  else{
    if ((keyIsDown(32) || keyIsDown(UP_ARROW) ||  mouseIsPressed) && gameover==false){
        j = true
    }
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
  if(blocks.length>= 1){
      let k = 0
      let k2 = 0
      for(let i = 0; i<blocks.length; i++){
        if(collide(player.x, player.y, player.size-10, player.size+abs(player.js*2), blocks[i].x, blocks[i].y, blocks[i].size, 50)){
          pol = blocks[i].y
          k+=1
        }
        else if(collide(player.x, player.y, player.size-10, player.size+abs(player.js*2), blocks[i].x, blocks[i].y+50, blocks[i].size, 50)){
          pot = blocks[i].y+blocks[i].size
          k2+=1
        }
      }
      if(k==0){
        pol = height
      }
      if(k2==0){
        pot = 0
      }
  } 
  fill('gray')
  rect(100,40,width-300,30)
  fill('green')
  rect(100,40,Progress*(width-300)/ProgressBar,30)
  text(round(Progress*100/ProgressBar)+'%',width-180,65)
  Progress += player.speed
  if(Progress>=ProgressBar){
    Victory()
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

class Player{
  constructor(start_gamemode){
    this.x = 250;
    this.y = 550;
    this.js = 0;
    this.size = 100;
    this.speed = 8.9;
    this.rotation = 0;
    this.gamemode = start_gamemode; //0-cube, 1-ufo
  }
  show(){
    angleMode(DEGREES);
    if (this.gamemode == 0){
      if(mj == true){
        this.update(1)
      }
      else {
        this.update(2)
      }

      this.y -= this.js;
      this.js -= 0.6;
      if (j == true) {
        this.js = 16;
        j = false;
        mj = true;
      }
      if (this.y+this.size > pol) {
        this.js = 0;
        this.y = pol-this.size;
        mj = false;
      }
    }
    if(this.gamemode == 1){
      push();
      translate(this.x+this.size*0.5,this.y+this.size*0.5);
      rotate(this.js*1.7);
      image(UfoSkin,-this.size*0.5,-this.size*0.5,this.size,this.size)
      rotate(-this.js*1.7);
      translate(-this.x-this.size*0.5,-this.y-this.size*0.5);
      //rect(this.x,this.y,this.size,this.size)
      pop();
      //image(UfoSkin,this.x,this.y,this.size,this.size)
      this.y -= this.js;
      this.js -= 0.4;
      if (j == true) {
        this.js = 10;
        j = false;
        mj = true;
      }
      if (this.y<=pot){
        this.js = -1;
        mj = true;
      }
      if (this.y+this.size > pol) {
        this.y = pol-this.size;
        mj = false;
        this.js = 0;
      }
    }
    //fill('yellow')
    //rect(player.x, player.y, player.size, player.size+abs(player.js*2))
     // fill('green')
     // rect(player.x+10, player.y+10, player.size-20, player.size-20)
  }
 update(n){
   push();
    Rcount+=1
    translate(this.x+this.size*0.5,this.y+this.size*0.5);
    if (n==1){
      this.rotation += Rcount/8
      rotate(this.rotation);
      image(CubeSkin,-this.size*0.5,-this.size*0.5,this.size,this.size)
      rotate(-this.rotation);
    }
    else{
      
      rotate((this.rotation+90)-((this.rotation+90)%90));
      image(CubeSkin,-this.size*0.5,-this.size*0.5,this.size,this.size)
      rotate(-(this.rotation+90)-((this.rotation+90)%90));
      Rcount = 0
   }
    translate(-this.x-this.size*0.5,-this.y-this.size*0.5);
    pop();
  }
}
class Block {
  constructor(x,y) {
    this.x = x;
    this.y = y;
    this.size = 100
  }
  show() {
    this.x -= player.speed;
    fill('darkblue')
    rect(this.x, this.y, this.size, this.size);
    if(collide(player.x+20, player.y+20, player.size-40, player.size-40, this.x, this.y+20, this.size, this.size-40)){
      gameover = true
    }
    //fill('white')
    //rect(this.x, this.y+20, this.size, this.size-40)
  }
}
class Spike {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 100
  }
  show() {
    this.x -= player.speed
    fill('black')
    triangle(this.x, this.y+this.size, this.x+(this.size/2), this.y, this.x+this.size, this.y+this.size);
    //fill('blue')
    //rect(this.x+this.size/2.7, this.y+this.size/4, 100-2*(this.size/2.7), this.size/2);
    if(collide(player.x, player.y, player.size, player.size, this.x+this.size/2.7, this.y+this.size/4, 100-2*(this.size/2.7), this.size/2)){
     gameover = true
    }
    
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
    this.x -= player.speed
    rect(this.x,this.y,this.size,this.size*3)
    if(this.type == 0){
      fill('green')
      if(collide(player.x, player.y, player.size, player.size, this.x, this.y, this.size, this.size*3)){
        player.gamemode = 0
      }
    }
    if(this.type == 1){
      fill('orange')
      if(collide(player.x, player.y, player.size, player.size, this.x, this.y, this.size, this.size*3)){
        player.gamemode = 1
      }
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
