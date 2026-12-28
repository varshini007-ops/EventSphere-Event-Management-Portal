
// ========================================
// EVENTSPHERE - FAVOURITES
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    displayFavouriteEvents();
});

// ========================================
// DISPLAY FAVOURITE EVENTS
// ========================================

function displayFavouriteEvents() {

    const container = document.getElementById("favouritesContainer");

    if (!container) return;

    const favouriteIds = getFavourites();

    const favouriteEvents = events.filter(event =>
        favouriteIds.includes(event.id)
    );

    container.innerHTML = "";

    // Check whether favourites are empty
    if (favouriteEvents.length === 0) {

        container.innerHTML = `
            <div class="col-12 text-center py-5">

                <i class="bi bi-heart fs-1 text-muted"></i>

                <h4 class="fw-bold mt-3">
                    No Favourite Events Yet
                </h4>

                <p class="text-muted">
                    Explore events and add your favourites here.
                </p>

                <a href="events.html"
                    class="btn text-white"
                    style="background-color: #60412F;">
                    Explore Events
                </a>

            </div>
        `;

        return;
    }

    // Display favourite event cards
    favouriteEvents.forEach(event => {

        const card = document.createElement("div");

        card.className = "col-md-6 col-lg-4";

        card.innerHTML = `

            <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                <img
                    src="${event.image}"
                    class="card-img-top"
                    alt="${event.title}"
                    style="height: 220px; object-fit: cover;"
                    onerror="this.src='https://placehold.co/600x400/E9DED0/60412F?text=EventSphere'">

                <div class="card-body p-4">

                    <div class="d-flex justify-content-between mb-3">

                        <span class="badge"
                            style="background-color: #E9DED0; color: #60412F;">
                            ${event.category}
                        </span>

                        <button
                            class="btn btn-sm btn-light"
                            onclick="removeFavouriteEvent(${event.id})"
                            aria-label="Remove favourite">

                            <i class="bi bi-heart-fill text-danger"></i>

                        </button>

                    </div>

                    <h5 class="fw-bold">${event.title}</h5>

                    <p class="text-muted small mb-2">
                        <i class="bi bi-calendar3"></i>
                        ${formatFavouriteDate(event.date)}
                    </p>

                    <p class="text-muted small mb-3">
                        <i class="bi bi-geo-alt"></i>
                        ${event.location}
                    </p>

                    <div class="d-flex justify-content-between align-items-center">

                        <h5 class="fw-bold mb-0" style="color: #60412F;">
                            ₹${event.price}
                        </h5>

                        <a href="event-details.html?id=${event.id}"
                            class="btn btn-sm text-white"
                            style="background-color: #60412F;">
                            View Details
                        </a>

                    </div>

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}

// ========================================
// REMOVE FAVOURITE EVENT
// ========================================

function removeFavouriteEvent(eventId) {

    removeFavourite(eventId);

    displayFavouriteEvents();

}

// ========================================
// FORMAT EVENT DATE
// ========================================

function formatFavouriteDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}
