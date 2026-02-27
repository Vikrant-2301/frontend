import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import shortid from "shortid";

export async function POST(req) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay keys not configured on server" },
        { status: 500 }
      );
    }
    const instance = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const body = await req.json();
    const totalAmount = Number(body.totalAmount) || 0;
    if (totalAmount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount for order" },
        { status: 400 }
      );
    }
    const amount = totalAmount; // amount in paise
    const options = {
      amount: amount.toString(),
      currency: body.currency || "INR",
      receipt: shortid.generate(),
      payment_capture: 1,
      notes: {
        paymentFor: "DiscoverArch",
      },
    };
    const order = await instance.orders.create(options);
    return NextResponse.json({ msg: "success", order }, { status: 200 });
  } catch (err) {
    console.error("Razorpay order error:", err?.message || err);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

// export async function POST(req) {
//   const body = await req.json();

//   return NextResponse.json({ msg: body });
// }
