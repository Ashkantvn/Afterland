
// fetch data from json files
async function fetchEventAndLaws(){
    try {
        const response = await fetch('/data/eventsAndLaws.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
    }   
}

async function fetchConsequences(){
    try {
        const response = await fetch('/data/consequences.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
    }   
}

async function fetchStatistics(){
    try {
        const response = await fetch('/data/statistics.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
    }   
}

// get data from local storage
let playerData = {}
if (!localStorage.getItem('playerData')) {
    localStorage.setItem('playerData', JSON.stringify({
        "index": 0,
        "credits": 100,
    }));
    playerData = JSON.parse(localStorage.getItem('playerData'));
}else {
    playerData = JSON.parse(localStorage.getItem('playerData'));
}


// game's data
const lawsData = await fetchEventAndLaws();
const consequencesData = await fetchConsequences();
const statisticsData = await fetchStatistics();

function checkGameOver() {
    if (playerData.index > lawsData.length - 1) {
        window.location.href = "/pages/en/game-over.html";
        return true;
    }
    return false;
}
const isGameOver = checkGameOver();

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

phaseNumberElement.textContent = lawsData[playerData.index].id;
creditNumberElement.textContent = playerData.credits;
creditBarElement.style.width = `${playerData.credits}%`;

function showConsequence(contentContainer,optionsContainer,optionIndex) {
    contentContainer.innerHTML = ""; // Clear previous content
    optionsContainer.innerHTML = ""; // Clear previous options
    modal.querySelector(".modal-title").textContent = "Consequences";
    const currentConsequence = consequencesData[playerData.index].options[optionIndex]
    contentContainer.textContent = currentConsequence.consequence;
    const paragraph = document.createElement("p");
    paragraph.innerHTML = `
        Support: ${currentConsequence.support}% <br>
        Neutral: ${currentConsequence.neutral}% <br>
        Opposition: ${currentConsequence.opposition}%
    `;
    const creditChangeParagraph = document.createElement("p");
    const creditChange = currentConsequence.support - currentConsequence.opposition;
    playerData.credits += creditChange;
    if (playerData.credits < 0) {
        playerData.credits = 0;
    } else if (playerData.credits > 100) {
        playerData.credits = 100;
    }
    creditNumberElement.textContent = playerData.credits;
    creditBarElement.style.width = `${playerData.credits}%`;
    creditChangeParagraph.textContent = `Credit Change: ${creditChange}`;
    contentContainer.appendChild(paragraph);
    contentContainer.appendChild(creditChangeParagraph);
    playerData.index += 1;
    localStorage.setItem('playerData', JSON.stringify(playerData));
    phaseNumberElement.textContent = lawsData[playerData.index].id;
}

function openModal(title) {
    
    if(playerData.index >= lawsData.length) {        
        alert("Game Over! You have completed all the phases.");
        return;
    } 
    if (playerData.credits <= 0) {
        alert("Game Over! You have run out of credits.");
        return;
    }
    modal.classList.add("active");
    modal.querySelector(".modal-title").textContent = title;
    const contentContainer = modal.querySelector(".modal-content");
    const optionsContainer = modal.querySelector(".modal-options");
    optionsContainer.innerHTML = ""; // Clear previous options
    if (title === "Statistic Group Report") {
        playerData.credits -= 10;
        localStorage.setItem('playerData', JSON.stringify(playerData));
        creditNumberElement.textContent = playerData.credits;
        creditBarElement.style.width = `${playerData.credits}%`;
        const currentStatistic = statisticsData.department[playerData.index].text;
        contentContainer.textContent = currentStatistic;
    } else if (title === "Public Opinion") {
        playerData.credits -= 5;
        localStorage.setItem('playerData', JSON.stringify(playerData));
        creditNumberElement.textContent = playerData.credits;
        creditBarElement.style.width = `${playerData.credits}%`;
        const currentPublicOpinion = statisticsData.public_opinion[playerData.index].text;
        contentContainer.textContent = currentPublicOpinion;
    } else if (title === "Legislation") {
        const currentLawText = lawsData[playerData.index].text;
        const currentLawOptions = lawsData[playerData.index].options;
        contentContainer.textContent = currentLawText;
        currentLawOptions.forEach(option => {
            const optionButton = document.createElement("button");
            optionButton.textContent = option;
            const optionIndex = currentLawOptions.indexOf(option);
            optionsContainer.appendChild(optionButton);
            optionButton.addEventListener("click",()=>{
                showConsequence(contentContainer,optionsContainer, optionIndex);
            });
        });
    }
}

function closeModal() {
    checkGameOver();
    modal.classList.remove("active");
}

closeButton.addEventListener("click", closeModal);

for (const polygon of polygons) {
    polygon.addEventListener("click", () => {
        const title = polygon.id.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase());
        openModal(title);
    });
}