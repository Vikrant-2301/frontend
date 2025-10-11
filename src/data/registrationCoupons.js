// src/data/registrationCoupons.js
export const registrationCoupons = {
    "FIRST10": {
        discountType: 'fixed',
        discountValue: 150,
        uses: 1,
        isActive: true
    },
    "WELCOME15": {
        discountType: 'percentage',
        discountValue: 0.15, // 15% discount
        uses: 200,      // Total uses available
        isActive: true
    },
    "EARLYBIRD50": {
        discountType: 'percentage',
        discountValue: 0.50, // 50% discount
        uses: 50,       // Limited uses
        isActive: true
    },
    "STUDENT100": {
        discountType: 'percentage',
        discountValue: 1.0,  // 100% discount
        uses: 5,        // Very limited uses
        isActive: true
    },
    "EXPIRED": {
        discountType: 'percentage',
        discountValue: 0.20,
        uses: 100,
        isActive: false // Example of an inactive coupon
    }
};

// This is a placeholder for tracking usage. In a real-world scenario,
// you would use a database (like Firebase Firestore, MongoDB, etc.)
// to persist this data and prevent misuse.
export let couponUsageTracker = {};