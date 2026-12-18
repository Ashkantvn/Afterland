// fetch data from json files
export async function fetchEventAndLaws() {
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

export async function fetchConsequences() {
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

export async function fetchStatistics() {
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