let shapeChoice = "round";
let cakeChoice = 0;
let frostChoice = 0;
let pipeChoice = 0;

let cakeColors = ["#F0D898", "#8A5A3B", "#C2566A"];
let cakeDark = ["#D9BC73", "#6B4229", "#9C3F50"];
let cakeNames = ["vanilla", "chocolate", "red velvet"];

let frostColors = ["#F6B3C6", "#7A5240", "#FBE9A8"];
let frostNames = ["strawberry", "chocolate", "lemon"];

let pipeColors = ["#FFFFFF", "#E8577E", "#5E3A28", "#FFD84D", "#8FD98F"];

let blobs = [];
let toppings = [];
let dragging = null;

let cakeX = 480;
let cakeY = 250;
let cakeW = 300;
let cakeDepth = 70;

let canClick = true;


function setup() {
  let cnv = createCanvas(760, 620);
  cnv.parent("p5-container");
  textFont("Cherry Cream Soda");
}


function draw() {
  background("#FDF3F6");

  drawPlate();
  drawCake();

  for (let i = 0; i < blobs.length; i++) {
    blobs[i].show();
  }

  for (let i = 0; i < toppings.length; i++) {
    toppings[i].show();
  }

  drawSideBar();
  drawBottomBar();

  if (dragging) {
    dragging.x = mouseX;
    dragging.y = mouseY;
  }

  if (!mouseIsPressed) {
    canClick = true;
  }
}


// cake

function drawPlate() {
  noStroke();
  fill("#C7D9CE");
  ellipse(cakeX, cakeY + cakeDepth + 40, cakeW * 1.5, cakeW * 0.42);
  fill("#DCEAE1");
  ellipse(cakeX, cakeY + cakeDepth + 32, cakeW * 1.35, cakeW * 0.36);
}


function drawCake() {
  noStroke();

  // side of the cake
  fill(cakeDark[cakeChoice]);
  cakeShape(cakeX, cakeY + cakeDepth, cakeW);

  // the sponge, seen from the front
  fill(cakeColors[cakeChoice]);
  cakeShape(cakeX, cakeY + cakeDepth * 0.45, cakeW);

  // the frosted top
  fill(frostColors[frostChoice]);
  cakeShape(cakeX, cakeY, cakeW);

  // lighter rim so the top reads as frosting
  fill(255, 255, 255, 45);
  cakeShape(cakeX, cakeY - 4, cakeW * 0.88);
}


function cakeShape(x, y, w) {
  if (shapeChoice == "round") {
    ellipse(x, y, w, w * 0.62);
  }

  if (shapeChoice == "square") {
    rectMode(CENTER);
    rect(x, y, w * 0.92, w * 0.58, 14);
    rectMode(CORNER);
  }

  if (shapeChoice == "heart") {
    heartShape(x, y, w);
  }
}


function heartShape(x, y, w) {
  beginShape();
  for (let a = 0; a < TWO_PI; a = a + 0.06) {
    let hx = 16 * pow(sin(a), 3);
    let hy = 13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a);
    vertex(x + hx * w / 34, y - hy * w / 58);
  }
  endShape(CLOSE);
}


// is this point on the frosted top?
function onCake(x, y) {
  if (shapeChoice == "round") {
    let dx = (x - cakeX) / (cakeW / 2);
    let dy = (y - cakeY) / (cakeW * 0.31);
    return dx * dx + dy * dy < 0.92;
  }

  if (shapeChoice == "square") {
    return abs(x - cakeX) < cakeW * 0.43 && abs(y - cakeY) < cakeW * 0.26;
  }

  // heart, near enough
  let dx = (x - cakeX) / (cakeW * 0.46);
  let dy = (y - cakeY) / (cakeW * 0.3);
  return dx * dx + dy * dy < 0.95;
}


// control bar

function drawSideBar() {
  let y = 56;

  y = group("SHAPE", y);
  if (pill("round", 24, y, shapeChoice == "round")) { shapeChoice = "round"; }
  y = y + 40;
  if (pill("square", 24, y, shapeChoice == "square")) { shapeChoice = "square"; }
  y = y + 40;
  if (pill("heart", 24, y, shapeChoice == "heart")) { shapeChoice = "heart"; }
  y = y + 56;

  y = group("CAKE", y);
  for (let i = 0; i < cakeNames.length; i++) {
    if (pill(cakeNames[i], 24, y, cakeChoice == i)) { cakeChoice = i; }
    y = y + 40;
  }
  y = y + 16;

  y = group("FROSTING", y);
  for (let i = 0; i < frostNames.length; i++) {
    if (pill(frostNames[i], 24, y, frostChoice == i)) { frostChoice = i; }
    y = y + 40;
  }
}


function group(label, y) {
  noStroke();
  fill("#8A6A55");
  textAlign(LEFT, CENTER);
  textSize(12);
  text(label, 26, y);
  return y + 20;
}


function pill(label, x, y, selected) {
  let w = 150;
  let h = 34;
  let over = mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;

  stroke("#3A2A20");
  strokeWeight(3);

  if (selected) {
    fill("#B6F9A9");
  } else if (over) {
    fill("#FFE9A8");
  } else {
    fill("#F6C9D8");
  }

  rect(x, y, w, h, 17);

  noStroke();
  fill("#3A2A20");
  textAlign(CENTER, CENTER);
  textSize(14);
  text(label, x + w / 2, y + h / 2 + 1);

  if (over && mouseIsPressed && canClick) {
    canClick = false;
    return true;
  }

  return false;
}


function drawBottomBar() {
  noStroke();
  fill("#8A6A55");
  textAlign(LEFT, CENTER);
  textSize(12);
  text("PIPING", 210, 492);
  text("TOPPINGS", 450, 492);

  for (let i = 0; i < pipeColors.length; i++) {
    if (colorDot(pipeColors[i], 222 + i * 42, 526, pipeChoice == i)) {
      pipeChoice = i;
    }
  }

  drawTopping("heart", 468, 526);
  drawTopping("star", 520, 526);
  drawTopping("clover", 572, 526);

  noStroke();
  fill("#8A6A55");
  textAlign(CENTER, CENTER);
  textSize(12);
  text("drag across the cake to pipe  ·  drag a topping on", 400, 578);

  if (pill("clear", 620, 509, false)) {
    blobs = [];
    toppings = [];
  }
}


function colorDot(col, x, y, selected) {
  let over = dist(mouseX, mouseY, x, y) < 17;

  stroke("#3A2A20");
  if (selected) {
    strokeWeight(5);
  } else {
    strokeWeight(3);
  }

  fill(col);
  circle(x, y, 32);

  if (over && mouseIsPressed && canClick) {
    canClick = false;
    return true;
  }

  return false;
}


// mouse functions

function mousePressed() {
  for (let i = toppings.length - 1; i >= 0; i--) {
    if (toppings[i].isOver()) {
      dragging = toppings[i];
      return;
    }
  }

  if (dist(mouseX, mouseY, 468, 526) < 24) { makeTopping("heart"); return; }
  if (dist(mouseX, mouseY, 520, 526) < 24) { makeTopping("star"); return; }
  if (dist(mouseX, mouseY, 572, 526) < 24) { makeTopping("clover"); return; }

  paintHere();
}


function mouseDragged() {
  if (!dragging) {
    paintHere();
  }
}


function paintHere() {
  if (onCake(mouseX, mouseY)) {
    blobs.push(new Icing(mouseX, mouseY, pipeColors[pipeChoice]));
  }
}


function makeTopping(kind) {
  let t = new Topping(kind, mouseX, mouseY);
  toppings.push(t);
  dragging = t;
}


function mouseReleased() {
  if (dragging && mouseY > 470) {
    for (let i = 0; i < toppings.length; i++) {
      if (toppings[i] == dragging) {
        toppings.splice(i, 1);
        break;
      }
    }
  }

  dragging = null;
}


// classes

class Icing {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.size = 13;
  }

  show() {
    noStroke();
    fill(this.col);
    circle(this.x, this.y, this.size);
  }
}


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
    drawTopping(this.kind, this.x, this.y);
  }
}


function drawTopping(kind, x, y) {
  push();
  translate(x, y);
  noStroke();

  if (kind == "heart") {
    fill("#E8456B");
    heartShape(0, 2, 40);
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