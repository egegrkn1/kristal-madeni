
let money = 0;
let power = 1;
let reputation = 0;
let drillIncome = 0;
let laserIncome = 0;

let pickaxeLevel = 0;
let drillLevel = 0;
let laserLevel = 0;

const moneyText = document.getElementById("money");
const powerText = document.getElementById("power");
const reputationText = document.getElementById("reputation");
const crystal = document.getElementById("crystal");
const message = document.getElementById("message");

const pickaxes = [
  { name: "Taş Kazma", cost: 50, power: 2 },
  { name: "Demir Kazma", cost: 200, power: 5 },
  { name: "Altın Kazma", cost: 750, power: 12 },
  { name: "Elmas Kazma", cost: 2500, power: 30 },
  { name: "Kristal Kazma", cost: 10000, power: 75 },
  { name: "Kozmik Kazma", cost: 50000, power: 200 }
];

function saveGame() {
  localStorage.setItem("kristalMadeniSave", JSON.stringify({
    money, power, reputation,
    drillLevel, laserLevel, pickaxeLevel
  }));
}

function loadGame() {
  const saved = localStorage.getItem("kristalMadeniSave");

  if (!saved) return;

  try {
    const data = JSON.parse(saved);
    money = Number(data.money) || 0;
    power = Number(data.power) || 1;
    reputation = Number(data.reputation) || 0;
    drillLevel = Number(data.drillLevel) || 0;
    laserLevel = Number(data.laserLevel) || 0;
    pickaxeLevel = Number(data.pickaxeLevel) || 0;
  } catch {
    localStorage.removeItem("kristalMadeniSave");
  }
}

function updateScreen() {
  moneyText.textContent = Math.floor(money).toLocaleString("tr-TR");
  powerText.textContent = power.toLocaleString("tr-TR");
  reputationText.textContent = reputation.toLocaleString("tr-TR");

  const pickaxe = pickaxes[pickaxeLevel];

  document.getElementById("buyPickaxe").textContent =
    pickaxe
      ? `${pickaxe.name} — ${pickaxe.cost.toLocaleString("tr-TR")} 💰`
      : "En güçlü kazmaya ulaştın!";

  document.getElementById("buyPickaxe").disabled =
    !pickaxe || money < pickaxe.cost;

  document.getElementById("buyDrill").textContent =
    `Otomatik Matkap Seviye ${drillLevel} — ${250 * (drillLevel + 1)} 💰`;

  document.getElementById("buyDrill").disabled =
    money < 250 * (drillLevel + 1);

  document.getElementById("buyLaser").textContent =
    `Lazer Seviye ${laserLevel} — ${1000 * (laserLevel + 1)} 💰`;

  document.getElementById("buyLaser").disabled =
    money < 1000 * (laserLevel + 1);
}

function earn(amount) {
  money += amount;
  reputation += amount * 0.01;
  updateScreen();
  saveGame();
}

function mineCrystal() {
  earn(power);
  message.textContent = `+${power} 💰 kazandın!`;
  crystal.style.transform = "scale(0.9) rotate(-8deg)";

  setTimeout(() => {
    crystal.style.transform = "";
  }, 120);
}

crystal.addEventListener("click", mineCrystal);

crystal.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    mineCrystal();
  }
});

document.getElementById("buyPickaxe").addEventListener("click", () => {
  const item = pickaxes[pickaxeLevel];

  if (!item || money < item.cost) return;

  money -= item.cost;
  power = item.power;
  pickaxeLevel++;

  message.textContent = `${item.name} satın alındı!`;
  updateScreen();
  saveGame();
});

document.getElementById("buyDrill").addEventListener("click", () => {
  const cost = 250 * (drillLevel + 1);

  if (money < cost) return;

  money -= cost;
  drillLevel++;
  drillIncome = drillLevel * 2;

  message.textContent = "Otomatik matkap geliştirildi!";
  updateScreen();
  saveGame();
});

document.getElementById("buyLaser").addEventListener("click", () => {
  const cost = 1000 * (laserLevel + 1);

  if (money < cost) return;

  money -= cost;
  laserLevel++;
  laserIncome = laserLevel * 10;

  message.textContent = "Lazer sistemi geliştirildi!";
  updateScreen();
  saveGame();
});

setInterval(() => {
  const income = drillIncome + laserIncome;

  if (income > 0) {
    earn(income);
  }
}, 1000);

loadGame();

drillIncome = drillLevel * 2;
laserIncome = laserLevel * 10;

updateScreen();
