
// ========================================
// EVENTSPHERE - BOOKING CANCELLATION
// ========================================

function cancelBooking(bookingId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
        return;
    }

    const bookings = getBookings();

    const bookingIndex = bookings.findIndex(
        booking => booking.bookingId === bookingId
    );

    if (bookingIndex === -1) {
        alert("Booking not found.");
        return;
    }

    if (bookings[bookingIndex].status !== "Confirmed") {
        alert("This booking is already cancelled.");
        return;
    }

    // Update booking status
    bookings[bookingIndex].status = "Cancelled";

    // Simulated refund status
    bookings[bookingIndex].refundStatus =
        "Refund Initiated (Demo)";

    // Save updated bookings
    saveData("eventSphereBookings", bookings);

    alert(
        "Booking cancelled successfully! Demo refund initiated."
    );

    // Refresh dashboard
    displayDashboard();

}
