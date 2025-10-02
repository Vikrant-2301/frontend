import { NextResponse } from "next/server";
import { registrationCoupons, couponUsageTracker } from "@/data/registrationCoupons";

export async function POST(req) {
    try {
        const { code } = await req.json();

        if (!code) {
            return NextResponse.json({ error: "Coupon code is required." }, { status: 400 });
        }

        const coupon = registrationCoupons[code];

        if (!coupon || !coupon.isActive) {
            return NextResponse.json({ error: "Invalid or expired coupon code." }, { status: 404 });
        }

        const usedCount = couponUsageTracker[code] || 0;
        if (usedCount >= coupon.uses) {
            return NextResponse.json({ error: "This coupon has reached its usage limit." }, { status: 400 });
        }

        // In a real application, you would increment and save this to a database here.
        // For now, we are just validating its existence and availability.
        
        return NextResponse.json({
            discount: coupon.discount,
            message: "Coupon applied successfully!"
        });

    } catch (error) {
        console.error("Coupon verification error:", error);
        return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
    }
}
