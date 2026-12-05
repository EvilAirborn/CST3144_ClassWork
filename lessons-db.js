const API_BASE_URL = "https://m01033609-skillspace.onrender.com";
async function fetchLessons(searchTerm = "") {
    let url = API_BASE_URL + "/lessons";

    if (searchTerm) {
        url += "?q=" + encodeURIComponent(searchTerm);
    }

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Could not load lessons (HTTP ${response.status}).`);
    }

    const lessons = await response.json();

    if (!Array.isArray(lessons)) {
        throw new Error("The lessons API must return an array.");
    }

    return lessons;
}