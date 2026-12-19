lvltrue= false;
lvlm = false;
lose = false;
menu = true;
win = false;
masDestination = [];
enemy = [];
tower = [];
tpula = [];
currentlvl = 1;
CastleHP = 500;
money = 30;
speedx = 0;
speedy = 0;
kd = 0;
sp = 0
l = 0;
c=0;
twr = 0;
money = 0;
col2 = 255;
col1 = 135;
spawn = true;
volna = [];
n = 0;
go = false;
time0 = 0;
upgrade = false;
Enemiesthathavealreadybeenspawned = 0;
stoimost = 0;
gamepause = false
wait = 0
recordlvl = 1
t = 0
close = false
dont = false
gltimer = 0
prodaja = 0
X = 0
Y = 0
not = 0
X2 = 0
Y2 = 0
enim = []
ens = []
startgoing = false
gotime = 0
function preload() {
  soundFormats('mp3', 'ogg');
    fon = loadImage('fon.png');
    ilvlm = loadImage('lvls.png');
    imgtype = loadImage('type.png');
    alvl1 = loadImage('archer1.PNG');
    alvl2 = loadImage('archer2.PNG');
    alvl3 = loadImage('archer3.PNG');
    flvl1 = loadImage('fire1.png');
    flvl2 = loadImage('fire2.png');
    flvl3 = loadImage('fire3.png');
    ilvl1 = loadImage('ice1.png');
    ilvl2 = loadImage('ice2.png');
    ilvl3 = loadImage('ice3.png');
    mupgrade = loadImage('upgrade.png');
    gameover = loadImage('lose.png');
    lvldone1 = loadImage('lvldone1.png');
    lvldone2 = loadImage('lvldone2.png');
    lvldone3 = loadImage('lvldone3.png');
    mortar1 = loadImage('mortar1.png');
    mortar2 = loadImage('mortar2.png');
    mortar3 = loadImage('mortar3.png');
    m1 = loadImage('1.PNG');
    m2 = loadImage('2.PNG');
    m3 = loadImage('3.PNG');
    imgpause = loadImage('pause.png'); 
    but = loadImage('button.png'); 
    flag = loadImage('banner.png')
    tip1 = loadImage('tip1.png')
    tip2 = loadImage('tip2.png')
    tip3 = loadImage('tip3.png')
    tip4 = loadImage('tip4.png')
    tip5 = loadImage('tip5.png')
    tip6 = loadImage('tip6.png')
    tip7 = loadImage('tip7.png')
    tip8 = loadImage('tip8.png')
    boss1= loadImage('boss1.png')
    boss2 = loadImage('boss2.png')
    lvl1 = loadImage('lvl1.png');
    lvl2 = loadImage('lvl2.png');
    lvl3 = loadImage('lvl3.png');
    lvl4 = loadImage('lvl4.png');
    lvl5 = loadImage('lvl5.png');
    lvl6 = loadImage('lvl6.png');
    lvl7 = loadImage('lvl7.png');
    lvl8 = loadImage('lvl8.png');
    lvl9 = loadImage('lvl9.png');
    lvl10 = loadImage('lvl10.png');
    lvl11 = loadImage('lvl11.png');
    lvl12 = loadImage('lvl12.png');
    lvl13 = loadImage('lvl13.png');
    fireball = loadImage('fireball.png');
    snowball = loadImage('snowball.png');
    arrow = loadImage('arrow.png');
    cobble = loadImage('cobble.png');
    coin = loadImage('coin.png');
    star3 = loadImage('star3.png');
    star2 = loadImage('star2.png');
    star1 = loadImage('star1.png');
    star0 = loadImage('star0.png');
  
}
// FIX: мышь внутри игрового поля 1400x800. Раньше проверялось только mouseY < 800,
// и при mouseY < -100 (мышь утащили выше окна) gameMatrix[-2] падал с ошибкой и игра зависала
function mouseInGame(){
  return mouseX >= 0 && mouseX < 1400 && mouseY >= 0 && mouseY < 800
}
function checkMouse(){
if(!mouseInGame()){
  spawn = false
}
if(mouseInGame()){
  matrixX=(mouseX-(mouseX%100))/100
  matrixY=(mouseY-(mouseY%100))/100
  if (gameMatrix[matrixY][matrixX]==1 || gameMatrix[matrixY][matrixX]==9 || gameMatrix[matrixY][matrixX]==2 || gameMatrix[matrixY][matrixX]==3){
    spawn = false
  }
   if (gameMatrix[matrixY][matrixX]==0){
    spawn = true
    not ++
   }
  if(gameMatrix[matrixY][matrixX]<=3){
    not++
  }
  }
}
function onBuyButton(){
  return (mouseX>X+20 && mouseX<X+130 && mouseY>Y+20 && mouseY<Y+130) ||
         (mouseX>X+250 && mouseX<X+400 && mouseY>Y+20 && mouseY<Y+130) ||
         (mouseX>X+20 && mouseX<X+130 && mouseY>Y+250 && mouseY<Y+400) ||
         (mouseX>X+250 && mouseX<X+400 && mouseY>Y+250 && mouseY<Y+400)
}
// мышь над кнопкой «улучшить» или «продать» (те же зоны, что в draw)
function onUpgradeButton(){
  return (mouseX>X2+150 && mouseX<X2+350 && mouseY>Y2+20 && mouseY<Y2+130) ||
         (mouseX>X2+150 && mouseX<X2+350 && mouseY>Y2+280 && mouseY<Y2+400)
}
function mouseClicked(){
  // FIX: клики за пределами игрового поля не обрабатываем, только закрываем открытое меню
  if(!mouseInGame()){
    if(lvltrue == true && win != true && lose != true && gamepause != true){
      twr = false
      upgrade = false
    }
    return
  }
  if(lvltrue == true){
    // меню, открытые до этого клика: меню, которое открывается этим же кликом, закрывать не нужно
    let twrWasOpen = twr
    let upgradeWasOpen = upgrade
    if(money>=100 && spawn != false && gamepause != true && lose != true && win != true && not > 9){ 
      twr = true
      X = mouseX-(mouseX%100)-150
      Y = mouseY-(mouseY%100)-150
    }
      // меню покупки башни закрывается кликом в любое место, кроме кнопок башен
    if(twrWasOpen && twr == true && !onBuyButton() && win!=true && lose != true && gamepause != true){
      twr = false
    }

    if(gameMatrix[matrixY][matrixX]!=0 && gameMatrix[matrixY][matrixX]<=3 && gameMatrix[matrixY][matrixX]!=9 && gamepause != true && twr != true && not > 5){
      upgrade = true
      X2 = mouseX-(mouseX%100)-150
      Y2 = mouseY-(mouseY%100)-150
      // FIX: цена улучшения и продажи считается один раз, по башне в выбранной клетке.
      // Раньше она бралась от последней башни, над которой прошла мышь
      for(let i=0; i<tower.length; i++){
        if(tower[i].x == X2+150 && tower[i].y == Y2+150){
          stoimost = (tower[i].type+gameMatrix[matrixY][matrixX])*100
          prodaja = (tower[i].type+gameMatrix[matrixY][matrixX])*50
        }
      }
    }
    if(upgradeWasOpen && upgrade == true && !onUpgradeButton() && win!=true && lose != true && gamepause != true){
        upgrade = false
    }
    
  if(gamepause != true){
    if(lose == true && dist(mouseX,mouseY,788,614)<80){
      lose = false
      n = 0
      Enemiesthathavealreadybeenspawned = 0
      setup();
      CastleHP = 500
      close = false
      twr = false
      upgrade = false
    }
     if(lose == true && dist(mouseX,mouseY,600,620)<80){
      lose = false
      n = 0
      Enemiesthathavealreadybeenspawned = 0
      setup();
      CastleHP = 500
      lvltrue = false
      lvlm = true
      close = false
      twr = false
      upgrade = false
    }
     if(win == true && dist(mouseX,mouseY,776,646)<110){
       win = false
       currentlvl +=1
       n = 0 
       Enemiesthathavealreadybeenspawned = 0
       setup();
       CastleHP = 500
       upgrade = false
       twr = false
      // FIX: на карту уровней возвращаемся после последнего (13-го) уровня.
      // Раньше стояло recordlvl >= 14, и после прохождения всей игры кнопка
      // "следующий уровень" на любом уровне выкидывала на карту
      if(currentlvl >= 14){
        lvltrue = false
        lvlm = true
      }
    }
    if(win == true && dist(mouseX,mouseY,600,646)<110){
       win = false
       n = 0 
       Enemiesthathavealreadybeenspawned = 0
       setup();
       CastleHP = 500
       close = false
       upgrade = false
       twr = false
    }
  }
      if(gamepause == true){
         if(dist(mouseX,mouseY,700,345)<160){
            gamepause = false
         }
         if(dist(mouseX,mouseY,613,609)<65){
            gamepause = false
            n = 0
            Enemiesthathavealreadybeenspawned = 0
            setup();
            CastleHP = 500
            close = false
            win = false
            lose = false
         }
         if(dist(mouseX,mouseY,778,609)<65){
            lvltrue = false
            lvlm = true
            gamepause = false
            n = 0
            Enemiesthathavealreadybeenspawned = 0
            setup();
            CastleHP = 500
            close = false
            win = false
            lose = false
         }
      }
     if(twr != true && upgrade != true){
        if(dist(mouseX,mouseY,1323,69)<60){
          gamepause = true
      }
    }
  }
//console.log(mouseX,mouseY)
}
function draw() {
  background(220);
  checkMouse();
  noStroke();
  if(menu == true){
    image(fon,0,0,1400,800)
  }
  if(mouseIsPressed && dist(mouseX,mouseY,442,640)<125 && lvltrue == false){
    menu = false
    lvlm = true
  }
  if(dist(mouseX,mouseY,442,640)<125 && lvlm == false){
    fill(0,0,0,60)
    ellipse(441,638,220,240)
  }
  if(lvlm == true){
    image(ilvlm,0,0,1400,800)
     lvlmap();
    fill(0)
    textSize(40)
    for(let i= 0; i<flags.length-1;i++){
      if (flags[i][2] == 3){
        image(star3,flags[i][0]-14,flags[i][1]-15,100,70)
      }
      if (flags[i][2] == 2){
        image(star2,flags[i][0]-14,flags[i][1]-15,100,70)
      }
      if (flags[i][2] == 1){
        image(star1,flags[i][0]-14,flags[i][1]-15,100,70)
      }
      if (flags[i][2] == 0){
        image(star0,flags[i][0]-14,flags[i][1]-15,100,70)
      }
    }
    

  }
  if(lvlm == false && menu == false){
     lvltrue = true
  }
  if(lvlm==true && dist(mouseX,mouseY,48,753)<50 && mouseIsPressed){
    lvlm = false
    menu = true
  }
  if(dist(mouseX,mouseY,48,750)<48 && menu != true && lvltrue != true){
    fill(0,0,0,60)
    rect(10,713,74,73,10,10,10,10)
  }
  // FIX: замок разрушен уже при 0 HP. Раньше (CastleHP < 0) при ровно 0 HP
  // проигрыш не наступал, а победа показывала пустой экран без звёзд
  if(CastleHP <= 0){
     lose = true
  }
  lvlsinfo();
if(win == true){
  if(recordlvl == currentlvl){
     recordlvl ++
     }
    if(CastleHP > 400){
      image(lvldone3,width/2-300,height/2-350,600,800)
      enemy=[]
      enemysp =[]
      tower = []
      tpula = []
      flags[currentlvl-1][2] = 3
        if(dist(mouseX,mouseY,602,642)<70 && gamepause != true){
          fill(0,0,0,60)
          rect(533,600,137,149,30,30,30,30)
        }
        if(dist(mouseX,mouseY,780,642)<70 && gamepause != true){
          fill(0,0,0,60)
          rect(713,600,137,149,30,30,30,30)
        }
        
     }
    if(CastleHP<=400 && CastleHP>300){
      image(lvldone2,width/2-300,height/2-350,600,800)
      enemy=[]
      enemysp =[]
      tower = []
      tpula = []
      if (flags[currentlvl-1][2] < 3){
      flags[currentlvl-1][2] = 2
      }
        if(dist(mouseX,mouseY,602,642)<70){
          fill(0,0,0,60)
          rect(533,600,137,149,30,30,30,30)
        }
        if(dist(mouseX,mouseY,780,642)<70){
          fill(0,0,0,60)
          rect(713,600,137,149,30,30,30,30)
        }
    }
    if(CastleHP<=300 && CastleHP>0){
      image(lvldone1,width/2-300,height/2-350,600,800)
      enemy=[]
      enemysp =[]
      tower = []
      tpula = []
      if (flags[currentlvl-1][2] < 2){
      flags[currentlvl-1][2] = 1
      }
        if(dist(mouseX,mouseY,602,642)<70){
          fill(0,0,0,60)
          rect(533,600,137,149,30,30,30,30)
        }
        if(dist(mouseX,mouseY,780,642)<70){
          fill(0,0,0,60)
          rect(713,600,137,149,30,30,30,30)
        }
    }

        close = true
        time0 = 0
  }
  if(lose == true){
    image(gameover,width/2-395,height/2-270,800,650)
    enemy=[]
    enemysp =[]
    tower = []
    tpula = []
    if (flags[currentlvl-1][2] < 1){
      flags[currentlvl-1][2] = 0
    }
      if(dist(mouseX,mouseY,788,614)<80  && gamepause != true){
        fill(0,0,0,60)
        rect(720,550,145,143,30,30,30,30)
      }
      if(dist(mouseX,mouseY,600,620)<80  && gamepause != true){
        fill(0,0,0,60)
        rect(528,550,145,143,30,30,30,30)
      }

    close = true
    time0 = 0
}
if(lvltrue == true){
  for(let i=0;i<enemy.length;i++){
    enemy[i].show(i);
  }
  for(let i=0;i<tpula.length;i++){
    tpula[i].show();
    tpula[i].drawShell();
  }
  for(let i=0;i<tower.length;i++){
    tower[i].show();
  }
  for(let e=0; e<enemy.length;e++){
    for(let t = 0; t<tpula.length;t++){
      // FIX: стрела, огненный и ледяной шар поражают только одного врага
      // (ядро мортиры по-прежнему бьёт по площади)
      if(tpula[t].used == 1 && tpula[t].type != 1){
        continue
      }
      if(dist(enemy[e].xe+30,enemy[e].ye+30,tpula[t].x,tpula[t].y)<50 && tpula[t].type != 1){
        enemy[e].hp -= tpula[t].uron
        tpula[t].used = 1
        // FIX: горение и заморозка накладываются при попадании, на того врага, в которого попали,
        // а их урон зависит от уровня башни, которая стреляла.
        // Раньше эффект включался ещё в полёте, а урон брался по уровню последней построенной башни
        if(tpula[t].type == 2 || tpula[t].type == 3){
          enemy[e].sost = tpula[t].type
          enemy[e].dopuron = tpula[t].lvl * (1/3)
        }
      }
       if(tpula[t].type == 1 && tpula[t].landed && dist(enemy[e].xe+30,enemy[e].ye+30,tpula[t].x,tpula[t].y)<MORTAR_R){
        enemy[e].hp -= tpula[t].uron
      }
  }
}
enemytrue=[]
for(let i=0; i<enemy.length;i++){
  if(enemy[i].hp>0){
    enemytrue.push(enemy[i])
  }
  if(enemy[i].hp<=0){
    money+=(enemy[i].type*n+25)
  }
}
enemy=enemytrue
pulatrue = []
for(let i=0; i<tpula.length;i++){
  // FIX: было "x<0 && y>800" (&& выполняется раньше ||), и снаряды, улетевшие влево или вниз, не удалялись
  if(tpula[i].x >1400 || tpula[i].x<0 || tpula[i].y > 800 || tpula[i].y < -2000){
    tpula[i].used =1 
  }
  if(tpula[i].used != 1){
    pulatrue.push(tpula[i]) 
  }
}
tpula = pulatrue 
towertrue = []
for(let i=0; i<tower.length;i++){
  if(tower[i].del != 1){
    towertrue.push(tower[i]) 
  }
}
tower = towertrue
      noStroke();
      fill(28)
      rect(0,0,1400,60)
      fill(255)
      textSize(30)
      image(coin,20,5,50,60)
      text(money,100,40)
      text("current wave:",200,40)
      text(n+1,400,40)
      text("/",440,40)
      text(volna.length,470,40)
      text("castle's hp",600,40)
      fill(100,100,100)
      rect(780,20,500/5,20)
      fill(205,0,0)
      rect(780,20,CastleHP/5,20)
      image(but,1270,10,550,450)
sp++
gotime ++
if (startgoing == true){
if(sp>=22 && go == true && n!=volna.length && gamepause != true){
  if(volna[n][1]<8){
  t = round(random(volna[n][1]))
}
  else{
    t = round(random(8,9))
  }
  if(t<=7){
  enemy.push(new Enemy(t,100+t*30))
  }
  if(t>=8){
  enemy.push(new Enemy(t,2600))
  }
  sp = 0
  Enemiesthathavealreadybeenspawned ++
  }
}
if(gotime > 150){
  startgoing = true
  gotime = 0
}
  if(n!=volna.length && Enemiesthathavealreadybeenspawned  == volna[n][0]){
    Enemiesthathavealreadybeenspawned  = 0
    go= false
    }
    if(n == volna.length){
      win = true
      n=0
    }
    if(go == false && enemy.length == 0 && lose != true && win != true){
      time0 ++ 
      tpula = []
      if (n+1 == volna.length){
        time0 += 2.5
      }
      
    }
    if(time0 >=200 && enemy.length == 0 && lose != true && win != true){
      go = true
      time0 = 0
      n++
    }
  
  if(twr == true || upgrade == true){
    spawn = false
  }

if(spawn == true && lose!=true && win!= true && gamepause != true && dont != true && dist(mouseX,mouseY,1323,69)>60 && twr != true && upgrade != true){
    fill(135,255,0,53)
    rect(mouseX-(mouseX%100),mouseY-(mouseY%100),100,100)
  }
if(spawn == false && lose!=true && win!= true && gamepause != true && dont != true && dist(mouseX,mouseY,1323,69)>60 && twr != true && upgrade != true){
    fill(255,0,0,53)
    rect(mouseX-(mouseX%100),mouseY-(mouseY%100),100,100)
    
  }
   if(twr == true && win!=true && lose != true && gamepause != true){  
       image(imgtype,X,Y,400,400)
       
       if(keyIsPressed ){
        if(keyCode == 27){
          twr = false
          }
       }

          if(mouseX>X+20 && mouseX<X+130 && mouseY>Y+20 && mouseY<Y+130){
            fill(0,0,0,60)
            rect(X+25,Y+30,110,110,30,30,30,30)
            if(mouseIsPressed){
              twr = false
              money -= 100
              tower.push(new Tower(X+150,Y+150,0,1,40))
              matrixX=(X+150)/100
              matrixY=(Y+150)/100
              gameMatrix[matrixY][matrixX]=1
              not = 0
            }
          }
          if(mouseX>X+250 && mouseX<X+400 && mouseY>Y+20 && mouseY<Y+130 && money>=150){
            fill(0,0,0,60)
            rect(X+260,Y+30,110,110,30,30,30,30)
            if(mouseIsPressed){
              twr = false
              money -= 150
              tower.push(new Tower(X+150,Y+150,1,1,90))
              matrixX=(X+150)/100
              matrixY=(Y+150)/100
              gameMatrix[matrixY][matrixX]=1
              not = 0 
            }
          }
          if(mouseX>X+20 && mouseX<X+130 && mouseY>Y+250 && mouseY<Y+400 && money>=200){
            fill(0,0,0,60)
            rect(X+25,Y+245,110,110,30,30,30,30)
            if(mouseIsPressed){
              twr = false
              money -= 200
              tower.push(new Tower(X+150,Y+150,2,1,40))
              matrixX=(X+150)/100
              matrixY=(Y+150)/100
              gameMatrix[matrixY][matrixX]=1
              not = 0 
            }
          }
          if(mouseX>X+250 && mouseX<X+400 && mouseY>Y+250 && mouseY<Y+400 && money>=180){
            fill(0,0,0,60)
            rect(X+260,Y+245,110,110,30,30,30,30)
            if(mouseIsPressed){
              twr = false
              money -= 180
              tower.push(new Tower(X+150,Y+150,3,1,40))
              matrixX=(X+150)/100
              matrixY=(Y+150)/100
              gameMatrix[matrixY][matrixX]=1
              not = 0 
            }
          }
      }

if(upgrade == true && win!=true && lose != true && gamepause != true ){
  image(mupgrade,X2,Y2,400,400)
  fill(229, 160, 33);
  textStyle(BOLD); 
  textSize(24);
  text("$"+stoimost, X2+180,Y2+142);
  text("$"+prodaja, X2+180,Y2+385);
  if(keyIsPressed){
    if( keyCode == 27){
          upgrade = false
      }
  }
    matrixX=(X2+150)/100
    matrixY=(Y2+150)/100
        if(mouseX>X2+150 && mouseX<X2+350 && mouseY>Y2+20 && mouseY<Y2+130 && gameMatrix[matrixY][matrixX] !=3 && money >= stoimost){
          fill(0,0,0,60)
          rect(X2+147,Y2+32,110,90,30,30,30,30)
          if(mouseIsPressed){
            money -= stoimost
            gameMatrix[matrixY][matrixX] +=1
            upgrade = false
          }
        }
        if(mouseX>X2+150 && mouseX<X2+350 && mouseY>Y2+280 && mouseY<Y2+400 && gameMatrix[matrixY][matrixX] != 9){
          fill(0,0,0,60)
          rect(X+147,Y+277,110,90,30,30,30,30)
          if(mouseIsPressed){
            money += prodaja
            gameMatrix[matrixY][matrixX] = 0
            upgrade = false
          }
        } 
  not = 0
    }
   if(gameMatrix[matrixY][matrixX] ==9){
     upgrade = false
   }
  } 
  if(gamepause == true){
    image(imgpause,width/2-395,height/2-270,800,650)
    sp = 0
         if(dist(mouseX,mouseY,700,345)<160){
            fill(0,0,0,60)
            ellipse(700,345,320,320)
         }
         if(dist(mouseX,mouseY,613,609)<90){
            fill(0,0,0,60)
            rect(540,530,152,158,30,30,30,30)
         }
         if(dist(mouseX,mouseY,778,609)<90){
            fill(0,0,0,60)
            rect(709,530,152,158,30,30,30,30)
         }
      }
    if(dist(mouseX,mouseY,1323,69)<60 && lvltrue == true ){
          fill(0,0,0,60)
          rect(1275,15,105,107,10,10,10,10)
      }
  
}
class Enemy{
  constructor(type,hp){
    this.xe = masDestination[0][0]
    this.ye = masDestination[0][1]
    this.hp = hp
    this.hpm = hp
    this.speedx = 0
    this.speedy = 0
    this.curD= 0
    this.type = type
    this.rad = 0
    this.s = 3
    this.sost = 0
    this.fr = false
    this.ic = false
    this.t1 = 0
    this.t2 = 0
    this.dopuron = 0
    this.g = false
}
show(i){
  if(lvltrue == true){
    if(this.type < 8){
      fill(100,100,100)
      rect(this.xe,this.ye-15,this.hpm/3,8)
      fill(205,0,0)
      rect(this.xe,this.ye-15,this.hp/3,8)
    }
    if(this.type >=8){
      fill(100,100,100)
      rect(this.xe-(this.hpm/100),this.ye-15,this.hpm/25,8)
      fill(205,0,0)
      rect(this.xe-(this.hpm/100),this.ye-15,this.hp/25,8)
    }
    
    if(gamepause != true){
       this.xe += this.speedx 
       this.ye += this.speedy 
    }
    fill(255)
    //textSize(20)
    //text('враг №',this.xe-20,this.ye-40)
   // text(i+1,this.xe+50,this.ye-40)
    // FIX: здесь выбиралась одна цель на все башни (враг, ближайший к последней построенной башне).
    // Теперь каждая башня выбирает цель сама (Tower.show), а урон горения/заморозки
    // задаётся при попадании
if(dist(this.xe,this.ye,masDestination[this.curD][0],masDestination[this.curD][1])<5 || this.g == true){
  this.speedx = (masDestination[this.curD+1][0]-this.xe)*this.s/(sqrt(pow(masDestination[this.curD+1][0]-this.xe, 2) + pow(masDestination[this.curD+1][1]-this.ye, 2)));
  this.speedy = (masDestination[this.curD+1][1]-this.ye)*this.s/(sqrt(pow(masDestination[this.curD+1][0]-this.xe, 2) + pow(masDestination[this.curD+1][1]-this.ye, 2)));
  this.g = false
}
  if(dist(this.xe,this.ye,masDestination[this.curD+1][0],masDestination[this.curD+1][1])<5){
    this.curD +=1
    }
    if(dist(this.xe,this.ye,masDestination[l-1][0],masDestination[l-1][1])<90 && gamepause != true){
      this.speedx = 0;
      this.speedy = 0;
      CastleHP -= this.type+1
      }
enim = [tip1,tip2,tip3,tip4,tip5,tip6,tip7,tip8]
ens = [4,3.8,3.6,3.4,3.2,3,2.8,2.6]
for (let i = 0; i<8 ; i++){
    if (this.type == i){
      image(enim[i],this.xe,this.ye,60,60)
      this.s = ens[i]
    }
  }

    if(this.type == 8){  //boss1
     image(boss1,this.xe-30,this.ye-20,100,100)
     this.s = 2
    }
    if(this.type == 9){  //boss2
     image(boss2,this.xe-20,this.ye-20,100,100)
     this.s = 2
    }
    //
    if(this.sost ==2){
      this.fr = true
    }
    if(this.sost ==3){
      this.ic = true
    }
    if(this.t1>=50){
      this.sost = 0
      this.t1 = 0
      this.fr = false
    }
    if(this.t2>=50){
      this.sost = 0
      this.t2 = 0
      this.ic = false
      // FIX: после заморозки враг возвращает обычную скорость.
      // Раньше скорость пересчитывалась только на следующем повороте, и замедление тянулось до него
      this.g = true
    }
    if(this.fr == true && gamepause != true){
      this.hp -= this.dopuron
      this.t1 ++
      fill(255,0,0,50)
      rect(this.xe,this.ye,60,60)
    }
    //
     if(this.ic == true && gamepause != true){
      this.hp -= this.dopuron
      this.s/=(1+(3/5))
      this.g = true
      this.t2 ++
      fill(180,255,240,50)
      rect(this.xe,this.ye,60,60)
    }
    }
  } 
}
class Tower{
 constructor(x,y,type,lvl,kdm){ 
    this.x = x
    this.y = y
    this.curD = 0
    this.kdm = kdm
    this.kd=0
    this.type = type
    this.uron = 0
    this.rad = 0
    this.lvl = lvl
    this.del = 0
    this.js = 0
    this.iy = this.y +30
    this.jump = false
    this.midjump = false
    this.dista = 0
}
show(){
  if(lvltrue == true){
    this.kd++
    //fill(28,0,0,70)
    //ellipse(this.x+50,this.y+50,450,450)
    fill(0)
      // FIX: каждая башня сама выбирает цель: ближайшего к ней врага в радиусе 400.
      // Раньше все башни стреляли в одного врага (ближайшего к последней построенной башне),
      // и если он был вне радиуса, молчали даже при врагах рядом
      let target = -1
      let nearest = 400
      for(let e=0; e<enemy.length; e++){
        this.dista = dist(this.x+50,this.y+50,enemy[e].xe+30,enemy[e].ye+30)
        if(this.dista < nearest){
          nearest = this.dista
          target = e
        }
      }
    if(this.kd >= this.kdm && target != -1 && lose != true && win != true && gamepause != true){
      tpula.push(new Tpula(this.x+50,this.y+50,this.uron,enemy[target],this.type,this.lvl))
      this.kd = 0
      this.jump = true
      }
    // FIX: уровень башни берётся из её клетки. Раньше это делалось только при mouseY < 800
    // и заодно портило глобальные matrixX/matrixY (ещё один путь к зависанию)
    this.lvl = gameMatrix[this.y/100][this.x/100]
    if(this.lvl == 0){
      this.del = 1
    }
    

if(this.type == 1 && this.jump == true){
    
    this.js = 10
    this.jump = false
    this.midjump = true
  }
this.iy -= this.js
this.js -= 1
    
if (this.iy >= this.y+30) {
    this.iy = this.y+30;
    this.midjump = false;
    this.js = 0;
}
    
    
// FIX: цена улучшения/продажи больше не меняется при наведении мыши (см. mouseClicked)
        if(this.lvl == 1 && this.type==0){
          image(alvl1,this.x,this.y-20,100,130)
          this.uron = 40
        }
        if(this.lvl == 2 && this.type==0){
          image(alvl2,this.x+2,this.y-30,100,140)
          this.uron=60
          this.kdm = 30
        }
        if(this.lvl == 3 && this.type==0){
          image(alvl3,this.x-8,this.y-20,120,130)
          this.uron=80
          this.kdm = 20
        }
///////////////////////////////////////////////////
      if(this.lvl ==1 && this.type==1){
        image(mortar1,this.x-15,this.y-15,130,130)
        image(m1,this.x-12,this.iy,120,60)
        this.uron = 100
        
      }
      if(this.lvl ==2 && this.type==1){
        image(mortar2,this.x-15,this.y-15,130,130)
        image(m2,this.x-10,this.iy,117,60)
        this.uron = 150
        this.kdm = 60
      }
      if(this.lvl ==3 && this.type==1){
        image(mortar3,this.x-15,this.y-15,130,130)
        image(m3,this.x-12,this.iy,125,60)
        this.uron = 200
        this.kdm = 40
      }
//////////////////////////////////////////////////
    
      if(this.lvl ==1 && this.type==2){
        image(flvl1,this.x+2,this.y-12,100,120)
        this.uron = 60
      }
      if(this.lvl ==2 && this.type==2){
        image(flvl2,this.x-9,this.y-23,120,130)
        this.uron = 90
        this.kdm = 30
      }
      if(this.lvl ==3 && this.type==2){
        image(flvl3,this.x-10,this.y-20,120,130)
        this.uron = 120
        this.kdm = 20
      }
//////////////////////////////////////////////////   
    
      if(this.lvl ==1 && this.type==3){
        image(ilvl1,this.x,this.y-20,100,130)
        this.uron = 40
      }
      if(this.lvl ==2 &&this.type==3){
        image(ilvl2,this.x,this.y-20,100,130)
        this.uron = 70
        this.kdm = 50
      }
      if(this.lvl ==3 &&this.type==3){
        image(ilvl3,this.x,this.y-20,100,130)
        this.uron = 100
        this.kdm = 40
      }
    }
  }
}

const MORTAR_H = 150   // высота вершины дуги над уровнем цели, px
const MORTAR_G = 1     // «гравитация»: на сколько растёт скорость падения за кадр
const MORTAR_R = 100   // радиус взрыва, px

// Где будет центр врага через t кадров: идём по его маршруту.
// До ближайшего поворота — с его текущей скоростью, после — с обычной (en.s):
// на повороте игра пересчитывает скорость врага.
function predictEnemy(en, t){
  let px = en.xe
  let py = en.ye
  let v = dist(0, 0, en.speedx, en.speedy)
  let i = en.curD + 1
  while(t > 0 && v > 0 && i < masDestination.length){
    let d = dist(px, py, masDestination[i][0], masDestination[i][1])
    if(d >= v*t){
      px += (masDestination[i][0] - px) * v*t / d
      py += (masDestination[i][1] - py) * v*t / d
      t = 0
    }
    else{
      px = masDestination[i][0]
      py = masDestination[i][1]
      t -= d / v
      i++
      v = en.s
    }
  }
  return [px + 30, py + 30]
}

class Tpula{
 constructor(x,y,uron,target,type,lvl){
   this.x = x
   this.y = y
   this.speedx = 0
   this.speedy = 0
   this.used = 0
   this.type = type
   this.uron = uron
   // FIX: снаряд хранит самого врага, а не его номер в массиве enemy.
   // Номера сдвигаются, когда кто-то впереди умирает, и снаряд разворачивался к другому врагу
   // или становился невидимым
   this.target = target
   this.lvl = lvl
   if(type == 1){
     // Траектория ядра считается один раз, при выстреле.
     // Время полёта T = подъём до вершины + падение с вершины до цели; от T зависит,
     // куда успеет дойти враг, поэтому точку падения уточняем несколько раз.
     let aim, vy
     this.T = 0
     for(let k=0; k<3; k++){
       aim = predictEnemy(target, this.T)
       let apexY = min(aim[1], y) - MORTAR_H                 // вершина дуги
       vy = sqrt(2*MORTAR_G*(y - apexY))                      // начальная скорость вверх
       this.T = vy/MORTAR_G + sqrt(2*(aim[1] - apexY)/MORTAR_G)
     }
     this.x0 = x
     this.y0 = y
     this.speedx = (aim[0] - x)/this.T
     this.vy0 = -vy
     this.t = 0              // кадров с момента выстрела
     this.landed = false     // ядро упало (в этом кадре — взрыв)
   }
}
show(){
  if(lvltrue == true){
    if(this.type == 1){
      // позиция на дуге считается по времени полёта, без накопления ошибки
      if(gamepause != true){
        this.t++
      }
      let t = min(this.t, this.T)
      this.x = this.x0 + this.speedx*t
      this.y = this.y0 + this.vy0*t + MORTAR_G*t*t/2
      this.speedy = this.vy0 + MORTAR_G*t
      if(this.t >= this.T){
        this.landed = true
        this.used = 1
      }
      return   // ядро рисуется в drawShell(), после башен
    }
    if(gamepause != true){
      this.x+=this.speedx
      this.y+=this.speedy
    }
    // цель жива: снаряд летит за ней; цель погибла: летит дальше по прямой
    let alive = this.target.hp > 0 && enemy.includes(this.target)
    if(alive){
       this.speedx = ((this.target.xe+30)-this.x)*20/(sqrt(pow(this.target.xe+30-this.x, 2) + pow(this.target.ye+30-this.y, 2)))
       this.speedy = ((this.target.ye+30)-this.y)*20/(sqrt(pow(this.target.xe+30-this.x, 2) + pow(this.target.ye+30-this.y, 2)))
  }
  // снаряд, цель которого погибла до вылета, просто исчезает
  if(!alive && this.speedx == 0 && this.speedy == 0){
    this.used = 1
  }

    if(this.type == 0){
      angleMode(DEGREES);
      let a = atan2(this.speedy, this.speedx);
      translate(this.x,this.y);
      rotate(a);
	  image(arrow,-25,-25,60,60)
      rotate(-a)
      translate(-this.x,-this.y);
    }
    if(this.type == 2){
      image(fireball,this.x,this.y,30,30)
    }
    if(this.type == 3){
      image(snowball,this.x,this.y,30,30)
    }
  }
  }
  // ядро мортиры: рисуется после башен (поверх площадки мортиры), центром в своей точке
  drawShell(){
    if(lvltrue == true && this.type == 1){
      image(cobble,this.x-30,this.y-30,60,60)
    }
  }
}
//6 + 160 + 218 + 1036 = 1420