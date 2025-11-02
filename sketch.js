// ------------------------------------------------------------------
/* Notes for funsies 
 * 
 * - uses cartesian coordinate system, lets you specify x & y axis location, 
     w/ (0, 0) being the center/origin
     
 * - COMPARATIVELY for computers, the origin is top left corner
 * - above origin is negative, below origin is positive (for y axis)
 * 
 * - line() takes 4 args: x1, y1, x2, y2
 * - ellipse() takes 3-4 args (varies if you want w & h to be the same): x1, y1
       - 1st 2 are center of circle,followed by height
 * 
 ** Colors!:
 ______________
 * - takes R, G, B; like turning on lights
 *     - varying the colors happens by changing the 3 values 
       (max is 255, which would make white if all set to this)
 * - there's also an alpha value for transparency
 * - to color shapes n all, use "fill()"
     - if you only put in one color, then the 2nd value becomes the opacity
 * 
 * Stroke & stroke weight:
 * - stroke takes color agrs just like fill does, but changes the stroke color
 * - strokeWeight() is default set to 1, but lets you change line weight
 * 
 ** While loops:
 * - basically only writes a command on "1 page", have to  
 * 
 * 
 * 
 * 
 * 
 * 
 * 




 */

let x = 0;
let count = 0;
let y = 0;
let dx = 3; let dy = 2;

let Ex1 = 100;
let Ex2 = 200;
let Ey1 = 200;
let Ey2 = 200;

let px1 = 100;
let px2 = 190;
let py = 220;


// Code placed in setup() will run once at the beginning
function setup() {
  // Create a new canvas to match the browser size
  createCanvas(windowWidth, windowHeight);
  background (110, 173, 255);
}

// ------------------------------------------------------------------
// On window resize, update the canvas size
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// ------------------------------------------------------------------
function draw() {
  // this is run 60 times a second
  // Place your drawing code here  
  
  background (110, 173, 255);
  drawDohnut();
  moveDohnut();
  checkBoundary();
  drawDohnut2();
  moveDohnut2();
  checkBoundary2();
  
  
  // Eye 1 (left)
  let eye1CenterX = Ex1;
  let eye1CenterY = Ey1;

  // Eye 2 (right)
  let eye2CenterX = Ex2;
  let eye2CenterY = Ey2;

  // Distance from eye center to pupil center (so it doesn't go out of bounds)
  let pupilRadius = 20;

  let angle1 = atan2(mouseY - eye1CenterY, mouseX - eye1CenterX);
  px1 = eye1CenterX + cos(angle1) * pupilRadius;
  py1 = eye1CenterY + sin(angle1) * pupilRadius;

  let angle2 = atan2(mouseY - eye2CenterY, mouseX - eye2CenterX);
  px2 = eye2CenterX + cos(angle2) * pupilRadius;
  py2 = eye2CenterY + sin(angle2) * pupilRadius;

  //background(220);
//   x = 0;
//   count = 0;
  
//   for (let i = 0; i < count; i++) {
//     x = 5;
//   }
  fill(255, 225, 0);
  stroke(0, 0);
  ellipse(200, 200, 250, 300);
  rect(120, 230, 200, 220);
  
  
  // Top-right.
  noFill();
  stroke(0);
  strokeWeight(8);
  arc(200, 70, 60, 80, PI + QUARTER_PI, TWO_PI);
  arc(175, 90, 80, 60, PI + QUARTER_PI, TWO_PI);
  
  strokeWeight(5);
  arc(300, 250, 40, 80, PI + QUARTER_PI, TWO_PI);
  
  strokeWeight(8);
  line(290, 180, 270, 200);
  line(290, 180, 310, 200);
  line(330, 180, 310, 200);
  
  //   whites
  fill(255);
  stroke(0, 0, 0);
  strokeWeight(3);
  ellipse(Ex1, Ey1, 100, 100);
  ellipse(Ex2, Ey2, 100, 100);
  
  /*   eyes */
  fill(0);
  ellipse(px1, py1, 30, 40);
  // ellipse(px2, py, 30, 40);
  
  /*   mouth */
  fill(186, 138, 71);
  ellipse(140, 360, 110, 120);
  ellipse(120, 310, 150, 100);
  
  //nose
  fill(0);
  stroke(0, 0, 0);
  strokeWeight(3);
  ellipse(90, 270, 200, 70);
  rect(80, 235, 110, 70);
  
  fill(255, 225, 0);
  stroke(0, 0);
  ellipse(100, 270, 200, 60);
  rect(80, 240, 120, 60);
  
  //   L eye
  fill(255);
  stroke(0, 0, 0);
  strokeWeight(3);
  ellipse(Ex2, Ey2, 100, 100);
  
  fill(0);
  ellipse(px2, py2, 30, 40);
  
  /*fill(0, 0);
  stroke(255, 125, 162);
  strokeWeight(3);
  ellipse(x, y, 30, 30);
  x = x + dx;
  y = y + dy;
  if (x > width || x < 0) {
    dx = dx * -1;
  }
  if (y > height || x < 0) {
    dy = dy * -1;
  }*/
  
  
  /*
  if (x <= 200) {
    x = x + 1;
  }
  else if (x <= 500) {
    x = x - 1;
  }
  */
  
}

function drawDohnut(){
  fill(0, 0);
  stroke(255, 125, 162);
  strokeWeight(25);
  ellipse(x, y, 50, 50);
}

function moveDohnut(){
  x = x + dx;
  y = y + dy;
}

function checkBoundary(){
  if (x > width || x < 0) {
    dx = dx * -1;
  }
  if (y > height || x < 0) {
    dy = dy * -1;
  }
}

function drawDohnut2(){
  fill(0, 0);
  stroke(255, 207, 135);
  strokeWeight(25);
  ellipse(y, x, 50, 50);
}

function moveDohnut2(){
  x = x + dx;
  y = y + dy;
}

function checkBoundary2(){
  if (x > width || x < 0) {
    dx = dx * -1;
  }
  if (y > height || x < 0) {
    dy = dy * -1;
  }
}

/* old code:
background(200);
  if (x > 200){
    fill(255, 255, 0);
  } else {
    fill(255, 125, 125);
  }
  ellipse(x, y, 100, 100);
  x = x + 1;


general if/else:
if (x > 100 && x <= 200){
    fill(255, 255, 0);
  } else if (x > 200 && x <= 300) {
    fill(255, 125, 125);
  } else if (x > 300) {
    fill(255, 0, 0);
  } else {
    fill(255);
  }
  
  end of if/else vid:
  background(200);
  if (x >= width || x <= 0) {
    dx = dx* -1;
  }
  
  ellipse(x, y, 100, 100);
  x = x + 1;
  
  while loops:
  x = 0;
  count = 0;
  while (count < 5) {
    ellipse(x, 200, 100, 100);
    x = x + 10;
    count = count + 1;
  }
  (with let x = 0, same for count above)
*/
