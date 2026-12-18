mj = false;
j = false;
pipes = []
spawnRate = 100
Rate = spawnRate-10
Score = 0
gameover = false
pause = false
delay = false
SizeOfSpace = {0:350,1:340,2:330,3:320,4:310,5:300,6:290,7:280,8:270,9:260,10:250,11:240,12:230,13:220,14:210,15:200}
SpeedDifficult = {0:5,1:6,2:7,3:8,4:9,5:10,6:11,7:12,8:13,9:14}
BestScore = 0
bg1 = 0
bg2 = 1250
fl1 = 0
fl2 = 1200
time = 0
timer_after_pause = 0
function preload() {
  BirdUp = loadImage("bird_up.png");
  BirdDown = loadImage("bird_down.png");
  BirdIdle = loadImage("bird.png");
  Pipe1 = loadImage("1.png");
  Pipe2 = loadImage("2.png");
  Day = loadImage("day.png");
  Night = loadImage("night.png");
  Floor = loadImage("floor.png");
  myFont = loadFont("font.ttf");
}
function BackGround(){
  if( Math.floor(time / 1200)%2 == 0){
    image(Day,bg1,0,250,height-150)
    image(Day,bg1+250,0,250,height-150)
    image(Day,bg1+500,0,250,height-150)
    image(Day,bg1+750,0,250,height-150)
    image(Day,bg1+1000,0,250,height-150)
    image(Day,bg1+1250,0,250,height-150)
    image(Day,bg2,0,250,height-150)
    image(Day,bg2+250,0,250,height-150)
    image(Day,bg2+500,0,250,height-150)
    image(Day,bg2+750,0,250,height-150)
    image(Day,bg2+1000,0,250,height-150)
    image(Day,bg2+1250,0,250,height-150)
  }
  else{
    image(Night,bg1,0,250,height-150)
    image(Night,bg1+250,0,250,height-150)
    image(Night,bg1+500,0,250,height-150)
    image(Night,bg1+750,0,250,height-150)
    image(Night,bg1+1000,0,250,height-150)
    image(Night,bg1+1250,0,250,height-150)
    image(Night,bg2,0,250,height-150)
    image(Night,bg2+250,0,250,height-150)
    image(Night,bg2+500,0,250,height-150)
    image(Night,bg2+750,0,250,height-150)
    image(Night,bg2+1000,0,250,height-150)
    image(Night,bg2+1250,0,250,height-150)
  }
  bg1-=bird.speed/5
  bg2-=bird.speed/5
  if(bg1+1250<=0){
    bg1 = 1250
  }
  if(bg2+1250<=0){
    bg2 = 1250
  }
  if (gameover == false){
    time+=1
  }

}
function FloorBG(){
  image(Floor,fl1,height-150,400,235)
  image(Floor,fl1+400,height-150,400,235)
  image(Floor,fl1+800,height-150,400,235)
  image(Floor,fl1+1200,height-150,400,235)
  image(Floor,fl2,height-150,400,235)
  image(Floor,fl2+400,height-150,400,235)
  image(Floor,fl2+800,height-150,400,235)
  image(Floor,fl2+1200,height-150,400,235)
  fl1-=bird.speed
  fl2-=bird.speed
  if(fl1+1200<=0){
    fl1 = 1200
  }
  if(fl2+1200<=0){
    fl2 = 1200
  }
}
function keyPressed(){
  if (key === 'Escape'){
    if (gameover == true){
      frameRate(60)
      gameover = false
      setup()
    }
    else if(pause == true){
        frameRate(60)
        pause = false
        delay = true
        timer_after_pause=0
    }
    else if (pause == false){
      Pause()
    }  
  }
}
function setup() {
  createCanvas(1100, 800);
  frameRate(60);
  textFont(myFont);
  bird = new Bird();
  pipes = []
  Score = 0
  Rate = spawnRate-10
  time = 0
  bg1 = 0
  bg2 = 1250
  timer_after_pause=0
  spawnRate = 500/bird.speed
}

function draw() {
  background(220);
  BackGround();
  
  if ((keyIsDown(32) || keyIsDown(UP_ARROW) ||  mouseIsPressed) && gameover==false) {
    j = true
  }
  for (let i = 0; i < pipes.length; i++) {
    pipes[i].show();
  }
  bird.show();
  FloorBG()
  Rate+=1
  if (Rate >= spawnRate){
    t1 = round(random(50,300))
    if(Math.floor(Score / 5)<=15){
      pipes.push(new Pipe(1100, t1, height-t1-SizeOfSpace[Math.floor(Score / 5)]+50 ))
    }
    else{
      pipes.push(new Pipe(1100, t1, height-t1-SizeOfSpace[15]+50 ))
    }
    Rate = 0
  }
  
  truepipes = []
  for(let i = 0; i<pipes.length; i++){
    if (pipes[i].x >= -180){
      truepipes.push(pipes[i])
    }
  }
  pipes = truepipes
  if (gameover == false){
    fill(255)
    stroke(0);
    strokeWeight(8);
    textSize(80)
    text(Score,(width/2),(height/3)-(1.5*textSize()))
    fill(0)
    noStroke(0);
    textSize(30)
    text('Best:  '+BestScore,15,35)
  }
 else{
   bird.speed=0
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
}

class Bird{
  constructor(){
    this.x = 250;
    this.y = 350;
    this.js = 20;
    this.size = 60;
    this.speed = 5;
  }
  show(){
    if (gameover == false){
      if(Math.floor(Score / 5)<=9){
        this.speed=SpeedDifficult[Math.floor(Score / 5)]
        spawnRate = 500/bird.speed
      }
      else{
        this.speed=SpeedDifficult[9]
        spawnRate = 500/bird.speed
      }
    }
    let a = Math.atan(-this.js/30);
    translate(this.x+this.size*0.5,this.y+this.size*0.5);
    rotate(a);
    image(BirdIdle,-this.size*0.7,-this.size*0.5,this.size*1.4,this.size)
    rotate(-a);
    translate(-this.x-this.size*0.5,-this.y-this.size*0.5);
    //rect(this.x,this.y,this.size,this.size)
      if (j == true) {
        this.js = 10;
        j = false;
        mj = true;
      }
      if (this.y<=-70){
        this.js = -2;
        mj = true;
      }
      this.y -= this.js;
      this.js -= 1.1;
      if (this.y >= height-this.size-150) {
        this.y = height-this.size-150;
        mj = false;
        this.js = 0;
      }
  }
}
class Pipe {
  constructor(x, size_1 , size_2) {
    this.x = x;
    this.size1 = size_1;
    this.size2 = size_2;
    this.wide = 180;
    this.ifcount = false;
  }
  show() {
    fill('green')
    //rect(this.x,0 ,this.wide,this.size1)
    image(Pipe2, this.x,0-700+this.size1,this.wide, 700)
    //rect(this.x,height-this.size2 ,this.wide,this.size2)
    image(Pipe1,this.x, height-this.size2,this.wide, 700)
      this.x -= bird.speed
      if(this.x+(this.wide/2) <= bird.x && this.ifcount == false){
        Score+=1
        this.ifcount=true
      }
    
      if((this.x<bird.x+bird.size && bird.y+21<this.size1 && this.x+this.wide>bird.x) || (this.x<bird.x+bird.size && bird.y+bird.size-21>height-this.size2 && this.x+this.wide>bird.x)){
         gameover = true
      }
  }
}
function GameOver(){
    gameover = true
    if (Score>BestScore){
      BestScore = Score
    }
    fill(255)
    textSize(80)
    stroke(0);
    strokeWeight(8);
    text('GAME OVER',(width/2)-(3*textSize()),(height/2)-(3*textSize()))
  strokeWeight(5);
    textSize(50)
    text('Current:   '+Score,(width/2)-(4*textSize())-5,(height/3)-(1*textSize()))
    textSize(50)
    text('Best:            '+BestScore,(width/2)-(4*textSize())-5,(height/3)-(1*textSize())+50)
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