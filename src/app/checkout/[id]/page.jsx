"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "@/components/products/ProductData";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Info, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfessionalCheckoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const product = products.find((p) => p.id === id);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(0);

  useEffect(() => {
    if (product) {
      const basePrice = product.price;
      const currentDeliveryFee =
        product.productType === "physical" && !product.isFree ? 40.0 : 0;
      setDeliveryFee(currentDeliveryFee);
      const total = basePrice * (1 - discount) + currentDeliveryFee;
      setFinalPrice(total);
    }
  }, [product, discount]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );
  }

  const handleApplyCoupon = async () => {
    if (product.isFree) {
      setError("Coupons are not applicable to free products.");
      return;
    }
    setError("");
    setSuccess("");
    try {
      const response = await fetch("/api/verify-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: coupon }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setDiscount(data.discount);
      setSuccess(data.message);
    } catch (err) {
      setDiscount(0);
      setError(err.message);
    }
  };

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      router.push(product.buyNow);
      setLoading(false);
    }, 1500);
  };

  const isPreOrder = product.status === "preorder";

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold mb-6">Contact & Billing</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              {product.productType === "physical" && (
                <>
                  <h3 className="text-lg font-semibold pt-4">
                    Billing Address
                  </h3>
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" type="text" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <Label htmlFor="address">Street Address</Label>
                    <Input id="address" type="text" placeholder="123 Main St" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-1">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" type="text" />
                    </div>
                    <div className="md:col-span-1">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" type="text" />
                    </div>
                    <div className="md:col-span-1">
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" type="text" />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="flex items-start gap-4 border-b pb-4">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-24 h-24 object-cover rounded-md"
              />
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold">{product.avgRating}</span>
                  <span className="text-sm text-gray-500">
                    ({product.reviews.length} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 py-4 border-b">
              <div className="flex justify-between items-center text-gray-600">
                <span>Subtotal:</span>
                <span>₹{product.price.toFixed(2)}</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between items-center text-gray-600">
                  <span>Delivery Fee:</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex gap-2 items-center">
                <Input
                  type="text"
                  placeholder="Enter Coupon"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  className="flex-grow"
                  disabled={product.isFree}
                />
                <Button
                  onClick={handleApplyCoupon}
                  variant="outline"
                  disabled={product.isFree}
                >
                  Apply
                </Button>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              {success && <p className="text-green-600 text-sm">{success}</p>}
              {discount > 0 && (
                <div className="flex justify-between items-center text-green-600 font-semibold">
                  <span>Discount ({discount * 100}%):</span>
                  <span>- ₹{(product.price * discount).toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-2xl font-bold my-4">
              <span>Total:</span>
              <span>₹{finalPrice.toFixed(2)}</span>
            </div>

            {isPreOrder && (
              <div className="flex items-center gap-2 p-3 mb-4 bg-blue-50 text-blue-800 rounded-md text-sm">
                <Info className="w-5 h-5" />
                <span>
                  This is a pre-order. The product will be delivered upon
                  release.
                </span>
              </div>
            )}

            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full text-lg py-6"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : isPreOrder ? (
                "Place Pre-order"
              ) : (
                `Pay ₹${finalPrice.toFixed(2)}`
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
