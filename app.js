
let ModuleAPI;
let running = false;
let paused = false;

let direction = 1;
let nextDirection = 1;

let seconds = 0;
let gameInterval;
let timerInterval;
let wallInterval;

const WIDTH = 20;
const HEIGHT = 12;

const board = document.getElementById("board");
let cells = [];

// Load C program compiled to WebAssembly
createWormModule().then(Module => {

    ModuleAPI = {
        init: Module.cwrap("initGame", null, []),
        move: Module.cwrap("moveWorm", "number", ["number"]),
        length: Module.cwrap("getLength", "number", []),
        score: Module.cwrap("getScore", "number", []),
        over: Module.cwrap("getGameOver", "number", []),

        foodX: Module.cwrap("getFoodX", "number", []),
        foodY: Module.cwrap("getFoodY", "number", []),

        bodyX: Module.cwrap("getBodyX", "number", ["number"]),
        bodyY: Module.cwrap("getBodyY", "number", ["number"]),

        wall: Module.cwrap("isWall", "number", ["number", "number"]),
        occupied: Module.cwrap("isOccupied", "number", ["number", "number"]),

        addWall: Module.cwrap("addWall", "number", ["number", "number"]),
        setFood: Module.cwrap("setFood", null, ["number", "number"])
    };

    createBoard();
    startGame();

}).catch(error => {
    document.getElementById("status").textContent =
        "Unable to load C game";
    console.error(error);
});

// Create game grid
function createBoard() {

    board.innerHTML = "";
    cells = [];

    for (let i = 0; i < WIDTH * HEIGHT; i++) {

        let cell = document.createElement("div");

        cell.classList.add("cell");

        board.appendChild(cell);
        cells.push(cell);
    }
}

// Draw worm, food and walls
function renderGame() {

    cells.forEach(cell => {
        cell.className = "cell";
    });

    // Draw walls
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {

            if (ModuleAPI.wall(x, y)) {
                cells[y * WIDTH + x].classList.add("wall");
            }
        }
    }

    // Draw worm
    for (let i = 0; i < ModuleAPI.length(); i++) {

        let x = ModuleAPI.bodyX(i);
        let y = ModuleAPI.bodyY(i);

        let cell = cells[y * WIDTH + x];

        if (i === ModuleAPI.length() - 1) {
            cell.classList.add("head");
        } else {
            cell.classList.add("worm");
        }
    }

    // Draw food
    let fx = ModuleAPI.foodX();
    let fy = ModuleAPI.foodY();

    cells[fy * WIDTH + fx].classList.add("food");

    // Update scoreboard
    document.getElementById("score").innerText =
        ModuleAPI.score();

    document.getElementById("length").innerText =
        ModuleAPI.length();
}

// Generate random empty position
function randomPosition() {

    for (let i = 0; i < 300; i++) {

        let x = Math.floor(Math.random() * WIDTH);
        let y = Math.floor(Math.random() * HEIGHT);

        if (!ModuleAPI.occupied(x, y)) {
            return { x, y };
        }
    }

    return null;
}

// Generate new food
function spawnFood() {

    let position = randomPosition();

    if (position) {
        ModuleAPI.setFood(position.x, position.y);
    }
}

// Add random wall
function addRandomWall() {

    if (!running || paused) return;

    let position = randomPosition();

    if (position) {
        ModuleAPI.addWall(position.x, position.y);
    }

    renderGame();
}

// Movement
function gameLoop() {

    direction = nextDirection;

    let oldScore = ModuleAPI.score();

    let result = ModuleAPI.move(direction);

    if (result === 1) {
        renderGame();
        endGame();
        return;
    }

    // If ball eaten
    if (ModuleAPI.score() > oldScore) {
        spawnFood();
    }

    renderGame();
}

// Timer
function updateTimer() {

    seconds++;

    let minutes = Math.floor(seconds / 60);
    let remaining = seconds % 60;

    document.getElementById("timer").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(remaining).padStart(2, "0");
}

// Start game
function startGame() {

    if (!ModuleAPI) return;

    clearInterval(gameInterval);
    clearInterval(timerInterval);
    clearInterval(wallInterval);

    ModuleAPI.init();

    direction = 1;
    nextDirection = 1;

    seconds = 0;
    running = true;
    paused = false;

    document.getElementById("timer").innerText = "00:00";

    document.getElementById("status").innerText = "Playing";

    renderGame();

    gameInterval = setInterval(gameLoop, 180);
    timerInterval = setInterval(updateTimer, 1000);
    wallInterval = setInterval(addRandomWall, 7000);
}

// Pause game
function pauseGame() {

    if (!running) return;

    if (!paused) {

        paused = true;

        clearInterval(gameInterval);
        clearInterval(timerInterval);
        clearInterval(wallInterval);

        document.getElementById("status").innerText = "Paused";

    } else {

        paused = false;

        document.getElementById("status").innerText = "Playing";

        gameInterval = setInterval(gameLoop, 180);
        timerInterval = setInterval(updateTimer, 1000);
        wallInterval = setInterval(addRandomWall, 7000);
    }
}

// Game over
function endGame() {

    running = false;
    paused = false;

    clearInterval(gameInterval);
    clearInterval(timerInterval);
    clearInterval(wallInterval);

    document.getElementById("status").innerText =
        "GAME OVER!";

    alert(
        "Game Over!\nYour Score: " +
        ModuleAPI.score()
    );
}

// Keyboard controls
document.addEventListener("keydown", function(event) {

    let keys = {
        ArrowUp: 0,
        ArrowRight: 1,
        ArrowDown: 2,
        ArrowLeft: 3,
        w: 0, W: 0,
        d: 1, D: 1,
        s: 2, S: 2,
        a: 3, A: 3
    };

    if (keys[event.key] === undefined) return;

    event.preventDefault();

    let newDirection = keys[event.key];

    // Prevent reverse movement
    if (newDirection !== (direction + 2) % 4) {
        nextDirection = newDirection;
    }
});
