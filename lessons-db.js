async function fetchLessons() {
    const response = await fetch("https://m01033609-skillspace.onrender.com/lessons");


    if (!response.ok) {
        throw new Error(`Could not load lessons (HTTP ${response.status}).`);
    }

    const lessons = await response.json();

    if (!Array.isArray(lessons)) {
        throw new Error("The lessons API must return an array.");
    }

    return lessons;
}
