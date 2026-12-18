// fetch data from json files
async function fetchEventAndLaws() {
    try {
        const response = await fetch('/data/eventsAndLaws.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
        return null;
    }
}

async function fetchConsequences() {
    try {
        const response = await fetch('/data/consequences.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
        return null;
    }
}

async function fetchStatistics() {
    try {
        const response = await fetch('/data/statistics.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
        return null;
    }
}

// get data from local storage
let playerData = {};
if (!localStorage.getItem('playerData')) {
    const initialData = { index: 0, credits: 100 };
    localStorage.setItem('playerData', JSON.stringify(initialData));
    playerData = initialData;
} else {
    playerData = JSON.parse(localStorage.getItem('playerData'));
}

// dom data
const phaseNumberElement = document.getElementById('phase-number');
const creditNumberElement = document.getElementById('credit-number');
const creditBarElement = document.getElementById('credit-bar');
const modal = document.getElementById("modal");
const closeButton = document.getElementById("modal-close");
const statisticGroupReportPolygon = document.getElementById("statistic-group-report");
const publicOpinionPolygon = document.getElementById("public-opinion");
const legislationPolygon = document.getElementById("legislation");
const polygons = [statisticGroupReportPolygon, publicOpinionPolygon, legislationPolygon];

// game's data
const lawsData = await fetchEventAndLaws();
const consequencesData = await fetchConsequences();
const statisticsData = await fetchStatistics();

function clampCredits(value) {
    return Math.max(0, Math.min(100, value));
}

function updateCreditUI() {
    playerData.credits = clampCredits(playerData.credits);
    creditNumberElement.textContent = playerData.credits;
    creditBarElement.style.width = `${playerData.credits}%`;
}

function updatePhaseUI() {
    const currentLaw = lawsData[playerData.index];
    if (!currentLaw) return;

    const phaseText = `Phase ${lawsData.length - 1}`;
    phaseNumberElement.textContent =
        playerData.index === lawsData.length - 1 ? "Final Phase" : phaseText;
}

function savePlayerData() {
    localStorage.setItem('playerData', JSON.stringify(playerData));
}

function checkGameOver() {
    if (!Array.isArray(lawsData)) return true;
    if (playerData.index > lawsData.length - 1 || playerData.credits <= 0) {
        window.location.href = "/pages/en/game-over.html";
        return true;
    }
    return false;
}

if (!checkGameOver()) {
    updateCreditUI();
    updatePhaseUI();
}

function showConsequence(contentContainer, optionsContainer, optionIndex) {
    contentContainer.innerHTML = "";
    optionsContainer.innerHTML = "";
    modal.querySelector(".modal-title").textContent = "Consequences";

    const currentConsequence = consequencesData[playerData.index].options[optionIndex];
    contentContainer.textContent = currentConsequence.consequence;

    const paragraph = document.createElement("p");
    paragraph.innerHTML = `
        Support: ${currentConsequence.support}% <br>
        Neutral: ${currentConsequence.neutral}% <br>
        Opposition: ${currentConsequence.opposition}%
    `;

    const creditChange = currentConsequence.support - currentConsequence.opposition;
    playerData.credits = clampCredits(playerData.credits + creditChange);
    updateCreditUI();

    const creditChangeParagraph = document.createElement("p");
    creditChangeParagraph.textContent = `Credit Change: ${creditChange}`;

    contentContainer.appendChild(paragraph);
    contentContainer.appendChild(creditChangeParagraph);

    playerData.index += 1;
    savePlayerData();

    updateCreditUI();
    updatePhaseUI();
}

function openModal(title) {
    if (playerData.index >= lawsData.length) {
        alert("Game Over! You have completed all the phases.");
        checkGameOver();
        return;
    }
    if (playerData.credits <= 0) {
        alert("Game Over! You have run out of credits.");
        checkGameOver();
        return;
    }

    modal.classList.add("active");
    modal.querySelector(".modal-title").textContent = title;
    const contentContainer = modal.querySelector(".modal-content");
    const optionsContainer = modal.querySelector(".modal-options");
    optionsContainer.innerHTML = "";

    if (title === "Statistic Group Report") {
        playerData.credits = clampCredits(playerData.credits - 10);
        savePlayerData();
        updateCreditUI();
        contentContainer.textContent = statisticsData.department[playerData.index].text;
    } else if (title === "Public Opinion") {
        playerData.credits = clampCredits(playerData.credits - 5);
        savePlayerData();
        updateCreditUI();
        contentContainer.textContent = statisticsData.public_opinion[playerData.index].text;
    } else if (title === "Legislation") {
        const currentLaw = lawsData[playerData.index];
        contentContainer.textContent = currentLaw.text;
        currentLaw.options.forEach((option, optionIndex) => {
            const optionButton = document.createElement("button");
            optionButton.textContent = option;
            optionsContainer.appendChild(optionButton);
            optionButton.addEventListener("click", () => {
                showConsequence(contentContainer, optionsContainer, optionIndex);
            });
        });
    }
}

function closeModal() {
    modal.classList.remove("active");
    checkGameOver();
}

closeButton.addEventListener("click", closeModal);

for (const polygon of polygons) {
    if (!polygon) continue;
    polygon.addEventListener("click", () => {
        const title = polygon.id.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase());
        openModal(title);
    });
}