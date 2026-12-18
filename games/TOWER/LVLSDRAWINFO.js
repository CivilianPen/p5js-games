function lvlsinfo(){
  if(lvltrue == true && currentlvl == 1){
      masDestination=[[0,320],[420,320],[420,120],[720,120],[720,520],[920,520],[920,620],[1120,620],[1120,320],[1420,320]]
      l = masDestination.length
      background(lvl1);
      volna =[[5,3],[6,5],[9,7]]
}
if(lvltrue == true && currentlvl == 2){
      masDestination=[[120,0],[120,520],[520,520],[520,220],[920,220],[920,620],[1420,620]]
      l = masDestination.length
      background(lvl2);
      volna =[[5,3],[10,5],[15,7],[25,7]]
}
if(lvltrue == true && currentlvl == 3){
      masDestination=[[0,620],[720,620],[720,120],[1220,120],[1220,420],[1020,420],[1020,820]]
      l = masDestination.length
      background(lvl3);
      volna =[[5,3],[10,5],[15,7],[25,7],[40,7]]
}
if(lvltrue == true && currentlvl == 4){
      masDestination=[[0,120],[920,120],[920,320],[620,320],[620,420],[650,520],[1420,520]]
      l = masDestination.length
      background(lvl4);
      volna =[[5,3],[10,5],[15,7],[40,6],[60,7]]
}
if(lvltrue == true && currentlvl == 5){
      masDestination=[[0,120],[920,120],[920,520],[1120,520],[1120,620],[1420,620]]
      l = masDestination.length
      background(lvl5);
      volna =[[4,3],[8,5],[9,7],[12,7],[2,8]]
}
if(lvltrue == true && currentlvl == 6){
      masDestination=[[0,120],[920,120],[920,520],[1120,520],[1120,620],[1420,620]]
      l = masDestination.length
      background(lvl6);
      volna =[[4,3],[6,4],[10,5],[18,7],[28,7]]
}
if(lvltrue == true && currentlvl == 7){
      masDestination=[[320,720],[320,120],[820,120],[820,520],[1420,520]]
      l = masDestination.length
      background(lvl7);
      volna =[[5,3],[10,5],[15,7],[60,5],[140,7]]
}
if(lvltrue == true && currentlvl == 8){
      masDestination=[[0,620],[320,620],[320,120],[920,120],[920,320],[620,320],[620,620],[1220,620],[1220,320],[1420,320]]
      l = masDestination.length
      background(lvl8);
      volna =[[5,3],[10,5],[15,7],[50,5],[60,6],[160,7]]
}
if(lvltrue == true && currentlvl == 9){
      masDestination=[[0,620],[720,620],[720,120],[1220,120],[1220,420],[1020,420],[1020,820]]
      l = masDestination.length
      background(lvl3);
      volna =[[5,3],[10,5],[15,7],[40,5],[50,6]]
}  
if(lvltrue == true && currentlvl == 10){
      masDestination=[[120,0],[120,520],[520,520],[520,220],[920,220],[920,620],[1420,620]]
      l = masDestination.length
      background(lvl2);
      volna =[[5,3],[10,5],[15,7],[50,4],[40,7],[6,8]]
}
if(lvltrue == true && currentlvl == 11){
      masDestination=[[0,120],[920,120],[920,320],[620,320],[620,420],[650,520],[1420,520]]
      l = masDestination.length
      background(lvl4);
       volna =[[5,3],[10,5],[15,7],[50,2],[130,6],[200,7]]
}
if(lvltrue == true && currentlvl == 12){
      masDestination=[[320,720],[320,120],[820,120],[820,520],[1420,520]]
      l = masDestination.length
      background(lvl7);
       volna =[[5,3],[10,5],[15,7],[40,4],[90,6],[110,7],[160,7]]
}
if(lvltrue == true && currentlvl == 13){
      masDestination=[[0,620],[320,620],[320,120],[920,120],[920,320],[620,320],[620,620],[1220,620],[1220,320],[1420,320]]
      l = masDestination.length
      background(lvl8);
       volna =[[5,3],[10,5],[15,7],[60,1],[130,6],[180,7],[20,8]]
}
if(lvltrue != true){
  if(recordlvl >= 1 && dist(mouseX,mouseY,150,520)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 1
    lvlm = false
    setup();
  }
  if(recordlvl >= 2 && dist(mouseX,mouseY,266,634)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 2
    lvlm = false
    setup();
  }
   if(recordlvl >= 3 && dist(mouseX,mouseY,656,709)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 3
    lvlm = false
    setup();
  }
   if(recordlvl >= 4 && dist(mouseX,mouseY,919,726)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 4
    lvlm = false
     setup();
  }
   if(recordlvl >= 5 && dist(mouseX,mouseY,1280,721)<40 &&
     mouseIsPressed && menu == false){
   currentlvl = 5
    lvlm = false
     setup();
  }
   if(recordlvl >= 6 && dist(mouseX,mouseY,1310,538)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 6
    lvlm = false
     setup();
  }
   if(recordlvl >= 7 && dist(mouseX,mouseY,1147,262)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 7
    lvlm = false
     setup();
  }
   if(recordlvl >= 8 && dist(mouseX,mouseY,1024,580)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 8
    lvlm = false
     setup();
  }
   if(recordlvl >= 9 && dist(mouseX,mouseY,596,357)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 9
    lvlm = false
     setup();
  }
  if(recordlvl >= 10 && dist(mouseX,mouseY,377,399)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 10
    lvlm = false
    setup();
  }
   if(recordlvl >= 11 && dist(mouseX,mouseY,193,70)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 11
    lvlm = false
     setup();
  }
   if(recordlvl >= 12 && dist(mouseX,mouseY,656,99)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 12
    lvlm = false
     setup();
  }
   if(recordlvl >= 13 && dist(mouseX,mouseY,1216,67)<40 &&
     mouseIsPressed && menu == false){
    currentlvl = 13
    lvlm = false
     setup();
  }
}
}