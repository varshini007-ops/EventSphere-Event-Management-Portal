
// ========================================
// EVENTSPHERE - BOOKINGS DASHBOARD
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    displayDashboard();
});

// ========================================
// DISPLAY BOOKING DASHBOARD
// ========================================

function displayDashboard() {

    const bookings = getBookings();

    const totalBookings = bookings.length;

    const confirmedBookings = bookings.filter(
        booking => booking.status === "Confirmed"
    ).length;

    const totalSpent = bookings
        .filter(booking => booking.status === "Confirmed")
        .reduce((total, booking) => total + Number(booking.total), 0);

    document.getElementById("totalBookings").textContent = totalBookings;

    document.getElementById("confirmedBookings").textContent =
        confirmedBookings;

    document.getElementById("totalSpent").textContent =
        `₹${totalSpent}`;

    displayBookingHistory(bookings);
}

// ========================================
// DISPLAY BOOKING HISTORY
// ========================================

function displayBookingHistory(bookings) {

    const container = document.getElementById("bookingsContainer");

    container.innerHTML = "";

    if (bookings.length === 0) {

        container.innerHTML = `
            <div class="text-center py-5">

                <i class="bi bi-ticket-perforated fs-1"
                    style="color: #896448;"></i>

                <h4 class="fw-bold mt-3">No Bookings Yet</h4>

                <p class="text-muted">
                    You have not booked any events yet.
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

    bookings.slice().reverse().forEach(booking => {

        const isConfirmed = booking.status === "Confirmed";

        const card = document.createElement("div");

        card.className = "card border-0 shadow-sm rounded-4 p-4 mb-4";

        card.innerHTML = `

            <div class="row align-items-center g-3">

                <div class="col-md-8">

                    <span class="badge mb-2"
                        style="background-color: ${isConfirmed ? "#DFF2E4" : "#F5E2E0"};
                        color: ${isConfirmed ? "#267343" : "#A33A32"};">

                        ${booking.status}

                    </span>

                    <h4 class="fw-bold">${booking.eventTitle}</h4>

                    <p class="text-muted mb-2">
                        <i class="bi bi-calendar3"></i>
                        ${formatDashboardDate(booking.eventDate)}
                    </p>

                    <p class="text-muted mb-2">
                        <i class="bi bi-geo-alt"></i>
                        ${booking.eventLocation}
                    </p>

                    <p class="mb-1">
                        <strong>Booking ID:</strong> ${booking.bookingId}
                    </p>

                    <p class="mb-1">
                        <strong>Ticket:</strong> ${booking.ticketCategory}
                        × ${booking.quantity}
                    </p>

                    <p class="mb-1">
                        <strong>Total:</strong>
                        <span class="fw-bold" style="color: #60412F;">
                            ₹${booking.total}
                        </span>
                    </p>

                    ${
                        !isConfirmed
                        ? `
                            <p class="mb-0 mt-2">
                                <strong>Refund Status:</strong>
                                <span class="text-success fw-semibold">
                                    ${booking.refundStatus || "Not Available"}
                                </span>
                            </p>
                        `
                        : ""
                    }

                </div>

                <div class="col-md-4 text-md-end">

                    ${
                        isConfirmed
                        ? `
                            <button
                                class="btn btn-outline-danger mb-2"
                                onclick="cancelBooking('${booking.bookingId}')">

                                <i class="bi bi-x-circle"></i>
                                Cancel Booking

                            </button>
                        `
                        : `
                            <p class="text-danger fw-semibold">
                                Booking Cancelled
                            </p>
                        `
                    }

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}

// ========================================
// FORMAT DATE
// ========================================

function formatDashboardDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}
