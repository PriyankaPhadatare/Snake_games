# 🐍 Wormsurve – Worm Survival Game

## 📌 Project Overview

Wormsurve is a simple interactive browser-based game developed using Data Structures and Algorithms (DSA).

The player controls a worm inside a square arena. The worm eats food to increase its length and must avoid walls and obstacles to survive.

This project demonstrates the practical implementation of the **Queue (FIFO – First In, First Out)** data structure.

## 🎯 Objectives

- To understand the Queue data structure.
- To implement FIFO operations using arrays in C.
- To develop an interactive game using HTML, CSS and JavaScript.
- To demonstrate enqueue and dequeue operations.
- To understand real-time movement and collision detection.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| C Language | Queue implementation and game logic |
| HTML | Game structure |
| CSS | Game design and styling |
| JavaScript | User interaction and game control |
| WebAssembly (Emscripten) | Connecting C with JavaScript |
| VS Code | Development environment |

## 📂 Project Structure

```text
DSAmini_project/
│
├── game.c          # C program and Queue implementation
├── game.js         # Generated JavaScript WebAssembly module
├── game.wasm       # Compiled WebAssembly file
├── index.html      # Main game webpage
├── style.css       # Game styling
├── app.js          # Game controls and JavaScript logic
├── README.md       # Project documentation
│
└── output/         # Generated output files (if used)
```

## 🧠 Data Structure Used

### Queue (FIFO)

The worm's body is stored using a Queue data structure.

- **Enqueue:** Adds a new head position when the worm moves.
- **Dequeue:** Removes the oldest tail position when the worm moves without eating food.
- **Front:** Represents the current head of the worm.
- **Rear:** Represents the tail of the worm.

### Queue Operations

1. Create – Initialize the worm.
2. Insert – Add a new head position.
3. Delete – Remove the oldest body segment.
4. Display – Show the current worm body and length.
5. Update – Update the worm's position during movement.

## 🎮 Game Rules

1. Control the worm using the arrow keys.
2. Eat food to increase the worm's length.
3. Avoid walls and obstacles.
4. The worm grows when it eats food.
5. The game ends when the worm collides with a wall or itself.

## ⚙️ Installation and Execution

### Step 1: Install Requirements

- Visual Studio Code
- Emscripten SDK
- A modern web browser
- Live Server extension in VS Code

### Step 2: Activate Emscripten

Open CMD and navigate to your Emscripten folder.

Run:

```cmd
emsdk.bat activate latest
```

### Step 3: Compile C Code

Open the project folder in VS Code and activate the Emscripten environment in your terminal.

Run the compilation command:

```cmd
emcc game.c -O2 -s WASM=1 -s MODULARIZE=1 -s EXPORT_NAME=createWormModule -s EXPORTED_FUNCTIONS=_initGame,_getLength,_getScore,_getGameOver,_getFoodX,_getFoodY,_getBodyX,_getBodyY,_isWall,_isOccupied,_addWall,_setFood,_moveWorm -s EXPORTED_RUNTIME_METHODS=ccall,cwrap -o game.js
```

### Step 4: Run the Game

1. Open `index.html` in VS Code.
2. Click **Go Live**.
3. The game will open in your browser.
4. Click Start / Restart to play.

## 🧪 Testing

| Test Case | Input / Action | Expected Result |
|---|---|---|
| Start Game | Click Start | Game starts |
| Move Up | Press ↑ | Worm moves upward |
| Move Down | Press ↓ | Worm moves downward |
| Move Left | Press ← | Worm moves left |
| Move Right | Press → | Worm moves right |
| Eat Food | Move onto food | Worm grows |
| Pause | Click Pause | Game pauses |
| Wall Collision | Hit a wall | Game ends |
| Self Collision | Hit own body | Game ends |

## 📊 Expected Outcomes

- Successful implementation of Queue using arrays.
- Understanding of FIFO operations.
- Interactive worm movement.
- Food collection and worm growth.
- Real-time collision detection.
- Practical understanding of DSA concepts.

## 👩‍💻 Project Information

**Project Title:** Wormsurve – Worm Survival Game

**Subject:** Data Structures and Algorithms

**Programming Language:** C

**Frontend:** HTML, CSS and JavaScript

**Data Structure:** Queue (FIFO)

**Development Tool:** Visual Studio Code

## 🏁 Conclusion

Wormsurve demonstrates the practical application of the Queue data structure through an interactive game. The project helps understand FIFO operations, insertion, deletion, and real-time data management using C programming.

It also demonstrates how C programming can be integrated with web technologies using WebAssembly.
<img width="1917" height="1020" alt="image" src="https://github.com/user-attachments/assets/8f5dc267-0d3b-4ba0-a4c1-cb5e4cec0b9b" />
