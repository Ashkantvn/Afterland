const rawPlayerData = localStorage.getItem("playerData");
if (rawPlayerData) {
    const playerData = JSON.parse(rawPlayerData);
    const winningContainer = document.getElementById("won");
    const loosingContainer = document.getElementById("lost");
    if (playerData.credits > 0) {
        winningContainer.style.display = "block";
        loosingContainer.style.display = "none";
    } else if (playerData.credits === 0) {
        winningContainer.style.display = "none";
        loosingContainer.style.display = "block";
    }
}
