import {
    fetchEventAndLaws,
} from '/assets/js/fetchData.js';


const lawsData = await fetchEventAndLaws();
const rawPlayerData = localStorage.getItem("playerData");

if (rawPlayerData && Array.isArray(lawsData)) {
    const playerData = JSON.parse(rawPlayerData);
    if (playerData.index < lawsData.length && playerData.credits > 0) {
        const divContainer = document.getElementById("buttons-box");
        const resumeGameButton = document.createElement("a");
        resumeGameButton.href = "/pages/en/game.html";
        resumeGameButton.textContent = "Resume Game";
        divContainer.appendChild(resumeGameButton);
    }
}

const newGameButton = document.getElementById('new-game');

function newGame() {
    localStorage.removeItem("playerData");
}

newGameButton.addEventListener('click',newGame)