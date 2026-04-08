const menu = document.getElementById("menu");
const gameContainer = document.getElementById("game");
let currentMode = "";

document.getElementById("twoPlayerBtn").onclick = () => {
  menu.style.display = "none";
  currentMode = "two";
  startTwoPlayer();
};

document.getElementById("aiBtn").onclick = () => {
  menu.style.display = "none";
  currentMode = "ai";
  startAIPlayer();
};

let currentP5Instance = null; 

function startTwoPlayer() {
    
  if (currentP5Instance) {
    currentP5Instance.remove();
    currentP5Instance = null;
  }

  gameContainer.innerHTML = "";
  document.getElementById("result").innerText = "";
  document.getElementById("controls").style.display = "none";
  document.getElementById("tittle").innerText = "Two players";

  currentP5Instance = new p5((p) => {

    let gridColor = p.color(50, 50, 50, 150);
    let xColor = p.color(255, 50, 50);
    let oColor = p.color(76, 175, 80);
    let winColor = p.color(50, 100, 255, 200);
    let board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""]
    ];

    let players = ["X", "O"];
    let result
    let currentplayer;
    let available = []
    let winline = null;

    p.setup = function () {
      p.createCanvas(350, 350).parent("game");
      currentplayer = p.floor(p.random(players.length));
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          available.push([i, j])
        }
      }
      console.log(available);
    }

    p.nextTurn = function (spot) {

      let i = spot[0];
      let j = spot[1];

      board[i][j] = players[currentplayer];
      currentplayer = (currentplayer + 1) % players.length;
    }

    p.checkWinner = function () {
      let winner = null;
      let h = p.height / 3;
      let w = p.width / 3;

      // row check
      for (let i = 0; i < 3; i++) {
        if (board[i][0] == board[i][1] && board[i][1] == board[i][2] && board[i][0] != "") {
          winner = board[i][0];
          winline = [w / 4, i * h + h / 2, p.width - w / 4, i * h + h / 2]
        }
      }

      // column check
      for (let i = 0; i < 3; i++) {
        if (board[0][i] == board[1][i] && board[1][i] == board[2][i] && board[0][i] != "") {
          winner = board[0][i];
          winline = [i * w + w / 2, h / 4, i * w + w / 2, p.height - h / 4]
        }
      }

      // diagonal check 
      if (board[0][0] == board[1][1] && board[1][1] == board[2][2] && board[0][0] != "") {
        winner = board[0][0];
        winline = [w / 4, h / 4, p.width - w / 4, p.height - h / 4]
      }

      if (board[0][2] == board[1][1] && board[1][1] == board[2][0] && board[1][1] != "") {
        winner = board[0][2];
        winline = [p.width - w / 4, h / 4, w / 4, p.height - h / 4]
      }

      if (available.length == 0 && winner == null) {
        return "tie";
      } else {
        return winner;
      }
    }

    p.checkSublist = function (idx) {
      for (let i = 0; i < available.length; i++) {
        cur = available[i]

        if (cur[0] == idx[0] && cur[1] == idx[1]) {
          available.splice(i, 1)
          return true
        }
      }
      return false
    }

    p.mousePressed = function () {
      if (result != null) return;

      if (available.length > 0) {
        let clickX = p.mouseX;
        let clickY = p.mouseY;
        let idx = p.checkIndex(clickX, clickY);
        console.log(idx);
        if (p.checkSublist(idx)) {
          p.nextTurn(idx);
        }
      }
      result = p.checkWinner();
      if (result != null) {
        p.noLoop();
        let resultText = "";

        if (result === "tie") {
          resultText = "🤝 It's a Tie 🤝";
        } else {
          resultText = `🏆 Winner: ${result} 🏆`;
        }

        document.getElementById("result").innerText = resultText;
        document.getElementById("controls").style.display = "flex";
      }
    }

    p.checkIndex = function (x, y) {
      let w = p.width / 3;
      let h = p.height / 3;

      if (x < w && y < h)
        return [0, 0]
      if (x > w && x < w * 2 && y < h)
        return [0, 1];
      if (x > w * 2 && y < h)
        return [0, 2];
      if (x < w && y > h && y < h * 2)
        return [1, 0];
      if (x > w && x < w * 2 && y > h && y < h * 2)
        return [1, 1];
      if (x > w * 2 && y > h && y < h * 2)
        return [1, 2];
      if (x < w && y > h * 2)
        return [2, 0];
      if (x > w && x < w * 2 && y > h * 2)
        return [2, 1];
      if (x > w * 2 && y > h * 2)
        return [2, 2];
    }

    p.draw = function () {
      
      let w = p.width / 3;
      let h = p.height / 3;

      p.stroke(gridColor);
      p.strokeWeight(4);

      p.line(w, 0, w, p.height);
      p.line(w * 2, 0, w * 2, p.height);
      p.line(0, h, p.width, h);
      p.line(0, h * 2, p.width, h * 2);

      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          let x = w * j + w / 2;
          let y = h * i + h / 2;

          let spot = board[i][j];
          p.textSize(4);
          p.strokeWeight(4);

          if (spot == players[1]) {
            p.noFill();
            p.stroke(oColor);
            p.strokeWeight(8);
            p.ellipse(x, y, w / 2);

          }
          else if (spot == players[0]) {
            p.stroke(xColor);
            p.strokeWeight(8);
            let xr = w / 4;
            p.line(x - xr, y - xr, x + xr, y + xr);
            p.line(x + xr, y - xr, x - xr, y + xr,);
          }
        }
      }
      if (winline) {
        p.stroke(winColor);
        p.strokeWeight(15);
        p.line(winline[0], winline[1], winline[2], winline[3])
        p.strokeWeight(4)
      }
    }
  });
}

function startAIPlayer() {
  gameContainer.innerHTML = "";
  document.getElementById("result").innerText = "";
  document.getElementById("controls").style.display = "none";
  document.getElementById("tittle").innerText = "Player Vs Ai"
  new p5((p) => {
    let gridColor = p.color(50, 50, 50, 150);
    let xColor = p.color(255, 50, 50);
    let oColor = p.color(76, 175, 80);
    let winColor = p.color(50, 100, 255, 200);

    let board = [
      ['', '', ''],
      ['', '', ''],
      ['', '', '']
    ];

    let ai = 'X';
    let human = 'O';
    let currentPlayer = human;
    let winline = null;
    let gameEnded = false;
    let aimove = false;
    let w, h;

    const scores = {
      X: 1,
      O: -1,
      tie: 0
    };

    p.setup = function () {
      p.createCanvas(350, 350).parent("game");
      w = p.width / 3;
      h = p.height / 3;

      if (p.random() < 0.5) {
        currentPlayer = ai;
        setTimeout(() => {
          if (!gameEnded && currentPlayer === ai) {
            bestMove();
          }
        }, 400);
      } else {
        currentPlayer = human;
      }
    };

    function bestMove() {
      if (gameEnded || aimove ) return;
      aimove = true;

      let bestScore = -Infinity;
      let move;

      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (board[i][j] == '') {
            board[i][j] = ai;
            let score = minimax(0, false);
            board[i][j] = '';
            if (score > bestScore) {
              bestScore = score;
              move = { i, j };
            }
          }
        }
      }

      if (move) {
        board[move.i][move.j] = ai;
        currentPlayer = human;

        let result = checkWinner();
        if (result !== null) {
          gameEnded = true;
          p.noLoop();
          displayResult(result);
        }
      }
      aimove = false;
    }

    function minimax(depth, isMaximizing) {
      let res = getWinner(board);
      if (res !== null) {
        return scores[res];
      }
      if (isMaximizing) {
        let best = -Infinity;
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if (board[i][j] == '') {
              board[i][j] = ai;
              let score = minimax(depth + 1, false);
              board[i][j] = '';
              best = Math.max(score, best);
            }
          }
        }
        return best;
      } else {
        let best = Infinity;
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if (board[i][j] == '') {
              board[i][j] = human;
              let score = minimax(depth + 1, true);
              board[i][j] = '';
              best = Math.min(score, best);
            }
          }
        }
        return best;
      }
    }

    function getWinner(board) {
      // rows
      for (let i = 0; i < 3; i++) {
        if (board[i][0] && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
          return board[i][0];
        }
      }

      // cols
      for (let i = 0; i < 3; i++) {
        if (board[0][i] && board[0][i] === board[1][i] && board[1][i] === board[2][i]) {
          return board[0][i];
        }
      }

      // diagonals
      if (board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
        return board[0][0];
      }

      if (board[0][2] && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
        return board[0][2];
      }

      // tie
      let open = 0;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (board[i][j] === '') open++;
        }
      }

      if (open === 0) return "tie";

      return null;
    }

    function checkWinner() {
      winline = null;
      let h = p.height / 3;
      let w = p.width / 3;

      // row check
      for (let i = 0; i < 3; i++) {
        if (board[i][0] && board[i][0] == board[i][1] && board[i][1] == board[i][2]) {
          winline = [w / 4, i * h + h / 2, p.width - w / 4, i * h + h / 2]
          return board[i][0];
        }
      }

      // column check
      for (let i = 0; i < 3; i++) {
        if (board[0][i] && board[0][i] == board[1][i] && board[1][i] == board[2][i]) {
          winline = [i * w + w / 2, h / 4, i * w + w / 2, p.height - h / 4]
          return board[0][i];
        }
      }

      // diagonal check
      if (board[0][0] && board[0][0] == board[1][1] && board[1][1] == board[2][2]) {
        winline = [w / 4, h / 4, p.width - w / 4, p.height - h / 4]
        return board[0][0];
      }
      if (board[0][2] && board[0][2] == board[1][1] && board[1][1] == board[2][0]) {
        winline = [p.width - w / 4, h / 4, w / 4, p.height - h / 4]
        return board[0][2];
      }

      // tie
      let open = 0;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (board[i][j] === '') open++;
        }
      }

      if (open === 0) return 'tie';
      return null;
    }

    function displayResult(result) {
      let resultText = "";
      if (result === "tie") {
        resultText = "🤝 It's a Tie 🤝";
      } else {
        resultText = `🏆 Winner: ${result} 🏆`;
      }
      document.getElementById("result").innerText = resultText;
      document.getElementById("controls").style.display = "flex";
    }

    p.mousePressed = function () {
      if (gameEnded || aimove) return;

      if (currentPlayer === human) {
        let j = p.floor(p.mouseX / w);
        let i = p.floor(p.mouseY / h);

        if (i >= 0 && i < 3 && j >= 0 && j < 3 && board[i][j] == '') {
          board[i][j] = human;
          result = checkWinner();
          currentPlayer = ai;

          if (result != null) {
            gameEnded = true;
            p.noLoop();
            displayResult(result);

          } else {
            setTimeout(() => {
              if (!gameEnded && currentPlayer === ai) {
                bestMove();
                
                let resultAfterAI = checkWinner();
                if (resultAfterAI !== null) {
                  gameEnded = true;
                  p.noLoop();
                  displayResult(resultAfterAI);
                }
              }
            }, 1000);
          }
        }
      }
    };

    p.draw = function () {
      
      p.stroke(gridColor);
      p.strokeWeight(4);
      // grid
      p.line(w, 0, w, p.height);
      p.line(w * 2, 0, w * 2, p.height);
      p.line(0, h, p.width, h);
      p.line(0, h * 2, p.width, h * 2);

      // draw X O
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          let x = j * w + w / 2;
          let y = i * h + h / 2;

          if (board[i][j] === human) {
            p.noFill();
            p.stroke(oColor);
            p.strokeWeight(8);
            p.ellipse(x, y, w / 2);
          } else if (board[i][j] === ai) {
            p.stroke(xColor);
            p.strokeWeight(8);
            let r = w / 4;
            p.line(x - r, y - r, x + r, y + r);
            p.line(x + r, y - r, x - r, y + r);
          }
        }
      }
      if (winline != null) {
        let currentResult = checkWinner();

        if (currentResult !== null && currentResult !== 'tie') {
          p.stroke(winColor);
          p.strokeWeight(15);
          p.line(winline[0], winline[1], winline[2], winline[3]);
          p.strokeWeight(4);
        }
      }
    };
  });
}

document.getElementById("playAgain").onclick = () => {
  if (currentMode === "two") {
    startTwoPlayer();
  } else {
    startAIPlayer();
  }
};

document.getElementById("homeBtn").onclick = () => {
  document.getElementById("result").innerText = "";
  document.getElementById("controls").style.display = "none";
  gameContainer.innerHTML = "";

  menu.style.display = "flex";
  document.getElementById("tittle").innerText = "";
};