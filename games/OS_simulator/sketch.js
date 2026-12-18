function For_Rect(){
  if (mouseIsPressed){
    if (xr == 0 && yr == 0){
      xr= mouseX
      yr= mouseY
    }
    //if (mouseX != xr && mouseY !=yr){Rect(xr,yr)}
  }
  else{
    xr = 0
    yr = 0
    RECTANGULAR = false
  }
}
function Rect(xr,yr){
    fill(0,124,255,60)
    strokeWeight(1);
    rect(xr,yr,mouseX-xr,mouseY-yr)
    RECTANGULAR = true
}
xr = 0
yr = 0
RECTANGULAR = false
psize = 60
esize = 40
csize = 25
go = false
pointsize = 120
gotox = -2*pointsize
gotoy = -2*pointsize
ammo = []
enemy = []
coins = []
delta = pointsize/(((pointsize/100)**2)*10)
coins_count = 0
pause = false
gameover = false
enemy_reload = 120
reload = 0
wave_counter = 0
keys = true
space = false
poop = true
function preload() {
    // FIX: убрана загрузка window.png. Картинка нигде не рисовалась, а без файла
    // p5 навсегда зависал на "Loading..."
    fon2 = loadImage('window7.png');
}
function setup() {
  // FIX: холст не выше окна браузера. При фиксированной высоте 945 на экранах
  // поменьше нижняя панель (HP и кнопка improve) уходила за край
  createCanvas(windowWidth, min(windowHeight, 845+100));
  player = new Player(width/2,height/2)
  ammo = []
  coins = []
  coins_count = 0
  enemy = []
  // FIX: опечатка gamepover; при рестарте сбрасываем и номер волны, и таймер появления врагов
  gameover = false
  wave_counter = 0
  enemy_reload = 120
  gotox = -2*pointsize
  gotoy = -2*pointsize
  //let damag_button = createButton('improve:');
  //damag_button.position(2*player.mxhp+50, height-40);
  //damag_button.style('fontSize:30px')
  //damag_button.mousePressed(ImprovePlayerDamage);
  
}
function draw() {
  background(0)
  image(fon2,0,0,width,height-100);
  Showing()
  BuyMenu()
  Del()
  Movement()
  For_Rect()
  fill('yellow')
  ellipse(50,50,25,25)
  textSize(40)
  fill('white')
  text(coins_count,80,63)
  textSize(30)
  text('wave №'+wave_counter+' out of infinity',38,100)
  fill(255,255,255,100)
  textSize(30)
  text('press esc button to pause the game',(width)-(17*textSize()),50)
  //text('press "B"button to enter the buy menu',(width)-(18.25*textSize()),80)
  fill(255,255,255,120)
  textSize(30)
  text('do not forget to activate the windows license',(width/2)-(17*textSize()),50)
  fill("grey")
  rect(0,height-100,player.mxhp*2,100)
  fill("red")
  rect(0,height-100,player.hp*2,100)
  
  if (enemy.length == 0){
    enemy_reload += 1
  }
  if (enemy_reload >= 180){
    for(let i = 0; i<10; i++){
      enemy[i] = new Enemy(i*100,100,0,i)
    }
    enemy_reload = 0
    wave_counter += 1
  }
  
  if (player.hp <= 0){
    GameOver()
  }
  reload += 1
  if (mouseIsPressed){
    if (RECTANGULAR == false && pause == false && mouseY <= height - 100 && reload > 8){
      //ammo.push(new Ammo(player.x,player.y,mouseX,mouseY,round(random(-4,4))))
      reload = 0
    }
  }
  if (poop){
    poop = false
    Pause()
  }
}
function keyPressed(){
  if (key === 'Escape'){
    if (gameover == true){
      frameRate(60)
      gameover = false
      setup()
    }
    else{
        Pause()
    }
  }
  if (key === 'c'){
    if(space==true){
      keys=true
      space=false
    }
    else if(keys==true){
      keys=false
      space=true
    }
  }
}
function mouseClicked(){
  // FIX: кликабельна вся кнопка improve (она шириной 120, а проверялось 100)
  if(mouseY >= height-40 && mouseY <= height - 5 && mouseX >= 2*player.mxhp+50 && mouseX <= 2*player.mxhp+50+120){
    ImprovePlayerDamage()
  }
  if (RECTANGULAR == false && pause == false && mouseY <= height - 100 ){
    ammo.push(new Ammo(player.x,player.y,mouseX,mouseY,round(random(0,0))))
      //if(enemy.length != 0){ammo.push(new         Ammo(player.x,player.y,enemy[(round(random(0,enemy.length-  1)))].x,enemy[(round(random(0,enemy.length-1)))].y))}
    }
  //if (mouseY >= (width/2)+(2.7*30)&&mouseY<=(width/2)+(2.7*30)+37&&mouseX>=(height/2)&&mouseX<=(height/2)+110){}

}

function BuyMenu(){
  fill("black")
  rect(0,height-100,width,100)
  textSize(30)
  fill("white")
  text(round(player.damage/2),2*player.mxhp+190,height-10)
  text('current damage:'+player.damage,2*player.mxhp+20,height-60)
  fill('white')
  rect(2*player.mxhp+50, height-40,120,35)
  fill('black')
  text('improve:',2*player.mxhp+52,height-12)
}
function ImprovePlayerDamage (){
  // FIX: списывается та цена, что показана на экране. Раньше урон увеличивался
  // до списания, бралась цена следующего уровня, и монеты уходили в минус
  let price = round(player.damage/2)
  if (coins_count >= price){
    coins_count -= price
    player.damage += 5
  }

}
function GameOver(){
    gameover = true
    frameRate(0)
    fill(0,0,0,187)
    rect(0,0,width,height)
    fill(255)
    textSize(80)
    text('YOU LOST ALL YOUR MONEY',(width/2)-(7.2*textSize()),(height/2)-(3*textSize()))
    text('SPENDED ON WINDOWS OS',(width/2)-(6.9*textSize()),(height/2)-(2*textSize()))
    textSize(30)
    text('press esc button to resume the game',(width/2)-(8*textSize()),(height/2)-(1*textSize()))
}
function Pause(){
  // FIX: пауза определяется по переменной pause, а не по frameRate(): измеренная частота
  // кадров обновляется не сразу, и быстрое двойное нажатие Esc путало состояние
  if (pause == false){
    pause = true
    frameRate(0)
    fill(0,0,0,187)
    rect(0,0,width,height)
    fill(255)
    textSize(80)
    text('MENU',(width/2)-(1.4585*textSize()),(height/2)-(3*textSize())) //1.66 if PAUSE
    textSize(30)
    text('press esc button to resume the game',(width/2)-(8*textSize()),(height/2)-(1*textSize()))
    text('press "C" to change the controls',(width/2)-(8*textSize()),(height/2)-(-1*textSize()))
    if(keys){
      text('current: wasd',(width/2)-(8*textSize()),(height/2)-(-2*textSize()))
    }
    if(space){
      text('current: space+mouse',(width/2)-(8*textSize()),(height/2)-(-2*textSize()))
    }
  }
  else{
    frameRate(60)
    pause = false
  }
}
function Movement(){
  if (space == true){
    if (keyIsDown(32) && mouseX <= width && mouseY <= height-100){
     gotox = mouseX
     gotoy = mouseY
     player.move();                
    }
  }
  if (keys == true){
    if (keyIsDown(68)) {
		player.x += player.speed;
	}
	if (keyIsDown(65)) {
		player.x -= player.speed;
	}
	if (keyIsDown(87)) {
		player.y -= player.speed;
	}
	if (keyIsDown(83)) {
		player.y += player.speed;
      }
    player.stayInside()
  }
  if(!keys){
  fill(66,255,0,100)
  ellipse(gotox-(player.speedx*psize/(pointsize*delta/psize)),gotoy-(player.speedy*psize/(pointsize*delta/psize)),pointsize,pointsize)
  }
}
function Showing(){
  player.show();
  for(let i = 0; i<ammo.length; i++){
    ammo[i].show()
  }
  for(let i = 0; i<coins.length; i++){
      coins[i].show()
  }
}
function Del(){
  trueenemy = []
  for(let i = 0; i<enemy.length; i++){
    if (enemy[i].hp > 0){
      trueenemy.push(enemy[i])
      enemy[i].show()
      enemy[i].move()
    }
    if (enemy[i].hp <= 0){
      coins.push(new Coins(enemy[i].x,enemy[i].y))
    }
  }
  enemy = trueenemy
  trueammo = []
  for(let i = 0; i<ammo.length; i++){
    if (ammo[i].used == 0){
      trueammo.push(ammo[i])
    } 
  }
  ammo = trueammo
  truecoins = []
  for(let i = 0; i<coins.length; i++){
    if (coins[i].used == 0){
      truecoins.push(coins[i])
    } 
  }
  coins = truecoins
}
class Player{
  constructor(x,y){
    this.x = x
    this.y = y
    this.speedx = 0
    this.speedy = 0
    this.speed = 7
    this.damage = 10
    this.hp = 100
    this.mxhp = this.hp
  }
  // FIX: игрок не может уйти за край игрового поля (вызывается после каждого перемещения)
  stayInside(){
    this.x = constrain(this.x, psize/2, width-psize/2)
    this.y = constrain(this.y, psize/2, height-100-psize/2)
  }
  show(){
    fill(0,0,0,200)
    ellipse(this.x,this.y,psize,psize)
    if (dist(this.x,this.y,gotox,gotoy) > psize/2 && gotox != -2*pointsize && gotoy != -2*pointsize){
      if(!keys){
      this.x += this.speedx
      this.y += this.speedy
      }
    }
    else{
      gotox = -2*pointsize
      gotoy = -2*pointsize
    }
    this.stayInside()
  }
  move(){
    this.speedx = (gotox-this.x)*7/sqrt(pow((gotox-this.x),2)+pow((gotoy-this.y),2))
    this.speedy = (gotoy-this.y)*7/sqrt(pow((gotox-this.x),2)+pow((gotoy-this.y),2))
  }
}
class Ammo{
  constructor(px,py,targetx,targety,spread){
    this.x = px
    this.y = py
    this.targerx = targetx
    this.targery = targety
    this.spread = spread
    this.speedx = (this.targerx-this.x)*16/sqrt(pow((this.targerx-this.x),2)+pow((this.targery-this.y),2))+this.spread
    this.speedy = (this.targery-this.y)*16/sqrt(pow((this.targerx-this.x),2)+pow((this.targery-this.y),2))+this.spread
    this.used = 0
    // FIX: клик точно в центр игрока давал деление на 0; такая пуля висела невидимой вечно
    if (this.targerx == this.x && this.targery == this.y){
      this.used = 1
    }
    this.damage = player.damage
  }
  show(){
    fill('blue')
    ellipse(this.x,this.y,psize/6,psize/6)
    this.x+= this.speedx
    this.y+=this.speedy
    if (this.x > width || this.x<0 || this.y > height || this.y < 0){
      this.used = 1
    }
    // FIX: пуля попадает только в одного врага, и радиус попадания считается по размеру пули
    // (psize/12), а не игрока (psize/2). Раньше одна пуля задевала всех врагов в радиусе 50
    for(let i = 0; i<enemy.length;i++){
      if (this.used == 0 && dist(this.x,this.y,enemy[i].x,enemy[i].y)<(psize/12+esize/2)){
        enemy[i].hp -= this.damage
        this.used = 1
        break
      }
    }
  }
}
class Enemy{
  constructor(ex,ey,type,i){
    this.x = ex
    this.y = ey
    this.type = type
    this.hp = (type+1)*30
    this.mxhp = this.hp
    this.speedx = 0
    this.speedy = 0
    this.i = i
  }
  show(){
    textSize(20)
    fill('white')
    text('windows developer №'+(this.i+1),this.x-80,this.y-esize-20)
    
    fill("purple")
    ellipse(this.x,this.y,esize,esize)
    
    fill('grey')
    rect(this.x-(this.mxhp/2),this.y-esize,this.mxhp,10)
    
    fill("red")
    rect(this.x-(this.mxhp/2),this.y-(esize),this.hp,10)  
    
    this.x += this.speedx
    this.y += this.speedy
    
    if(dist(this.x,this.y,player.x,player.y) < (psize+esize)/2){
      player.hp-=(this.type+1)*0.05
    }
    
  }
  move(){
    // FIX: враг, вставший точно в центр игрока, получал координаты NaN (деление на 0):
    // он исчезал с экрана, но оставался живым, и следующая волна не начиналась никогда
    if (player.x == this.x && player.y == this.y){
      this.speedx = 0
      this.speedy = 0
      return
    }
    this.speedx = (player.x-this.x)*2/sqrt(pow((player.x-this.x),2)+pow((player.y-this.y),2))
    this.speedy = (player.y-this.y)*2/sqrt(pow((player.x-this.x),2)+pow((player.y-this.y),2))
  }
}
class Coins{
  constructor(cx,cy){
    this.x = cx
    this.y = cy
    this.used = 0
  }
  show(){
    fill('yellow')
    ellipse(this.x,this.y,csize,csize)
    if (dist(this.x,this.y,player.x,player.y)<psize/2){
      coins_count +=1
      this.used = 1
      this.x = -2*pointsize
      this.y = -2*pointsize
    }
  }
}