
// ========================================
// EVENTSPHERE - EVENT DETAILS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    displayEventDetails();

});

// ========================================
// GET EVENT ID FROM URL
// ========================================

function displayEventDetails() {

    const container = document.getElementById("eventDetailsContainer");

    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const eventId = Number(urlParams.get("id"));

    const selectedEvent = events.find(event => event.id === eventId);

    if (!selectedEvent) {

        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-calendar-x fs-1 text-muted"></i>
                <h3 class="mt-3">Event Not Found</h3>
                <p class="text-muted">The requested event could not be found.</p>
                <a href="events.html" class="btn text-white"
                    style="background-color: #60412F;">
                    Explore Events
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = `

        <div class="row g-5 align-items-start">

            <!-- Event Image -->
            <div class="col-lg-6">

                <img
                    src="${selectedEvent.image}"
                    alt="${selectedEvent.title}"
                    class="img-fluid rounded-4 shadow"
                    style="width: 100%; height: 400px; object-fit: cover;"
                    onerror="this.src='https://placehold.co/800x500/E9DED0/60412F?text=EventSphere'">

            </div>

            <!-- Event Information -->
            <div class="col-lg-6">

                <span class="badge mb-3 px-3 py-2"
                    style="background-color: #E9DED0; color: #60412F;">
                    ${selectedEvent.category}
                </span>

                <h1 class="fw-bold">${selectedEvent.title}</h1>

                <p class="text-muted mt-3">
                    ${selectedEvent.description}
                </p>

                <hr>

                <div class="mb-3">
                    <i class="bi bi-calendar3 me-2"
                        style="color: #896448;"></i>
                    <strong>Date:</strong> ${formatEventDate(selectedEvent.date)}
                </div>

                <div class="mb-3">
                    <i class="bi bi-clock me-2"
                        style="color: #896448;"></i>
                    <strong>Time:</strong> ${selectedEvent.time}
                </div>

                <div class="mb-3">
                    <i class="bi bi-geo-alt me-2"
                        style="color: #896448;"></i>
                    <strong>Location:</strong> ${selectedEvent.location}
                </div>

                <div class="mb-4">
                    <i class="bi bi-ticket-perforated me-2"
                        style="color: #896448;"></i>
                    <strong>Starting Price:</strong>
                    <span class="fs-4 fw-bold" style="color: #60412F;">
                        ₹${selectedEvent.price}
                    </span>
                </div>

                <div class="d-flex flex-wrap gap-3">

                    <a href="booking.html?id=${selectedEvent.id}"
                        class="btn btn-lg text-white px-4"
                        style="background-color: #60412F;">
                        Book Tickets <i class="bi bi-arrow-right ms-2"></i>
                    </a>

                    <button class="btn btn-lg btn-outline-secondary"
                        onclick="toggleDetailsFavourite(${selectedEvent.id})">
                        <i class="bi bi-heart"></i> Favourite
                    </button>

                </div>

            </div>

        </div>

    `;

}

// ========================================
// TOGGLE EVENT FAVOURITE
// ========================================

function toggleDetailsFavourite(eventId) {

    const favourites = getFavourites();

    if (favourites.includes(eventId)) {

        removeFavourite(eventId);
        alert("Event removed from favourites!");

    } else {

        addFavourite(eventId);
        alert("Event added to favourites!");

    }

    displayEventDetails();

}
