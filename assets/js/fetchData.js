// fetch data from json files
export async function fetchEventAndLaws() {
    try {
        const url = new URL('../../data/eventsAndLaws.json', import.meta.url);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching events and laws:', error);
        return null;
    }
}

export async function fetchConsequences() {
    try {
        const url = new URL('../../data/consequences.json', import.meta.url);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching consequences:', error);
        return null;
    }
}

export async function fetchStatistics() {
    try {
        const url = new URL('../../data/statistics.json', import.meta.url);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching statistics:', error);
        return null;
    }
}