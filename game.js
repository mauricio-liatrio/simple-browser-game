// Simple Browser Arcade Game
// Full game logic: movement, falling items, scoring, timer, and restartable runs.

(function () {
  "use strict";

  var BASE_SPAWN_INTERVAL_MS = 800;
  var MIN_SPAWN_INTERVAL_MS = 300;

  var state = {
    isRunning: false,
    playerX: 0,
    playerWidth: 40,
    speed: 6,
    keys: {
      left: false,
      right: false,
    },
    // Items and scoring
    items: [],
    score: 0,
    // Timing and difficulty
    elapsedMs: 0,
    runDurationMs: 60000,
    spawnIntervalMs: BASE_SPAWN_INTERVAL_MS,
    lastSpawnTime: 0,
  };

  var dom = {
    startButton: null,
    gameArea: null,
    player: null,
    score: null,
    time: null,
  };

  function createPlayer() {
    if (!dom.gameArea) return;
    if (dom.player) return;

    var player = document.createElement("div");
    player.className = "player";
    dom.gameArea.appendChild(player);
    dom.player = player;

    // Center horizontally within the game area.
    var areaWidth = dom.gameArea.clientWidth;
    state.playerX = (areaWidth - state.playerWidth) / 2;
    updatePlayerPosition();
  }

  function updatePlayerPosition() {
    if (!dom.player || !dom.gameArea) return;
    var areaWidth = dom.gameArea.clientWidth;

    // Clamp position within bounds.
    if (state.playerX < 0) state.playerX = 0;
    var maxX = areaWidth - state.playerWidth;
    if (state.playerX > maxX) state.playerX = maxX;

    dom.player.style.transform = "translateX(" + state.playerX + "px)";
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      state.keys.left = true;
    } else if (event.key === "ArrowRight") {
      state.keys.right = true;
    }
  }

  function handleKeyUp(event) {
    if (event.key === "ArrowLeft") {
      state.keys.left = false;
    } else if (event.key === "ArrowRight") {
      state.keys.right = false;
    }
  }

  function updateScore() {
    if (!dom.score) return;
    dom.score.textContent = String(state.score);
  }

  function updateTime() {
    if (!dom.time) return;
    var remaining = Math.max(0, state.runDurationMs - state.elapsedMs);
    var seconds = Math.ceil(remaining / 1000);
    dom.time.textContent = String(seconds);
  }

  function clearItems() {
    state.items.forEach(function (item) {
      if (item.el && item.el.parentNode) {
        item.el.parentNode.removeChild(item.el);
      }
    });
    state.items = [];
  }

  function spawnItem(now) {
    if (!dom.gameArea) return;
    var areaWidth = dom.gameArea.clientWidth;
    if (!areaWidth) return;

    var x = Math.random() * (areaWidth - 18);
    var el = document.createElement("div");
    el.className = "item-good";
    dom.gameArea.appendChild(el);

    var item = {
      x: x,
      y: -20,
      speedY: 3,
      width: 18,
      height: 18,
      el: el,
      active: true,
    };

    state.items.push(item);
    positionItem(item);
    state.lastSpawnTime = now;
  }

  function positionItem(item) {
    item.el.style.transform =
      "translate(" + item.x + "px, " + item.y + "px)";
  }

  function rectanglesOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return (
      ax < bx + bw &&
      ax + aw > bx &&
      ay < by + bh &&
      ay + ah > by
    );
  }

  function updateItems(deltaMs) {
    if (!dom.gameArea || !dom.player) return;

    var areaRect = dom.gameArea.getBoundingClientRect();
    var playerRect = dom.player.getBoundingClientRect();

    var toRemove = [];

    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      if (!item.active) continue;

      item.y += item.speedY;
      positionItem(item);

      if (item.y > dom.gameArea.clientHeight) {
        item.active = false;
        toRemove.push(item);
        continue;
      }

      var itemRect = item.el.getBoundingClientRect();
      var px = playerRect.left - areaRect.left;
      var py = playerRect.top - areaRect.top;
      var ix = itemRect.left - areaRect.left;
      var iy = itemRect.top - areaRect.top;

      var collided = rectanglesOverlap(
        px,
        py,
        state.playerWidth,
        playerRect.height,
        ix,
        iy,
        item.width,
        item.height
      );

      if (collided) {
        item.active = false;
        toRemove.push(item);
        state.score += 1;
        updateScore();
      }
    }

    for (var j = 0; j < toRemove.length; j++) {
      var dead = toRemove[j];
      if (dead.el && dead.el.parentNode) {
        dead.el.parentNode.removeChild(dead.el);
      }
    }

    state.items = state.items.filter(function (it) {
      return it.active;
    });
  }

  function endRun() {
    state.isRunning = false;
    clearItems();
    if (dom.gameArea) {
      dom.gameArea.classList.remove("game-area--started");
    }
    // Simple end-of-run message; could be replaced with an in-page overlay.
    alert("Run complete! Final score: " + state.score);
  }

  var lastFrameTime = 0;

  function loop(timestamp) {
    if (!state.isRunning) return;

    if (state.keys.left) {
      state.playerX -= state.speed;
    }
    if (state.keys.right) {
      state.playerX += state.speed;
    }

    updatePlayerPosition();

    if (!lastFrameTime) {
      lastFrameTime = timestamp;
    }
    var deltaMs = timestamp - lastFrameTime;
    lastFrameTime = timestamp;

    state.elapsedMs += deltaMs;
    updateTime();

    // Difficulty progression: spawn interval decreases over the run.
    var progress = Math.min(1, state.elapsedMs / state.runDurationMs);
    state.spawnIntervalMs =
      BASE_SPAWN_INTERVAL_MS -
      (BASE_SPAWN_INTERVAL_MS - MIN_SPAWN_INTERVAL_MS) * progress;

    if (state.elapsedMs >= state.runDurationMs) {
      endRun();
      return;
    }

    if (timestamp - state.lastSpawnTime >= state.spawnIntervalMs) {
      spawnItem(timestamp);
    }

    updateItems(deltaMs);

    requestAnimationFrame(loop);
  }

  function startGame() {
    if (!dom.gameArea) return;
    if (state.isRunning) return;

    // Reset state for a new run.
    state.isRunning = true;
    state.score = 0;
    state.elapsedMs = 0;
    state.spawnIntervalMs = BASE_SPAWN_INTERVAL_MS;
    state.lastSpawnTime = 0;
    clearItems();
    updateScore();
    updateTime();

    createPlayer();
    dom.gameArea.classList.add("game-area--started");
    dom.gameArea.focus();

    lastFrameTime = 0;
    requestAnimationFrame(loop);
  }

  function init() {
    dom.startButton = document.getElementById("start-button");
    dom.gameArea = document.getElementById("game-area");
    dom.score = document.getElementById("score");
    dom.time = document.getElementById("time");

    if (!dom.startButton || !dom.gameArea) {
      return;
    }

    // Make the game area focusable so it can capture keyboard events.
    dom.gameArea.setAttribute("tabindex", "0");

    dom.startButton.addEventListener("click", function () {
      startGame();
    });

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Initialize HUD values.
    updateScore();
    updateTime();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
