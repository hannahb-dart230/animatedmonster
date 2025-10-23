let blackCh = 244;
let m = 252;
let y = 8;
let rotation = 45;


function setup() {
  createCanvas(400,600);
}

function draw() {
  background(50,16,71);

  // Pumpkin
  fill(255,100,0);
  ellipse(200,300,350,200);
  
  
  push();

  // Stem
  translate(200,200);
  rotate(radians(rotation));
  fill(24,79,6);
  rect(-10,0,30,-80);
  
  rotation = rotation +1;
   
  pop();
  
  push();
  translate(200,200);
  // Eyes
  fill(m,blackCh,y);
  triangle(-120,80, -80,40, -40,80);
  triangle(40,80, 80,40, 120,80);
  
  // Mouth
  fill(m,blackCh,y);
  arc(0,120, 200,100, radians(0), radians(180));
  
  blackCh= blackCh - 5;
  m = m - 5;
  y = y -5;
  
  if (m < 0)
    m = 252;
  
  if (m < 0)
    y = 8;
  
  if (blackCh < 0)
    blackCh = 244;
  
  pop();
  
  // Neck
  noStroke();
  rect(150,395,100,100);
  
   // Shirt
  fill(200, 100, 50);
  noStroke();
  rect(100,450, 200,150);

  // Sleeves
  rect(40,470, 60,60); 
  rect(300,470, 60,60); 

  // Green patch
  fill(150, 150, 50); 
  rect(120, 480, 40, 40);

  // Blue patch
  fill(96, 156, 252); 
  rect(240,520, 40,40);

  // Stitching
  stroke(50, 25, 12); 
  strokeWeight(2);
  
  // Patch stitches
  line(120,480,160,520); 
  line(160,480,120,520);
  line(240,560,280,520);
  line(240,520,280,560);
  
  
  
  
  //drawGrid();
}


function drawGrid() {
  textSize(10);
  stroke(200);
  fill(120);
  for (let x = -width; x < width; x += 40) {
    line(x, -height, x, height);
    text(x, x + 1, 12);
  }
  for (let y = -height; y < height; y += 40) {
    line(-width, y, width, y);
    fill(255, 100, 0);
    text(y, 1, y + 12);
  }
}