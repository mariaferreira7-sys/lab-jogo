/*  =========================================================================
    ------------------------- JS: DO ZERO AO JOGO! --------------------------
    =========================================================================  */

Game.createGame();




/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let player;
let player2;
let speed = 10;
let coins = newList();
let enemy;
let enemy2;





/*  ------------------------  START FUNCTION  ------------------------  */
Game.createBackground("#000040");

let start = function () {
  player = Draw.image("sprites/characters/animals/cat/gray/left", { position: "center", width: 85 });
  player.lives = 3
  player2 = Draw.image("sprites/characters/animals/cat/orange/left", { width: 85 })
  player2.lives = 3
  player2.x = Game.height / 2 - 40

  enemy = Draw.image("sprites/characters/ghosts/clyde/left", {
    position: "random",
    width: 40
  });
  enemy.speedX = 2;
  enemy.speedY = 2;
  enemy2 = Draw.image("sprites/characters/ghosts/pinky/left", {
    position: "random",
    width: 40
  });
  enemy2.speedX = 2;
  enemy2.speedY = 2;

  player.move = function (xSpeed, ySpeed) {
    if (player.staysOnScreenX(player.x + xSpeed)) {
      player.x = player.x + xSpeed
    }

    if (player.staysOnScreenY(player.y + ySpeed)) {
      player.y = player.y + ySpeed
    }
  }

  player2.move = function (xSpeed, ySpeed) {
    if (player2.staysOnScreenX(player2.x + xSpeed)) {
      player2.x = player2.x + xSpeed
    }
    if (player2.staysOnScreenY(player2.y + ySpeed)) {
      player2.y = player2.y + ySpeed
    }
  }

  loop(5, function () {
    coins.add(Draw.image("sprites/items/fruits/kiwi", { position: "random" }))
  });
}







/*  -------------------------------------------------------------------  */




/*  ------------------------  YOUR FUNCTIONS  ------------------------  */



let catchCoin = function () {
  if (player.isTouching(coins)) {
    player.addScore(1);
    player.getTouching(coins).getNewPosition()
      ;

    enemy.speedX = enemy.speedX * 1.1;
    enemy.speedY = enemy.speedY * 1.1;
    enemy2.speedX = enemy2.speedX * 1.1;
    enemy2.speedY = enemy2.speedY * 1.1;
  }
};
let catchCoin2 = function () {
  if (player2.isTouching(coins)) {
    player2.addScore(1);
    player2.getTouching(coins).getNewPosition()
  };
}

let bounceEnemy = function () {
  if (enemy.isOnWallX(enemy.x + enemy.speedX)) {
    enemy.speedX = -enemy.speedX;
  }
  if (enemy.isOnWallY(enemy.y + enemy.speedY)) {
    enemy.speedY = -enemy.speedY;
  }
}
let bounceEnemy2 = function () {
  if (enemy2.isOnWallX(enemy2.x + enemy2.speedX)) {
    enemy2.speedX = -enemy2.speedX;
  }
  if (enemy2.isOnWallY(enemy2.y + enemy2.speedY)) {
    enemy2.speedY = -enemy2.speedY;
  }
};

let checkWinner = function () {
  if (player.score > 9) {
    Game.gameOver("GANHOU O CINZENTO!");
  }
  if (player2.score > 9) {
    Game.gameOver("GANHOU O LARANJA!");
  }
};

let useSpecialKey = function () {
  if (Keyboard.isPressed("shift")) {
    speed = 15;
  } else {
    speed = 10;
  }
};


/*  -------------------------------------------------------------------  */




/*  ------------------------  RUN FUNCTION  ------------------------  */
let run = function () {
  bounceEnemy();
  bounceEnemy2();
  catchCoin();
  catchCoin2();
  touchEnemy();
  touchEnemy1();
  touchEnemy2();
  touchEnemy3();
  checkWinner();
  useSpecialKey();

};
let touchEnemy = function () {
  if (!player.isBlinking()) {
    if (player.isTouching(enemy)) {
      player.loseLife();
      player.blink(1000);
      if (player.lives < 1) {
        Game.gameOver("GAME OVER")
      }
    }
  }
}

let touchEnemy1 = function () {
  if (!player2.isBlinking()) {
    if (player2.isTouching(enemy)) {
      player2.loseLife();
      player2.blink(1000);
      if (player2.lives < 1) {
        Game.gameOver("GAME OVER")
      }
    }
  }
}



let touchEnemy2 = function () {
  if (!player.isBlinking()) {
    if (player.isTouching(enemy2)) {
      player.loseLife();
      player.blink(1000);
      if (player.lives < 1) {
        Game.gameOver("GAME OVER")
      }
    }
  }
};

let touchEnemy3 = function () {
  if (!player2.isBlinking()) {
    if (player2.isTouching(enemy2)) {
      player2.loseLife();
      player2.blink(1000);
      if (player2.lives < 1) {
        Game.gameOver("GAME OVER")
      }
    }
  }
};



/*  -------------------------------------------------------------------  */




/*  -------------------------  CALL FUNCTIONS  --------------------------  */

Keyboard.onHold({
  left: function () {
    player.animate("sprites/characters/animals/cat/gray/left")
    player.flipX = false
    player.move(-speed, 0)
  },
  right: function () {
    player.animate("sprites/characters/animals/cat/gray/left")
    player.flipX = true
    player.move(speed, 0)
  },
  up: function () {
    player.animate("sprites/characters/animals/cat/gray/up")
    player.move(0, -speed)
  },
  down: function () {
    player.animate("sprites/characters/animals/cat/gray/down")
    player.move(0, speed)
  },
  enter: function () {
    if (Game.isGameOver) {
      Game.restart();
    }
  }
});

Keyboard.onHold({
  a: function () {
    player2.animate("sprites/characters/animals/cat/orange/left")
    player2.flipX = false
    player2.move(-speed, 0)
  },
  d: function () {
    player2.animate("sprites/characters/animals/cat/orange/left")
    player2.flipX = true
    player2.move(speed, 0)
  },
  w: function () {
    player2.animate("sprites/characters/animals/cat/orange/up")
    player2.move(0, -speed)
  },
  s: function () {
    player2.animate("sprites/characters/animals/cat/orange/down")
    player2.move(0, speed)
  },
  space: function () {
    if (Game.isGameOver) {
      Game.restart();
    }
  }
});

Keyboard.onUp({
  up: function () { player.stopAnimation(); },
  down: function () { player.stopAnimation(); },
  left: function () { player.stopAnimation(); },
  right: function () { player.stopAnimation(); }
});

Keyboard.onUp({
  w: function () { player2.stopAnimation(); },
  s: function () { player2.stopAnimation(); },
  a: function () { player2.stopAnimation(); },
  d: function () { player2.stopAnimation(); }
});




/*  ------------------------- DONT CHANGE THIS ------------------------  */
Game.startGame(start);
Game.onUpdate(run);