import {
    fetchEventAndLaws,
    fetchConsequences,
    fetchStatistics,
} from '/assets/js/fetchData.js';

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

const isEnglish = document.documentElement.lang === "en";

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
    let phaseText = "";    
    if (isEnglish){        
        phaseText = `Phase ${currentLaw.id}`;
    } else{
        phaseText = `فاز ${currentLaw.id}`;
    }
    phaseNumberElement.textContent =
        playerData.index === lawsData.length - 1 ? "Final Phase" : phaseText;
}

function savePlayerData() {
    localStorage.setItem('playerData', JSON.stringify(playerData));
}

function checkGameOver() {
    if (!Array.isArray(lawsData)) return true;
    if (playerData.index > lawsData.length - 1 || playerData.credits <= 0) {
        window.location.href = isEnglish ? "/pages/en/game-over.html":"/pages/fa/game-over.html";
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
    modal.querySelector(".modal-title").textContent = isEnglish ? "Consequences" : "عواقب تصمیم";

    const currentConsequence = consequencesData[playerData.index].options[optionIndex];
    contentContainer.textContent = isEnglish ? currentConsequence.consequence : currentConsequence.consequence_fa;

    const paragraph = document.createElement("p");
    if (isEnglish){
        paragraph.innerHTML = `
            Support: ${currentConsequence.support}% <br>
            Neutral: ${currentConsequence.neutral}% <br>
            Opposition: ${currentConsequence.opposition}%
        `;
    }else{
        paragraph.innerHTML = `
            حامیان: ${currentConsequence.support}% <br>
            بی طرفان: ${currentConsequence.neutral}% <br>
            مخالفان: ${currentConsequence.opposition}%
        `;
    }

    const creditChange = currentConsequence.support - currentConsequence.opposition;
    playerData.credits = clampCredits(playerData.credits + creditChange);
    updateCreditUI();

    const creditChangeParagraph = document.createElement("p");
    creditChangeParagraph.textContent =  isEnglish ? `Credit Change: ${creditChange}`: `تغییر اعتبار: ${creditChange}`;

    contentContainer.appendChild(paragraph);
    contentContainer.appendChild(creditChangeParagraph);

    playerData.index += 1;
    savePlayerData();

    updateCreditUI();
    updatePhaseUI();
}

function openModal(title, title_fa) {
    checkGameOver();

    modal.classList.add("active");
    modal.querySelector(".modal-title").textContent = isEnglish ? title: title_fa;

    const contentContainer = modal.querySelector(".modal-content");
    const optionsContainer = modal.querySelector(".modal-options");

    optionsContainer.innerHTML = "";

    if (title === "Statistic Group Report") {
        playerData.credits = clampCredits(playerData.credits - 10);
        savePlayerData();
        updateCreditUI();

        contentContainer.textContent = isEnglish
            ? statisticsData.department[playerData.index].text
            : statisticsData.department[playerData.index].text_fa;

    } else if (title === "Public Opinion") {
        playerData.credits = clampCredits(playerData.credits - 5);
        savePlayerData();
        updateCreditUI();

        contentContainer.textContent = isEnglish
            ? statisticsData.public_opinion[playerData.index].text
            : statisticsData.public_opinion[playerData.index].text_fa;

    } else if (title === "Legislation") {
        const currentLaw = lawsData[playerData.index];

        contentContainer.textContent = isEnglish
            ? currentLaw.text
            : currentLaw.text_fa;

        currentLaw.options.forEach((option, optionIndex) => {
            const optionButton = document.createElement("button");

            optionButton.textContent = isEnglish
                ? option
                : currentLaw.options_fa[optionIndex];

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
        let title = polygon.id.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase());
        let title_fa = ""
        if (!isEnglish){
            title_fa = polygon.querySelector("title").textContent;           
        }
        openModal(title,title_fa);
    });
}