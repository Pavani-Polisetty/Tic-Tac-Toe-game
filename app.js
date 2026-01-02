let boxes = document.querySelectorAll(".box");
let resetButton = document.getElementById("reset-button");
let newButton = document.getElementById("new-button");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");

let turn0 = true;
let moveCount = 0;

const winPatterns = [
  // Winning combinations
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // Rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // Columns
  [0, 4, 8],
  [2, 4, 6],
  // Diagonals
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    moveCount++;
    checkWinner();
  });
});

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgcontainer.classList.add("hide");
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratualations Player ${winner} won!`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let patterns of winPatterns) {
    let box0 = boxes[patterns[0]].innerText;
    let box1 = boxes[patterns[1]].innerText;
    let box2 = boxes[patterns[2]].innerText;

    if (box0 != "" && box1 != "" && box2 != "") {
      if (box0 === box1 && box1 === box2) {
        showWinner(box0);
      }
    }
    if (moveCount === 9) {
      showDraw();
    }
  }
};
const showDraw = () => {
  msg.innerText = `No one won the game! It's a draw.`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};

newButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);
