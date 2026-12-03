

#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define WIDTH 20
#define HEIGHT 20
#define MAX_SIZE (WIDTH * HEIGHT)
#define MAX_WALLS 50

// Point structure
typedef struct {
    int x;
    int y;
} Point;

// Queue storage
Point body[MAX_SIZE];

int front = 0;
int length = 0;

// Game variables
int score = 0;
int gameOver = 0;

Point food;

Point walls[MAX_WALLS];
int wallCount = 0;

// Function declarations
void enqueue(Point p);
void dequeue(void);
void generateFood(void);
void initGame(void);

int getLength(void);
int getScore(void);
int getGameOver(void);

int getFoodX(void);
int getFoodY(void);

int getBodyX(int index);
int getBodyY(int index);

int isWall(int x, int y);
int isOccupied(int x, int y);

int addWall(int x, int y);
int setFood(int x, int y);

int moveWorm(int dx, int dy);


// Get queue element
Point getSegment(int index) {
    Point empty = {-1, -1};

    if (index < 0 || index >= length) {
        return empty;
    }

    return body[(front + index) % MAX_SIZE];
}


// ENQUEUE: Add new worm head at rear
void enqueue(Point p) {

    if (length >= MAX_SIZE) {
        gameOver = 1;
        return;
    }

    int rear = (front + length) % MAX_SIZE;

    body[rear] = p;
    length++;
}


// DEQUEUE: Remove oldest worm segment
void dequeue(void) {

    if (length <= 0) {
        return;
    }

    front = (front + 1) % MAX_SIZE;
    length--;
}


// Check wall collision
int isWall(int x, int y) {

    if (x < 0 || x >= WIDTH ||
        y < 0 || y >= HEIGHT) {
        return 1;
    }

    for (int i = 0; i < wallCount; i++) {

        if (walls[i].x == x && walls[i].y == y) {
            return 1;
        }
    }

    return 0;
}


// Check whether position contains worm or wall
int isOccupied(int x, int y) {

    if (isWall(x, y)) {
        return 1;
    }

    for (int i = 0; i < length; i++) {

        Point p = getSegment(i);

        if (p.x == x && p.y == y) {
            return 1;
        }
    }

    return 0;
}


// Generate food at a free position
void generateFood(void) {

    int attempts = 0;

    while (attempts < 1000) {

        int x = rand() % WIDTH;
        int y = rand() % HEIGHT;

        if (!isOccupied(x, y)) {

            food.x = x;
            food.y = y;

            return;
        }

        attempts++;
    }

    gameOver = 1;
}


// CREATE: Initialize game
void initGame(void) {

    front = 0;
    length = 0;

    score = 0;
    gameOver = 0;

    wallCount = 0;

    srand((unsigned int)time(NULL));

    // Initial worm body
    Point p;

    p.x = 5;
    p.y = 10;
    enqueue(p);

    p.x = 6;
    p.y = 10;
    enqueue(p);

    p.x = 7;
    p.y = 10;
    enqueue(p);

    p.x = 8;
    p.y = 10;
    enqueue(p);

    generateFood();
}


// READ: Get worm length
int getLength(void) {
    return length;
}


// READ: Get score
int getScore(void) {
    return score;
}


// READ: Get game status
int getGameOver(void) {
    return gameOver;
}


// READ: Get food X position
int getFoodX(void) {
    return food.x;
}


// READ: Get food Y position
int getFoodY(void) {
    return food.y;
}


// READ: Get worm segment X position
int getBodyX(int index) {

    Point p = getSegment(index);

    return p.x;
}


// READ: Get worm segment Y position
int getBodyY(int index) {

    Point p = getSegment(index);

    return p.y;
}


// UPDATE: Add a wall
int addWall(int x, int y) {

    if (x < 0 || x >= WIDTH ||
        y < 0 || y >= HEIGHT) {
        return 0;
    }

    if (wallCount >= MAX_WALLS) {
        return 0;
    }

    if (isOccupied(x, y)) {
        return 0;
    }

    if (x == food.x && y == food.y) {
        return 0;
    }

    walls[wallCount].x = x;
    walls[wallCount].y = y;

    wallCount++;

    return 1;
}


// UPDATE: Set food position
int setFood(int x, int y) {

    if (x < 0 || x >= WIDTH ||
        y < 0 || y >= HEIGHT) {
        return 0;
    }

    if (isOccupied(x, y)) {
        return 0;
    }

    food.x = x;
    food.y = y;

    return 1;
}


// UPDATE: Move worm
// dx = -1 (left), 1 (right)
// dy = -1 (up), 1 (down)
int moveWorm(int dx, int dy) {

    if (gameOver || length == 0) {
        return 0;
    }

    if (abs(dx) + abs(dy) != 1) {
        return 0;
    }

    // Current head is the newest segment
    Point head = getSegment(length - 1);

    Point newHead;

    newHead.x = head.x + dx;
    newHead.y = head.y + dy;

    // Check wall collision
    if (isWall(newHead.x, newHead.y)) {
        gameOver = 1;
        return 0;
    }

    // Check whether food is eaten
    int eating = (
        newHead.x == food.x &&
        newHead.y == food.y
    );

    // Check collision with worm body
    // If not eating, the oldest tail can move away
    int checkLength = eating ? length : length - 1;

    for (int i = 0; i < checkLength; i++) {

        Point p = getSegment(i);

        if (p.x == newHead.x && p.y == newHead.y) {
            gameOver = 1;
            return 0;
        }
    }

    // If food is not eaten, remove oldest segment
    if (!eating) {
        dequeue();
    }

    // Add new head
    enqueue(newHead);

    // If food is eaten, grow the worm
    if (eating) {

        score++;

        generateFood();
    }

    return 1;
}
