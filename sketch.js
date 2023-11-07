//Tyler provided the background title and instruction screens including the buttons and the tilemap with custom design assets
//Rayden provded the tanks with the ablity to move around, 3d animations, controls,collison, and the ability to control and shoot the
//turret where bullets have a smoke trail

let tank;
let enemyTanks = [];
var shells = [];
let shoot = false;
let currFrameCount;
var bulletIndex = 0;
var stop = false;
let isHovering = false;
let backgroundCanvas;
let drawBackground = true;
var assets = [];
var mousePressedVar = false;
var displayInstructions = false;
var gameStart = false;
var tileMapInit = false;
var tilemap = [];
function preload() {
  assets.push(loadImage("TitleText.png")); //0
  assets.push(loadImage("StartGameButton.png")); //1
  assets.push(loadImage("StartGameButtonPressed.png")); //2
  assets.push(loadImage("OptionsButton.png")); //3
  assets.push(loadImage("OptionsButtonPressed.png")); //4
  assets.push(loadImage("InstructionsButton.png")); //5
  assets.push(loadImage("InstructionsButtonPressed.png")); //6
  assets.push(loadImage("Dirt.png")); //7
  assets.push(loadImage("Dirt2.png")); //8
  assets.push(loadImage("Sand.png")); //9
  assets.push(loadImage("Sand1.png")); //10
  assets.push(loadImage("Rock.png")); //11
  assets.push(loadImage("Grass.png")); //12
  assets.push(loadImage("Instructions.png")); //13
  assets.push(loadImage("Wall.png")); //14
  assets.push(loadImage("WallBreakable.png")); //15
  assets.push(loadImage("Cactus.png")); //16
}

var tilemap1 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w               w",
  " w               w",
  " w               w",
  " w               w c",
  " w    w    w     w",
  " w    w    w     w",
  " w         w     w",
  " w         b     w",
  " w         b     w",
  " w         w     w",
  " w    w    w     w",
  " w    w    w     w",
  "cw               w",
  " w               w",
  " w               w",
  " w               w",
  " wwwwwwwwwwwwwwwww",
];
//key and mouse controls
let keys = {}; // Object to store key states

function keyPressed() {
  keys[keyCode] = true;
}

function keyReleased() {
  keys[keyCode] = false;
}

function mousePressed() {
  shoot = true;
    mousePressedVar = true;

}
function mouseReleased() {
  shoot = false;
}



function setup() {
  createCanvas(800, 600);
  angleMode(RADIANS);
  tank = new TankObj(width / 2, height / 2);
  enemyTanks.push(new enemyTankObj(300, 300, color(202, 92, 87), true)); // false and true means if it is controlled by the arrows or not for testing
  enemyTanks.push(new enemyTankObj(200, 200, color(120, 119, 74), false));

  oneDegree = PI / 180;
  currFrameCount = frameCount;
  //dframeRate(1);
  shells.push(new shellObj(334, 300, radians(180))); //spanwing ths in for testing
}
function draw() {
   loadBackground();

  image(backgroundCanvas, 0, 0);
  if (!tileMapInit) {
    initializeTileMap();
  }

  
  
  
  if (!stop) {
    //for testing i can stop drawing whenever
    // Combine the player's tank and enemy tanks into a single array
    const allTanks = [tank, ...enemyTanks];

    // Sort allTanks based on the smallest y-value in ascending order
    allTanks.sort((a, b) => a.position.y - b.position.y);


    for (const currentTank of allTanks) {
      currentTank.draw();
      currentTank.move();
      currentTank.checkFire();
      currentTank.checkCollision();
    }
    //draw shells
    for (let i = 0; i < shells.length; i++) {
      if (shells[i].fire === 1) {
        shells[i].draw();
        shells[i].move();
        shells[i].checkCollision();
      }
      shells[i].updateParticles();
      if (shells[i].kill === 1) {
        shells.splice(i, 1);
      }
    }
      for (let i = 0; i < tilemap.length; i++) {
    tilemap[i].display();
  }
        for (const currentTank of allTanks) {
      currentTank.drawTurret();
    }
  }
  
  if (!gameStart) {
    handleMenu();
  }
}


function handleMenu() {
  fill(0, 0, 0, 100);
  noStroke();
  rect(0, 0, width, height);
  if (displayInstructions) {
    image(assets[13], 0, 0, 800, 600);
    if (mouseX >= 265 && mouseX <= 515 && mouseY >= 450 && mouseY <= 550) {
      image(assets[2], 265, 450, 250, 100);
      isHovering = true;
      if (mousePressedVar) {
        gameStart = true;
      }
    } else {
      image(assets[1], 265, 450, 250, 100);
      isHovering = false;
    }
  } else {
    //Title text
    image(assets[0], 0, 0, 800, 160);
    //Start button
    if (mouseX >= 265 && mouseX <= 515 && mouseY >= 200 && mouseY <= 300) {
      image(assets[2], 265, 200, 250, 100);
      isHovering = true;
      if (mousePressedVar) {
        gameStart = true;
      }
    } else {
      image(assets[1], 265, 200, 250, 100);
      isHovering = false;
    }
    //Instructions button
    if (mouseX >= 265 && mouseX <= 515 && mouseY >= 310 && mouseY <= 410) {
      image(assets[6], 265, 310, 250, 100);
      isHovering = true;
      if (mousePressedVar) {
        displayInstructions = true;
      }
    } else {
      image(assets[5], 265, 310, 250, 100);
      isHovering = false;
    }
  }
  mousePressedVar = false;
}

function loadBackground() {
  // Create a new offscreen graphics buffer for the background
  if (drawBackground) {
    drawBackground = false;
    clear();

    // Draw the background assets here
    background(190, 152, 102);

    // Randomly draw dirt assets
    for (let i = 0; i < 10; i++) {
      let sandImage = random([assets[9], assets[10]]);
      let x = random(width);
      let y = random(height);

      push();
      translate(x, y);
      let angle = random(TWO_PI); // Random angle in radians
      rotate(angle);
      image(sandImage, 0, 0, 30, 30);
      pop();
    }
    for (let i = 0; i < random(6, 10); i++) {
      let dirtImage = random([assets[7], assets[8]]);
      image(dirtImage, random(0, width), random(0, height), 400, 400);
    }

    for (let i = 0; i < 15; i++) {
      let extraImage = random([assets[11], assets[12]]);
      image(extraImage, random(0, width), random(0, height), 10, 10);
    }

    // Set the main canvas as the active canvas again
    backgroundCanvas = get(0, 0, width, height);
  }
}



function initializeTileMap(num) {
  //timemap = tilemap num 
  for (var i = 0; i < tilemap1.length; i++) {
    for (var j = 0; j < tilemap1[i].length; j++) {
      switch (tilemap1[i][j]) {
        case "w":
          tilemap.push(new tileObj(j * 40, i * 28, 0));
          break;

        case "b":
          tilemap.push(new tileObj(j * 40, i * 28, 1));
          break;
        case "c":
          tilemap.push(new tileObj(j * 40, i * 28, 2));
          break;
      }
    }
  }
  tileMapInit = true;

}

var tileObj = function (x, y, t) {
  this.x = x;
  this.y = y;
  this.t = t; //0=brick 1=BreakBrick 2=Cactus
  //WIth shaddow change no longer accurate
  this.collX = this.x+20;
  this.collY = this.y+40;
  this.collDeltaX=40;
  this.collDeltaY=28;

};
tileObj.prototype.display = function () {
  if (this.t == 0) {
    image(assets[14], this.x, this.y, 70, 90);
  } else if (this.t == 1) {
    image(assets[15], this.x, this.y, 70, 90);
  } else if (this.t == 2) {
    image(assets[16], this.x-15, this.y, 80, 80);
  }
  //Draw collision box
 // fill(255,0,0,100);
//  rect(this.collX,this.collY,this.collDeltaX,this.collDeltaY);
};



















//main player tank obj
class TankObj {
  constructor(x, y) {
    this.position = new p5.Vector(x, y);
    this.velocity = new p5.Vector(0, -1);
    this.turret = new p5.Vector(0, 0); //turrets position for where to look
    this.barrelEndPosition = new p5.Vector(0, 0); //the vector for the end of the barrel where shells come from use this x and y

    //3d rotations
    this.rotation = 0; //radians(90); //tanks overall rotation
    this.angle = 0; // rotation used for 3d effect capped betwen 0-180 degrees
    this.turretRotation = 0; //radians(90); //tanks turret overall rotation capped betwen -180-180
    this.turretAngle = 0; //radians(90);//for 3d effect of turret capped betwen 0-180

    //movement
    this.speed = 2;
    this.moveForward = true;
    this.moveBackward = true;
    this.moveLeft = true;
    this.moveRight = true;
    this.moving = 0; //this controls if the tank treads are moving
    this.trackPosition = 1; //for the part of the tread to swap between their two positions

    //bullet firing
    this.bulletsFired = 0;

    this.currentFrame = frameCount;
    this.colorMain = color(169, 188, 191);
    this.colorSecond = color(
      red(this.colorMain) - 29,
      green(this.colorMain) - 34,
      blue(this.colorMain) - 29
    );
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    noStroke();

    //move tracks when tank moving
    var ta = 0; //track adjustment
    if (this.moving == 1 && this.trackPosition === -1) {
      ta = 5;
    } else {
      ta = 0;
    }

    //shadow front and back of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(8, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, -5, 60, 30);
    pop();

    //shadow front and back of tank longer
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(12, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, 0, 60, 20);
    pop();

    //bottom shadow of threads shadow right and left
    push();
    translate(0, map(this.angle, 0, PI, 0, -45));
    slideForward(3.5, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-20, 10, 40, 25); //longer shadow
    pop();

    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, 10, 60, 20); //wider shadow
    pop();

    //4th layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    fill(0);
    rect(-20, 10, 40, 20);
    fill(100);
    rect(-20 + ta, 10, 5, 20);
    rect(-10 + ta, 10, 5, 20);
    rect(0 + ta, 10, 5, 20);
    rect(10 + ta, 10, 5, 20);
    pop();

    //3rd layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(3.5, this.rotation, this.angle);
    fill(this.colorSecond);
    rect(-30, -5, 60, 30);
    fill(100);
    rect(-30, 20, 55, 5);
    rect(-30, -5, 55, 5);
    if (ta === 0) {
      fill(0);
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
    } else {
      fill(100);
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
      fill(0);
      rect(-30, -5, 5, 5);
      rect(-30, 20, 5, 5);
    }
    pop();

    //second layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -10));
    slideForward(3.5, this.rotation, this.angle);
    fill(this.colorSecond);
    rect(-29, -10, 58, 30);
    fill(100);
    rect(-24, 15, 53, 5);
    rect(-24, -10, 53, 5);
    if (ta === 0) {
      // move black parts when tank moving
      fill(0);
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
    } else {
      fill(100);
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
      fill(0);
      rect(24, -10, 5, 5);
      rect(24, 15, 5, 5);
    }
    pop();

    //top of tank
    //threads
    fill(0);
    rect(-25, -15, 50, 30);
    //gray part of treads
    fill(100);
    rect(-25 + ta, -15, 5, 30);
    rect(-15 + ta, -15, 5, 30);
    rect(-15 + ta, -15, 5, 30);
    rect(-5 + ta, -15, 5, 30);
    rect(5 + ta, -15, 5, 30);
    rect(15 + ta, -15, 5, 30);

    //body of tank
    fill(this.colorMain);
    rect(-25, -10, 50, 20);
    fill(this.colorSecond);
    rect(-25, -10, 5, 20);
    rect(-15, -10, 5, 20);
    rect(10, -10, 5, 20);
    rect(20, -10, 5, 20);

    
    
    
    pop();
    
  }
    drawTurret() {
          push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    //turret
    push();
    

    translate(-6, -7.5 + map(this.angle, 0, PI, 0, 15));
    rotate(this.turretRotation - this.rotation);
    noStroke();

    //Shadow of turret
    push();
    translate(0, map(this.turretAngle, 0, PI, 0, -15));
    slideForward(7.5, this.turretRotation, this.turretAngle);
    fill(0, 0, 0, 100);
    rect(-7.5, -2.5, 15, 20);
    rect(-12.5, 2.5, 25, 10);
    rect(-12.5, 5, 40, 5);
    pop();

    //middle of turret/gun
    push();
    translate(0, map(this.turretAngle, 0, PI, 0, -5));
    slideForward(2.5, this.turretRotation, this.turretAngle);
    fill(this.colorSecond);
    rect(-7.5, -7.5, 15, 20);
    rect(-12.5, -2.5, 25, 10);
    rect(-12.5, 0, 40, 5); //turret
    pop();

    //top of turret
    fill(this.colorMain);
    rect(-5, -7.5, 10, 15);
    rect(-10, -2.5, 20, 5);
    fill(255);
    ellipse(0, 0, 2, 2);
    pop();

    pop();

    fill(0, 255, 0);
    ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }

  calculateTurretEndPosition() {
    let turretCenterOffsetX = -6;
    let turretCenterOffsetY = -7.5 + map(this.angle, 0, PI, 0, 15);
    let barrelCenterOffsetY = 2.5 + map(this.turretAngle, 0, PI, 0, -5);
    let turretExtension = 27.5;
    let turretVerticalOffsetY = 0;

    if (this.turretAngle > HALF_PI) {
      var adjustment = this.turretAngle - HALF_PI;
      turretVerticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 2.5);
    } else {
      turretVerticalOffsetY = map(this.turretAngle, 0, HALF_PI, 0, 2.5);
    }
    let endX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY +
      cos(this.turretRotation) * turretExtension -
      sin(this.turretRotation) * barrelCenterOffsetY; //why roatation
    let endY =
      this.position.y +
      sin(this.rotation) * turretCenterOffsetX +
      cos(this.rotation) * turretCenterOffsetY +
      sin(this.turretRotation) * turretExtension +
      cos(this.turretRotation) * barrelCenterOffsetY +
      turretVerticalOffsetY;
    return { endX, endY };
  }
  // Function to calculate the tank's corner points after rotation
  getCornerPoints() {
    const cosA = cos(this.rotation);
    const sinA = sin(this.rotation);
    let verticalOffsetY = 0;
    if (this.angle > HALF_PI) {
      var adjustment = this.angle - HALF_PI;
      verticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 3.5);
    } else {
      verticalOffsetY = map(this.angle, 0, HALF_PI, 0, 3.5);
    }
    var lowerOffset = 25 + map(this.angle, 0, PI, 0, -20);
    var upperOffset = -5 + map(this.angle, 0, PI, 0, -20);

    const cornersBottom = [
      // Lower half
      createVector(
        this.position.x + cosA * 30 - sinA * lowerOffset,
        this.position.y + sinA * 30 + cosA * lowerOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * -30 - sinA * lowerOffset,
        this.position.y + sinA * -30 + cosA * lowerOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * -30 - sinA * upperOffset,
        this.position.y + sinA * -30 + cosA * upperOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * 30 - sinA * upperOffset,
        this.position.y + sinA * 30 + cosA * upperOffset + verticalOffsetY
      ),
    ];

    const cornersTop = [
      // Top half
      createVector(
        this.position.x + cosA * 25 - sinA * 15,
        this.position.y + sinA * 25 + cosA * 15
      ),
      createVector(
        this.position.x + cosA * -25 - sinA * 15,
        this.position.y + sinA * -25 + cosA * 15
      ),
      createVector(
        this.position.x + cosA * -25 - sinA * -15,
        this.position.y + sinA * -25 + cosA * -15
      ),
      createVector(
        this.position.x + cosA * 25 - sinA * -15,
        this.position.y + sinA * 25 + cosA * -15
      ),
    ];

    // Combine cornersBottom and cornersTop into a single 2D array called corners
    const corners = [cornersBottom, cornersTop];

    //printCorners(corners); //turn this on or off to show bounding box

    // Return the corners array
    return corners;
  }

  move() {
    //WASD keys not arrows
    if (keys[68] && this.moveRight) {
      //D
      this.rotation += oneDegree * this.speed; // Rotate right
    }
    if (keys[65] && this.moveLeft) {
      //A
      this.rotation -= oneDegree * this.speed; // Rotate left
    }
    if (keys[68] && keys[65] && this.moveRight && this.moveLeft) {
      this.rotation -= oneDegree * this.speed * 2; // Rotate left
    }
    if (keys[87] && this.moveForward) {
      //W
      // Move forward
      this.velocity.set(cos(this.rotation), sin(this.rotation));
      this.velocity.mult(this.speed);
      this.moving = 1;
    } else if (keys[83] && this.moveBackward) {
      // S
      // Move backward
      this.velocity.set(cos(this.rotation + PI), sin(this.rotation + PI));
      this.velocity.mult(this.speed);
      this.moving = 1;
    } else {
      // Stop moving when neither W nor S is pressed
      this.velocity.set(0, 0);
      this.moving = 0;
    }

    //determin if moving thus move tracks
    if (this.moving === 1 && this.currentFrame < frameCount - 10) {
      this.trackPosition *= -1;
      this.currentFrame = frameCount;
    }

    //Handle angle needed for 3d parts of tank
    //take the rotation of the tank and map it to (-180,180)
    var temp = abs(this.rotation) % (2 * PI);
    if (temp >= PI) {
      this.angle = temp - 2 * PI;
    } else if (temp < -PI) {
      this.angle = temp + 2 * PI;
    } else {
      this.angle = temp;
    }
    this.angle = abs(this.angle);

    //calculate turretPosition
    this.turret.set(mouseX - this.position.x, mouseY - this.position.y);
    this.turretRotation = this.turret.heading();
    this.turretAngle = abs(this.turretRotation); // angle needed for 3d parts
    const { endX, endY } = this.calculateTurretEndPosition();
    this.barrelEndPosition.set(endX, endY);

    // Update velocity and position
    this.position.add(this.velocity);
  }
  //rocket shooting
  checkFire() {
    if (shoot && currFrameCount < frameCount - 10 && this.bulletsFired < 5) {
      shells.push(
        new shellObj(
          this.barrelEndPosition.x,
          this.barrelEndPosition.y,
          this.turretRotation
        )
      );
      currFrameCount = frameCount;
      shoot = false;
      this.bulletsFired += 1;
    }
  }
  checkCollision() {
    const thisCorners = this.getCornerPoints();
    let foundCollision = false;
    //collision with player
      for (let i = 0; i < tilemap.length; i++) {
        //Collision code
      }    
    //collsion with other tanks
    for (const enemyTank of enemyTanks) {
      if (
        dist(
          enemyTank.position.x,
          enemyTank.position.y,
          this.position.x,
          this.position.y
        ) <
        30 + 30 + 10
      ) {
        checkCollisionWithTank(this, enemyTank);
        foundCollision = true;
      }
    }
    if (!foundCollision) {
      this.moveForward = true;
      this.moveRight = true;
      this.moveBackward = true;
      this.moveLeft = true;
    }
  }
}

//this is for the 3d effect when tank is at 90 degrrees stuff move up or down on the y
function slideForward(y, rotation, angle) {
  rotate(-rotation);
  if (angle > HALF_PI) {
    var adjustment = angle - HALF_PI;
    translate(0, map(HALF_PI - adjustment, 0, HALF_PI, 0, y));
  } else {
    translate(0, map(angle, 0, HALF_PI, 0, y));
  }

  rotate(rotation);
}

//shoot by rocket
class shellObj {
  constructor(x, y, turretRotation) {
    this.speed = 2; //5 pixels a frame
    this.position = new p5.Vector(x, y);
    this.velocity = p5.Vector.fromAngle(turretRotation);
    this.velocity.mult(this.speed);
    this.angle = turretRotation;
    this.size = 5;
    this.fire = 1;
    this.currFrame = frameCount;
    this.particles = []; //its  exhuast
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.angle); //orentite the correct way
    noStroke();
    //image(images[1], -5, -5, 10, 10); //draawn by tilemap

    //draw shadow
    push();
    translate(0, map(abs(this.angle), 0, PI, 0, -this.size));
    slideForward(this.size, this.angle, abs(this.angle));
    fill(0, 0, 0, 50);
    rect(-this.size / 2, -this.size / 2 + this.size / 2, this.size, this.size);
    rect(-1, -1.25 + this.size / 2, this.size, this.size / 2);
    pop();

    //draw shell
    fill(0);
    rect(-this.size / 2, -this.size / 2, this.size, this.size);
    rect(-1, -1.25, this.size, this.size / 2);
    fill(255);
    pop();
  }
  move() {
    this.position.add(this.velocity);
  }
  checkCollision() {
    if (
      this.position.y < 0 - this.size ||
      this.position.y > height + this.size ||
      this.position.x < 0 - this.size ||
      this.position.x > width + this.size
    ) {
      //shells.splice(shells.indexOf(this), 1);
      this.fire = 0;
      tank.bulletsFired -= 1;
    }
    // Function to check for collision with the tank
    for (let i = 0; i < enemyTanks.length; i++) {
      if (this.hits(enemyTanks[i])) {
        console.log("HIT TANK");
      }
    }
  }
  hits(tank) {
    const tankCorners = tank.getCornerPoints();
    //check all sides of shell this way it is more accurate on when the two collide
    const bulletFrontX = this.position.x + (this.size / 2) * cos(this.angle);
    const bulletFrontY = this.position.y + (this.size / 2) * sin(this.angle);
    const bulletBackX = this.position.x - (this.size / 2) * cos(this.angle);
    const bulletBackY = this.position.y - (this.size / 2) * sin(this.angle);
    const bulletRightX = this.position.x + (this.size / 2) * sin(this.angle);
    const bulletRightY = this.position.y - (this.size / 2) * cos(this.angle);
    const bulletLeftX = this.position.x - (this.size / 2) * sin(this.angle);
    const bulletLeftY = this.position.y + (this.size / 2) * cos(this.angle);
    //go through all corners of the tank to check fo collision
    for (let i = 0; i < tankCorners.length; i++) {
      let trueCounter = 0;
      let tankCorner = tankCorners[i];
      for (let index = 0; index < tankCorner.length; index++) {
        const corner = tankCorner[index];
        const nextCorner = tankCorner[(index + 1) % tankCorner.length];
        const edgeVector = p5.Vector.sub(nextCorner, corner);
        const normalVector = createVector(
          edgeVector.y,
          -edgeVector.x
        ).normalize();
        const bulletFrontVector = createVector(bulletFrontX, bulletFrontY).sub(
          corner
        );
        const bulletBackVector = createVector(bulletBackX, bulletBackY).sub(
          corner
        );
        const bulletRightVector = createVector(bulletRightX, bulletRightY).sub(
          corner
        );
        const bulletLeftVector = createVector(bulletLeftX, bulletLeftY).sub(
          corner
        );

        if (
          p5.Vector.dot(normalVector, bulletFrontVector) < 0 ||
          p5.Vector.dot(normalVector, bulletBackVector) < 0 ||
          p5.Vector.dot(normalVector, bulletRightVector) < 0 ||
          p5.Vector.dot(normalVector, bulletLeftVector) < 0
        ) {
          trueCounter += 1; //if all corners are violated then there was a detection
        }
      }
      if (trueCounter === tankCorner.length) {
        return true;
      }
    }
    return false;
  }
  updateParticles() {
    this.back = this.velocity.copy();
    this.back.normalize();
    this.back.mult(-(this.size + 2));
    this.back.add(this.position);
    if (
      this.fire === 1 &&
      this.particles.length < 30 &&
      this.currFrame < frameCount - 3
    ) {
      for (let i = 0; i < 1; i++) {
        this.particles.push(
          new particleObj(
            random(this.back.x - 2, this.back.x + 2),
            random(this.back.y - 2, this.back.y + 2),
            random(-0.1, -0.5),
            40,
            this.angle
          )
        );
      }
      this.currFrame = frameCount;
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];
      if (particle.timeLeft > 0) {
        particle.draw();

        particle.move();
      } else {
        this.particles.splice(i, 1);
      }
    }

    if (this.fire === 0 && this.particles.length === 0) {
      //all partciels have dispeared can now remove bullet from the list
      this.kill = 1;
    }
  }
} // bulletObj

class particleObj {
  constructor(x, y, speed, time, angle) {
    this.position = new p5.Vector(x, y);
    this.velocity = p5.Vector.fromAngle(angle);
    this.velocity.mult(speed);
    this.size = random(4, 5); //size
    // this.position.y -= 13 - this.size;
    this.c1 = monteCarlo();
    this.timeLeft = time;
    this.originalTime = time; //store this for maps
    this.angle = angle;
  }

  move() {
    this.position.add(this.velocity);
    this.timeLeft--;
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.angle + HALF_PI);
    noStroke();
    fill(
      this.c1 - 100,
      this.c1 - 100,
      this.c1 - 100,
      map(this.timeLeft, 0, this.originalTime, 0, 150)
    );

    ellipse(0, 0, this.size, this.size * 2);
    pop();
  }
} // particleObj

var monteCarlo = function () {
  var v1 = random(150, 255);
  var v2 = random(150, 255);
  while (v2 > v1) {
    v1 = random(150, 255);
    v2 = random(150, 255);
  }
  return v1;
};

//all other tnaks
class enemyTankObj {
  constructor(x, y, tankColor, userControl) {
    this.position = new p5.Vector(x, y);
    this.velocity = new p5.Vector(0, -1);
    this.turret = new p5.Vector(0, 0);
    this.barrelEndPosition = new p5.Vector(0, 0);
    this.rotation = radians(0);
    this.turretRotation = 0; //radians(90);
    this.turretAngle = 0; //radians(90);
    this.angle = 0;
    this.speed = 2;
    this.moveForward = true;
    this.moveBackward = true;
    this.moveLeft = true;
    this.moveRight = true;
    this.moving = 0; //this controls if the tank treads are moving
    this.trackPosition = 1;
    this.currentFrame = frameCount;
    this.bulletsFired = 0;
    this.colorMain = tankColor;
    this.userCtr = userControl; //for arrow key control
    this.colorSecond = color(
      red(this.colorMain) - 29,
      green(this.colorMain) - 34,
      blue(this.colorMain) - 29
    );
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    noStroke();

    //move tracks when tank moving
    var ta = 0; //track adjustment
    if (this.moving == 1 && this.trackPosition === -1) {
      ta = 5;
    } else {
      ta = 0;
    }

    //shadow front and back of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(8, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, -5, 60, 30);
    pop();

    //shadow front and back of tank longer
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(12, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, 0, 60, 20);
    pop();

    //bottom shadow of threads shadow right and left
    push();
    translate(0, map(this.angle, 0, PI, 0, -45));
    slideForward(3.5, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-20, 10, 40, 25); //longer shadow
    pop();

    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    fill(0, 0, 0, 100);
    rect(-30, 10, 60, 20); //wider shadow
    pop();

    //4th layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    fill(0);
    rect(-20, 10, 40, 20);
    fill(100);
    rect(-20 + ta, 10, 5, 20);
    rect(-10 + ta, 10, 5, 20);
    rect(0 + ta, 10, 5, 20);
    rect(10 + ta, 10, 5, 20);
    pop();

    //3rd layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(3.5, this.rotation, this.angle);
    fill(this.colorSecond);
    rect(-30, -5, 60, 30);
    fill(100);
    rect(-30, 20, 55, 5);
    rect(-30, -5, 55, 5);
    if (ta === 0) {
      fill(0);
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
    } else {
      fill(100);
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
      fill(0);
      rect(-30, -5, 5, 5);
      rect(-30, 20, 5, 5);
    }
    pop();

    //second layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -10));
    slideForward(3.5, this.rotation, this.angle);
    fill(this.colorSecond);
    rect(-29, -10, 58, 30);
    fill(100);
    rect(-24, 15, 53, 5);
    rect(-24, -10, 53, 5);
    if (ta === 0) {
      // move black parts when tank moving
      fill(0);
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
    } else {
      fill(100);
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
      fill(0);
      rect(24, -10, 5, 5);
      rect(24, 15, 5, 5);
    }
    pop();

    //top of tank
    //threads
    fill(0);
    rect(-25, -15, 50, 30);
    //gray part of treads
    fill(100);
    rect(-25 + ta, -15, 5, 30);
    rect(-15 + ta, -15, 5, 30);
    rect(-15 + ta, -15, 5, 30);
    rect(-5 + ta, -15, 5, 30);
    rect(5 + ta, -15, 5, 30);
    rect(15 + ta, -15, 5, 30);

    //body of tank
    fill(this.colorMain);
    rect(-25, -10, 50, 20);
    fill(this.colorSecond);
    rect(-25, -10, 5, 20);
    rect(-15, -10, 5, 20);
    rect(10, -10, 5, 20);
    rect(20, -10, 5, 20);
pop();
    
  }
    drawTurret() {
          push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    //turret
    push();

    translate(-6, -7.5 + map(this.angle, 0, PI, 0, 15));
    rotate(this.turretRotation - this.rotation);
    noStroke();

    //Shadow of turret
    push();
    translate(0, map(this.turretAngle, 0, PI, 0, -15));
    slideForward(7.5, this.turretRotation, this.turretAngle);
    fill(0, 0, 0, 100);
    rect(-7.5, -2.5, 15, 20);
    rect(-12.5, 2.5, 25, 10);
    rect(-12.5, 5, 40, 5);
    pop();

    //middle of turret/gun
    push();
    translate(0, map(this.turretAngle, 0, PI, 0, -5));
    slideForward(2.5, this.turretRotation, this.turretAngle);
    fill(this.colorSecond);
    rect(-7.5, -7.5, 15, 20);
    rect(-12.5, -2.5, 25, 10);
    rect(-12.5, 0, 40, 5); //turret
    pop();

    //top of turret
    fill(this.colorMain);
    rect(-5, -7.5, 10, 15);
    rect(-10, -2.5, 20, 5);
    fill(255);
    ellipse(0, 0, 2, 2);
    pop();

    pop();

    fill(0, 255, 0);
    ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }

  calculateTurretEndPosition() {
    let turretCenterOffsetX = -6;
    let turretCenterOffsetY = -7.5 + map(this.angle, 0, PI, 0, 15);
    let barrelCenterOffsetY = 2.5 + map(this.turretAngle, 0, PI, 0, -5);
    let turretExtension = 27.5;
    let turretVerticalOffsetY = 0;
    if (this.turretAngle > HALF_PI) {
      var adjustment = this.turretAngle - HALF_PI;
      turretVerticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 2.5);
    } else {
      turretVerticalOffsetY = map(this.turretAngle, 0, HALF_PI, 0, 2.5);
    }
    const endX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY +
      cos(this.turretRotation) * turretExtension -
      sin(this.turretRotation) * barrelCenterOffsetY;
    const endY =
      this.position.y +
      sin(this.rotation) * turretCenterOffsetX +
      cos(this.rotation) * turretCenterOffsetY +
      sin(this.turretRotation) * turretExtension +
      cos(this.turretRotation) * barrelCenterOffsetY +
      turretVerticalOffsetY;
    return { endX, endY };
  }
  // Function to calculate the tank's corner points after rotation
  getCornerPoints() {
    const cosA = cos(this.rotation);
    const sinA = sin(this.rotation);
    let verticalOffsetY = 0;
    if (this.angle > HALF_PI) {
      var adjustment = this.angle - HALF_PI;
      verticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 3.5);
    } else {
      verticalOffsetY = map(this.angle, 0, HALF_PI, 0, 3.5);
    }
    var lowerOffset = 25 + map(this.angle, 0, PI, 0, -20);
    var upperOffset = -5 + map(this.angle, 0, PI, 0, -20);

    const cornersBottom = [
      // Lower half
      createVector(
        this.position.x + cosA * 30 - sinA * lowerOffset,
        this.position.y + sinA * 30 + cosA * lowerOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * -30 - sinA * lowerOffset,
        this.position.y + sinA * -30 + cosA * lowerOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * -30 - sinA * upperOffset,
        this.position.y + sinA * -30 + cosA * upperOffset + verticalOffsetY
      ),
      createVector(
        this.position.x + cosA * 30 - sinA * upperOffset,
        this.position.y + sinA * 30 + cosA * upperOffset + verticalOffsetY
      ),
    ];

    const cornersTop = [
      // Top half
      createVector(
        this.position.x + cosA * 25 - sinA * 15,
        this.position.y + sinA * 25 + cosA * 15
      ),
      createVector(
        this.position.x + cosA * -25 - sinA * 15,
        this.position.y + sinA * -25 + cosA * 15
      ),
      createVector(
        this.position.x + cosA * -25 - sinA * -15,
        this.position.y + sinA * -25 + cosA * -15
      ),
      createVector(
        this.position.x + cosA * 25 - sinA * -15,
        this.position.y + sinA * 25 + cosA * -15
      ),
    ];

    // Combine cornersBottom and cornersTop into a single 2D array called corners
    const corners = [cornersBottom, cornersTop];

    // printCorners(corners);

    // Return the corners array
    return corners;
  }

  move() {
    if (this.userCtr) {
      if (keys[39] && this.moveRight) {
        // Right Arrow
        this.rotation += oneDegree * this.speed; // Rotate right
      }
      if (keys[37] && this.moveLeft) {
        // Left Arrow
        this.rotation -= oneDegree * this.speed; // Rotate left
      }
      if (keys[39] && keys[37] && this.moveRight && this.moveLeft) {
        this.rotation -= oneDegree * this.speed * 2; // Rotate left
      }
      if (keys[38] && this.moveForward) {
        // Up Arrow
        // Move forward
        this.velocity.set(cos(this.rotation), sin(this.rotation));
        this.velocity.mult(this.speed);
        this.moving = 1;
      } else if (keys[40] && this.moveBackward) {
        // Down Arrow
        // Move backward
        this.velocity.set(cos(this.rotation + PI), sin(this.rotation + PI));
        this.velocity.mult(this.speed);
        this.moving = 1;
      } else {
        // Stop moving when neither Up Arrow nor Down Arrow is pressed
        this.velocity.set(0, 0);
        this.moving = 0;
      }
    } else {
      this.velocity.set(0, 0);
      this.moving = 0;
    }

    //determin if moving thus move tracks
    if (this.moving === 1 && this.currentFrame < frameCount - 10) {
      this.trackPosition *= -1;
      this.currentFrame = frameCount;
    }

    //Handle angle needed for 3d parts of tank
    //take the rotation of the tank and map it to (-180,180)
    var temp = abs(this.rotation) % (2 * PI);
    if (temp >= PI) {
      this.angle = temp - 2 * PI;
    } else if (temp < -PI) {
      this.angle = temp + 2 * PI;
    } else {
      this.angle = temp;
    }
    this.angle = abs(this.angle);

    //calculate turretPosition
    this.turret.set(mouseX - this.position.x, mouseY - this.position.y);
    this.turretRotation = this.turret.heading();
    this.turretAngle = abs(this.turretRotation); // angle needed for 3d parts
    const { endX, endY } = this.calculateTurretEndPosition();
    this.barrelEndPosition.set(endX, endY);

    // Update velocity and position
    this.position.add(this.velocity);
  }
  //shell shooting
  checkFire() {}

  checkCollision() {
    const thisCorners = this.getCornerPoints();
    let foundCollision = false;
    //collision with player
    if (
      dist(tank.position.x, tank.position.y, this.position.x, this.position.y) <
      30 + 30 + 10
    ) {
      checkCollisionWithTank(this, tank);
      foundCollision = true;
    }
    //collsion with other tanks
    for (const enemyTank of enemyTanks) {
      if (enemyTank !== this) {
        if (
          dist(
            enemyTank.position.x,
            enemyTank.position.y,
            this.position.x,
            this.position.y
          ) <
          30 + 30 + 10
        ) {
          checkCollisionWithTank(this, enemyTank);
          foundCollision = true;
        }
      }
    }
    if (!foundCollision) {
      this.moveForward = true;
      this.moveRight = true;
      this.moveBackward = true;
      this.moveLeft = true;
    }
  }
}

function checkCollisionWithTank(thisTank, enemyTank) {
  const thisCorners = thisTank.getCornerPoints();
  const edges = hits(enemyTank, thisCorners); //edges in violation of bounding box

  if (edges.length > 0) {
    const intersectingEdges = new Set();

    // Store intersecting edge pairs as sorted, concatenated strings in a Set
    for (const index of edges) {
      const sortedEdge = index.slice().sort(); // Sort the edge pair
      intersectingEdges.add(sortedEdge.join()); // Store edge as a string for comparison
    }

    // Check if edge 0,3 or 3,0 is present
    if (intersectingEdges.has([0, 3].sort().join())) {
      thisTank.moveForward = false;
      thisTank.moveBackward = true;
    }
    // Check if edge 1,2 or 2,1 is present
    else if (intersectingEdges.has([1, 2].sort().join())) {
      thisTank.moveBackward = false;
      thisTank.moveForward = true;
    }

    if (
      (intersectingEdges.has([0, 1].sort().join()) &&
        intersectingEdges.has([1, 2].sort().join())) ||
      (intersectingEdges.has([0, 3].sort().join()) &&
        intersectingEdges.has([2, 3].sort().join()))
    ) {
      thisTank.moveLeft = false;
    }

    // Check if both (0,1 and 0,3) or (1,2 and 2,3) are present to restrict right turns
    else if (
      (intersectingEdges.has([0, 1].sort().join()) &&
        intersectingEdges.has([0, 3].sort().join())) ||
      (intersectingEdges.has([1, 2].sort().join()) &&
        intersectingEdges.has([2, 3].sort().join()))
    ) {
      thisTank.moveRight = false;
    }
    // Check if edge 0,1 or 1,0 is present
    else if (intersectingEdges.has([0, 1].sort().join())) {
      thisTank.moveRight = false; //as of now do not restirct turning
    }
    // Check if edge 2,3 or 3,2 is present
    else if (intersectingEdges.has([2, 3].sort().join())) {
      thisTank.moveLeft = false;
    }
    // Check if both (0,1 and 1,2) or (0,3 and 2,3) are present to restrict left turns
  } else {
    thisTank.moveForward = true;
    thisTank.moveRight = true;
    thisTank.moveBackward = true;
    thisTank.moveLeft = true;
  }
}

function hits(tank, thisCorners) {
  const otherBox = tank.getCornerPoints()[0];
  const intersectingEdges = [];
  var thisBox = thisCorners[0];
  //for (const thisBox of thisCorners) { //for now only look at bottom box this is because the whole 3d illsion stuff should be able to go behind the top like if it was behind the tank kinda like the drawing the box illsiuon
  for (let j = 0; j < thisBox.length; j++) {
    const thisCorner = thisBox[j];
    const nextThisCorner = thisBox[(j + 1) % thisBox.length];

    //for (const otherBox of otherTankBoxs) { //for now only look at collision with bottom box
    for (let index = 0; index < otherBox.length; index++) {
      const corner = otherBox[index];
      const nextCorner = otherBox[(index + 1) % otherBox.length];
      if (lineIntersect(thisCorner, nextThisCorner, corner, nextCorner)) {
        intersectingEdges.push([j, (j + 1) % thisBox.length]);
        //console.log("count me")
      }
    }
    //}
  }
  // }
  return intersectingEdges;
}
function lineIntersect(p1, p2, p3, p4) {
  const denominator =
    (p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y);
  const tolerance = 1e-6;
  if (abs(denominator) <= tolerance) {
    // lines are parallel or overlapping
    // check if they are overlapping
    const threshold = 1; // Set your threshold value here

    if (
      Math.min(p3.x, p4.x) - threshold <= Math.max(p1.x, p2.x) &&
      Math.max(p3.x, p4.x) + threshold >= Math.min(p1.x, p2.x) &&
      Math.min(p3.y, p4.y) - threshold <= Math.max(p1.y, p2.y) &&
      Math.max(p3.y, p4.y) + threshold >= Math.min(p1.y, p2.y)
    ) {
      return true;
    } else {
      return false;
    }
  }
  let ua =
    ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) /
    denominator;
  let ub =
    ((p2.x - p1.x) * (p1.y - p3.y) - (p2.y - p1.y) * (p1.x - p3.x)) /
    denominator;
  return ua >= 0 && ua <= 1 && ub >= 0 && ub <= 1;
}

//displaying detection boxes
function printCorners(corners) {
  strokeWeight(1);
  stroke(255);
  fill(255, 255, 255);

  // Draw ellipses and lines using the corners array
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 4; j++) {
      ellipse(corners[i][j].x, corners[i][j].y, 3, 3);
      const nextIndex = (j + 1) % 4;
      line(
        corners[i][j].x,
        corners[i][j].y,
        corners[i][nextIndex].x,
        corners[i][nextIndex].y
      );
    }
  }

  // Set the stroke style to green for corners 4-7wawad
  fill(0, 255, 0);

  // Draw ellipses and lines using the corners array for cornersTop
  for (let j = 0; j < 4; j++) {
    ellipse(corners[1][j].x, corners[1][j].y, 3, 3);
    const nextIndex = (j + 1) % 4;
    line(
      corners[1][j].x,
      corners[1][j].y,
      corners[1][nextIndex].x,
      corners[1][nextIndex].y
    );
  }
}
