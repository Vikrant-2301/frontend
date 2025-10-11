// src/app/api/verify-registration-coupon/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Coupon from "@/lib/models/Coupon";

export async function POST(req) {
    try {
        await dbConnect();
        const { code } = await req.json();

        if (!code) {
            return NextResponse.json({ error: "Coupon code is required." }, { status: 400 });
        }

        const coupon = await Coupon.findOne({ code: code.toUpperCase() });

        if (!coupon || !coupon.isActive) {
            return NextResponse.json({ error: "Invalid or expired coupon code." }, { status: 404 });
        }

        // Check if the coupon has reached its usage limit
        if (coupon.timesUsed >= coupon.totalUses) {
            return NextResponse.json({ error: "This coupon has reached its usage limit." }, { status: 400 });
        }

        // Return the discount details if valid
        return NextResponse.json({
            discountType: coupon.discountType,
            discountValue: coupon.discountValue,
            message: "Coupon applied successfully!"
        });

    } catch (error) {
        console.error("Coupon verification error:", error);
        return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
    }
}
