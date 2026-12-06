const WORDS = ["apple", "brain", "chair", "dance", "eagle", "flame", "grape", "house", "piano", "child", "pizza"];
const secret = WORDS[Math.floor(Math.random() * WORDS.length)];
let tries = 0;
let over = false;

function play() {
  const input = document.getElementById("guess");
  const result = document.getElementById("result");
  const guess = input.value.trim().toLowerCase();
  if (over) return;

  if (!/^[a-z]{5}$/.test(guess)) {
    result.textContent = "Please type a 5-letter word.";
    return;
  }

  tries++;
  const row = document.createElement("div");
  row.className = "row";
  for (let i = 0; i < 5; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    if (guess[i] === secret[i]) tile.classList.add("right");
    else if (secret.includes(guess[i])) tile.classList.add("close");
    tile.textContent = guess[i].toUpperCase();
    row.appendChild(tile);
  }
  document.getElementById("board").appendChild(row);
  input.value = "";

  if (guess === secret) {
    result.textContent = `You got it in ${tries} ${tries === 1 ? "try" : "tries"}!`;
    over = true;
  } else if (tries === 6) {
    result.textContent = `Out of tries! The word was "${secret}".`;
    over = true;
  } else {
    result.textContent = `${6 - tries} tries left.`;
  }
}

document.getElementById("guess").addEventListener("keydown", (e) => {
  if (e.key === "Enter") play();
});
