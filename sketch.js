let tank;
var levelOver = 0;
let enemyTanks = [];
var shells = [];
let shoot = false;
var bombDrop = false;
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
var startFrame = 9999999;
var tileMapInit = false;
var tilemap = [];
var bombs = [];
var explosions = [];
var tilemapChanged = false;
var level = 1;
var lives = 3;
var rockets = false;
var walls = [];
var levelTransition = false;
var levelTimer = 0;
var gameOver = false;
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
  assets.push(loadImage("BombLit.png")); //17
  assets.push(loadImage("BombUnlit.png")); //18
  assets.push(loadImage("Overlay.png")); //19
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
  " w  p      b   e w",
  " w         w     w",
  " w    w    w     w",
  " w    w    w     w",
  "cw               w",
  " w               w",
  " w               w",
  " w               w",
  " wwwwwwwwwwwwwwwww",
];

var tilemap2 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w               w",
  "cw               w",
  " w               w",
  " w               w ",
  " w     wwww      w",
  " w   wwwwwwww    w",
  " w               w",
  " w               w",
  " w             e w",
  " w               w",
  " w   wwwwwwww    w",
  " w               w",
  " w               w",
  " w               w",
  " w  p            w c",
  " w               w",
  " wwwwwwwwwwwwwwwww",
];

var tilemap3 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w   w       w   w",
  " w  ew       w  ew",
  " w  ww       ww  w",
  " w               w c",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  "cwbbbbbbbbbbbbbbbw",
  " w               w",
  " w               w",
  " w   p           w",
  " wwwwwwwwwwwwwwwww",
];

var tilemap10 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w               w",
  " w           e   w",
  " w               w",
  " w    e          w c",
  " w      e    e   w",
  " w  e            w",
  " w           e   w",
  " w        e      w",
  " w               w",
  " w  e      e     w",
  " w      e        w",
  " w           e   w",
  "cw               w",
  " w      e        w",
  " w               w",
  " w   p           w",
  " wwwwwwwwwwwwwwwww",
];
var tilemaps = [tilemap1, tilemap2, tilemap3];
//key and mouse controls
let keys = {}; // Object to store key states

function keyPressed() {
  keys[keyCode] = true;
  if (keyCode === 32 && !bombDrop) {
    bombDrop = true;
  }
}

function keyReleased() {
  keys[keyCode] = false;
}

function mousePressed() {
  if (startFrame < frameCount) {
    shoot = true;
  }
  mousePressedVar = true;
}
function mouseReleased() {
  shoot = false;
}

function setup() {
  createCanvas(800, 600);
  angleMode(RADIANS);

  //enemyTanks.push(new enemyTankObj(200, 200, color(120, 119, 74), false));

  oneDegree = PI / 180;
  currFrameCount = frameCount;
  //dframeRate(1);
  //shells.push(new shellObj(334, 300, radians(180))); //spanwing ths in for testing
  target = new TargetObj(createVector(0, 0));
}
function draw() {
  if (!tileMapInit) {
    initializeTileMap();
  }
  if (tilemapChanged) {
    //if stuff explodes need to recalulate walls
    walls = findWalls(tilemap); // Regenerate walls
    tilemapChanged = false; // Reset the flag
  }
  if (levelOver === 0) {
    if (!stop) {
      loadBackground();
      image(backgroundCanvas, 0, 0);
      for (let i = 0; i < bombs.length; i++) {
        bombs[i].display();
      }
      //for testing i can stop drawing whenever
      const allObjects = [tank, ...enemyTanks, ...tilemap];

      // Sort all objects based on the y-value in ascending order
      allObjects.sort((a, b) => a.position.y - b.position.y);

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

      // Draw all objects in the sorted array
      for (const obj of allObjects) {
        if (obj instanceof TankObj || obj instanceof enemyTankObj) {
          obj.draw();
          obj.move();
          obj.checkFire();
          obj.checkCollision();
          drawTankTurret(obj);
        } else if (obj instanceof tileObj) {
          obj.display();
        }
      }

      for (let wall of walls) {
        //wall.draw(); //DEBUGGIN OF WALLS THEN TURN  ON
      }

      //draw explosions ontop of everyting
      drawExplosions();

      if (enemyTanks.length <= 0) {
        levelOver = 1;
      }

      target.update(mouseX, mouseY);
      target.display();
      // //console.log(walls.length)
      ////console.log( tank.bulletsFired)

      //       for (const currentTank of allTanks) {
      //     drawTankTurret(currentTank);
      // }
      //     for (let i = 0; i < tilemap.length; i++) {
      //   tilemap[i].display();
      // }

      image(assets[19], 0, 0, width, height);
      fill(235, 172, 0);
      stroke(0);
      textSize(25);

      text(level, 355, 574);
      text(lives, 540, 574);
    }
  }
  //HANDLE THIS
  else if (levelOver === -1&&!gameOver) {
    //you lose
    drawExplosions();
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("You Lost!", width / 2, height / 2);
    if (!levelTransition) {
      levelTransition = true;
      lives--;
      levelTimer = frameCount + 90;
    } else {
      if (frameCount > levelTimer) {
        levelTransition = false;
        if (lives > 0) {
          resetLevel();
        } else {
          gameOver = true;
        }
      }
    }
  } else if (levelOver === 1 && !gameOver) {
    // you win
    drawExplosions();
    fill(0, 255, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("You Won!", width / 2, height / 2);
    if (!levelTransition) {
      levelTransition = true;
      levelTimer = frameCount + 90;
    } else {
      if (frameCount > levelTimer) {
        levelTransition = false;
        if (level < 3) {
          level++;
          resetLevel();
        } else {
          gameOver = true;
        }
      }
    }
  }
  if (gameOver) {
    fill(0);
    rect(0, 250, width, 100);
    fill(255, 0, 0);
    textSize(32);

    textAlign(CENTER, CENTER);
    text("Game Over!", width / 2, height / 2);
    if (!levelTransition) {
      levelTransition = true;
      levelTimer = frameCount + 90;
    } else {

      if (frameCount > levelTimer) {
        levelTransition = false;
        console.log("here");
        resetGame();
      }
    }
  }
  if (!gameStart) {
    handleMenu();
  }
}

function resetLevel() {
  enemyTanks = [];
  shells = [];
  shoot = false;
  bombDrop = false;
  bulletIndex = 0;

  bombs = [];
  explosions = [];
  walls = [];
  levelOver = 0;
  tileMapInit = 0;
}

function resetGame() {
  tank = null;
  levelOver = 0;
  enemyTanks = [];
  shells = [];
  shoot = false;
  bombDrop = false;
  currFrameCount = 0;
  bulletIndex = 0;
  stop = false;
  isHovering = false;
  backgroundCanvas = null;
  drawBackground = true;
  assets = [];
  mousePressedVar = false;
  displayInstructions = false;
  gameStart = false;
  startFrame = 9999999;
  tileMapInit = false;
  tilemap = [];
  bombs = [];
  explosions = [];
  tilemapChanged = false;
  level = 1;
  lives = 3;
  rockets = false;
  walls = [];
  levelTransition = false;
  levelTimer = 0;
  gameOver = false;
  preload();

  setup();
}

function drawExplosions() {
  //draw explosions ontop of everyting
  for (var i = 0; i < explosions.length; i++) {
    explosions[i].draw();
    if (explosions[i].explodeTime < frameCount) {
      //boom
      explosions.splice(i, 1);
    }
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
        startFrame = frameCount + 10;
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
        startFrame = frameCount + 10;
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
  var tm = tilemaps[level - 1];
  for (var i = 0; i < tm.length; i++) {
    for (var j = 0; j < tm[i].length; j++) {
      switch (tm[i][j]) {
        case "w":
          tilemap.push(new tileObj(j * 40, i * 28, 0));
          break;

        case "b":
          tilemap.push(new tileObj(j * 40, i * 28, 1));
          break;
        case "c":
          tilemap.push(new tileObj(j * 40, i * 28, 2));
          break;
        case "p":
          tank = new TankObj(j * 40, i * 28);

          break;
        case "e":
          enemyTanks.push(
            new enemyTankObj(j * 40, i * 28, color(202, 92, 87), true)
          ); // false and true means if it is controlled by the arrows or not for testing
          break;
      }
    }
  }
  tileMapInit = true;
  walls = findWalls(tilemap);
}

var tileObj = function (x, y, t) {
  this.x = x;
  this.y = y;
  this.t = t; //0=brick 1=BreakBrick 2=Cactus
  //WIth shaddow change no longer accurate
  this.collX = this.x + 20;
  this.collY = this.y + 40;
  this.collDeltaX = 40;
  this.collDeltaY = 28;

  //center x and y not top left corner
  this.position = new p5.Vector(
    this.collX + this.collDeltaX / 2,
    this.collY + this.collDeltaY / 2
  );
};
tileObj.prototype.display = function () {
  if (this.t == 0) {
    image(assets[14], this.x + 13, this.y, 47, 80);
  } else if (this.t == 1) {
    image(assets[15], this.x + 13, this.y, 47, 80);
  } else if (this.t == 2) {
    image(assets[16], this.x - 15, this.y, 80, 80);
  }
  //Draw collision box
  //fill(255,0,0,100);
  //rect(this.collX,this.collY,this.collDeltaX,this.collDeltaY);
  //draw center of collision box
  // fill(0,255,0);
  //ellipse( this.collX + this.collDeltaX / 2, this.collY + this.collDeltaY / 2, 3)
};

tileObj.prototype.getCornerPoints = function () {
  // Calculate the coordinates of the four corners and create p5.Vector for each
  const corners = [
    [
      createVector(this.collX, this.collY),
      createVector(this.collX + this.collDeltaX, this.collY),
      createVector(this.collX + this.collDeltaX, this.collY + this.collDeltaY),
      createVector(this.collX, this.collY + this.collDeltaY),
    ],
  ];
  //printCorners(corners); //DEBUG where is the tile
  return corners;
};

// Function to mark the tilemap as changed
function markTilemapAsChanged() {
  tilemapChanged = true;
}

class WallObj {
  constructor(tiles) {
    this.tiles = tiles; // Array of tileObjs that make up this wall
    this.minX = Math.min(
      ...tiles.flatMap((tile) =>
        tile.getCornerPoints().map((vector) => vector[0].x)
      )
    );
    this.maxX = Math.max(
      ...tiles.flatMap((tile) =>
        tile.getCornerPoints().map((vector) => vector[1].x)
      )
    );
    this.minY = Math.min(
      ...tiles.flatMap((tile) =>
        tile.getCornerPoints().map((vector) => vector[0].y)
      )
    );
    this.maxY = Math.max(
      ...tiles.flatMap((tile) =>
        tile.getCornerPoints().map((vector) => vector[2].y)
      )
    );
    // More properties can be added as needed, like a collision rectangle
  }

  getCornerPoints() {
    // Assuming all tiles are the same size, and using the min and max values
    // to calculate the wall's bounding corners
    const corners = [
      [
        createVector(this.minX, this.minY),
        createVector(this.maxX, this.minY),
        createVector(this.maxX, this.maxY),
        createVector(this.minX, this.maxY),
      ],
    ];
    // printCorners(corners); // Use this for debugging if needed
    return corners;
  }

  draw() {
    // Draw the wall by connecting its corners
    const corners = this.getCornerPoints()[0];
    fill(255, 255, 255, 100);
    beginShape();
    for (let corner of corners) {
      vertex(corner.x, corner.y);
    }
    endShape(CLOSE); // Use CLOSE to close the shape (connect the last point to the first)
  }
}

// Function to find walls
function findWalls(tilemap) {
  //console.log(tilemap)
  let walls = [];
  let visited = new Set();

  // Check if the given tile is a wall and hasn't been visited
  function isWallTile(tile) {
    return (tile.t === 0 || tile.t === 1) && !visited.has(tile);
  }

  function exploreHorizontalCluster(tile, cluster) {
    const horizontalDirections = [
      { dx: -1, dy: 0 },
      { dx: 1, dy: 0 },
    ];

    horizontalDirections.forEach((dir) => {
      const nextX = tile.collX + dir.dx * tile.collDeltaX;
      const nextY = tile.collY; // Y stays the same for horizontal exploration

      const nextTile = tilemap.find(
        (t) => t.collX === nextX && t.collY === nextY
      );
      if (nextTile && isWallTile(nextTile) && !cluster.includes(nextTile)) {
        visited.add(nextTile);
        cluster.push(nextTile);
        exploreHorizontalCluster(nextTile, cluster);
      }
    });
  }

  function exploreVerticalCluster(tile, cluster) {
    const verticalDirections = [
      { dx: 0, dy: -1 },
      { dx: 0, dy: 1 },
    ];

    verticalDirections.forEach((dir) => {
      const nextX = tile.collX; // X stays the same for vertical exploration
      const nextY = tile.collY + dir.dy * tile.collDeltaY;

      const nextTile = tilemap.find(
        (t) => t.collX === nextX && t.collY === nextY
      );
      if (nextTile && isWallTile(nextTile) && !cluster.includes(nextTile)) {
        visited.add(nextTile);
        cluster.push(nextTile);
        exploreVerticalCluster(nextTile, cluster);
      }
    });
  }

  // In your main function where you iterate over each tile
  tilemap.forEach((tile) => {
    if (isWallTile(tile)) {
      let horizontalCluster = [tile];
      let verticalCluster = [tile];
      visited.add(tile);
      exploreHorizontalCluster(tile, horizontalCluster);
      exploreVerticalCluster(tile, verticalCluster);
      // Ensure that clusters are not empty and do not just contain the starting tile
      if (horizontalCluster.length > 1) {
        walls.push(new WallObj(horizontalCluster));
      }
      if (verticalCluster.length > 1) {
        walls.push(new WallObj(verticalCluster));
      }
    }
  });

  return walls;
}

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
    this.foundCollision = false;
    this.moveForward = true;
    this.moveBackward = true;
    this.moveLeft = true;
    this.moveRight = true;
    this.moving = 0; //this controls if the tank treads are moving
    this.trackPosition = 1; //for the part of the tread to swap between their two positions

    //bullet firing
    this.bulletsFired = 0;
    this.bombsAllowed = 5;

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

    fill(0, 255, 0);
    ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }

  calculateTurretEndPosition() {
    let turretCenterOffsetX = -6;
    let turretCenterOffsetY = -7.5 + map(this.angle, 0, PI, 0, 15);
    let barrelCenterOffsetY = 2.5 + map(this.turretAngle, 0, PI, 0, -5);
    let turretExtension = 39.5;
    let turretVerticalOffsetY = 0;
    let tankVerticalOffsetY = 0;

    if (this.turretAngle > HALF_PI) {
      var adjustment = this.turretAngle - HALF_PI;
      turretVerticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 2.5);
    } else {
      turretVerticalOffsetY = map(this.turretAngle, 0, HALF_PI, 0, 2.5);
    }

    if (this.angle > HALF_PI) {
      var adjustment1 = this.angle - HALF_PI;
      tankVerticalOffsetY = map(HALF_PI - adjustment1, 0, HALF_PI, 0, -3.5);
    } else {
      tankVerticalOffsetY = map(this.angle, 0, HALF_PI, 0, -3.5);
    }
    // //console.log("this.angle", degrees(this.angle))
    // //console.log("tankVerticalOffsetY", tankVerticalOffsetY)
    //turretCenterOffsetY = turretCenterOffsetY + tankVerticalOffsetY;
    let endX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY +
      cos(this.turretRotation) * turretExtension -
      sin(this.turretRotation) * barrelCenterOffsetY; //why roatation
    let endY =
      this.position.y +
      tankVerticalOffsetY +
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
    if (gameStart < frameCount) {
      if (keys[32] && bombDrop && this.bombsAllowed > 0) {
        bombs.push(new bombObj(this.position.x, this.position.y));
        bombDrop = false;
        this.bombsAllowed -= 1;
      }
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
      // Calculate intended direction based on key presses
      let intendedDirection = 0; // No movement by default
      if (keys[87] && this.moveForward) {
        // W key for forward
        intendedDirection = 1;
      } else if (keys[83] && this.moveBackward) {
        // S key for backward
        intendedDirection = -1;
      }

      // Apply intended movement to velocity
      if (intendedDirection !== 0) {
        this.velocity.x +=
          cos(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the X component of velocity
        this.velocity.y +=
          sin(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the Y component of velocityd
        this.moving = 1;
      } else {
        // No key is pressed, but don't set velocity to 0 immediately due to friction
        this.moving = 0;
      }

      // Apply friction to the velocity
      this.velocity.mult(0.7); // Apply friction to slow down the tank

      this.checkCollisionWalls();

      // //console.log("after",this.moving)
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
  }
  //rocket shooting
  checkFire() {
    if (shoot && currFrameCount < frameCount - 10 && this.bulletsFired < 5) {
      shells.push(
        new shellObj(
          this.barrelEndPosition.x,
          this.barrelEndPosition.y,
          this.turretRotation,
          this
        )
      );
      currFrameCount = frameCount;
      shoot = false;
      this.bulletsFired += 1;
    }
  }
  checkCollision() {
    const thisCorners = this.getCornerPoints();
    this.foundCollision = false;
    //collision with player

    //collsion with other tanks
    for (const enemyTank of enemyTanks) {
      if (
        dist(
          enemyTank.position.x,
          enemyTank.position.y,
          this.position.x,
          this.position.y
        ) <
        30 + 30 + 10 //width +width +gap
      ) {
        checkCollisionWithTank(this, enemyTank);

        //this.velocity *= 0.2;
      }
    }
    if (!this.foundCollision) {
      this.moveForward = true;
      this.moveRight = true;
      this.moveBackward = true;
      this.moveLeft = true;
    }
  }
  checkCollisionWalls() {
    // console.log(object)
    //checkCollisionWithTank(this, object);
    let collision = checkCollisionWithObject(this, walls);
    if (collision.found) {
      ////console.log("found")
      ////console.log("before",this.moving)
      this.moving = 0;
      ////console.log(collision.normal.copy())
      //this.foundCollision = true;
      ////console.log(this.velocity.copy())
      let normal = collision.normal.copy(); // Collision normal vector
      // //console.log(normal.copy())
      let overlapCorrection = collision.normal.copy();
      // Calculate the "sliding" velocity component along the wall
      let dot = this.velocity.dot(normal);
      ////console.log(dot)
      let slideVelocity = this.velocity.copy().sub(normal.mult(dot));
      ////console.log(slideVelocity.copy())
      // Calculate a slight bounce back by reflecting the velocity and scaling it down
      let bounceBackVelocity = normal.mult(-2 * dot).mult(0.1);
      ////console.log(bounceBackVelocity.copy())
      // Apply the sliding effect with a slight bounce back
      this.velocity.set(slideVelocity.add(bounceBackVelocity));
      ////console.log(this.velocity.copy())
      if (keys[65] || keys[68]) {
        this.position.sub(overlapCorrection);
      }
      // Adjust the position so the tank is not overlapping the wall
      this.position.add(this.velocity);
      this.velocity.set(0, 0);
    }
  }
}

function drawTankTurret(thisTank) {
  push();
  translate(thisTank.position.x, thisTank.position.y);
  rotate(thisTank.rotation);
  slideForward(-3.5, thisTank.rotation, thisTank.angle);
  //turret
  push();

  translate(-6, -7.5 + map(thisTank.angle, 0, PI, 0, 15));
  rotate(thisTank.turretRotation - thisTank.rotation);
  noStroke();

  //Shadow of turret
  push();
  translate(0, map(thisTank.turretAngle, 0, PI, 0, -15));
  slideForward(7.5, thisTank.turretRotation, thisTank.turretAngle);
  fill(0, 0, 0, 100);
  rect(-7.5, -2.5, 15, 20);
  rect(-12.5, 2.5, 25, 10);
  rect(-12.5, 5, 52, 5);
  pop();

  //middle of turret/gun
  push();
  translate(0, map(thisTank.turretAngle, 0, PI, 0, -5));
  slideForward(2.5, thisTank.turretRotation, thisTank.turretAngle);
  fill(thisTank.colorSecond);
  rect(-7.5, -7.5, 15, 20);
  rect(-12.5, -2.5, 25, 10);
  rect(-12.5, 0, 52, 5); //turret
  pop();

  //top of turret
  fill(thisTank.colorMain);
  rect(-5, -7.5, 10, 15);
  rect(-10, -2.5, 20, 5);
  //fill(255);
  //ellipse(0, 0, 2, 2); //DEBUG CENTER OF TURRET
  pop();

  pop();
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

class TargetObj {
  constructor(tankBarrelEndPosition) {
    this.position = tankBarrelEndPosition.copy(); // Copy the position to avoid reference issues
    this.targetPosition = createVector(mouseX, mouseY);
    this.dots = []; // Array to store the position of dots
    this.calculateDots();
  }

  calculateDots() {
    let distance = p5.Vector.dist(this.position, this.targetPosition);
    let steps = 10; // Fixed number of dots
    let gap = distance / (steps - 1); // Distance between dots
    let direction = p5.Vector.sub(
      this.targetPosition,
      this.position
    ).normalize();

    this.dots = [];
    for (let i = 0; i < steps; i++) {
      // Calculate the position of each dot
      let dotPosition = p5.Vector.add(
        this.position,
        direction.copy().mult(i * gap)
      );
      this.dots.push(dotPosition);
    }
  }

  // Method to update the target position
  update() {
    this.targetPosition.set(mouseX, mouseY);
    this.position.set(tank.barrelEndPosition.copy());
    this.calculateDots();
  }

  // Method to draw the target line
  display() {
    stroke(100, 100, 100); // White color for the target line
    strokeWeight(7); // Set the thickness of the line
    //console.log(this.dots)
    // Loop through the dots array to draw each segment
    for (let i = 0; i < this.dots.length; i++) {
      point(this.dots[i].x, this.dots[i].y);
      if (i === this.dots.length - 1) {
        // Draw the target cross at the end
        this.drawCross();
      }
    }
  }

  // Helper function to draw the target cross with a central dot and four small corner triangles
  drawCross() {
    fill(100, 100, 100);
    strokeWeight(2);
    const dotSize = 5; // Size of the central dot
    const triangleSize = 6; // Size of the triangles
    const gap = 8; // Gap between the central dot and the triangles

    // Draw the central dot
    ellipse(this.targetPosition.x, this.targetPosition.y, dotSize, dotSize);

    // Calculate offset for placing the triangles with a gap from the central dot
    const offset = dotSize / 2 + gap;

    // Draw the four triangles
    // Top triangle
    triangle(
      this.targetPosition.x,
      this.targetPosition.y - offset,
      this.targetPosition.x - triangleSize / 2,
      this.targetPosition.y - offset - triangleSize / 2,
      this.targetPosition.x + triangleSize / 2,
      this.targetPosition.y - offset - triangleSize / 2
    );

    // Right triangle
    triangle(
      this.targetPosition.x + offset,
      this.targetPosition.y,
      this.targetPosition.x + offset + triangleSize / 2,
      this.targetPosition.y - triangleSize / 2,
      this.targetPosition.x + offset + triangleSize / 2,
      this.targetPosition.y + triangleSize / 2
    );

    // Bottom triangle
    triangle(
      this.targetPosition.x,
      this.targetPosition.y + offset,
      this.targetPosition.x - triangleSize / 2,
      this.targetPosition.y + offset + triangleSize / 2,
      this.targetPosition.x + triangleSize / 2,
      this.targetPosition.y + offset + triangleSize / 2
    );

    // Left triangle
    triangle(
      this.targetPosition.x - offset,
      this.targetPosition.y,
      this.targetPosition.x - offset - triangleSize / 2,
      this.targetPosition.y - triangleSize / 2,
      this.targetPosition.x - offset - triangleSize / 2,
      this.targetPosition.y + triangleSize / 2
    );
  }
}

//shoot by rocket
class shellObj {
  constructor(x, y, turretRotation, tank) {
    this.speed = 2.5; //5 pixels a frame
    this.position = new p5.Vector(x, y);
    this.velocity = p5.Vector.fromAngle(turretRotation);
    this.velocity.mult(this.speed);
    this.angle = turretRotation;
    this.size = 5;
    this.fire = 1;
    this.currFrame = frameCount;
    this.currentFrame = frameCount;
    this.ricochet = 0;
    this.particles = []; //its  exhuast
    this.tank = tank;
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
    if (rockets) {
      fill(255);
    }
    rect(-this.size / 2, -this.size / 2, this.size, this.size);
    rect(-1, -1.25, this.size, this.size / 2);
    fill(255);
    pop();
  }
  move() {
    this.position.add(this.velocity);
    if (rockets) {
      this.position.add(this.velocity) * 0.5;
    }
  }
  checkCollision() {
    const thisCorners = this.getCornerPoints();
    if (
      this.position.y < 0 - this.size ||
      this.position.y > height + this.size ||
      this.position.x < 0 - this.size ||
      this.position.x > width + this.size
    ) {
      //shells.splice(shells.indexOf(this), 1);
      this.fire = 0;
      this.tank.bulletsFired -= 1;
      return;
    }
    // Function to check for collision with enemy tanks
    for (let i = 0; i < enemyTanks.length; i++) {
      if (frameCount - this.currentFrame > 5) {
        // Check if at least 5 frames have passed
        if (this.hits(enemyTanks[i], thisCorners).length > 0) {
          console.log("HIT TANK");
          if (this.fire === 1) {
            explosions.push(
              new explosionObj(
                enemyTanks[i].position.x,
                enemyTanks[i].position.y
              )
            );
          }
          enemyTanks.splice(i, 1);
          this.fire = 0;
          this.tank.bulletsFired -= 1;
          return;
        }
      }
    }
    // Check for self-hit, only if 5 frames have passed since the shell was created
    if (frameCount - this.currentFrame > 5) {
      if (this.hits(tank, thisCorners).length > 0) {
        console.log("HIT OWN TANK");
        if (this.fire === 1) {
          explosions.push(new explosionObj(tank.position.x, tank.position.y));
        }
        this.fire = 0;
        this.tank.bulletsFired -= 1;
        levelOver = -1;
        return;
      }
    }

    // Function to check for collision with the tank
    //either use walls or tiles i am not sure rn not fully tested!!!
    for (let i = 0; i < walls.length; i++) {
      // if (
      //     dist(
      //        tilemap[i].collX + tilemap[i].collDeltaX / 2,
      //       tilemap[i].collY + tilemap[i].collDeltaY / 2,
      //       this.position.x,
      //       this.position.y
      //     ) <
      //     5 + 20 + 5 //width of bullet width of tile width + gap
      //   ) {
      var edges = this.hits(walls[i], thisCorners);
      if (edges.length > 0) {
        if (this.ricochet >= 1) {
          this.createExplosion();
          this.fire = 0;
          this.tank.bulletsFired -= 1;
          return;
        } else {
          const intersectingEdges = new Set();

          // Store intersecting edge pairs as sorted, concatenated strings in a Set
          for (const index of edges) {
            const sortedEdge = index.slice().sort(); // Sort the edge pair
            intersectingEdges.add(sortedEdge.join()); // Store edge as a string for comparison
          }

          // Check if edge 0,3 or 3,0 is present HITS SIDE
          if (
            intersectingEdges.has([0, 3].sort().join()) ||
            intersectingEdges.has([1, 2].sort().join())
          ) {
            this.velocity.x *= -1;
            // Reflect the angle for a side hit
            this.angle = this.velocity.heading();
            this.ricochet += 1;
          }

          // Check if edge 0,1 or 2,3 is present hits TOP or BOTTOM
          if (
            intersectingEdges.has([0, 1].sort().join()) ||
            intersectingEdges.has([2, 3].sort().join())
          ) {
            this.velocity.y *= -1;
            // Reflect the angle for a top/bottom hit
            this.angle = this.velocity.heading();
            this.ricochet += 1;
          }
          // }
        }
      }
    }
  }
  hits(tank, thisCorners) {
    const otherTankBoxs = tank.getCornerPoints();
    const intersectingEdges = [];
    // var thisBox = thisCorners;

    for (const thisBox of thisCorners) {
      //for now only look at bottom box this is because the whole 3d illsion stuff should be able to go behind the top like if it was behind the tank kinda like the drawing the box illsiuon
      for (let j = 0; j < thisBox.length; j++) {
        const thisCorner = thisBox[j];
        const nextThisCorner = thisBox[(j + 1) % thisBox.length];

        for (const otherBox of otherTankBoxs) {
          //for now only look at collision with bottom box
          for (let index = 0; index < otherBox.length; index++) {
            const corner = otherBox[index];
            const nextCorner = otherBox[(index + 1) % otherBox.length];
            if (lineIntersect(thisCorner, nextThisCorner, corner, nextCorner)) {
              intersectingEdges.push([index, (index + 1) % otherBox.length]);
              ////console.log("count me")
            }
          }
        }
      }
    }
    return intersectingEdges;
  }

  // Function to calculate the shell's corner points after rotation, including the tip
  getCornerPoints() {
    const cosA = cos(this.angle);
    const sinA = sin(this.angle);

    // Calculate the half-width and half-height offsets for the main body
    const bodyHalfWidth = this.size / 2;
    const bodyHalfHeight = this.size / 2; // For a square bullet, width and height are the same

    // Calculate the corners of the shell's main body
    const bodyCorners = [
      createVector(
        this.position.x + cosA * bodyHalfWidth - sinA * bodyHalfHeight,
        this.position.y + sinA * bodyHalfWidth + cosA * bodyHalfHeight
      ),
      createVector(
        this.position.x - cosA * bodyHalfWidth - sinA * bodyHalfHeight,
        this.position.y - sinA * bodyHalfWidth + cosA * bodyHalfHeight
      ),
      createVector(
        this.position.x - cosA * bodyHalfWidth + sinA * bodyHalfHeight,
        this.position.y - sinA * bodyHalfWidth - cosA * bodyHalfHeight
      ),
      createVector(
        this.position.x + cosA * bodyHalfWidth + sinA * bodyHalfHeight,
        this.position.y + sinA * bodyHalfWidth - cosA * bodyHalfHeight
      ),
    ];
    const tipCorners = [
      createVector(
        this.position.x + cosA * -1 - sinA * -1.25,
        this.position.y + sinA * -1 + cosA * -1.25
      ),
      createVector(
        this.position.x + cosA * (-1 + this.size) - sinA * -1.25,
        this.position.y + sinA * (-1 + this.size) + cosA * -1.25
      ),
      createVector(
        this.position.x +
          cosA * (-1 + this.size) -
          sinA * (-1.25 + this.size / 2),
        this.position.y +
          sinA * (-1 + this.size) +
          cosA * (-1.25 + this.size / 2)
      ),
      createVector(
        this.position.x + cosA * -1 - sinA * (-1.25 + this.size / 2),
        this.position.y + sinA * -1 + cosA * (-1.25 + this.size / 2)
      ),
    ];

    const corners = [bodyCorners, tipCorners];
    //printCorners(corners);
    // Return the corners array containing both the body and tip corners
    return corners;
  }

  createExplosion() {
    // Add particles to simulate an explosion
    const explosionParticleCount = 50; // Number of particles in the explosion
    for (let i = 0; i < explosionParticleCount; i++) {
      const angle = random(TWO_PI); // Random angle for each particle
      const speed = random(1, 3); // Random speed for each particle
      const velocity = p5.Vector.fromAngle(angle).mult(speed);
      this.particles.push(
        new particleObj(
          this.position.x,
          this.position.y,
          random(-0.1, -0.3),
          40,
          random(PI * 2)
        )
      );
    }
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
        if (rockets) {
          for (let j = 0; j < 1; j++) {
            this.particles.push(
              new particleObj(
                random(this.back.x - 2, this.back.x + 2),
                random(this.back.y - 2, this.back.y + 2),
                random(-0.1, -0.5),
                40,
                this.angle,
                true
              )
            );
          }
        } else {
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
      }
      this.currFrame = frameCount;
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      ////console.log(this.particles)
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
  constructor(x, y, speed, time, angle, flame = false) {
    this.position = new p5.Vector(x, y);
    this.velocity = p5.Vector.fromAngle(angle);
    this.velocity.mult(speed);
    this.size = random(4, 5); //size
    if (flame) {
      this.size *= 2;
    }
    // this.position.y -= 13 - this.size;
    this.c1 = monteCarlo();
    this.timeLeft = time;
    this.originalTime = time; //store this for maps
    this.angle = angle;
    this.flame = flame;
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

    if (this.flame) {
      fill(
        this.c1,
        this.c1 - 100,
        0,
        map(this.timeLeft, 0, this.originalTime, 0, 150)
      );
    } else {
      fill(
        this.c1 - 100,
        this.c1 - 100,
        this.c1 - 100,
        map(this.timeLeft, 0, this.originalTime, 0, 150)
      );
    }

    ellipse(0, 0, this.size, this.size * 2);
    pop();
  }
} // particleObj

//particles for explosions different from the other particles used
class explosionParticleObj {
  constructor(x, y) {
    this.position = new p5.Vector(x + random(-15, 15), y + random(-15, 15));
    this.velocity = new p5.Vector(random(0, TWO_PI), random(-0.3, 0.3));
    this.size = random(5, 20);
    this.c1 = random(155, 255);
    this.c2 = random(0, 255);
  }

  move() {
    const v = new p5.Vector(
      this.velocity.y * cos(this.velocity.x),
      this.velocity.y * sin(this.velocity.x)
    );
    this.position.add(v);
  }

  draw(t) {
    noStroke();
    fill(this.c1, this.c2, 0, t); //draw based on time left for opcaity

    ellipse(this.position.x, this.position.y, this.size, this.size);
  }
} // explosionParticleObj

//explosion object
class explosionObj {
  constructor(x, y) {
    this.particles = [];
    for (let i = 0; i < 180; i++) {
      this.particles.push(new explosionParticleObj(x, y));
    }
    this.timeLeft = 170;
  }

  draw() {
    for (let i = 0; i < this.particles.length; i++) {
      this.particles[i].draw(this.timeLeft);
      this.particles[i].move();
    }
    this.timeLeft--; //decrease its living time
  }
} // explosionObj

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
    this.velocity = new p5.Vector(0, 0);
    this.turret = new p5.Vector(0, 0);
    this.barrelEndPosition = new p5.Vector(0, 0);
    this.rotation = radians(0);
    this.turretRotation = 0; //radians(90);
    this.turretAngle = 0; //radians(90);
    this.angle = 0;
    this.speed = 2;
    this.foundCollision = false;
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

    fill(0, 255, 0);
    ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }

  calculateTurretEndPosition() {
    let turretCenterOffsetX = -6;
    let turretCenterOffsetY = -7.5 + map(this.angle, 0, PI, 0, 15);
    let barrelCenterOffsetY = 2.5 + map(this.turretAngle, 0, PI, 0, -5);
    let turretExtension = 39.5;
    let turretVerticalOffsetY = 0;
    let tankVerticalOffsetY = 0;

    if (this.turretAngle > HALF_PI) {
      var adjustment = this.turretAngle - HALF_PI;
      turretVerticalOffsetY = map(HALF_PI - adjustment, 0, HALF_PI, 0, 2.5);
    } else {
      turretVerticalOffsetY = map(this.turretAngle, 0, HALF_PI, 0, 2.5);
    }

    if (this.angle > HALF_PI) {
      var adjustment1 = this.angle - HALF_PI;
      tankVerticalOffsetY = map(HALF_PI - adjustment1, 0, HALF_PI, 0, -3.5);
    } else {
      tankVerticalOffsetY = map(this.angle, 0, HALF_PI, 0, -3.5);
    }
    // //console.log("this.angle", degrees(this.angle))
    // //console.log("tankVerticalOffsetY", tankVerticalOffsetY)
    //turretCenterOffsetY = turretCenterOffsetY + tankVerticalOffsetY;
    let endX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY +
      cos(this.turretRotation) * turretExtension -
      sin(this.turretRotation) * barrelCenterOffsetY; //why roatation
    let endY =
      this.position.y +
      tankVerticalOffsetY +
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
      // Calculate intended direction based on key presses
      let intendedDirection = 0; // No movement by default
      if (keys[38] && this.moveForward) {
        // W key for forward
        intendedDirection = 1;
      } else if (keys[40] && this.moveBackward) {
        // S key for backward
        intendedDirection = -1;
      }

      // Apply intended movement to velocity
      if (intendedDirection !== 0) {
        this.velocity.x +=
          cos(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the X component of velocity
        this.velocity.y +=
          sin(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the Y component of velocityd
        this.moving = 1;
      } else {
        // No key is pressed, but don't set velocity to 0 immediately due to friction
        this.moving = 0;
      }

      // Apply friction to the velocity
      this.velocity.mult(0.7); // Apply friction to slow down the tank

      this.checkCollisionWalls();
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

    // Update velocity and position
    this.position.add(this.velocity);
  }
  //shell shooting
  checkFire() {
    let distance = dist(
      tank.position.x,
      tank.position.y,
      this.position.x,
      this.position.y
    );
    if (distance <= 250) {
      //follow the tank
      this.turret.set(
        tank.position.x - this.position.x,
        tank.position.y - this.position.y
      );
      this.turretRotation = this.turret.heading();
      this.turretAngle = abs(this.turretRotation); // angle needed for 3d parts
      const { endX, endY } = this.calculateTurretEndPosition();
      this.barrelEndPosition.set(endX, endY);
      //check if tile are in the way
      var cornerTrajectory = [
        [
          createVector(tank.position.x, tank.position.y),
          createVector(this.barrelEndPosition.x, this.barrelEndPosition.y),
        ],
      ];
      var edges = [];
      for (var tile of tilemap) {
        //only look at tiles that would be in shooting range 200
        if (
          dist(
            tile.position.x,
            tile.position.y,
            this.position.x,
            this.position.y
          ) <= 200
        ) {
          var edge = hits(tile, cornerTrajectory, 0);
          if (edge.length > 0) {
            edges.push(edge);
          }
        }
      }
      //if no tiles in the way then edges will be 0
      //if tank is within 200
      //if every 1 second (60 frames)
      //less than 5 bullets fired
      if (
        distance <= 200 &&
        edges.length === 0 &&
        this.currentFrame < frameCount - 60 &&
        this.bulletsFired < 5
      ) {
        this.currentFrame = frameCount;
        this.bulletsFired += 1;
        shells.push(
          new shellObj(
            this.barrelEndPosition.x,
            this.barrelEndPosition.y,
            this.turretRotation,
            this
          )
        );
      }
    }
  }

  checkCollision() {
    const thisCorners = this.getCornerPoints();
    this.foundCollision = false;
    //collision with player
    if (
      dist(tank.position.x, tank.position.y, this.position.x, this.position.y) <
      30 + 30 + 10
    ) {
      checkCollisionWithTank(this, tank);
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
        }
      }
    }
    if (!this.foundCollision) {
      this.moveForward = true;
      this.moveRight = true;
      this.moveBackward = true;
      this.moveLeft = true;
    }
  }
  checkCollisionWalls() {
    // console.log(object)
    //checkCollisionWithTank(this, object);
    let collision = checkCollisionWithObject(this, walls);
    if (collision.found) {
      ////console.log("found")
      ////console.log("before",this.moving)
      this.moving = 0;
      ////console.log(collision.normal.copy())
      //this.foundCollision = true;
      ////console.log(this.velocity.copy())
      let normal = collision.normal.copy(); // Collision normal vector
      // //console.log(normal.copy())
      let overlapCorrection = collision.normal.copy();
      // Calculate the "sliding" velocity component along the wall
      let dot = this.velocity.dot(normal);
      ////console.log(dot)
      let slideVelocity = this.velocity.copy().sub(normal.mult(dot));
      ////console.log(slideVelocity.copy())
      // Calculate a slight bounce back by reflecting the velocity and scaling it down
      let bounceBackVelocity = normal.mult(-2 * dot).mult(0.1);
      ////console.log(bounceBackVelocity.copy())
      // Apply the sliding effect with a slight bounce back
      this.velocity.set(slideVelocity.add(bounceBackVelocity));
      ////console.log(this.velocity.copy())
      if (keys[39] || keys[37]) {
        this.position.sub(overlapCorrection);
      }
      // Adjust the position so the tank is not overlapping the wall
      this.position.add(this.velocity);
      this.velocity.set(0, 0);
    }
  }
}

function checkCollisionWithObject(thisTank, objects) {
  var edgesJoined = [];
  var thisCorners = thisTank.getCornerPoints();
  for (let i = 0; i < objects.length; i++) {
    let edge = hits(objects[i], thisCorners, 0);
    if (edge.length > 0) {
      edgesJoined.push(edge);
    }
    //edges in violation of bounding box
  }
  let normal = createVector(0, 0);
  let found = false;
  if (edgesJoined.length > 0) {
    const intersectingEdges = new Set();

    // Store intersecting edge pairs as sorted, concatenated strings in a Set
    for (const edges of edgesJoined) {
      for (const index of edges) {
        const sortedEdge = index.slice().sort(); // Sort the edge pair
        intersectingEdges.add(sortedEdge.join()); // Store edge as a string forw comparison
      }
    }
    // Check if edge 2,3 or 3,2 is present

    // Check if edge 0,1 or 1,0 is present

    // Check if edge 0,3 or 3,0 is present
    if (intersectingEdges.has([0, 3].sort().join())) {
      //console.log("forward")

      found = true;
      normal.set(1, 0);
    }
    // Check if edge 1,2 or 2,1 is present
    else if (intersectingEdges.has([1, 2].sort().join())) {
      //console.log("backwards")

      found = true;
      normal.set(-1, 0);
    } else if (intersectingEdges.has([2, 3].sort().join())) {
      //console.log("left")

      found = true;
      normal.set(0, -1);
    } else if (intersectingEdges.has([0, 1].sort().join())) {
      //console.log("right")

      found = true;
      normal.set(0, 1);
    }

    if (
      intersectingEdges.has([0, 3].sort().join()) &&
      intersectingEdges.has([2, 3].sort().join())
    ) {
      //console.log("here left")

      found = true;
      normal.set(1, -1);
    } else if (
      intersectingEdges.has([0, 1].sort().join()) &&
      intersectingEdges.has([1, 2].sort().join())
    ) {
      //   console.log("here something")

      found = true;
      normal.set(-1, 1);
    }

    // Check if both (0,1 and 0,3) or (1,2 and 2,3) are present to restrict right turns
    else if (
      intersectingEdges.has([0, 1].sort().join()) &&
      intersectingEdges.has([0, 3].sort().join())
    ) {
      // console.log("here right ")
      found = true;
      normal.set(1, 1);
    }

    if (
      intersectingEdges.has([1, 2].sort().join()) &&
      intersectingEdges.has([2, 3].sort().join())
    ) {
      //     console.log("here 2")

      found = true;
      normal.set(-1, -1);
    }

    //New
    // Check if both (0,1 and 1,2) or (0,3 and 2,3) are present to restrict left turns
  }

  return { found: found, normal: normal };
}

function checkCollisionWithTank(thisTank, enemyTank) {
  const thisCorners = thisTank.getCornerPoints();
  const edges = hits(enemyTank, thisCorners, 1); //edges in violation of bounding box

  if (edges.length > 0) {
    const intersectingEdges = new Set();

    // Store intersecting edge pairs as sorted, concatenated strings in a Set
    for (const index of edges) {
      const sortedEdge = index.slice().sort(); // Sort the edge pair
      intersectingEdges.add(sortedEdge.join()); // Store edge as a string for comparison
    }

    // Check if edge 0,3 or 3,0 is present
    if (intersectingEdges.has([0, 3].sort().join())) {
      ////console.log("forward")
      thisTank.moveForward = false;
      thisTank.moveBackward = true;
      thisTank.foundCollision = true;
    }
    // Check if edge 1,2 or 2,1 is present
    else if (intersectingEdges.has([1, 2].sort().join())) {
      ////console.log("backwards")
      thisTank.moveBackward = false;
      thisTank.moveForward = true;
      thisTank.foundCollision = true;
    }

    if (
      (intersectingEdges.has([0, 1].sort().join()) &&
        intersectingEdges.has([1, 2].sort().join())) ||
      (intersectingEdges.has([0, 3].sort().join()) &&
        intersectingEdges.has([2, 3].sort().join()))
    ) {
      // //console.log("left")
      thisTank.moveLeft = false;
      thisTank.foundCollision = true;
    }

    // Check if both (0,1 and 0,3) or (1,2 and 2,3) are present to restrict right turns
    else if (
      (intersectingEdges.has([0, 1].sort().join()) &&
        intersectingEdges.has([0, 3].sort().join())) ||
      (intersectingEdges.has([1, 2].sort().join()) &&
        intersectingEdges.has([2, 3].sort().join()))
    ) {
      ////console.log("right")
      thisTank.moveRight = false;
      thisTank.foundCollision = true;
    }
    // Check if edge 0,1 or 1,0 is present
    else if (intersectingEdges.has([0, 1].sort().join())) {
      ////console.log("right")
      thisTank.moveRight = false; //as of now do not restirct turning
      thisTank.foundCollision = true;
    }
    // Check if edge 2,3 or 3,2 is present
    else if (intersectingEdges.has([2, 3].sort().join())) {
      ////console.log("left")
      thisTank.moveLeft = false;
      thisTank.foundCollision = true;
    }
    // Check if both (0,1 and 1,2) or (0,3 and 2,3) are present to restrict left turns
  } else if (thisTank.foundCollision === false) {
    ////console.log("all true")
    thisTank.moveForward = true;
    thisTank.moveRight = true;
    thisTank.moveBackward = true;
    thisTank.moveLeft = true;
  }
}

function hits(tank, thisCorners, t) {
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
        if (t === 1) {
          intersectingEdges.push([j, (j + 1) % thisBox.length]);
        } else {
          intersectingEdges.push([index, (index + 1) % otherBox.length]);
        }
        //

        ////console.log("count me")
        // //console.log(intersectingEdges)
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

// displaying detection boxes
function printCorners(corners) {
  strokeWeight(1);
  stroke(255);
  fill(255, 255, 255);

  // Draw ellipses and lines for each set of corners
  for (let i = 0; i < corners.length; i++) {
    // Loop through each set of corners
    for (let j = 0; j < corners[i].length; j++) {
      // Loop through each corner in the set
      // Draw an ellipse for each corner point
      ellipse(corners[i][j].x, corners[i][j].y, 1, 1);

      // Calculate the index of the next corner in the set for drawing lines
      const nextIndex = (j + 1) % corners[i].length;

      // Draw a line between the current corner and the next
      line(
        corners[i][j].x,
        corners[i][j].y,
        corners[i][nextIndex].x,
        corners[i][nextIndex].y
      );
    }
  }
}

var bombObj = function (x, y) {
  this.x = x;
  this.y = y;
  this.explodeTime = frameCount + 360;
  this.interval = 60;
  this.intervalCount = 0;
};

bombObj.prototype.display = function () {
  let framesLeft = this.explodeTime - frameCount;
  if (framesLeft > 280) {
  } else if (framesLeft < 280 && framesLeft > 150) {
    this.interval = 30;
  } else if (framesLeft < 150 && framesLeft > 50) {
    this.interval = 10;
  } else {
    this.interval = 5;
  }
  if (this.intervalCount < this.interval / 2) {
    image(assets[17], this.x, this.y, 25, 20);
  } else {
    image(assets[18], this.x, this.y, 25, 20);
  }
  if (this.intervalCount > this.interval) {
    this.intervalCount = 0;
  }
  this.intervalCount++;

  if (framesLeft <= 0) {
    this.explode(); // Call the explode method
  }
};

bombObj.prototype.explode = function () {
  //console.log("BOOM! The bomb has exploded at:", this.x, this.y);
  explosions.push(new explosionObj(this.x, this.y));
  // Calculate the explosion radius
  const explosionRadius = 150;

  // Check distance of each tile in tilemap and remove if within explosion radius
  for (let i = tilemap.length - 1; i >= 0; i--) {
    const tile = tilemap[i];
    if (tile.t === 1) {
      const distance = dist(tile.x, tile.y, this.x, this.y);
      if (distance <= explosionRadius) {
        tilemapChanged = true; //VERY IMPORTANT FOR WALLS
        tilemap.splice(i, 1); // Remove the tile from the tilemap
      }
    }
  }

  // Check if the tank is within the explosion radius
  if (
    tank &&
    dist(tank.position.x, tank.position.y, this.x, this.y) <= explosionRadius
  ) {
    explosions.push(new explosionObj(tank.position.x, tank.position.y));
    levelOver = -1;
  }

  // Check and remove any enemy tanks within the explosion radius
  for (let i = enemyTanks.length - 1; i >= 0; i--) {
    const enemy = enemyTanks[i];
    if (
      dist(enemy.position.x, enemy.position.y, this.x, this.y) <=
      explosionRadius
    ) {
      explosions.push(
        new explosionObj(enemyTanks[i].position.x, enemyTanks[i].position.y)
      );
      enemyTanks.splice(i, 1); // Remove the enemy tank from the array
    }
  }

  bombs.splice(bombs.indexOf(this), 1);
};
