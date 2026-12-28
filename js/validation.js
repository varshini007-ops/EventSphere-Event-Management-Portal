
// ========================================
// EVENTSPHERE - FORM VALIDATION
// ========================================

function validateBookingForm() {

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    // Name validation
    if (name.length < 3) {

        alert("Please enter a valid name (minimum 3 characters).");
        return false;

    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        return false;

    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return false;

    }

    // Quantity validation
    const quantity = Number(
        document.getElementById("ticketQuantity").value
    );

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {

        alert("Please select between 1 and 10 tickets.");
        return false;

    }

    return true;

}
