const board = document.getElementById("game-board");
const resetBtn = document.getElementById("reset");

const cards = ["🍎","🍎","🍌","🍌","🍇","🍇","🍒","🍒"];
let first = null;
let second = null;

function shuffle(arr) {
  return arr.sort(() => 0.5 - Math.random());
}

function startGame() {
  board.innerHTML = "";
  shuffle(cards).forEach(icon => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = "?";
    card.onclick = () => flip(card, icon);
    board.appendChild(card);
  });
}

function flip(card, icon) {
  if (card.textContent !== "?") return;
  card.textContent = icon;

  if (!first) {
    first = card;
  } else {
    second = card;
    check();
  }
}

function check() {
  if (first.textContent === second.textContent) {
    first = second = null;
  } else {
    setTimeout(() => {
      first.textContent = "?";
      second.textContent = "?";
      first = second = null;
    }, 800);
  }
}

resetBtn.onclick = startGame;
startGame();
