const character = {
  name: "Snortleblat",
  class: "Swamp Beast Diplomat",
  level: 5,
  health: 100,
  image: "https://andejuli.github.io/wdd131/character_card/snortleblat.webp",

  attacked() {
    this.health -= 20;

    if (this.health <= 0) {
      this.health = 0;
      alert(`${this.name} has died!`);
    }
  },

  levelUp() {
    this.level += 1;
  }
};

const savedCharacter = localStorage.getItem("character");

if (savedCharacter) {
  const savedData = JSON.parse(savedCharacter);

  character.level = savedData.level;
  character.health = savedData.health;
}

function displayCharacter() {
  document.querySelector("#character-name").textContent = character.name;
  document.querySelector("#character-class").textContent = character.class;
  document.querySelector("#character-level").textContent = character.level;
  document.querySelector("#character-health").textContent = character.health;
}

function saveCharacter() {
  localStorage.setItem("character", JSON.stringify(character));
}

document.querySelector("#attack-button").addEventListener("click", function () {
  character.attacked();
  saveCharacter();
  location.reload();
});

document.querySelector("#level-button").addEventListener("click", function () {
  character.levelUp();
  saveCharacter();
  location.reload();
});

displayCharacter();
