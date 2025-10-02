// src/data/registrationCoupons.js
export const registrationCoupons = {
    "WELCOME15": {
        discount: 0.15, // 15% discount
        uses: 200,      // Total uses available
        isActive: true
    },
    "EARLYBIRD50": {
        discount: 0.50, // 50% discount
        uses: 50,       // Limited uses
        isActive: true
    },
    "STUDENT100": {
        discount: 1.0,  // 100% discount
        uses: 5,        // Very limited uses
        isActive: true
    },
    "EXPIRED": {
        discount: 0.20,
        uses: 100,
        isActive: false // Example of an inactive coupon
    }
};

// This is a placeholder for tracking usage. In a real-world scenario,
// you would use a database (like Firebase Firestore, MongoDB, etc.)
// to persist this data and prevent misuse.
export const couponUsageTracker = {};
