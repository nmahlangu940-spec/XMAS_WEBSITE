const openGift = document.getElementById("openGift");
const giftBox = document.getElementById("giftBox");
const surprise = document.getElementById("surprise");

if (openGift && giftBox && surprise) {
  openGift.addEventListener("click", () => {
    giftBox.style.display = "none";
    surprise.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const fortunes = [
  "Santa predicts unexpected happiness coming your way! 🎅",
  "Your next chapter forecast: more laughter and new opportunities! ✨",
  "A very important elf has confirmed that you are appreciated. 🧝",
  "Your Christmas mission: eat something delicious and enjoy yourself! 🍪",
  "Breaking news: you are officially on Santa's nice list! 🎄",
  "Santa says your presence is a present to the people around you! 🎁"
];
const funButton = document.getElementById("funButton");
const fortune = document.getElementById("fortune");
if (funButton && fortune) {
  funButton.addEventListener("click", () => {
    fortune.textContent = fortunes[Math.floor(Math.random() * fortunes.length)];
  });
}

const snow = document.getElementById("snow");
if (snow) {
  for (let i = 0; i < 45; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (Math.random() * 12 + 8) + "px";
    flake.style.animationDuration = (Math.random() * 8 + 5) + "s";
    flake.style.animationDelay = Math.random() * 8 + "s";
    snow.appendChild(flake);
  }
}
