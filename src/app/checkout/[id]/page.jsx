"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "@/components/products/ProductData";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Info, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";

export default function ProfessionalCheckoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth(); // Get authenticated user
  const product = products.find((p) => p.id === id);

  const [loading, setLoading] = useState(false);

  // If product doesn't exist, show a loading or not found state.
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );
  }

  // --- THIS IS THE NEW LOGIC TO HANDLE THE PURCHASE ---
  const handlePayment = () => {
    setLoading(true);

    // 1. Check if user is logged in
    if (!user || !user.userId) {
      toast.error("Please log in to acquire this resource.");
      router.push("/auth/login");
      setLoading(false);
      return;
    }

    // 2. Simulate payment/acquisition
    setTimeout(() => {
      // 3. Record the order in localStorage
      const allOrders = JSON.parse(localStorage.getItem("userOrders") || "{}");
      const userOrders = allOrders[user.userId] || [];

      // Avoid adding duplicate products
      if (!userOrders.some((order) => order.productId === product.id)) {
        userOrders.push({
          orderId: `order_${Date.now()}`,
          productId: product.id,
          date: new Date().toISOString(),
        });
        allOrders[user.userId] = userOrders;
        localStorage.setItem("userOrders", JSON.stringify(allOrders));
      }

      toast.success(`${product.name} has been added to your products!`);

      // 4. Redirect to the original "buyNow" link for download
      router.push(product.buyNow);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Form (Simplified for this example) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-white p-8 rounded-xl shadow-md border">
            <h2 className="text-2xl font-bold mb-6">Confirm Your Details</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  defaultValue={user?.email || ""}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="bg-white p-8 rounded-xl shadow-md border">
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
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-2xl font-bold my-4">
              <span>Total:</span>
              <span>
                {product.isFree ? "FREE" : `₹${product.price.toFixed(2)}`}
              </span>
            </div>
            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full text-lg py-6"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : product.isFree ? (
                "Get for Free"
              ) : (
                "Proceed to Buy"
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
