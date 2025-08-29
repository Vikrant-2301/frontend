import { NextResponse } from "next/server";
import { coupons } from "@/data/coupons"; // Import your coupon data

// This is a placeholder for tracking coupon usage.
// In a real application, you would use a database for this.
const couponUsage = {};

export async function POST(req) {
    try {
        const { code } = await req.json();

        if (!code) {
            return NextResponse.json({ error: "Coupon code is required." }, { status: 400 });
        }

        const coupon = coupons[code];

        if (!coupon || !coupon.isActive) {
            return NextResponse.json({ error: "Invalid or expired coupon code." }, { status: 404 });
        }

        const usedCount = couponUsage[code] || 0;
        if (usedCount >= coupon.uses) {
            return NextResponse.json({ error: "This coupon has reached its usage limit." }, { status: 400 });
        }

        // To track usage, you would typically increment the count in your database here.
        // For this example, we'll simulate it in memory:
        // couponUsage[code] = usedCount + 1;

        return NextResponse.json({
            discount: coupon.discount,
            message: "Coupon applied successfully!"
        });

    } catch (error) {
        console.error("Coupon verification error:", error);
        return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
    }
}