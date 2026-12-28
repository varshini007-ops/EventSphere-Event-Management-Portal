
// ========================================
// EVENTSPHERE - MAIN JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("EventSphere loaded successfully!");

    updateNavigation();
    displayFeaturedEvents();

});

// ========================================
// NAVIGATION ACTIVE LINK
// ========================================

function updateNavigation() {

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-link").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

}

// ========================================
// DISPLAY FEATURED EVENTS
// ========================================

function displayFeaturedEvents() {

    const featuredContainer = document.getElementById("featuredEvents");

    if (!featuredContainer || typeof events === "undefined") {
        return;
    }

    featuredContainer.innerHTML = "";

    events.slice(0, 3).forEach(event => {

        const isFavourite = getFavourites().includes(event.id);

        const eventCard = document.createElement("div");

        eventCard.className = "col-md-6 col-lg-4";

        eventCard.innerHTML = `
            <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                <img
                    src="${event.image}"
                    class="card-img-top"
                    alt="${event.title}"
                    style="height: 220px; object-fit: cover;"
                    onerror="this.src='https://placehold.co/600x400/E9DED0/60412F?text=EventSphere'">

                <div class="card-body p-4">

                    <div class="d-flex justify-content-between align-items-center mb-3">

                        <span class="badge"
                            style="background-color: #E9DED0; color: #60412F;">
                            ${event.category}
                        </span>

                        <button
                            class="btn btn-sm btn-light"
                            onclick="toggleFavourite(${event.id})"
                            aria-label="Toggle favourite">

                            <i class="bi ${isFavourite ? "bi-heart-fill text-danger" : "bi-heart"}"></i>

                        </button>

                    </div>

                    <h5 class="card-title fw-bold">
                        ${event.title}
                    </h5>

                    <p class="text-muted small mb-2">
                        <i class="bi bi-calendar3"></i>
                        ${formatEventDate(event.date)}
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

        featuredContainer.appendChild(eventCard);

    });

}

// ========================================
// FORMAT EVENT DATE
// ========================================

function formatEventDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}

// ========================================
// TOGGLE FAVOURITE
// ========================================

function toggleFavourite(eventId) {

    const favourites = getFavourites();

    if (favourites.includes(eventId)) {

        removeFavourite(eventId);

    } else {

        addFavourite(eventId);

    }

    displayFeaturedEvents();

}
