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
var sounds = [];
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
var numberOfLevels = 11;
var walls = [];
var tracks = [];
var levelTransition = false;
var levelTimer = 0;
var gameOver = false;
var levelScreen = false;
var powerUps = [];
var shieldTime = 600;
var gattlingTime = 600;
var music = false;
var tilemapWidth = 20;
var tilemapHeight = 19;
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
  assets.push(loadImage("levelScreen.png")); //20
  assets.push(loadImage("health.png")); //21
  assets.push(loadImage("sheild.png")); //22
  assets.push(loadImage("ammoBox.png")); //23
  sounds.push(loadSound('shot.wav'));
  sounds.push(loadSound('bomb.wav'));
    sounds.push(loadSound('bounce.wav'));
     sounds.push(loadSound('poof.wav'));
sounds.push(loadSound('place.wav'));
sounds.push(loadSound('explosion.wav'));
sounds.push(loadSound('levelup.wav'));
sounds.push(loadSound('music.m4a'));
  sounds.push(loadSound('powerup.wav'));
  sounds.push(loadSound('tank_move_0.ogg'));
  sounds.push(loadSound('tank_move_1.ogg'));
  sounds.push(loadSound('tank_move_2.ogg'));
  sounds.push(loadSound('tank_move_3.ogg'));
  sounds.push(loadSound('tank_move_double_0.ogg'));
  sounds.push(loadSound('tank_move_double_1.ogg'));
  sounds.push(loadSound('tank_move_double_2.ogg'));
  sounds.push(loadSound('tank_move_double_3.ogg'));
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
  " w  p      b   r w",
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
  " w             r w",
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
  " w g w       w  gw",
  " w  ww       ww  w",
  " w               w c",
  " w               w",
  " w               w",
  " w               w",
  " w               w",
  " w     t     t   w",
  " w               w",
  " w               w",
  " w               w",
  "cwbbbbbbbbbbbbbbbw",
  " w               w",
  " w               w",
  " w   p           w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap4 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w               w",
  " w               w",
  " w        h      w",
  " w               w c",
  " w    w    w     w",
  " w    w    w  u  w",
  " w         w     w",
  " w         b     w",
  " w  p      b     w",
  " w         w     w",
  " w    w    w  u  w",
  " w    w    w     w",
  "cw               w",
  " w               w",
  " w               w",
  " w               w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap5 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w      b        w",
  " w      b        w",
  " w      b        w",
  " w               w c",
  " w    w  r w     w",
  " w    w    w     w",
  " w  s b    w     w",
  " w    b    b     w",
  " w  p b    b   y w",
  " w    b    w     w",
  " w    w    w     w",
  " w    w    w     w",
  "cw      r        w",
  " w      b        w",
  " w      b        w",
  " w      b        w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap6 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w         b     w",
  " w         b   o w",
  " w  p      b     w",
  " wbbbb     b     w c",
  " w         b     w",
  " w         b     w",
  " w         b     w",
  " w    bbbbbbb    w",
  " w    b          w",
  " w    b          w",
  " w    b    bbbbbbw",
  " w    b          w",
  "cw    b          w",
  " w    bbbbbb     w",
  " w               w",
  " w               w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap7 = [
  "",
  " wwwwwwwwwwwwwwwww",
  " w         w     w",
  " w         b     w",
  " w  p   sh b  s  w",
  " wbbbbb    b     w c",
  " w         w  g  w",
  " w         w     w",
  " w        www    w",
  " w               w",
  " w    w h     t  w",
  " w u  w          w",
  " w    w       bbbw",
  " w h  w   g      w",
  "cw    w      s   w",
  " w    wbbbb      w",
  " w  y            w",
  " w             y w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap8 = [
  " wwwwwwwwwwwwwwwww",
  " w               w",
  " w               w",
  " w   n   h   n   w",
  " w               w",
  " w h wwwbbbwww h w",
  " w   w       w   w",
  " w t w       w t w",
  " w   w s p  sw   w",
  " w   w       w   w",
  " w   w h t  hw   w",
  " w   wwwbbbwww   w",
  " w               w",
  " w bbb       bbb w",
  " w        h      w",
  " w    h       n  w",
  " w    g          w",
  " w n  wwwwwwwww  w",
  " wwwwwwwwwwwwwwwww",
];
var tilemap9 = [
  " wwwwwwwwwwwwwwwwww",
  " w                w",
  " w                w",
  " w    h  s p h    w",
  " w   wwwbbbwww    w",
  " w                w",       
  " w                w",
  " w                w",
  " w   w       w    w",
  " w   w       w    w",
  " w  hw  ho  hw  h w",
  " w   wwwbbbwww    w",
  " w                w",
  " w                w",
  " w                w",
  " w  u         u   w",
  " w                w",
  " w    u   u   u   w",
  " wwwwwwwwwwwwwwwwww",
];
var tilemap10 = [
  "",
  " wwwwwwwwwwwwwwwwwww",
  " w      b          w",
  " w      b          w",
  " w  h   b          w",
  " w             o   w",
  " w    w  l   w     w",
  " w    w      w     w",
  " w  s b      w     w",
  " w    b      b     w",
  " w  p b  t   b   o w",
  " w    b      w     w",
  " w    w      w     w",
  " w  h w      w     w",
  "cw       l         w",
  " w      b          w",
  " w  h   b          w",
  " w      b      o   w",
  " wwwwwwwwwwwwwwwwwww",
];
var tilemap11 = [
  "",
  " wwwwwwwwwwwwwwwwwww",
  " w      b          w",
  " w      b          w",
  " w   h  b   s      w",
  " w             o   w",
  " w    w  l   w     w",
  " w    w  h   w     w",
  " w  s b      w     w",
  " w    b   l  b     w",
  " w  p b      b   j w",
  " w    b  h   w     w",
  " w t  w      w     w",
  " w    w      w     w",
  "cw  h    l         w",
  " w      b   s      w",
  " w      b          w",
  " w  h   b      o   w",
  " wwwwwwwwwwwwwwwwwww",
];



var tilemap12 = [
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
var tilemaps = [
  tilemap1,
  tilemap2,
  tilemap3,
  tilemap4,
  tilemap5,
  tilemap6,
  tilemap7,
  tilemap8,
  tilemap9,
  tilemap10,
  tilemap11
];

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
  //createCanvas(800, 600);
  let canvas = createCanvas(800, 600); // Set your desired size
  canvas.parent('sketch-holder');
  //resizeCanvas(windowWidth, windowHeight);
  angleMode(RADIANS);
  if(!music){
    music = true;
    sounds[7].setVolume(0.3);
  sounds[7].loop();

  }

  oneDegree = PI / 180;
  twoDegrees = PI / 90;
  angle179 = PI - oneDegree;
  angle45 = PI / 4;
  currFrameCount = frameCount;
  target = new TargetObj(createVector(0, 0));
  targetPos = new targetObj(0, 0);
  finalDest = new targetObj(0, 0);

  //tank persoanilitys
  //normal generic tank we have been working with
  redTank = {
    tankColor: color(202, 92, 87, 255), //tank color
    speed: 1, // tank speed this is the normal speed
    shellType: 1, // rocket type shell
    chaseDistance: 300, //distance to change from wander to chase
    dropBomb: false, // drops bombs?
    shellsAllowed: 5, //how many shells can it show
    shootTime: 60, //how often it shoot every 1 seconds
    viewRange: 200, //view range for how close has to be to shoot missles
  levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };

  //slow but always chasing
  greenTank = {
    tankColor: color(120, 119, 74, 255),
    speed: 0.5, //slow
    shellType: 1,
    chaseDistance: 10000, //can always see player tank
    dropBomb: false,
    shellsAllowed: 5,
    shootTime: 60,
    viewRange: 300,
    levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };

  //shoots bullets really fast and aot but has a low view range
  //takes 5 bullets to kill a tank can change that in tankLives
  purpleTank = {
    tankColor: color(96, 77, 98, 255),
    speed: 2,
    shellType: 2,
    chaseDistance: 10000,
    dropBomb: false,
    shellsAllowed: 10,
    shootTime: 10,
    viewRange: 150,
    levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };

  //fast with big view range but low chase range
  yellowTank = {
    tankColor: color(204, 183, 140, 255),
    speed: 1.5,
    shellType: 1,
    chaseDistance: 250,
    dropBomb: false,
    shellsAllowed: 5,
    shootTime: 60,
    viewRange: 10000,
    levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };
  
  //fast with big view range but low chase range
  sniperTank = {
    tankColor: color(80, 80, 80, 255),
    speed: 0,
    shellType: 1,
    chaseDistance: 250,
    dropBomb: false,
    shellsAllowed: 3,
    shootTime: 5,
    viewRange: 10000,
    levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };

  // invisable tank and drops bombs
  ghostTank = {
    tankColor: color(0,0,0, 0),
    speed: 1.2,
    shellType: 1,
    chaseDistance: 10000,
    dropBomb: false, //turn back to true
    shellsAllowed: 5,
    shootTime: 60,
    viewRange: 200,
    levelHealth: 100, // Tank health
    juggerNog: false,
    // other settings...
  };
  blueTank = {
  tankColor: color(50, 50, 255, 255), // Bright blue color
  speed: 1, // Normal speed
  shellType: 1, // Standard rocket type shell
  chaseDistance: 500, // Balanced chase distance
  dropBomb: false, // Does not drop bombs
  shellsAllowed: 5, // Standard shell capacity
  shootTime: 45, // Shoots a bit more frequently, every 0.75 seconds
  viewRange: 300, // Slightly extended view range
    levelHealth: 100, // Tank health
    juggerNog: false,
  // other settings...
};
    juggerNogTank = {
  tankColor: color(255, 100, 0, 255), // Bright blue color
  speed: 1, // Normal speed
  shellType: 1, // Standard rocket type shell
  chaseDistance: 500, // Balanced chase distance
  dropBomb: true, // Does not drop bombs
  shellsAllowed: 1, // Standard shell capacity
  shootTime: 120, // Shoots a bit more frequently, every 0.75 seconds
  viewRange: 300, // Slightly extended view range
    levelHealth: 2000, // Tank health
      juggerNog: true,
  // other settings...
};

  graph = new Array(tilemapHeight);
  for (var i = 0; i < tilemapHeight; i++) {
    graph[i] = new Array(tilemapWidth);
  }
  //frameRate(20);
}
var stopPrint = false;
function draw() {
  

 
  //stop = true;
    if(keys[13]){
    //levelOver = 1;
    stop = true;
  }
  if(keys[220]){
    //levelOver = 1;
tank.  levelHealth = Infinity;
  }
  if (!tileMapInit) {
    //regenerate tilemaps
    initializeTileMap();
  }
  if (tilemapChanged) {
    //if stuff explodes need to recalulate walls
    walls = findWalls(tilemap); // Regenerate walls
    tilemapChanged = false; // Reset the flag
  }
  if (levelOver === 0) {
    // run game
    if (!stop) {
      //debugging
      //background
      loadBackground();
      image(backgroundCanvas, 0, 0);

      for (let i = 0; i < tracks.length; i++) {
        tracks[i].draw();
      }

      //print bombs
      for (let i = 0; i < bombs.length; i++) {
        bombs[i].display();
      }

      //draw shells
      for (let i = 0; i < shells.length; i++) {

      }

      for (const powerUp of powerUps) {
        powerUp.draw();
      }

      //draw objects and tanks
      //for testing i can stop drawing whenever
      const allObjects = [tank, ...enemyTanks, ...tilemap, ...shells];

      // Sort all objects based on the y-value in ascending order
      allObjects.sort((a, b) => a.position.y - b.position.y);

      updateEnemyTanks();
      // Draw all objects in the sorted array
      for (const obj of allObjects) {
        if (obj instanceof TankObj) {
          obj.draw();
          obj.powerUps();
          obj.move();
          obj.checkFire();
          obj.checkCollision();
          drawTankTurret(obj);
        } else if (obj instanceof enemyTankObj) {

          obj.draw();
          obj.powerUps();
          obj.state[obj.currState].execute(obj);
          obj.move();
          obj.checkFire();
          obj.checkCollision();
          drawTankTurret(obj);
        } else if (obj instanceof tileObj) {
          obj.display();
        }
        else if (obj instanceof shellObj) {
          if (obj.fire === 1) {
            obj.draw();
            obj.move();
            obj.checkCollision();

          }
            obj.updateParticles();
            if (obj.kill === 1) {
              shells.splice(shells.indexOf(obj), 1);
            }
        }
      }
      //walls for debugging
      // walls[0].draw();
      for (let wall of walls) {
       // wall.draw(); //DEBUGGIN OF WALLS THEN TURN  ON
      }

      //draw explosions ontop of everyting
      drawExplosions();

      if (enemyTanks.length <= 0) {
        levelOver = 1;
      }

      target.update();
      target.display();

      image(assets[19], 0, 0, width, height);
      fill(235, 172, 0);
      stroke(0);
      textAlign(LEFT, CENTER);

      textSize(25);

      text(level, 355, 568);
      text(lives, 540, 568);
        // Display the values of tank.shieldFrame and frameCount
      noStroke();

      //             //debug to draw the tiles the ai tanks can see in the graph
      //                   for (let i = 0; i < tilemapHeight; i++) {
      //               for (let j = 0; j < tilemapWidth; j++) {
      //                 const x = j;
      //                 const y = i;

      //                 // Draw a rectangle for each block
      //                 stroke(0);
      //                 strokeWeight(1);
      //                 fill(100,100,100,100);
      //                 rect(j*40+20, i*28+40, 40, 28);
      //                 ellipse(j*40+20,i*28+40, 6)
      //                 // You can add additional drawing wor customization for each block here
      //               }
      //             }
      //for debugging can see what tile the player tank the ai's think it is in
      //  fill(255,0,0)
      //ellipse( targetPos.y *40+20+20, targetPos.x*28+40+14 , 10);
      //      fill(255,0,0)
      // ellipse( enemyTanks[0].turretCenter.x, enemyTanks[0].turretCenter.y , 10);
      //console.log(enemyTanks[0].currState)
    }
  }
  //HANDLE THIS
  else if (levelOver === -1 && !gameOver) {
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
    // textAlign(CENTER, CENTER);
    // text("You Won!", width / 2, height / 2);
    if (!levelTransition) {
      levelTransition = true;
      levelTimer = frameCount + 90;
    } else {
      if (frameCount > levelTimer && levelScreen && !gameOver) {
        levelTransition = false;

        levelScreen = false;
        resetLevel();
      } else if (frameCount > levelTimer) {
        levelScreen = true;
        levelTimer = frameCount + 200;
                    sounds[6].play();

        if (level < numberOfLevels) {
          level++;
        } else {
          gameOver = true;
        }
      }
      if (levelScreen && !gameOver) {
        image(assets[20], 0, 0, 800, 600);
        fill(235, 172, 0);
        stroke(0);
        textAlign(LEFT, CENTER);

        textSize(50);

        text(level, 355, 340);
        text(lives, 600, 335);
      }
    }
  }
  //game fully over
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
        resetGame();
      }
    }
  }
  //start screen
  if (!gameStart) {
    handleMenu();
  }
}

//reset just a level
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
  tilemapChanged = true;
  tilemap = [];
   powerUps = [];
 shieldTime = 600;
  clearTracks();
}
//reset game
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
  walls = [];
  tracks = [];
  levelTransition = false;
  levelTimer = 0;
  gameOver = false;
   powerUps = [];
 shieldTime = 600;
  setup();
}

function clearTracks() {
  tracks = [];
  tank.intializeTracks();
}

//draw explossions so they can happen after the game is paused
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

//starting menu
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

//map tilemap to objects
function initializeTileMap(num) {
  //timemap = tilemap num

  var tm = tilemaps[level - 1];
  for (var i = 0; i < tilemapHeight; i++) {
    for (var j = 0; j < tilemapWidth; j++) {
      console.log("i",i)
      console.log("j",j)
      switch (tm[i][j]) {
        case "w":
          tilemap.push(new tileObj(j * 40, i * 28, 0));
          graph[i][j] = -1;
          console.log("graph",-1)
          break;

        case "b":
          tilemap.push(new tileObj(j * 40, i * 28, 1));
          graph[i][j] = -1;
          console.log("graph",-1)
          break;
        case "c":
          tilemap.push(new tileObj(j * 40, i * 28, 2));
          graph[i][j] = 0;
          console.log("graph"," c")
          break;
        case "s":
          powerUps.push(new shieldPowerUpObj(j * 40, i * 28));
          graph[i][j] = 0;
          console.log("graph"," s")
          break;
        case "h":
          powerUps.push(new healthPowerUpObj(j * 40, i * 28));
          graph[i][j] = 0;
          console.log("graph"," h")
          break;
                  case "t":
          powerUps.push(new gattlingPowerUpObj(j * 40, i * 28));
          graph[i][j] = 0;
          console.log("graph"," t")
          break;
        case "p":
          tank = new TankObj(j * 40, i * 28);
          graph[i][j] = 0;
          console.log("graph"," p")
          break;
        case "r":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, redTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," r")
          break;
        case "g":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, greenTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," g")
          break;

        case "y":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, yellowTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," y")
          break;
          
                  case "n":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, sniperTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," n")
          break;

        case "o":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, ghostTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," o")
          break;

        case "u":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, purpleTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," u")
          break;
                  case "l":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, blueTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," l")
          break;
                            case "j":
          enemyTanks.push(new enemyTankObj(j * 40, i * 28, juggerNogTank)); // false and true means if it is controlled by the arrows or not for testing
          graph[i][j] = 0;
          console.log("graph"," j")
          break;
        case undefined:
          graph[i][j] = -3;
          console.log("graph", -3)
          break;

        default:
          graph[i][j] = 0;
          console.log("graph"," defualt")
          break;
      }
    }
  }
  tileMapInit = true;
  walls = findWalls(tilemap);
}

//tile map objects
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
    image(assets[14], this.x + 13, this.y, 45, 80);
  } else if (this.t == 1) {
    image(assets[15], this.x + 13, this.y, 45, 80);
  } else if (this.t == 2) {
    image(assets[16], this.x - 15, this.y, 80, 80);
  }
  //debugging
  //Draw collision box
  //fill(255,0,0,100);
  //rect(this.collX,this.collY,this.collDeltaX,this.collDeltaY);
  //draw center of collision box
  // fill(0,255,0);
  //ellipse( this.collX + this.collDeltaX / 2, this.collY + this.collDeltaY / 2, 3)
};

tileObj.prototype.getCornerPoints = function () {
  // Calculate the coordinates of the four corners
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

//walls are tiles that are connected
class WallObj {
  constructor(tiles) {
    // Calculate the coordinates of the four corners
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
  }

  getCornerPoints() {
    // Calculate the coordinates of the four corners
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
    endShape(CLOSE);
  }
}

// Function to find walls
function findWalls(tilemap) {
  let walls = [];
  let visited = new Set();

  // Check if the given tile is a wall and hasn't been visited
  function isWallTile(tile) {
    return (tile.t === 0 || tile.t === 1) && !visited.has(tile);
  }

  //for horizontal walls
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

  //for vertical walls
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

  // main wall function
  tilemap.forEach((tile) => {
    if (isWallTile(tile)) {
      let horizontalCluster = [tile];
      let verticalCluster = [tile];
      visited.add(tile);
      exploreHorizontalCluster(tile, horizontalCluster);
      exploreVerticalCluster(tile, verticalCluster);
      // can be horz vert or single
      if (horizontalCluster.length > 1) {
        walls.push(new WallObj(horizontalCluster));
      }
      if (verticalCluster.length > 1) {
        walls.push(new WallObj(verticalCluster));
      }
      if (horizontalCluster.length <= 1 && verticalCluster.length <= 1) {
        // The tile is not part of any cluster
        walls.push(new WallObj([tile]));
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
    this.turretCenter = new p5.Vector(0, 0); //center of the turret on top of the tank

    //3d rotations
    this.rotation = 0; //radians(90); //tanks overall rotation
    this.angle = 0; // rotation used for 3d effect capped betwen 0-180 degrees
    this.angleNonAbs = 0; //rotation used for tracks capped between -180-180
    this.turretRotation = 0; //radians(90); //tanks turret overall rotation capped betwen -180-180
    this.turretAngle = 0; //radians(90);//for 3d effect of turret capped betwen 0-180

    //movement
    this.speed = 2;
    this.foundCollision = false;
    this.moveForward = true;
    this.moveBackward = true;
    this.moveLeft = true;
    this.moveRight = true;
    this.last = -1;
    this.moving = 0; //this controls if the tank treads are moving
    this.trackPosition = 1; //for the part of the tread to swap between their two positions

    //bullet firing
    this.bulletsFired = 0;
    this.shellsAllowed = 5;
    this.shootTime = 10;
    this.shellsAllowedOg = this.shellsAllowed;
    this.shootTimeOg = this.shootTime;
    this.bombsAllowed = 5;
    this.levelHealth = 100; //for bullets hits

    this.currentFrame = frameCount;
    this.colorMain = color(169, 188, 191);
    this.colorOrginal = this.colorMain;
    this.colorSecond = color(
      red(this.colorMain) - 29,
      green(this.colorMain) - 34,
      blue(this.colorMain) - 29
    );
    this.colorSecondOrginal = this.colorSecond;
    //trakcs
    this.track = new TrackObj();
    tracks.push(this.track);

    //powerups
    this.currentFrameShield = frameCount; //for flashing of tank color
    this.shieldFrame = 0; //for length of shield
    this.shield = false; //has shei;d
    
    this.gattlingFrame = 0; //for length of gattling
    this.gattling = false; //has gattling;d
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    push();
    rotate(this.rotation);
    noStroke();

    if (this.shield) {
      if (this.currentFrameShield < frameCount - 20) {
        // Add white to this.colorMain
        let flashingColor = lerpColor(
          this.colorMain,
          color(255, 255, 255),
          0.7
        );
        this.colorMain = flashingColor;
        this.colorSecond = flashingColor;
        this.currentFrameShield = frameCount;
      } else {
        // Use the original color
        this.colorMain = this.colorOrginal;
        this.colorSecond = this.colorSecondOrginal;
      }
    }else {
      // Use the original color
      this.colorMain = this.colorOrginal;
      this.colorSecond = this.colorSecondOrginal;
    }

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

    if (this.levelHealth < 100 && !(this.levelHealth <= 0)) {
      stroke(0);
      fill(255, 0, 0);
      rect(-30, -60, 60, 10, 20);
      fill(0, 255, 0);
      noStroke();
      let greenBarWidth = (58 / 100) * this.levelHealth;
      rect(-29, -59, greenBarWidth, 8, 20); // Inner green rectangle (current health)
    }
    pop();
    //debug end of barel
    // fill(0, 255, 0);
    // ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }
  powerUps() {
    if (this.shieldFrame < frameCount - shieldTime) {
      this.shield = false;
    }
        if (this.gattlingFrame < frameCount - gattlingTime) {
      this.gattling = false;
      this.shootTime = this.shootTimeOg;
      this.shellsAllowed = this.shellsAllowedOg;
    }
  }

  // get the x and y caretieasina cords of the end of the tanks barrel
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
    let centerX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY;
    let centerY =
      this.position.y +
      tankVerticalOffsetY +
      sin(this.rotation) * turretCenterOffsetX +
      cos(this.rotation) * turretCenterOffsetY +
      turretVerticalOffsetY;
    return { endX, endY, centerX, centerY };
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
      //bombs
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

      // aplly back or forth
      if (intendedDirection !== 0) {
        this.velocity.x +=
          cos(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the X component of velocity
        this.velocity.y +=
          sin(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the Y component of velocityd
        this.moving = 1;
      } else {
        // No key is pressed
        this.moving = 0;
      }

      // Apply friction to the velocity
      this.velocity.mult(0.7); // Apply friction to slow down the tank

      //dont let the tank go through walls
      this.checkCollisionWalls();

      //determin if moving thus move tracks
      if (this.moving === 1 && this.currentFrame < frameCount - 10) {
        this.trackPosition *= -1;
        this.currentFrame = frameCount;
        var randomIndex = Math.floor(Math.random() * (13 - 9) + 9);
        sounds[randomIndex].play();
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

      var temp1 = this.rotation % (2 * Math.PI); // Normalize to the range [-2π, 2π]
      // Convert range from [0, 2π] to [-π, π]
      if (temp1 >= Math.PI) {
        temp1 -= 2 * Math.PI;
      } else if (temp1 < -Math.PI) {
        temp1 += 2 * Math.PI;
      }
      this.angleNonAbs = temp1;

      //calculate turretPosition
      this.turret.set(mouseX - this.position.x, mouseY - this.position.y);
      this.turretRotation = this.turret.heading();
      this.turretAngle = abs(this.turretRotation); // angle needed for 3d parts
      const {
        endX,
        endY,
        centerX,
        centerY,
      } = this.calculateTurretEndPosition();
      this.barrelEndPosition.set(endX, endY);
      this.turretCenter.set(centerX, centerY);

      // Update velocity and position
      this.position.add(this.velocity);
      this.track.update(
        this.position.x,
        this.position.y,
        this.moving,
        this.rotation,
        this.angleNonAbs,
        this.angle
      );
    }
  }

  //shell shooting
  checkFire() {
    var shellTrajectory = [
      [
        createVector(this.turretCenter.x, this.turretCenter.y),
        createVector(this.barrelEndPosition.x, this.barrelEndPosition.y),
      ],
    ];

    //printCorners(shellTrajectory)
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
        var edge = hits(tile, shellTrajectory, 0, true);
        if (edge.length > 0) {
          edges.push(edge);
        }
      }
    }
    if (
      shoot &&
      edges.length === 0 &&
      currFrameCount < frameCount - this.shootTime &&
      this.bulletsFired < this.shellsAllowed
    ) {
      sounds[0].play();
      shells.push(
        new shellObj(
          this.barrelEndPosition.x,
          this.barrelEndPosition.y,
          this.turretRotation,
          this,
          0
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
    for (let i = powerUps.length - 1; i >= 0; i--) {
      var edge = hits(powerUps[i], thisCorners, 1, false);
      if (edge.length !== 0) {
        powerUps[i].executePowerUp(this);
        // Splice the power-up from the array after it's executed
        powerUps.splice(i, 1);
      }
    }

    //if didnt find collision then set all positions to true
    if (!this.foundCollision) {
      this.moveForward = true;
      this.moveRight = true;
      this.moveBackward = true;
      this.moveLeft = true;
    }
  }
  checkCollisionWalls() {
    //checkCollisionWithTank(this, object);
    let collision = checkCollisionWithObject(this, walls);
    if (collision.found) {
      this.moving = 0;

      //where is the wall in respect to the tanl
      let normal = collision.normal.copy(); // Collision normal vector

      //save for later
      let overlapCorrection = collision.normal.copy();

      // Calculate the "sliding" velocity component along the wall
      let dot = this.velocity.dot(normal);
      let slideVelocity = this.velocity.copy().sub(normal.mult(dot));

      // Calculate a slight bounce back by reflecting the velocity and scaling it down
      let bounceBackVelocity = normal.mult(-2 * dot).mult(0.1);

      // Apply the sliding effect with a slight bounce back
      this.velocity.set(slideVelocity.add(bounceBackVelocity));

      //make it so you cant turns into walls go back by 1 each frame
      if (keys[65] || keys[68]) {
        this.position.sub(overlapCorrection);
      }
      // Adjust the position so the tank is not overlapping the wall
      this.position.add(this.velocity);
      this.velocity.set(0, 0); //set to zero so it doesnt add after this fucntion
    } else {
      this.last = -1;
    }
  }

  intializeTracks() {
    this.track = new TrackObj();
    tracks.push(this.track);
  }
}

//draw all tanks turrets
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
  if (alpha(thisTank.colorMain) === 0) {
    fill(0, 0, 0, 0);
  } else {
    fill(0, 0, 0, 100);
  }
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

class TrackObj {
  constructor(tankWidth) {
    this.trackSpacing = 5; // Spacing between individual tire treads
    this.tracksInside = []; // Array to store individual track positions
    this.tracksOutside = [];
    this.lastTrackInside = null;
    this.lastTrackOutside = null;
  }

  // Function to update the track positions based on tank movement
  // Function to update the track positions based on tank movement
  update(x, y, moving, tankRotation, tankAngle, angle) {
    //console.log(degrees(tankAngle))
    if (moving) {
      // Existing code for turret vertical offset
      var insideOffsetX = 0;
      var outsideOffsetX = 0;
      var layerOffset = 0;
      if (tankAngle < 0) {
        insideOffsetX = map(tankAngle, -HALF_PI, 0, 0, 0);
        outsideOffsetX = map(tankAngle, -HALF_PI, 0, -5, 0);
      } else {
        insideOffsetX = map(tankAngle, 0, HALF_PI, 0, -5);
        outsideOffsetX = map(tankAngle, 0, HALF_PI, 0, 0);
      }

      if (angle > HALF_PI) {
        var adjustment1 = angle - HALF_PI;
        layerOffset = map(HALF_PI - adjustment1, 0, HALF_PI, 10, 0);
      } else {
        layerOffset = map(angle, 0, HALF_PI, 10, 0);
      }

      // Calculate the radius of the turning circle for the inside and outside tracks

      // Calculate track positions for the inside and outside
      let insideTrackX =
        x + insideOffsetX + cos(tankRotation) * -0 - sin(tankRotation) * -15;
      let insideTrackY =
        y + layerOffset + sin(tankRotation) * -0 + cos(tankRotation) * -15;

      let outsideTrackX =
        x + outsideOffsetX + cos(tankRotation) * -0 - sin(tankRotation) * 15;
      let outsideTrackY =
        y + layerOffset + sin(tankRotation) * -0 + cos(tankRotation) * 15;

      // Determine the last track position

      // Check for inside track placement
      if (
        !this.lastTrackInside ||
        dist(
          insideTrackX,
          insideTrackY,
          this.lastTrackInside.x,
          this.lastTrackInside.y
        ) >= this.trackSpacing
      ) {
        // Place the inside track
        this.tracksInside.push({ x: insideTrackX, y: insideTrackY });
      }

      // Check for outside track placement
      if (
        !this.lastTrackOutside ||
        dist(
          outsideTrackX,
          outsideTrackY,
          this.lastTrackOutside.x,
          this.lastTrackOutside.y
        ) >= this.trackSpacing
      ) {
        // Place the outside track
        this.tracksOutside.push({ x: outsideTrackX, y: outsideTrackY });
      }

      // Remove old tracks if the array gets too large
      // while (this.tracksInside.length > 500) {
      //   this.tracksInside.shift();
      // }
      // while (this.tracksOutside.length > 500) {
      //   this.tracksOutside.shift();
      // }
      this.lastTrackInside = this.tracksInside[this.tracksInside.length - 1];
      this.lastTrackOutside = this.tracksOutside[this.tracksOutside.length - 1];
    } else {
      this.lastTrack = null;
    }
  }

  // Function to draw the tracks
  draw() {
    fill(0, 0, 0, 50); // Color of the tire treads
    for (let i = 0; i < this.tracksInside.length; i++) {
      var trackI = this.tracksInside[i];
      rect(trackI.x, trackI.y, 5, 5);
    }
    for (let i = 0; i < this.tracksOutside.length; i++) {
      var trackO = this.tracksOutside[i];
      rect(trackO.x, trackO.y, 5, 5);
    }
  }
}

//target object that follows the mouse
class TargetObj {
  constructor(tankBarrelEndPosition) {
    this.position = tankBarrelEndPosition.copy(); // Copy the position to avoid reference issues
    this.targetPosition = createVector(mouseX, mouseY);
    this.dots = []; // Array to store the position of dots
    this.calculateDots();
  }

  //get the dots from the tank turret to the mouse x and y
  calculateDots() {
    let distance = p5.Vector.dist(this.position, this.targetPosition);
    let steps = 10; // Fixed number of dots
    let gap = distance / (steps - 1); // Distance between dots scale the dots based on distance
    let direction = p5.Vector.sub(
      this.targetPosition,
      this.position
    ).normalize();

    //add dot positions every gap length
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
//shellType:0 normal bullets the tank shots
//shellType:1 rockets
//shellType:2 bullets
class shellObj {
  constructor(x, y, turretRotation, tank, shellType) {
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
    this.shellType = shellType;
    if (this.shellType !== 0) {
      //only shell type one bounces
      this.ricochet = 1;
    }
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.angle); //orentite the correct way
    this.drawType();
    pop();
  }

  drawType() {
    if (this.shellType === 0) {
      this.drawShell();
    } else if (this.shellType === 1) {
      this.drawRocket();
    } else if (this.shellType === 2) {
      this.drawBullets();
    }
  }
  drawShell() {
    noStroke();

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
  }
  //TODO: change this
  drawRocket() {
    noStroke();

    //draw shadow
    push();
    translate(0, map(abs(this.angle), 0, PI, 0, -this.size));
    slideForward(this.size, this.angle, abs(this.angle));
    fill(0, 0, 0, 50);
    rect(-this.size / 2, -this.size / 2 + this.size / 2, this.size, this.size);
    rect(-1, -1.25 + this.size / 2, this.size, this.size / 2);
    pop();

    //draw shell
    fill(255);
    rect(-this.size / 2, -this.size / 2, this.size, this.size);
    rect(-1, -1.25, this.size, this.size / 2);
    fill(255);
  }

  //TODO: change this
  drawBullets() {
    noStroke();

    //draw shadow
    push();
    translate(0, map(abs(this.angle), 0, PI, 0, -this.size));
    slideForward(this.size, this.angle, abs(this.angle));
    fill(0, 0, 0, 50);
    rect(-this.size / 2, -this.size / 2 + this.size / 2, this.size, this.size);
    rect(-1, -1.25 + this.size / 2, this.size, this.size / 2);
    pop();

    //draw shell
    fill(255);
    rect(-this.size / 2, -this.size / 2, this.size, this.size);
    rect(-1, -1.25, this.size, this.size / 2);
    fill(255);
  }
  //move with intial velocity given in cnstruct
  move() {
    if (this.shellType === 0) {
      this.position.add(this.velocity);
    } else if (this.shellType === 1) {
      this.position.add(this.velocity) * 0.1;
    } else if (this.shellType === 2) {
      this.position.add(this.velocity) * 2.5;
    }
  }

  checkCollision() {
    //out of map
    const thisCorners = this.getCornerPoints();
    if (
      this.position.y < 0 - this.size ||
      this.position.y > height + this.size ||
      this.position.x < 0 - this.size ||
      this.position.x > width + this.size
    ) {
      this.fire = 0;
      this.tank.bulletsFired -= 1;
      return;
    }

    // Function to check for collision with enemy tanks
    for (let i = 0; i < enemyTanks.length; i++) {
      if (frameCount - this.currentFrame > 5) {
        // Check if at least 5 frames have passed
        if (this.hits(enemyTanks[i], thisCorners).length > 0) {
          //console.log("HIT TANK");
          if (this.fire === 1) {
            this.createMiniExplosion();
            sounds[3].play();
            if (this.shellType === 0 || this.shellType === 1) {
              if (!enemyTanks[i].shield) {
                enemyTanks[i].levelHealth -= 100;
                if (enemyTanks[i].levelHealth <= 0) {
                  explosions.push(
                    new explosionObj(
                      enemyTanks[i].position.x,
                      enemyTanks[i].position.y
                    )
                  );
                  enemyTanks.splice(i, 1);
                }
              }
            } else if (this.shellType === 2) {
              if (!enemyTanks[i].shield) {
                enemyTanks[i].levelHealth -= 20;
                if (enemyTanks[i].levelHealth <= 0) {
                  explosions.push(
                    new explosionObj(
                      enemyTanks[i].position.x,
                      enemyTanks[i].position.y
                    )
                  );
                  enemyTanks.splice(i, 1);
                }
              }
            }
            this.fire = 0;
            this.tank.bulletsFired -= 1;

            return;
          }
        }
      }
    }

    // Function to check for collsision with other shells
    for (let i = 0; i < shells.length; i++) {
      if (frameCount - this.currentFrame > 5) {
        // Check if at least 5 frames have passed
        if (
          shells[i] != this &&
          shells[i].fire === 1 &&
          this.fire === 1 &&
          this.hits(shells[i], thisCorners).length > 0
        ) {
          sounds[3].play();
          this.fire = 0;
          this.tank.bulletsFired -= 1;
          this.createMiniExplosion();
          shells[i].fire = 0;
          shells[i].tank.bulletsFired -= 1;
          shells[i].createMiniExplosion();
          return;
        }
      }
    }
    //bomb collision
    for(const bomb of bombs){
       if (this.hits(bomb, thisCorners).length > 0) {
         if (this.fire === 1) {
           this.createMiniExplosion();
          this.fire = 0;
          this.tank.bulletsFired -= 1;
           bomb.explode();
         }
       }
    }

    // Check for tank self-hit, only if 5 frames have passed since the shell was created
    if (frameCount - this.currentFrame > 5) {
      if (this.hits(tank, thisCorners).length > 0) {
        // console.log("HIT OWN TANK");
        if (this.fire === 1) {
          this.createMiniExplosion();
          this.fire = 0;
          this.tank.bulletsFired -= 1;
          sounds[3].play();
          if (this.shellType === 0 || this.shellType === 1) {
            if (!tank.shield) {
              tank.levelHealth -= 100;
              if (tank.levelHealth <= 0) {
                explosions.push(
                  new explosionObj(tank.position.x, tank.position.y)
                );
                levelOver = -1;
              }
            }
          } else if (this.shellType === 2) {
            if (!tank.shield) {
              tank.levelHealth -= 20;
              if (tank.levelHealth <= 0) {
                explosions.push(
                  new explosionObj(tank.position.x, tank.position.y)
                );
                levelOver = -1;
              }
            }
          }
        }
        return;
      }
    }

    // Function to check for collision with the tank
    //either use walls or tiles i am not sure rn not fully tested!!!
    for (let i = 0; i < walls.length; i++) {
      var edges = this.hits(walls[i], thisCorners);
      if (edges.length > 0) {
        if (this.ricochet >= 1) {
          this.createMiniExplosion();
          this.fire = 0;
          this.tank.bulletsFired -= 1;
                                  sounds[3].play();

          return;
        } else {
          const intersectingEdges = new Set();
          sounds[2].play();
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

  createMiniExplosion() {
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

  //shells particles tail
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
        if (this.shellType === 1) {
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
        } else if (this.shellType === 0) {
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
    sounds[5].play();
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
  constructor(x, y, tankSettings) {
    this.position = new p5.Vector(x, y);
    this.velocity = new p5.Vector(0, 0);
    this.turret = new p5.Vector(0, 0);
    this.barrelEndPosition = new p5.Vector(0, 0);
    this.turretCenter = new p5.Vector(0, 0);
    this.rotation = radians(90);
    this.turretRotation = 0; //radians(90);
    this.turretAngle = 0; //radians(90);
    this.angle = 0;
    this.speed = tankSettings.speed;
    this.foundCollision = false;
    this.moveForward = true;
    this.moveBackward = true;
    this.moveLeft = true;
    this.moveRight = true;
    this.moving = 0; //this controls if the tank treads are moving
    this.trackPosition = 1;
    this.currentFrame = frameCount;
    this.currentFrameM = frameCount;
    this.bulletsFired = 0;
    this.colorMain = tankSettings.tankColor;
    this.shellType = tankSettings.shellType;
    this.dropBomb = tankSettings.dropBomb;
    this.bombFrame = frameCount;
    this.levelHealth = tankSettings.levelHealth; //for bullets hits
    this.shellsAllowed = tankSettings.shellsAllowed;
    
    this.shootTime = tankSettings.shootTime;
          this.shootTimeOg = this.shootTime;
      this.shellsAllowedOg = this.shellsAllowed;
    this.viewRange = tankSettings.viewRange;
    //this.userCtr = userControl; //for arrow key control
    this.colorSecond = color(
      red(this.colorMain) - 29,
      green(this.colorMain) - 34,
      blue(this.colorMain) - 29,
      alpha(this.colorMain)
    );
    this.colorOrginal = this.colorMain;
    this.colorSecondOrginal = this.colorSecond;
    this.currentFrameShield = frameCount;
    this.angleNonAbs = 0;
    this.track = new TrackObj(x, y, 60);
    tracks.push(this.track);
    this.last = -1;

    //states
    this.state = [
      new haltState(),
      new turnState(),
      new chaseState(),
      new wanderState(),
    ];
    this.currState = 0;
    this.chaseDistance = tankSettings.chaseDistance;
    this.juggernog = tankSettings.juggernog
    //Astar
    this.path = [];
    this.pathLen = 0;
    this.cost = [];
    this.inq = [];
    this.comefrom = [];
    this.q = [];
    this.pathFound = 0;
    this.qLen = 0;
    this.qStart = 0;

    this.tileX = 0;
    this.tileY = 0;

    this.graph = [];
    for (let i = 0; i < tilemapHeight; i++) {
      this.cost[i] = new Array(tilemapWidth).fill(0);
      this.inq[i] = new Array(tilemapWidth).fill(0);
      this.comefrom[i] = new Array(tilemapWidth);
    }
    for (let i = 0; i < width; i++) {
      this.path.push(new p5.Vector(0, 0));
      this.q.push(new qObj(0, 0));
    }
    for (let i = 0; i < tilemapHeight; i++) {
      for (var j = 0; j < tilemapWidth; j++) {
        this.comefrom[i][j] = new p5.Vector(0, 0);
      }
    }

    //tank = new tankObj(190, 100);
    this.target = new targetObj(0, 0);

    this.forward = false;
    this.backward = false;
    this.right = false;
    this.left = false;

    //powerups
    this.currentFrameShield = frameCount; //for flashing of tank color
    this.shieldFrame = 0; //for length of shield
    this.shield = false; //has shei;d
  }

  draw() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    noStroke();

    if (this.shield) {
      if (this.currentFrameShield < frameCount - 20) {
        // Add white to this.colorMain
        let flashingColor = lerpColor(
          this.colorMain,
          color(255, 255, 255),
          0.7
        );
        this.colorMain = flashingColor;
        this.colorSecond = flashingColor;
        this.currentFrameShield = frameCount;
      } else {
        // Use the original color
        this.colorMain = this.colorOrginal;
        this.colorSecond = this.colorSecondOrginal;
      }
    }else {
      // Use the original color
      this.colorMain = this.colorOrginal;
      this.colorSecond = this.colorSecondOrginal;
    }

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
    if (alpha(this.colorMain) === 0) {
      fill(0, 0, 0, 0);
    } else {
      fill(0, 0, 0, 100);
    }
    rect(-30, -5, 60, 30);
    pop();

    //shadow front and back of tank longer
    push();
    translate(0, map(this.angle, 0, PI, 0, -20));
    slideForward(12, this.rotation, this.angle);
    if (alpha(this.colorMain) === 0) {
      fill(0, 0, 0, 0);
    } else {
      fill(0, 0, 0, 100);
    }
    rect(-30, 0, 60, 20);
    pop();

    //bottom shadow of threads shadow right and left
    push();
    translate(0, map(this.angle, 0, PI, 0, -45));
    slideForward(3.5, this.rotation, this.angle);
    if (alpha(this.colorMain) === 0) {
      fill(0, 0, 0, 0);
    } else {
      fill(0, 0, 0, 100);
    }
    rect(-20, 10, 40, 25); //longer shadow
    pop();

    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    if (alpha(this.colorMain) === 0) {
      fill(0, 0, 0, 0);
    } else {
      fill(0, 0, 0, 100);
    }
    rect(-30, 10, 60, 20); //wider shadow
    pop();

    //4th layer of tank
    push();
    translate(0, map(this.angle, 0, PI, 0, -40));
    slideForward(3.5, this.rotation, this.angle);
    fill(0, 0, 0, alpha(this.colorMain));
    rect(-20, 10, 40, 20);
    fill(100, 100, 100, alpha(this.colorMain));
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
    fill(100, 100, 100, alpha(this.colorMain));
    rect(-30, 20, 55, 5);
    rect(-30, -5, 55, 5);
    if (ta === 0) {
      fill(0, 0, 0, alpha(this.colorMain));
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
    } else {
      fill(100, 100, 100, alpha(this.colorMain));
      rect(25, -5, 5, 5);
      rect(25, 20, 5, 5);
      fill(0, 0, 0, alpha(this.colorMain));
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
    fill(100, 100, 100, alpha(this.colorMain));
    rect(-24, 15, 53, 5);
    rect(-24, -10, 53, 5);
    if (ta === 0) {
      // move black parts when tank moving
      fill(0, 0, 0, alpha(this.colorMain));
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
    } else {
      fill(100, 100, 100, alpha(this.colorMain));
      rect(-29, -10, 5, 5);
      rect(-29, 15, 5, 5);
      fill(0, 0, 0, alpha(this.colorMain));
      rect(24, -10, 5, 5);
      rect(24, 15, 5, 5);
    }
    pop();

    //top of tank
    //threads
    fill(0, 0, 0, alpha(this.colorMain));
    rect(-25, -15, 50, 30);
    //gray part of treads
    fill(100, 100, 100, alpha(this.colorMain));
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

    // fill(0, 255, 0);
    // ellipse(this.barrelEndPosition.x, this.barrelEndPosition.y, 3, 3);
    // Now, endX and endY represent the position at the end of the turret, 47.5 pixels away from the center
  }
  powerUps() {
    if (this.shieldFrame < frameCount - shieldTime) {
      this.shield = false;
      
    }
            if (this.gattlingFrame < frameCount - gattlingTime) {
      this.gattling = false;
      this.shootTime = this.shootTimeOg;
      this.shellsAllowed = this.shellsAllowedOg;
    }
//     if(this.juggernog && this.shieldFrame < frameCount - shieldTime*2){
//       this.shield = true;
//       this.shieldFrame =frameCount;
      
//     }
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

    let centerX =
      this.position.x +
      cos(this.rotation) * turretCenterOffsetX -
      sin(this.rotation) * turretCenterOffsetY;
    let centerY =
      this.position.y +
      tankVerticalOffsetY +
      sin(this.rotation) * turretCenterOffsetX +
      cos(this.rotation) * turretCenterOffsetY +
      turretVerticalOffsetY;
    return { endX, endY, centerX, centerY };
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
    if (gameStart < frameCount) {
      //bombs
      if (this.dropBomb && this.bombFrame < frameCount - 500) {
        bombs.push(new bombObj(this.position.x, this.position.y));
        this.bombFrame = frameCount;
      }
      //WASD keys not arrows
      if (this.right && this.moveRight) {
        //D
        this.rotation += oneDegree * this.speed; // Rotate right
      }
      if (this.left && this.moveLeft) {
        //A
        this.rotation -= oneDegree * this.speed; // Rotate left
      }
      if (this.right && this.left && this.moveRight && this.moveLeft) {
        this.rotation -= oneDegree * this.speed * 2; // Rotate left
      }
      // Calculate intended direction based on key presses
      let intendedDirection = 0; // No movement by default
      if (this.forward && this.moveForward) {
        // W key for forward
        intendedDirection = 1;
      } else if (this.backward && this.moveBackward) {
        // S key for backward
        intendedDirection = -1;
      }

      // aplly back or forth
      if (intendedDirection !== 0) {
        this.velocity.x +=
          cos(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the X component of velocity
        this.velocity.y +=
          sin(this.rotation) * ((this.speed / 2) * intendedDirection); // Update the Y component of velocityd
        this.moving = 1;
      } else {
        // No key is pressed
        if (this.currState === 3) {
          this.moving = 0;
        }
      }

      // Apply friction to the velocity
      this.velocity.mult(0.7); // Apply friction to slow down the tank

      //dont let the tank go through walls
      if (this.currState === 3) {
        this.checkCollisionWalls();
      }

      //determin if moving thus move tracks
      if (this.moving === 1) {

        // Calculate the animation interval based on speed
        // For speed = 1, interval should be 10 (normal speed)
        // For speed < 1, interval increases (slower)
        // For speed > 1, interval decreases (faster)
        const baseInterval = 10; // Normal speed interval
        const speedAdjustmentFactor = 1 / this.speed;
        const trackAnimationInterval = baseInterval * speedAdjustmentFactor;

        if (this.currentFrameM < frameCount - trackAnimationInterval) {
          this.trackPosition *= -1;
          this.currentFrameM = frameCount;
                          var randomIndex = Math.floor(Math.random() * (13 - 9) + 9);
        sounds[randomIndex].play();
        }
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
      var temp1 = this.rotation % (2 * Math.PI); // Normalize to the range [-2π, 2π]
      // Convert range from [0, 2π] to [-π, π]
      if (temp1 >= Math.PI) {
        temp1 -= 2 * Math.PI;
      } else if (temp1 < -Math.PI) {
        temp1 += 2 * Math.PI;
      }
      this.angleNonAbs = temp1;

      // Update velocity and position
      this.position.add(this.velocity);
      this.track.update(
        this.position.x,
        this.position.y,
        this.moving,
        this.rotation,
        this.angleNonAbs,
        this.angle
      );
    }
    this.right = false;
    this.left = false;
    this.forward = false;
    this.backward = false;
  }

  //shell ai shooting
  checkFire() {
    let distance = dist(
      tank.position.x,
      tank.position.y,
      this.position.x,
      this.position.y
    );
    if (distance <= this.viewRange + 50) {
      //follow the tank
      this.turret.set(
        tank.position.x - this.position.x,
        tank.position.y - this.position.y
      );
      this.turretRotation = this.turret.heading();
      this.turretAngle = abs(this.turretRotation); // angle needed for 3d parts
      const {
        endX,
        endY,
        centerX,
        centerY,
      } = this.calculateTurretEndPosition();
      this.barrelEndPosition.set(endX, endY);
      this.turretCenter.set(centerX, centerY);
      //check if tile are in the way
      var shellTrajectory = [
        [
          createVector(tank.position.x, tank.position.y),
          createVector(this.barrelEndPosition.x, this.barrelEndPosition.y),
        ],
        [
          createVector(this.turretCenter.x, this.turretCenter.y),
          createVector(this.barrelEndPosition.x, this.barrelEndPosition.y),
        ],
      ];

      //printCorners(shellTrajectory)
      var edges = [];
      for (var tile of tilemap) {
        //only look at tiles that would be in shooting range 200
        if (
          dist(
            tile.position.x,
            tile.position.y,
            this.position.x,
            this.position.y
          ) <= this.viewRange
        ) {
          var edge = hits(tile, shellTrajectory, 0, true);
          if (edge.length > 0) {
            edges.push(edge);
          }
        }
      }
      for (let tank of enemyTanks) {
        if (tank !== this) {
          var edge = hits(tank, shellTrajectory, 0, true);
          if (edge.length > 0) {
            edges.push(edge);
          }
        }
      }
      //if no tiles in the way then edges will be 0
      //if tank is within 200
      //if every 1 second (60 frames)
      //less than 5 bullets fire

      if (
        distance <= this.viewRange &&
        edges.length === 0 &&
        this.currentFrame < frameCount - this.shootTime &&
        this.bulletsFired < this.shellsAllowed
      ) {
        this.currentFrame = frameCount;
        this.bulletsFired += 1;
        sounds[0].play();
        //search here
        shells.push(
          new shellObj(
            this.barrelEndPosition.x,
            this.barrelEndPosition.y,
            this.turretRotation,
            this,
            this.shellType
          )
        );
      }
    }
  }

  changeState(x) {
    this.currState = x;
    // console.log("change it to:", x)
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
    for (let i = powerUps.length - 1; i >= 0; i--) {
      var edge = hits(powerUps[i], thisCorners, 1, false);
      if (edge.length !== 0) {
        powerUps[i].executePowerUp(this);
        // Splice the power-up from the array after it's executed
        powerUps.splice(i, 1);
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
    //checkCollisionWithTank(this, object);
    let collision = checkCollisionWithObject(this, walls);
    if (collision.found) {
      this.moving = 0;

      //where is the wall in respect to the tanl
      let normal = collision.normal.copy(); // Collision normal vector

      //save for later
      let overlapCorrection = collision.normal.copy();

      // Calculate the "sliding" velocity component along the wall
      let dot = this.velocity.dot(normal);
      let slideVelocity = this.velocity.copy().sub(normal.mult(dot));

      // Calculate a slight bounce back by reflecting the velocity and scaling it down
      let bounceBackVelocity = normal.mult(-2 * dot).mult(0.1);

      // Apply the sliding effect with a slight bounce back
      this.velocity.set(slideVelocity.add(bounceBackVelocity));

      //make it so you cant turns into walls go back by 1 each frame
      if (this.left || this.right) {
        this.position.sub(overlapCorrection);
      }
      // Adjust the position so the tank is not overlapping the wall
      this.position.add(this.velocity);
      this.velocity.set(0, 0); //set to zero so it doesnt add after this fucntion
    } else {
      this.last = -1;
    }
  }
}
var last = 0;
function checkCollisionWithObject(thisTank, objects) {
  var edgesJoined = [];
  var thisCorners = thisTank.getCornerPoints();
  for (let i = 0; i < objects.length; i++) {
    let edge = hits(objects[i], thisCorners, 0, false);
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
    //console.log(intersectingEdges)
    // Check if edge 0,3 or 3,0 is present
    if (intersectingEdges.has([0, 3].sort().join())) {
      // console.log("forward edge")
      if (thisTank.last !== 3 && thisTank.last !== 2) {
        found = true;
        thisTank.last = 0;
        normal.set(1, 0);
      }
    }
    // Check if edge 1,2 or 2,1 is present
    else if (intersectingEdges.has([1, 2].sort().join())) {
      // console.log("backwards edge")
      //  console.log(thisTank.last)
      if (thisTank.last !== 3 && thisTank.last !== 2) {
        // console.log("in here")
        found = true;
        thisTank.last = 1;
        normal.set(-1, 0);
      }
    } else if (intersectingEdges.has([2, 3].sort().join())) {
      // console.log("left edge")

      found = true;
      thisTank.last = 2;
      normal.set(0, -1);
    } else if (intersectingEdges.has([0, 1].sort().join())) {
      // console.log("right edge")

      found = true;
      thisTank.last = 3;
      normal.set(0, 1);
    }

    if (
      intersectingEdges.has([0, 3].sort().join()) &&
      intersectingEdges.has([2, 3].sort().join())
    ) {
      // console.log("here left")
      // if(thisTank.last === 2){
      //         found = true;
      //  thisTank.last = 2;
      //      console.log("lets go")
      // normal.set(0, -1);
      //}
      //else{
      found = true;
      thisTank.last = 4;
      normal.set(1, -1);
      // }
    } else if (
      intersectingEdges.has([0, 1].sort().join()) &&
      intersectingEdges.has([1, 2].sort().join())
    ) {
      //     console.log("here something")

      found = true;
      if (thisTank.last === 3) {
        found = true;
        thisTank.last = 3;
        //  console.log("yoyo")
        normal.set(0, 1);
      } else {
        thisTank.last = 5;
        normal.set(-1, 1);
      }
    }
    // Check if both (0,1 and 0,3) or (1,2 and 2,3) are present to restrict right turns
    else if (
      intersectingEdges.has([0, 1].sort().join()) &&
      intersectingEdges.has([0, 3].sort().join())
    ) {
      //  console.log("here right ")
      if (thisTank.last === 3) {
        found = true;
        thisTank.last = 3;
        //            console.log("lets go")
        normal.set(0, 1);
      } else {
        found = true;
        thisTank.last = 6;
        normal.set(1, 1);
      }
    } else if (
      intersectingEdges.has([1, 2].sort().join()) &&
      intersectingEdges.has([2, 3].sort().join())
    ) {
      //   console.log("here 2")

      if (thisTank.last === 2) {
        found = true;
        thisTank.last = 2;
        //      console.log("lets go")
        normal.set(0, -1);
      } else {
        found = true;
        thisTank.last = 7;
        normal.set(-1, -1);
      }
    } else if (
      intersectingEdges.has([1, 2].sort().join()) &&
      intersectingEdges.has([0, 3].sort().join())
    ) {
      //    console.log("here some how")

      found = true;
      thisTank.last = 8;
      normal.set(0, 1);
      //stop = true;
    }

    //Newaww
    // Check if both (0,1 and 1,2) or (0,3 and 2,3) are present to restrict left turns
  }

  return { found: found, normal: normal };
}

function checkCollisionWithTank(thisTank, enemyTank) {
  const thisCorners = thisTank.getCornerPoints();
  const edges = hits(enemyTank, thisCorners, 1, false); //edges in violation of bounding box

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

function hits(tank, thisCorners, t, checkAllCorners) {
  const otherBox = tank.getCornerPoints()[0];
  const intersectingEdges = [];

  // Loop over all corners or just the bottom box based on checkAllCorners
  const boxesToCheck = checkAllCorners ? thisCorners : [thisCorners[0]];

  for (const thisBox of boxesToCheck) {
    for (let j = 0; j < thisBox.length; j++) {
      const thisCorner = thisBox[j];
      const nextThisCorner = thisBox[(j + 1) % thisBox.length];

      // Loop over all corners or just the bottom box of the other tank based on checkAllCorners
      const otherBoxesToCheck = checkAllCorners
        ? tank.getCornerPoints()
        : [otherBox];

      for (const otherBox of otherBoxesToCheck) {
        for (let index = 0; index < otherBox.length; index++) {
          const corner = otherBox[index];
          const nextCorner = otherBox[(index + 1) % otherBox.length];
          if (lineIntersect(thisCorner, nextThisCorner, corner, nextCorner)) {
            if (t === 1) {
              intersectingEdges.push([j, (j + 1) % thisBox.length]);
            } else {
              intersectingEdges.push([index, (index + 1) % otherBox.length]);
            }
            // Additional code can be placed here if needed for when checkAllCorners is true
          }
        }
      }
    }
  }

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
  this.w = 25;
  this.h = 20;
  this.explodeTime = frameCount + 360;
  this.interval = 60;
  this.intervalCount = 0;
  sounds[4].play();
  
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
  if (framesLeft == 50) {
    sounds[1].play();
}
  if (framesLeft <= 0) {
    this.explode(); // Call the explode method
  }
};

bombObj.prototype.getCornerPoints = function () {
      // Calculate the coordinates of the four corners
const corners = [[
  createVector(this.x, this.y), // Top-left corner
  createVector(this.x + this.w, this.y), // Top-right corner
  createVector(this.x + this.w, this.y + this.h), // Bottom-right corner
  createVector(this.x, this.y + this.h) // Bottom-left corner
  ]
];
    //printCorners(corners); // Use this for debugging if needed
    return corners;
};

bombObj.prototype.explode = function () {
  //console.log("The bomb has exploded at:", this.x, this.y);
  explosions.push(new explosionObj(this.x+(this.w/2), this.y+(this.h/2)));
  // Calculate the explosion radius
  const explosionRadius = 80;

  // Check distance of each tile in tilemap and remove if within explosion radius
  for (let i = tilemap.length - 1; i >= 0; i--) {
    const tile = tilemap[i];
    if (tile.t === 1) {
      const distance = dist(tile.position.x, tile.position.y, this.x+(this.w/2), this.y+(this.h/2));
      if (distance <= explosionRadius) {
        tilemapChanged = true; //VERY IMPORTANT FOR WALLS
        graph[tile.y / 28][tile.x / 40] = 0;
        tilemap.splice(i, 1); // Remove the tile from the tilemap
      }
    }
  }

  // Check if the tank is within the explosion radius
  if (
    tank &&
    dist(tank.position.x, tank.position.y, this.x+(this.w/2), this.y+(this.h/2)) <= explosionRadius
  ) {
    explosions.push(new explosionObj(tank.position.x, tank.position.y));
    if (!tank.shield) {
      tank.levelHealth -= 200;
      if (tank.levelHealth <= 0) {
        levelOver = -1;
      }
    } else {
      tank.shield = false;
    }
  }

  // Check and remove any enemy tanks within the explosion radius
  for (let i = enemyTanks.length - 1; i >= 0; i--) {
    const enemy = enemyTanks[i];
    if (
      dist(enemy.position.x, enemy.position.y, this.x+(this.w/2), this.y+(this.h/2)) <=
      explosionRadius
    ) {
      explosions.push(
        new explosionObj(enemyTanks[i].position.x, enemyTanks[i].position.y)
      );
      if (!enemyTanks[i].shield) {
        enemyTanks[i].levelHealth -= 200;
        if (enemyTanks[i].levelHealth <= 0) {
          enemyTanks.splice(i, 1); // Remove the enemy tank from the array
        }
      } else {
        enemyTanks[i].shield = false;
      }
    }
  }

  bombs.splice(bombs.indexOf(this), 1);
};

//Astar search
/////////////////////////////////////////////////////////////////////////
var qObj = function (x, y) {
  this.x = x;
  this.y = y;
  this.fcost = 0;
};

qObj.prototype.set = function (a, b) {
  this.x = a;
  this.y = b;
};

var graph = [];

var targetPos, finalDest;

class haltState {
  constructor() {
    this.angle = 0;
  }

  execute(me) {
    if (dist(me.position.x, me.position.y, me.target.x, me.target.y) < 5 && gameStart) {
      me.changeState(1);
    }
  }
}

class turnState {
  constructor() {
    this.angle = 0;
    this.angleDir = 0;
    this.vec = new p5.Vector(0, 0);
  }

  ///// EXPERIMENT /////
  execute(me) {
    this.vec.set(me.target.x - me.position.x, me.target.y - me.position.y);
    this.angle = this.vec.heading();
    var angleDiff = abs(this.angle - me.rotation);
    if (angleDiff > twoDegrees) {
      if (this.angle > me.rotation) {
        this.angleDir = oneDegree;
      } else {
        this.angleDir = -oneDegree;
      }
      if (angleDiff > PI) {
        this.angleDir = -this.angleDir;
      }

      me.rotation += this.angleDir * (me.speed * 2);
      if (me.rotation > PI) {
        me.rotation = -angle179;
      } else if (me.rotation < -PI) {
        me.rotation = angle179;
      }
    } else {
      me.changeState(2);
    }
  }
}

class chaseState {
  constructor() {
    this.step = new p5.Vector(0, 0);
  }

  execute(me) {
    if (
      dist(tank.position.x, tank.position.y, me.position.x, me.position.y) >
      me.chaseDistance
    ) {
      // console.log("far")
      me.changeState(3);
    } else {
      if (dist(me.target.x, me.target.y, me.position.x, me.position.y) > 15) {
        this.step.set(me.target.x - me.position.x, me.target.y - me.position.y);
        this.step.normalize();
        this.step.mult(me.speed);
        //me.position.add(this.step);
        // console.log("dist", dist(me.target.x, me.target.y, me.position.x, me.position.y))
        //debug next target location
        // fill(255, 0, 0);
        // ellipse(me.target.x, me.target.y, 10, 10);

        // Determine direction relative to the tank's orientation
        let targetAngle = this.step.heading();
        //console.log(degrees(targetAngle))
        let tankAngle = me.rotation; // Assuming me.angle is the current angle of the tank in radians
        //console.log("non", degrees(me.angleNonAbs))
        // Calculate the difference between the target angle and the tank's angle
        let angleDifference = targetAngle - tankAngle;
        angleDifference = atan2(sin(angleDifference), cos(angleDifference));
        // console.log("angleDifference",degrees(angleDifference))
        // Normalize the angle difference to the range [-PI, PI]
        angleDifference =
          ((angleDifference + Math.PI) % (2 * Math.PI)) - Math.PI;

        // Determine the forward and backward flags based on the angle difference
        if (angleDifference > -Math.PI / 2 && angleDifference < Math.PI / 2) {
          // Target is in front of the tank
          me.forward = true;
          // console.log("forward");
        } else {
          // Target is behind the tank
          me.backward = true;
          //console.log("backward");
        }

        // Determine the left and right flags based on the angle difference
        if (
          angleDifference > Math.PI / 4 &&
          angleDifference < (3 * Math.PI) / 4
        ) {
          // Target is to the left of the tank
          //console.log("left")sssss
          me.left = true;
        } else if (
          angleDifference < -Math.PI / 4 &&
          angleDifference > (-3 * Math.PI) / 4
        ) {
          // Target is to the right of the tank
          //console.log("right")
          me.right = true;
        }

        me.moving = 1;
      } else {
        me.moving = 0;
        //made it to my target not get the next target
        if (finalDest.x === me.target.x && finalDest.y === me.target.y) {
          me.changeState(0);
        } else {
          me.pathLen--;
          if (me.pathLen >= 0) {
            me.target.x = me.path[me.pathLen].x;
            me.target.y = me.path[me.pathLen].y;
          }
          me.changeState(1);
        }
      }
    }
  }
}

class wanderState {
  constructor() {
    this.step = new p5.Vector(0, 0);
    this.directionIndex = Math.floor(Math.random() * 9); // Random number between 0 and 7 for more combinations
    this.changeDirectionFrame = frameCount;
  }

  execute(me) {
    if (
      dist(tank.position.x, tank.position.y, me.position.x, me.position.y) <=
      me.chaseDistance
    ) {
      //console.log("close");
      me.changeState(2);
    } else {
      // Change direction every 60 seconds
      if (this.changeDirectionFrame < frameCount - 60) {
        this.directionIndex = Math.floor(Math.random() * 9);
        this.changeDirectionFrame = frameCount;
      }
      // console.log("directionIndex", this.directionIndex);
      // Reset all directions to false
      me.forward = false;
      me.backward = false;
      me.left = false;
      me.right = false;

      // Set directions based on the selected index
      switch (this.directionIndex) {
        case 0:
          me.forward = true;
          break;
        case 1:
          me.backward = true;
          break;
        case 2:
          me.left = true;
          break;
        case 3:
          me.right = true;
          break;
        case 4:
          me.forward = true;
          me.left = true;
          break;
        case 5:
          me.forward = true;
          me.right = true;
          break;
        case 6:
          me.backward = true;
          me.left = true;
          break;
        case 7:
          me.backward = true;
          me.right = true;
          break;
        case 8:
          me.left = true;
          me.right = true;
          break;
      }
    }
  }
}

var targetObj = function (x, y) {
  this.x = x;
  this.y = y;
};

// Initialize the graph
var initGraph = function (thisTank, x, y) {
  for (var i = 0; i < tilemapHeight; i++) {
    for (var j = 0; j < tilemapWidth; j++) {
      if (graph[i][j] >= 0) {
        graph[i][j] = 0;
      }
      thisTank.inq[i][j] = 0;
      thisTank.cost[i][j] = 0;
    }
  }

  graph[x][y] = 1;
};

//////////////////////////////////////////////////////////////////////
var findAStarPath = function (thisTank, x, y) {
  var i, j, a, b;
  thisTank.qLen = 0;
  graph[x][y] = 1;
  thisTank.inq[x][y] = 1;
  thisTank.q[thisTank.qLen].set(x, y);
  thisTank.q[thisTank.qLen].fcost = 0;
  thisTank.qLen++;
  thisTank.pathLen = 0;
  thisTank.qStart = 0;

  var findMinInQ = function () {
    var min = thisTank.q[thisTank.qStart].fcost;
    var minIndex = thisTank.qStart;
    for (var i = thisTank.qStart + 1; i < thisTank.qLen; i++) {
      if (thisTank.q[i].fcost < min) {
        min = thisTank.q[i].qStart;
        minIndex = i;
      }
    }
    if (minIndex !== thisTank.qStart) {
      // swap
      var t1 = thisTank.q[minIndex].x;
      var t2 = thisTank.q[minIndex].y;
      var t3 = thisTank.q[minIndex].fcost;
      thisTank.q[minIndex].x = thisTank.q[thisTank.qStart].x;
      thisTank.q[minIndex].y = thisTank.q[thisTank.qStart].y;
      thisTank.q[minIndex].fcost = thisTank.q[thisTank.qStart].fcost;
      thisTank.q[thisTank.qStart].x = t1;
      thisTank.q[thisTank.qStart].y = t2;
      thisTank.q[thisTank.qStart].fcost = t3;
    }
  };

  var setComeFrom = function (a, b, i, j) {
    thisTank.inq[a][b] = 1;
    thisTank.comefrom[a][b].set(i, j);
    thisTank.q[thisTank.qLen].set(a, b);
    thisTank.cost[a][b] = thisTank.cost[i][j] + 10;
    thisTank.q[thisTank.qLen].fcost =
      thisTank.cost[a][b] +
      dist(b * 40 + 20 + 20, a * 28 + 40 + 14, finalDest.x, finalDest.y);
    thisTank.qLen++;
  };

  while (thisTank.qStart < thisTank.qLen && thisTank.pathFound === 0) {
    findMinInQ();
    i = thisTank.q[thisTank.qStart].x;
    j = thisTank.q[thisTank.qStart].y;
    graph[i][j] = 1;
    thisTank.qStart++;

    if (i === targetPos.x && j === targetPos.y) {
      thisTank.pathFound = 1;
      thisTank.path[thisTank.pathLen].set(j * 40 + 20 + 20, i * 28 + 40 + 14);
      thisTank.pathLen++;
    }

    a = i + 1;
    b = j;
    if (a < 20 && thisTank.pathFound === 0) {
      if (graph[a][b] === 0 && thisTank.inq[a][b] === 0) {
        setComeFrom(a, b, i, j);
      }
    }
    a = i - 1;
    b = j;
    if (a >= 0 && thisTank.pathFound === 0) {
      if (graph[a][b] === 0 && thisTank.inq[a][b] === 0) {
        setComeFrom(a, b, i, j);
      }
    }
    a = i;
    b = j + 1;
    if (b < 20 && thisTank.pathFound === 0) {
      if (graph[a][b] === 0 && thisTank.inq[a][b] === 0) {
        setComeFrom(a, b, i, j);
      }
    }
    a = i;
    b = j - 1;
    if (b >= 0 && thisTank.pathFound === 0) {
      if (graph[a][b] === 0 && thisTank.inq[a][b] === 0) {
        setComeFrom(a, b, i, j);
      }
    }
  } // while

  while (i !== x || j !== y) {
    a = thisTank.comefrom[i][j].x;
    b = thisTank.comefrom[i][j].y;
    thisTank.path[thisTank.pathLen].set(b * 40 + 20 + 20, a * 28 + 40 + 15);
    thisTank.pathLen++;
    i = a;
    j = b;
  }
};

function findTraversableTile(x, y) {
 while (graph[x][y] < 0) {
      if (x + 1 < tilemapHeight && graph[x + 1][y] >= 0) {
          x = x + 1;
      } else if (x - 1 >= 0 && graph[x - 1][y] >= 0) {
          x = x - 1;
      } else if (y + 1 < tilemapWidth && graph[x][y + 1] >= 0) {
          y = y + 1;
      } else if (y - 1 >= 0 && graph[x][y - 1] >= 0) {
          y = y - 1;
      } else {
          // If no adjacent traversable tile is found, return the original coordinates
          // Or you can choose to handle this case differently
          return { x, y };
      }
  }
  return { x, y };
}

function updateEnemyTanks() {
  let intervalBetweenEnemyTanks = 5;
  let searchInterval = 120;

  // Calculate the current cycle frame (0-59)
  let currentCycleFrame = frameCount % searchInterval;

  // Determine which tank should search on this frame
  let tankToUpdateIndex = Math.floor(
    currentCycleFrame / intervalBetweenEnemyTanks
  );

  // If the current frame within the cycle is a multiple of the interval between enemy tanks, execute the search
  if (
    currentCycleFrame % intervalBetweenEnemyTanks == 0 &&
    tankToUpdateIndex < enemyTanks.length
  ) {
    let thisTank = enemyTanks[tankToUpdateIndex];
    let initialI = floor((thisTank.position.y - 40) / 28);
    let initialJ = floor((thisTank.position.x - 28) / 40);
    
    // Find traversable tiles for tank's current position
    let { x: i, y: j } = findTraversableTile(initialI, initialJ);
    
    // Recalculate the A* path only if the final destination has changed
    initGraph(thisTank, i, j);
    finalDest.x = tank.position.x - 40;
    finalDest.y = tank.position.y - 28;
    
    // Find traversable tiles for the target position
    let targetX = floor(finalDest.y / 28);
    let targetY = floor(finalDest.x / 40);
    let { x: targetPosX, y: targetPosY } = findTraversableTile(targetX, targetY);
    
    targetPos.x = targetPosX;
    targetPos.y = targetPosY;
    
    thisTank.pathFound = 0;
    thisTank.pathLen = 0;
    findAStarPath(thisTank, i, j);
    thisTank.pathLen--;

    if (thisTank.pathLen >= 0 && gameStart) {
      thisTank.target.x = thisTank.path[thisTank.pathLen].x;
      thisTank.target.y = thisTank.path[thisTank.pathLen].y;
      thisTank.changeState(2);
    }
  }
 // }
}

//power ups
/////////////////////////////////////////////////////////////////////////
class shieldPowerUpObj {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 20; //chnage this for corner detection
    this.h = 20;
  }

  draw() {
    push(); // Save the current drawing state
    translate(this.x, this.y); // Move the origin to this.x and this.y
    image(assets[22], -20, -20, 40, 40);

    pop(); // Restore the original drawinwg state
  }
  executePowerUp(thisTank) {
    thisTank.shield = true;
    thisTank.shieldFrame = frameCount;
        sounds[8].play();

  }
  getCornerPoints() {
    // Calculate the coordinates of the four corners
    const corners = [
      [
        createVector(this.x - this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y + this.h / 2),
        createVector(this.x - this.w / 2, this.y + this.h / 2),
      ],
    ];
    //printCorners(corners); // Use this for debugging if needed
    return corners;
  }
}
class healthPowerUpObj {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 20; //chnage this for corner detection
    this.h = 20;
  }

  draw() {
    push(); // Save the current drawing state
    translate(this.x, this.y); // Move the origin to this.x and this.y
    image(assets[21], -20, -20, 40, 40);


    pop(); // Restore the original drawinwg state
  }
  executePowerUp(thisTank) {
    thisTank.levelHealth += 100;
    sounds[8].play();
  }
  getCornerPoints() {
    // Calculate the coordinates of the four corners
    const corners = [
      [
        createVector(this.x - this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y + this.h / 2),
        createVector(this.x - this.w / 2, this.y + this.h / 2),
      ],
    ];
    //printCorners(corners); // Use this for debugging if needed
    return corners;
  }
}

class gattlingPowerUpObj {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 20; //chnage this for corner detection
    this.h = 20;
  }

  draw() {
    push(); // Save the current drawing state
    translate(this.x, this.y); // Move the origin to this.x and this.y
    image(assets[23], -20, -20, 40, 40);


    pop(); // Restore the original drawinwg state
  }
  executePowerUp(thisTank) {
    thisTank.gattlingFrame = frameCount;
    thisTank.shellsAllowed += 10;
    thisTank.shootTime = 5;
    sounds[8].play();
  }
  getCornerPoints() {
    // Calculate the coordinates of the four corners
    const corners = [
      [
        createVector(this.x - this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y - this.h / 2),
        createVector(this.x + this.w / 2, this.y + this.h / 2),
        createVector(this.x - this.w / 2, this.y + this.h / 2),
      ],
    ];
    //printCorners(corners); // Use this for debugging if needed
    return corners;
  }
}
