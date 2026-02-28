function flipCoin() {
  const coin = document.getElementById("coin");
  const random = Math.random();

  if (random < 0.5) {
    coin.src = "heads.png";
  } else {
    coin.src = "tails.png";
  }
}