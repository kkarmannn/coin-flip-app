let heads = 0;
let tails = 0;

function flipCoin() {
  const coin = document.getElementById("coin");
  const sound = document.getElementById("flipSound");
  const headsText = document.getElementById("headsCount");
  const tailsText = document.getElementById("tailsCount");

  // Restart sound every time
  sound.currentTime = 0;
  sound.play();

  const random = Math.random();

  if (random < 0.5) {
    coin.src = "heads.png";
    heads++;
    headsText.textContent = heads;
  } else {
    coin.src = "tails.png";
    tails++;
    tailsText.textContent = tails;
  }
}