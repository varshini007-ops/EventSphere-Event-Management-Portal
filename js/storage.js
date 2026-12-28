// =================================
// EVENTSPHERE - LOCAL STORAGE
// =================================

function getStoredData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getBookings() {
    return getStoredData("eventSphereBookings");
}

function getFavourites() {
    return getStoredData("eventSphereFavourites");
}

function addFavourite(eventId) {
    const favourites = getFavourites();

    if (!favourites.includes(eventId)) {
        favourites.push(eventId);
        saveData("eventSphereFavourites", favourites);
    }
}

function removeFavourite(eventId) {
    const favourites = getFavourites().filter(id => id !== eventId);
    saveData("eventSphereFavourites", favourites);
}