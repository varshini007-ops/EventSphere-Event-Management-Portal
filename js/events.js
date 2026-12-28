
// ========================================
// EVENTSPHERE - EXPLORE EVENTS
// ========================================

let filteredEvents = [...events];
let currentPage = 1;

const eventsPerPage = 6;

// ========================================
// INITIALIZE EVENTS PAGE
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");

    if (!document.getElementById("eventsContainer")) {
        return;
    }

    searchInput.addEventListener("input", filterEvents);
    categoryFilter.addEventListener("change", filterEvents);
    sortFilter.addEventListener("change", filterEvents);

    displayEvents();

});

// ========================================
// SEARCH, FILTER AND SORT
// ========================================

function filterEvents() {

    const searchText = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("categoryFilter").value;
    const sortValue = document.getElementById("sortFilter").value;

    filteredEvents = events.filter(event => {

        const matchesSearch =
            event.title.toLowerCase().includes(searchText) ||
            event.location.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" || event.category === category;

        return matchesSearch && matchesCategory;

    });

    if (sortValue === "low") {
        filteredEvents.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filteredEvents.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "date") {
        filteredEvents.sort((a, b) =>
            new Date(a.date) - new Date(b.date)
        );
    }

    currentPage = 1;
    displayEvents();

}

// ========================================
// DISPLAY EVENTS
// ========================================

function displayEvents() {

    const container = document.getElementById("eventsContainer");

    if (!container) return;

    container.innerHTML = "";

    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;

    const pageEvents = filteredEvents.slice(startIndex, endIndex);

    document.getElementById("eventCount").textContent =
        `Showing ${pageEvents.length} of ${filteredEvents.length} events`;

    if (pageEvents.length === 0) {

        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-calendar-x fs-1 text-muted"></i>
                <h4 class="mt-3">No Events Found</h4>
                <p class="text-muted">Try changing your search or filters.</p>
            </div>
        `;

    } else {

        pageEvents.forEach(event => {

            const isFavourite = getFavourites().includes(event.id);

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

                            <button class="btn btn-sm btn-light"
                                onclick="toggleEventFavourite(${event.id})"
                                aria-label="Toggle favourite">

                                <i class="bi ${isFavourite ? "bi-heart-fill text-danger" : "bi-heart"}"></i>

                            </button>

                        </div>

                        <h5 class="fw-bold">${event.title}</h5>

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

            container.appendChild(card);

        });

    }

    displayPagination();

}

// ========================================
// PAGINATION
// ========================================

function displayPagination() {

    const pagination = document.getElementById("pagination");

    if (!pagination) return;

    pagination.innerHTML = "";

    const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

    if (totalPages <= 1) return;

    for (let page = 1; page <= totalPages; page++) {

        const item = document.createElement("li");

        item.className = `page-item ${page === currentPage ? "active" : ""}`;

        item.innerHTML = `
            <button class="page-link"
                style="${page === currentPage ? "background-color: #60412F; border-color: #60412F; color: white;" : "color: #60412F;"}">
                ${page}
            </button>
        `;

        item.querySelector("button").addEventListener("click", function () {

            currentPage = page;
            displayEvents();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        pagination.appendChild(item);

    }

}

// ========================================
// RESET FILTERS
// ========================================

function resetFilters() {

    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("sortFilter").value = "default";

    filteredEvents = [...events];
    currentPage = 1;

    displayEvents();

}

// ========================================
// TOGGLE FAVOURITE
// ========================================

function toggleEventFavourite(eventId) {

    const favourites = getFavourites();

    if (favourites.includes(eventId)) {
        removeFavourite(eventId);
    } else {
        addFavourite(eventId);
    }

    displayEvents();

}
