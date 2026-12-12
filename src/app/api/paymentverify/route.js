import { NextResponse } from "next/server";
import crypto from "crypto";
import { timingSafeEqualStr } from "@/lib/portfolioAuth";

export async function POST(req) {
  try {
    const secret = process.env.RAZORPAY_SECRET;
    if (!secret) {
      return NextResponse.json({ error: "Razorpay secret not configured" }, { status: 500 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ message: "Missing payment parameters" }, { status: 400 });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    const isAuthentic = timingSafeEqualStr(expectedSignature, String(razorpay_signature));

    if (isAuthentic) {
      return NextResponse.json({ message: "success" }, { status: 200 });
    } else {
      return NextResponse.json({ message: "fail" }, { status: 400 });
    }
  } catch (err) {
    console.error("Payment verify error:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
