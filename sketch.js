
let shapeChoice = "circle";   
let flavorChoice = 0;         
let icingChoice = 0;      

let flavors = ["#F2D06B", "#8B5E3C", "#C9455A"];       
let flavorNames = ["vanilla", "chocolate", "red velvet"];

let icings = ["#F7A8C4", "#6B4330", "#FFE9A8"];       
let icingNames = ["pink", "chocolate", "lemon"];

let toppings = [];             
let dragging = null;           

let cakeX = 450;
let cakeY = 240;
let cakeSize = 260;

let trayY = 470;
let canClick = true;


function setup() {
  let cnv = createCanvas(700, 600);
  cnv.parent("p5-container");
  textFont("Cherry Cream Soda");
}


function draw() {
  background("#FDF3F6");

  drawCounter();
  drawCake();

  // toppings sit on top of the cake
  for (let i = 0; i < toppings.length; i++) {
    toppings[i].show();
  }

  drawControls();
  drawTray();

  // whatever is being held follows the mouse
  if (dragging) {
    dragging.x = mouseX;
    dragging.y = mouseY;
  }

  if (!mouseIsPressed) {
    canClick = true;
  }
}


// cake

function drawCounter() {
  noStroke();
  fill("#E8D5C4");
  rect(0, 400, width, 60);
}


function drawCake() {
  push();

  // the cake itself
  noStroke();
  fill(flavors[flavorChoice]);
  cakeShape(cakeX, cakeY, cakeSize);

  // icing
  fill(icings[icingChoice]);
  cakeShape(cakeX, cakeY, cakeSize * 0.84);

  pop();
}


// draws whichever shape is selected
function cakeShape(x, y, s) {
  if (shapeChoice == "circle") {
    circle(x, y, s);
  }

  if (shapeChoice == "rect") {
    rectMode(CENTER);
    rect(x, y, s, s * 0.8, 12);
    rectMode(CORNER);
  }

  if (shapeChoice == "heart") {
    heartShape(x, y, s);
  }
}


function heartShape(x, y, s) {
  beginShape();
  for (let a = 0; a < TWO_PI; a = a + 0.06) {
    let hx = 16 * pow(sin(a), 3);
    let hy = 13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a);
    vertex(x + hx * s / 32, y - hy * s / 32);
  }
  endShape(CLOSE);
}


// controls

function drawControls() {
  noStroke();
  fill("#5A4033");
  textAlign(LEFT, CENTER);
  textSize(13);

  text("SHAPE", 24, 40);
  text("FLAVOR", 24, 170);
  text("ICING", 24, 300);

  // shape buttons
  if (swatch("#FFFFFF", 24, 55, shapeChoice == "circle", "circle")) {
    shapeChoice = "circle";
  }
  if (swatch("#FFFFFF", 24, 90, shapeChoice == "rect", "rect")) {
    shapeChoice = "rect";
  }
  if (swatch("#FFFFFF", 24, 125, shapeChoice == "heart", "heart")) {
    shapeChoice = "heart";
  }

  // flavor swatches
  for (let i = 0; i < flavors.length; i++) {
    if (swatch(flavors[i], 24, 185 + i * 35, flavorChoice == i, flavorNames[i])) {
      flavorChoice = i;
    }
  }

  // icing swatches
  for (let i = 0; i < icings.length; i++) {
    if (swatch(icings[i], 24, 315 + i * 35, icingChoice == i, icingNames[i])) {
      icingChoice = i;
    }
  }

  // clear button
  if (swatch("#FFFFFF", 24, 430, false, "clear")) {
    toppings = [];
  }
}


// a small  square with label, returns true when clicked
function swatch(col, x, y, selected, label) {
  let w = 28;
  let h = 28;
  let over = false;

  if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
    over = true;
  }

  if (selected) {
    stroke("#5A4033");
    strokeWeight(4);
  } else {
    stroke("#B9A38F");
    strokeWeight(2);
  }

  fill(col);
  rect(x, y, w, h, 5);

  noStroke();
  fill("#5A4033");
  textAlign(LEFT, CENTER);
  textSize(12);
  text(label, x + w + 8, y + h / 2);

  if (over && mouseIsPressed && canClick) {
    canClick = false;
    return true;
  }

  return false;
}


// topping tray

function drawTray() {
  noStroke();
  fill("#5A4033");
  textAlign(CENTER, CENTER);
  textSize(13);
  text("drag a topping onto the cake", width / 2, 430);

  drawTopping("heart", 290, trayY, 1);
  drawTopping("star", 370, trayY, 1);
  drawTopping("clover", 450, trayY, 1);
}


// picking up from the tray
function mousePressed() {
  // did we grab one already on the cake?
  for (let i = toppings.length - 1; i >= 0; i--) {
    if (toppings[i].isOver()) {
      dragging = toppings[i];
      return;
    }
  }

  // or one from the tray?
  if (dist(mouseX, mouseY, 290, trayY) < 26) {
    makeTopping("heart");
  }
  if (dist(mouseX, mouseY, 370, trayY) < 26) {
    makeTopping("star");
  }
  if (dist(mouseX, mouseY, 450, trayY) < 26) {
    makeTopping("clover");
  }
}


function makeTopping(kind) {
  let t = new Topping(kind, mouseX, mouseY);
  toppings.push(t);
  dragging = t;
}


function mouseReleased() {
  // dropped back in the tray area, so throw it away
  if (dragging && mouseY > 420) {
    for (let i = 0; i < toppings.length; i++) {
      if (toppings[i] == dragging) {
        toppings.splice(i, 1);
        break;
      }
    }
  }

  dragging = null;
}


// toppings

class Topping {
  constructor(kind, x, y) {
    this.kind = kind;
    this.x = x;
    this.y = y;
    this.size = 34;
  }

  isOver() {
    return dist(mouseX, mouseY, this.x, this.y) < this.size / 2;
  }

  show() {
    drawTopping(this.kind, this.x, this.y, 1);
  }
}


// draws one topping
function drawTopping(kind, x, y, scaleAmount) {
  push();
  translate(x, y);
  scale(scaleAmount);
  noStroke();

  if (kind == "heart") {
    fill("#E8456B");
    heartShape(0, 0, 32);
  }

  if (kind == "star") {
    fill("#FFD84D");
    starShape(0, 0, 8, 17, 5);
  }

  if (kind == "clover") {
    fill("#5FD97E");
    circle(-7, -5, 14);
    circle(7, -5, 14);
    circle(-7, 7, 14);
    circle(7, 7, 14);
  }

  pop();
}


function starShape(x, y, inner, outer, points) {
  let step = PI / points;

  beginShape();
  for (let a = -HALF_PI; a < TWO_PI - HALF_PI; a = a + step) {
    vertex(x + cos(a) * outer, y + sin(a) * outer);
    vertex(x + cos(a + step) * inner, y + sin(a + step) * inner);
  }
  endShape(CLOSE);
}