// const mongoose = require('mongoose');
// require('dotenv').config({ path: '.env.local' });

// const CouponSchema = new mongoose.Schema({
//   code: { type: String, required: true, unique: true, uppercase: true },
//   discountType: { type: String, required: true, enum: ['percentage', 'fixed'] },
//   discountValue: { type: Number, required: true },
//   totalUses: { type: Number, required: true },
//   timesUsed: { type: Number, default: 0 },
//   isActive: { type: Boolean, default: true },
// });

// const Coupon = mongoose.models.Coupon || mongoose.model('Coupon', CouponSchema);

// const couponsToSeed = [
//     { code: "FIRST10", discountType: 'fixed', discountValue: 150, totalUses: 10, isActive: true },
//     { code: "WELCOME15", discountType: 'percentage', discountValue: 0.15, totalUses: 2, isActive: false },
//     { code: "EARLYBIRD50", discountType: 'percentage', discountValue: 0.50, totalUses: 50, isActive: false },
//     { code: "STUDENT100", discountType: 'percentage', discountValue: 1.0, totalUses: 5, isActive: false },
//     { code: "EXPIRED", discountType: 'percentage', discountValue: 0.20, totalUses: 100, isActive: false },
// ];

// async function seedDB() {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);
//     console.log('Connected to MongoDB...');

//     await Coupon.deleteMany({});
//     console.log('Existing coupons cleared.');

//     await Coupon.insertMany(couponsToSeed);
//     console.log('New coupons seeded successfully!');

//   } catch (error) {
//     console.error('Error seeding database:', error);
//   } finally {
//     await mongoose.connection.close();
//     console.log('Connection closed.');
//   }
// }

// seedDB();