
// ========================================
// EVENTSPHERE - BOOKING MANAGEMENT
// ========================================

let selectedBookingEvent = null;

// ========================================
// INITIALIZE BOOKING PAGE
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) return;

    const urlParams = new URLSearchParams(window.location.search);
    const eventId = Number(urlParams.get("id"));

    selectedBookingEvent = events.find(event => event.id === eventId);

    if (!selectedBookingEvent) {

        document.getElementById("bookingEventInfo").innerHTML = `
            <div class="alert alert-warning">
                Event not found. Please select an event again.
                <a href="events.html">Explore Events</a>
            </div>
        `;

        bookingForm.style.display = "none";
        return;

    }

    displayBookingEvent();

    document.getElementById("ticketCategory")
        .addEventListener("change", updatePriceSummary);

    document.getElementById("ticketQuantity")
        .addEventListener("input", updatePriceSummary);

    bookingForm.addEventListener("submit", handleBooking);

    updatePriceSummary();

});

// ========================================
// DISPLAY SELECTED EVENT
// ========================================

function displayBookingEvent() {

    const container = document.getElementById("bookingEventInfo");

    container.innerHTML = `
        <div class="card border-0 shadow-sm rounded-4 p-3">

            <div class="row align-items-center">

                <div class="col-md-3">
                    <img
                        src="${selectedBookingEvent.image}"
                        class="img-fluid rounded-3"
                        alt="${selectedBookingEvent.title}"
                        style="height: 130px; width: 100%; object-fit: cover;"
                        onerror="this.src='https://placehold.co/400x250/E9DED0/60412F?text=EventSphere'">
                </div>

                <div class="col-md-9 mt-3 mt-md-0">
                    <span class="badge mb-2"
                        style="background-color: #E9DED0; color: #60412F;">
                        ${selectedBookingEvent.category}
                    </span>

                    <h4 class="fw-bold">${selectedBookingEvent.title}</h4>

                    <p class="text-muted mb-1">
                        <i class="bi bi-calendar3"></i>
                        ${formatEventDate(selectedBookingEvent.date)}
                    </p>

                    <p class="text-muted mb-0">
                        <i class="bi bi-geo-alt"></i>
                        ${selectedBookingEvent.location}
                    </p>
                </div>

            </div>
        </div>
    `;

}

// ========================================
// UPDATE PRICE SUMMARY
// ========================================

function updatePriceSummary() {

    if (!selectedBookingEvent) return;

    const category = document.getElementById("ticketCategory").value;

    const quantity = Number(
        document.getElementById("ticketQuantity").value
    );

    const validQuantity = Number.isInteger(quantity) && quantity >= 1
        ? Math.min(quantity, 10)
        : 1;

    const ticketPrice = getTicketPrice(
        selectedBookingEvent.price,
        category
    );

    const subtotal = calculateSubtotal(ticketPrice, validQuantity);

    const discount = calculateDiscount(subtotal);

    const total = calculateFinalTotal(subtotal, discount);

    document.getElementById("ticketPrice").textContent =
        `₹${ticketPrice}`;

    document.getElementById("summaryQuantity").textContent =
        validQuantity;

    document.getElementById("subtotal").textContent =
        `₹${subtotal}`;

    document.getElementById("discount").textContent =
        `₹${discount}`;

    document.getElementById("totalAmount").textContent =
        `₹${total}`;

}

// ========================================
// HANDLE BOOKING SUBMISSION
// ========================================

function handleBooking(event) {

    event.preventDefault();

    if (!validateBookingForm()) {
        return;
    }

    const category = document.getElementById("ticketCategory").value;

    const quantity = Number(
        document.getElementById("ticketQuantity").value
    );

    const ticketPrice = getTicketPrice(
        selectedBookingEvent.price,
        category
    );

    const subtotal = calculateSubtotal(ticketPrice, quantity);

    const discount = calculateDiscount(subtotal);

    const total = calculateFinalTotal(subtotal, discount);

    const pendingBooking = {

        eventId: selectedBookingEvent.id,
        eventTitle: selectedBookingEvent.title,
        eventDate: selectedBookingEvent.date,
        eventLocation: selectedBookingEvent.location,

        customerName: document.getElementById("customerName").value.trim(),
        customerEmail: document.getElementById("customerEmail").value.trim(),
        customerPhone: document.getElementById("customerPhone").value.trim(),

        ticketCategory: category,
        quantity: quantity,

        ticketPrice: ticketPrice,
        subtotal: subtotal,
        discount: discount,
        total: total,

        couponCode: document.getElementById("couponCode").value.trim().toUpperCase(),

        bookingDate: new Date().toISOString()

    };

    // Save temporary booking information
    localStorage.setItem(
        "eventSpherePendingBooking",
        JSON.stringify(pendingBooking)
    );

    // Continue to simulated confirmation
    window.location.href = "confirmation.html";

}
