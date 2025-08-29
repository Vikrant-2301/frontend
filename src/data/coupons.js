export const coupons = {
    "DISCOVER10": {
        discount: 1, // 10%
        uses: 100,      // Can be used 100 times
        isActive: true
    },
    "SAVE50": {
        discount: 0.50, // 50%
        uses: 20,       // Can be used 20 times
        isActive: true
    },
    "EXPIRED20": {
        discount: 0.20, // 20%
        uses: 50,
        isActive: false // This coupon is inactive
    }
};