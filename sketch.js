let imgen;
let posx=0, posy=0;
function preload()
{
  imagen=loadImage('flowers-7813838_1280.jpg');
}

function setup() {
  createCanvas(600,400);
}
function draw(){
  background(220);
  image(imagen,posx,posy,200,200);
  if (keyIsDown (LEFT_ARROW)==true)posx-=5;
  if (keyIsDown (RIGHT_ARROW)==true)posx+=5;
  if (posx>600) posx=-200;
  if (posx<-200) posx=600;
  if (keyIsDown (DOWN_ARROW)==true)posy+=5;
  if (keyIsDown (UP_ARROW)==true)posy-=5;
  if (posy>600) posy=-200;
  if (posy<-200) posy=600;
}

function keyPressed() {
  if (key == 'a') {
    tint(225,0,0);
  }

  if (key == 'b') {
    tint(255,255,255);
  }
  
  if (key == 'c') {
    tint(0,0,255);
  }
  
  if (key == 'd') {
    tint(0,255,0);
  }
}