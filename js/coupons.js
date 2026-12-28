
// ========================================
// EVENTSPHERE - COUPON MANAGEMENT
// ========================================

const couponCodes = {
    SAVE10: 10,
    EVENT20: 20,
    WELCOME15: 15
};

let appliedDiscount = 0;

// Apply coupon
function applyCoupon() {

    const couponInput = document.getElementById("couponCode");
    const message = document.getElementById("couponMessage");

    const enteredCode = couponInput.value.trim().toUpperCase();

    if (!enteredCode) {

        appliedDiscount = 0;

        message.textContent = "Please enter a coupon code.";
        message.style.color = "red";

        updatePriceSummary();

        return;
    }

    if (Object.prototype.hasOwnProperty.call(couponCodes, enteredCode)) {

        appliedDiscount = couponCodes[enteredCode];

        message.textContent =
            `${enteredCode} applied successfully! ${appliedDiscount}% discount.`;

        message.style.color = "green";

    } else {

        appliedDiscount = 0;

        message.textContent = "Invalid coupon code. Please try again.";

        message.style.color = "red";

    }

    updatePriceSummary();

}

// Calculate discount amount
function calculateDiscount(subtotal) {

    return Math.round(subtotal * appliedDiscount / 100);

}
