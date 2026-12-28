
// ========================================
// EVENTSPHERE - TICKET PRICE CALCULATION
// ========================================

// Ticket category price multipliers
const ticketMultipliers = {
    Standard: 1,
    Premium: 1.5,
    VIP: 2
};

// Get ticket price based on category
function getTicketPrice(basePrice, category) {

    const multiplier = ticketMultipliers[category] || 1;

    return Math.round(basePrice * multiplier);

}

// Calculate subtotal
function calculateSubtotal(ticketPrice, quantity) {

    return ticketPrice * quantity;

}

// Calculate final total
function calculateFinalTotal(subtotal, discount) {

    return Math.max(0, subtotal - discount);

}
