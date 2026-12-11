# Tic Tac Toe Game | Minimax AI

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![p5.js](https://img.shields.io/badge/p5.js-ED225D?logo=p5dotjs&logoColor=white)
![AI](https://img.shields.io/badge/AI-Minimax-purple)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)

## Overview

An interactive browser-based Tic Tac Toe game developed using HTML, CSS, JavaScript, and p5.js.

The application supports both local two-player gameplay and single-player gameplay against an intelligent AI opponent powered by the Minimax algorithm.

The AI recursively evaluates possible game states to determine an optimal move, making it a challenging opponent for human players.

This project demonstrates frontend development, game development, recursive algorithms, artificial intelligence, and interactive graphics programming.

## Live Demo

[Play Tic Tac Toe Online](https://tic-tac-toe-game-omega-pink.vercel.app/)

## Key Features

- Local two-player gameplay.
- Single-player mode against AI.
- Minimax-based AI decision-making.
- Interactive 3×3 game board.
- Canvas-based graphics using p5.js.
- Randomized starting player.
- Automatic winner detection.
- Automatic draw detection.
- Winning combination highlighting.
- Invalid move prevention.
- Automatic turn management.
- Play Again functionality.
- Home menu navigation.
- Browser-based gameplay without installation.

## Game Modes

### 1. Two Player Mode

Two human players compete against each other on the same device.

- Players use X and O symbols.
- The starting player is selected randomly.
- Players take turns selecting empty cells.
- The system automatically detects wins and draws.
- Winning combinations are visually highlighted.

### 2. Player vs AI Mode

A human player competes against a computer-controlled opponent.

| Participant | Symbol |
|-------------|--------|
| Human | O |
| AI | X |

The AI uses the Minimax algorithm to evaluate possible moves and select an optimal move based on the current game state.

The starting player is selected randomly to provide different gameplay experiences.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and visual presentation |
| JavaScript | Game logic and AI implementation |
| p5.js | Canvas rendering and interactive graphics |
| Minimax Algorithm | AI decision-making |
| DOM Manipulation | Interface updates and event handling |
| Git & GitHub | Version control |
| Vercel | Hosting and deployment |

## System Architecture

```mermaid
flowchart TD
    A[Main Menu] --> B{Select Game Mode}
    B -->|Two Players| C[Local Multiplayer]
    B -->|AI Player| D[Player vs AI]
    C --> E[Player Move]
    D --> E
    E --> F[Validate Move]
    F --> G[Update Game Board]
    G --> H{Check Game Result}
    H -->|Win or Draw| I[Display Result]
    H -->|Continue| J{Game Mode}
    J -->|Two Players| K[Switch Player]
    J -->|AI Mode| L[Minimax Algorithm]
    L --> M[Select Optimal Move]
    M --> G
    K --> E
    I --> N[Play Again or Home]
```

## Artificial Intelligence Implementation

### Minimax Algorithm

Minimax is a recursive decision-making algorithm commonly used in two-player, zero-sum games.

The algorithm explores possible future game states and determines the best available move by assuming that both players attempt to play optimally.

The AI acts as the maximizing player, while the human acts as the minimizing player.

### Evaluation Function

The game assigns the following scores to terminal game states:

| Game Result | Score |
|-------------|-------|
| AI Wins | +1 |
| Human Wins | -1 |
| Draw | 0 |

The AI attempts to maximize the evaluation score, while the human player's simulated moves minimize it.

### How Minimax Works

1. Identify all available positions on the board.
2. Simulate an AI move in each available position.
3. Recursively explore possible future moves.
4. Evaluate terminal game states.
5. Undo simulated moves using backtracking.
6. Compare the evaluation scores.
7. Select the move with the highest score.
8. Update the actual game board.

### Algorithm Visualization

```mermaid
flowchart TD
    A[Current Game State] --> B[Maximizing Player - AI]
    B --> C[Possible Move 1]
    B --> D[Possible Move 2]
    B --> E[Possible Move 3]
    C --> F[Minimizing Player]
    D --> G[Minimizing Player]
    E --> H[Minimizing Player]
    F --> I[Evaluate Future States]
    G --> J[Evaluate Future States]
    H --> K[Evaluate Future States]
    I --> L[Compare Scores]
    J --> L
    K --> L
    L --> M[Select Best Move]
```

### Algorithm Complexity

| Complexity | Description |
|------------|-------------|
| Time Complexity | O(b^d) |
| Auxiliary Space Complexity | O(d) |

Where:

- `b` represents the branching factor.
- `d` represents the maximum search depth.

For Tic Tac Toe, the maximum search depth is nine moves.

The implementation uses recursive search and modifies the board temporarily during evaluation before restoring its previous state.

## Game Logic

### Board Representation

The game board is represented using a two-dimensional JavaScript array.

```javascript
let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];
```

Each position represents an empty cell or a move made by X or O.

### Winner Detection

The game evaluates eight possible winning combinations:

- Three horizontal rows.
- Three vertical columns.
- Two diagonals.

A player wins when three matching symbols occupy a complete row, column, or diagonal.

### Draw Detection

A draw is declared when all nine positions are occupied and neither player has achieved a winning combination.

## Graphics Rendering

The project uses p5.js version 1.9.0 for interactive graphics.

The graphics implementation includes:

- A 350 × 350 pixel canvas.
- Three-by-three grid rendering.
- Red X symbols.
- Green O symbols.
- Blue winning-line highlighting.
- Mouse interaction handling.
- Dynamic game board updates.

## Project Structure

```text
Tic-Tac-Toe-Game/
│
├── index.html
├── style.css
├── app.js
├── background image.png
├── tic-tac-toe.png
└── README.md
```

## File Description

| File | Description |
|------|-------------|
| index.html | Main application structure and game controls |
| style.css | Website styling and visual layout |
| app.js | Game logic, AI algorithm, and canvas rendering |
| background image.png | Background image asset |
| tic-tac-toe.png | Website favicon |
| README.md | Project documentation |

## Installation and Setup

### Prerequisites

- A modern web browser.
- Git (optional).
- Internet connection to load the p5.js library from its CDN.

No backend server, database, API key, or npm installation is required.

### 1. Clone the Repository

```bash
git clone https://github.com/VivekSumanx17/Tic-Tac-Toe-Game.git
```

### 2. Navigate to the Project Directory

```bash
cd Tic-Tac-Toe-Game
```

### 3. Run the Application

Open the following file directly in your browser:

```text
index.html
```

Alternatively, open the project in Visual Studio Code and launch `index.html` using the Live Server extension.

## How to Play

1. Open the application.
2. Select Two Players or AI Player mode.
3. Click an empty cell to place your symbol.
4. Wait for the opponent's move.
5. Complete a row, column, or diagonal to win.
6. View the final game result.
7. Select Play Again to start another match or Home to return to the main menu.

## Technical Highlights

- Classical AI implementation using Minimax.
- Recursive game-state exploration.
- Backtracking and state restoration.
- Maximizing and minimizing decision logic.
- Two-dimensional array manipulation.
- Event-driven JavaScript programming.
- Dynamic DOM manipulation.
- Canvas-based graphics rendering.
- Game-state management.
- Input validation.
- Static web application deployment.

## Deployment

The application is deployed on Vercel.

### Deploy Your Own Version

1. Fork or clone this repository.
2. Sign in to Vercel.
3. Create a new project.
4. Import the GitHub repository.
5. Select Other as the framework preset.
6. Leave the build command empty.
7. Deploy the static website.

The project does not require a separate build process.

## Limitations

- Supports only a standard 3×3 board.
- Multiplayer mode is limited to the same device.
- No persistent score tracking.
- No configurable AI difficulty levels.
- Minimax does not currently implement Alpha-Beta Pruning.
- The application depends on a CDN-hosted p5.js library.

## Future Improvements

- Alpha-Beta Pruning optimization.
- Easy, Medium, and Hard AI difficulty levels.
- Persistent scoreboard using Local Storage.
- Online multiplayer functionality.
- Improved mobile responsiveness.
- Sound effects and gameplay animations.
- Dark and light themes.
- Player name customization.
- Undo and redo functionality.
- Larger game board options.
- Game history tracking.

## Learning Outcomes

This project provides practical experience in:

- Artificial Intelligence algorithms.
- Minimax and adversarial search.
- Recursion and backtracking.
- Data structures and algorithms.
- JavaScript programming.
- Frontend development.
- Interactive graphics programming.
- Game development.
- Web application deployment.

## Author

**Vivek Suman**

Passionate about Artificial Intelligence, Software Development, Data Structures, Algorithms, and building interactive applications.

- GitHub: [VivekSumanx17](https://github.com/VivekSumanx17)
- Portfolio: [Developer Portfolio](https://portfolio-zeta-mauve-y8av122bey.vercel.app/)

---

If you enjoy this project, consider giving the repository a star.

**Designed and Developed by Vivek Suman**
