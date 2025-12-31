// const mongoose = require('mongoose');
// const path = require('path');

// // Load environment variables from .env.local in the root directory
// // This ensures it works whether you run 'node scripts/seedCoupons.js' or from within the folder
// require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });

// // --- 1. Define Schema Inline (Matches src/lib/models/Coupon.js) ---
// const CouponSchema = new mongoose.Schema({
//   code: { 
//     type: String, 
//     required: true, 
//     unique: true, 
//     uppercase: true 
//   },
//   discountType: { 
//     type: String, 
//     required: true, 
//     enum: ['percentage', 'fixed'] 
//   },
//   discountValue: { 
//     type: Number, 
//     required: true 
//   },
//   totalUses: { 
//     type: Number, 
//     required: true 
//   },
//   timesUsed: { 
//     type: Number, 
//     default: 0 
//   },
//   isActive: { 
//     type: Boolean, 
//     default: true 
//   },
// }, { timestamps: true });

// const Coupon = mongoose.models.Coupon || mongoose.model('Coupon', CouponSchema);

// // --- 2. List of Coupons (40% OFF) ---
// const newCouponNames = [
//   "Modeshzwar40",
//   "Minipraba40",
//   "Madhan40",
//   "Ishika40",
//   "Nikita40",
//   "Garv40",
//   "Jiya40",
//   "Mehar40",
//   "Saransh40",
//   "Priyanshu40",
//   "Jasheen40",
//   "Smiti40",
//   "Shikha40",
//   "Narain40",
//   "Mir40",
//   "Ruhani40",
//   "TANISHKA40",
//   "Priy40",
//   "Rutvik40"
// ];

// // Map them to the database structure
// const couponsToSeed = newCouponNames.map(codeName => ({
//   code: codeName,             // e.g., "Modeshzwar40" -> saved as "MODESHZWAR40"
//   discountType: 'percentage', 
//   discountValue: 0.40,        // 40% Discount
//   totalUses: 100,             // 100 uses per coupon
//   isActive: true              // Ready to use
// }));

// // --- 3. Seeding Function ---
// async function seedDB() {
//   try {
//     if (!process.env.MONGODB_URI) {
//       throw new Error("❌ MONGODB_URI is missing. Check your .env.local file location.");
//     }

//     // Connect to MongoDB
//     await mongoose.connect(process.env.MONGODB_URI);
//     console.log('✅ Connected to MongoDB...');

//     // OPTIONAL: Uncomment to clear all old coupons before adding new ones
//     // await Coupon.deleteMany({}); console.log('🗑️  Old coupons deleted.');

//     // Insert Coupons (skips duplicates safely)
//     try {
//       const result = await Coupon.insertMany(couponsToSeed, { ordered: false });
//       console.log(`🎉 Successfully added ${result.length} new coupons!`);
//     } catch (error) {
//       if (error.code === 11000) {
//         console.log(`⚠️  Some coupons were skipped because they already exist.`);
//         console.log(`✅ The rest were added successfully.`);
//       } else {
//         throw error;
//       }
//     }

//   } catch (error) {
//     console.error('❌ Error seeding database:', error);
//   } finally {
//     await mongoose.connection.close();
//     console.log('👋 Connection closed.');
//   }
// }

// seedDB();