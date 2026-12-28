
// ========================================
// EVENTSPHERE - BOOKING CONFIRMATION
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    generateConfirmation();

});

// ========================================
// GENERATE BOOKING CONFIRMATION
// ========================================

function generateConfirmation() {

    const ticketContent = document.getElementById("ticketContent");
    const message = document.getElementById("confirmationMessage");

    const pendingData = localStorage.getItem("eventSpherePendingBooking");

    if (!pendingData) {

        message.innerHTML = `
            <div class="alert alert-warning text-center">
                No booking information found.
                <a href="events.html">Explore Events</a>
            </div>
        `;

        document.getElementById("digitalTicket").style.display = "none";

        return;
    }

    const booking = JSON.parse(pendingData);

    // Generate unique booking ID
    const bookingId = "ES" + Date.now().toString().slice(-8);

    // Create final booking
    const confirmedBooking = {
        ...booking,
        bookingId: bookingId,
        status: "Confirmed",
        paymentStatus: "Demo Payment - Not Collected"
    };

    // Save booking permanently in Local Storage
    const bookings = getBookings();

    bookings.push(confirmedBooking);

    saveData("eventSphereBookings", bookings);

    // Remove temporary booking
    localStorage.removeItem("eventSpherePendingBooking");

    // Display digital ticket
    ticketContent.innerHTML = `

        <div class="text-center mb-4">

            <span class="badge px-3 py-2"
                style="background-color: #DFF2E4; color: #267343;">
                ${confirmedBooking.status}
            </span>

            <h3 class="fw-bold mt-3">
                ${confirmedBooking.eventTitle}
            </h3>

            <p class="text-muted">
                Booking ID: <strong>${confirmedBooking.bookingId}</strong>
            </p>

        </div>

        <hr>

        <div class="row g-3">

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Customer Name</p>
                <strong>${confirmedBooking.customerName}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Email Address</p>
                <strong>${confirmedBooking.customerEmail}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Event Date</p>
                <strong>${formatTicketDate(confirmedBooking.eventDate)}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Location</p>
                <strong>${confirmedBooking.eventLocation}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Ticket Category</p>
                <strong>${confirmedBooking.ticketCategory}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Number of Tickets</p>
                <strong>${confirmedBooking.quantity}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Booking Date</p>
                <strong>${formatTicketDate(confirmedBooking.bookingDate)}</strong>
            </div>

            <div class="col-sm-6">
                <p class="text-muted small mb-1">Total Amount</p>
                <strong class="fs-5" style="color: #60412F;">
                    ₹${confirmedBooking.total}
                </strong>
            </div>

        </div>

        <hr>

        <div class="text-center">

            <p class="text-muted small mb-1">
                Payment Information
            </p>

            <strong>${confirmedBooking.paymentStatus}</strong>

        </div>

    `;

    message.innerHTML = `
        <div class="alert alert-success text-center">
            Your demo ticket has been generated successfully!
        </div>
    `;

}

// ========================================
// FORMAT TICKET DATE
// ========================================

function formatTicketDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}
