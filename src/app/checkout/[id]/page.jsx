"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "@/components/products/ProductData";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  Lock,
  ShieldCheck,
  Download,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  ShoppingBag,
  CreditCard,
  Calendar,
  Hash,
  FileText,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";
import { toast } from "sonner";
import axios from "axios";
import Link from "next/link";

export default function CheckoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const productId = Array.isArray(id) ? id[0] : id;
  const product = products.find((p) => p.id === productId);

  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please log in to checkout.");
      sessionStorage.setItem("redirectAfterLogin", `/checkout/${productId}`);
      router.push("/auth/login");
    }
  }, [authLoading, user, router, productId]);

  // Redirect if profile is incomplete
  const { checkProfileAndRedirect } = useProfileCheck();
  useEffect(() => {
    if (!authLoading && user) {
      checkProfileAndRedirect("proceed to checkout");
    }
  }, [authLoading, user]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
          <h2 className="text-2xl font-bold text-gray-800">
            Product not found
          </h2>
          <Button variant="link" onClick={() => router.push("/products")}>
            Browse Resources
          </Button>
        </div>
      </div>
    );
  }

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin h-10 w-10 text-blue-600" />
      </div>
    );
  }

  const handleCompleteOrder = async () => {
    setLoading(true);
    try {
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
      const token =
        localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken");

      const res = await axios.post(
        `${API_BASE_URL}/orders/create`,
        {
          courseId: product.id,
          orderBy: user.userId || user._id,
          orderValue: product.isFree ? 0 : product.price,
          orderStatus: product.isFree ? "free_acquired" : "paid",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setOrderDetails(res.data);

      await new Promise((resolve) => setTimeout(resolve, 800));

      setOrderComplete(true);
      toast.success("Order confirmed! Added to your library.");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.error || "Order failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // --- FULL PAGE SPLIT LAYOUT SUCCESS VIEW ---
  if (orderComplete) {
    const currentDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const displayOrderId =
      orderDetails?.orderId ||
      `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    return (
      <div className="min-h-screen bg-white flex flex-col lg:flex-row pt-16 lg:pt-0">
        {/* LEFT COLUMN: Content & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col justify-center p-8 lg:p-20 xl:p-24 order-2 lg:order-1"
        >
          <div className="max-w-lg mx-auto lg:mx-0 w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-8">
              <CheckCircle className="w-4 h-4" />
              Payment Successful
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Thank you for your purchase!
            </h1>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed">
              Your order has been confirmed and the assets have been added to
              your library. You can download them immediately.
            </p>

            {/* Detailed Order Grid */}
            <div className="grid grid-cols-2 gap-y-8 gap-x-4 border-t border-b border-slate-100 py-8 mb-12">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Order ID
                </p>
                <p className="font-mono text-slate-700 font-semibold">
                  {displayOrderId}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Date
                </p>
                <p className="text-slate-700 font-medium">{currentDate}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Total Amount
                </p>
                <p className="text-slate-900 font-bold text-lg">
                  {product.isFree ? "Free" : `₹${product.price.toFixed(2)}`}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Payment Method
                </p>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CreditCard className="w-4 h-4" />
                  <span>Online</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={product.buyNow}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full h-14 text-base font-bold bg-slate-900 hover:bg-slate-800 shadow-xl rounded-xl transition-all hover:-translate-y-1">
                  <Download className="mr-2 h-5 w-5" /> Download Assets
                </Button>
              </a>
              <Link href="/dashboard/products" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full h-14 text-base font-semibold border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50"
                >
                  Go to Library <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Product Visuals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 bg-slate-50 lg:border-l border-slate-200 p-8 lg:p-20 flex flex-col justify-center items-center order-1 lg:order-2 min-h-[40vh] lg:min-h-screen"
        >
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 hidden lg:block">
              What you ordered
            </h2>

            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden transform transition-all hover:scale-[1.01]">
              <div className="aspect-[4/3] relative bg-slate-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isFree && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm">
                    Free Asset
                  </div>
                )}
              </div>
              <div className="p-8">
                <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  <span>Lifetime License • Instant Download</span>
                </div>
                <div className="w-full h-px bg-slate-100 mb-6"></div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Total Paid</span>
                  <span className="text-2xl font-bold text-slate-900">
                    {product.isFree ? "₹0.00" : `₹${product.price.toFixed(2)}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- CHECKOUT FORM VIEW (Keeping as is, but ensuring layout consistency) ---
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-8 text-slate-500 hover:text-slate-900 pl-0 hover:bg-transparent gap-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Resources
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN - User Details & Payment */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Account Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label className="text-slate-600 font-medium">
                    First Name
                  </Label>
                  <Input
                    value={user.firstName || ""}
                    disabled
                    className="bg-slate-50 border-slate-200 text-slate-700 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-600 font-medium">
                    Last Name
                  </Label>
                  <Input
                    value={user.lastName || ""}
                    disabled
                    className="bg-slate-50 border-slate-200 text-slate-700 font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-600 font-medium">
                  Email Address
                </Label>
                <Input
                  value={user.email}
                  disabled
                  className="bg-slate-50 border-slate-200 text-slate-700 font-medium"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Your digital receipt will be sent here.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Payment Method
              </h2>
              {product.isFree ? (
                <div className="p-5 bg-green-50 border border-green-100 rounded-xl text-green-800 flex items-start gap-4 transition-all hover:shadow-sm">
                  <div className="p-2 bg-white rounded-full shadow-sm border border-green-100">
                    <Sparkles className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-base">100% Discount Applied</p>
                    <p className="text-sm text-green-700 mt-1 opacity-90">
                      No payment details required. This item is completely free!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4 opacity-80">
                  <div className="p-2 bg-white rounded-full shadow-sm border border-slate-200">
                    <CreditCard className="h-5 w-5 text-slate-500" />
                  </div>
                  <span className="text-slate-600 font-medium">
                    Secure Payment Gateway will load upon proceeding.
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT COLUMN - Order Summary */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200 sticky top-28"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Order Summary
              </h2>

              <div className="flex gap-4 mb-6 pb-6 border-b border-slate-100">
                <div className="w-20 h-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium uppercase tracking-wider">
                    {product.category}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm font-medium text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    {product.isFree ? "₹0.00" : `₹${product.price.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee</span>
                  <span>₹0.00</span>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-6 pt-4 flex justify-between items-center mb-8">
                <span className="font-bold text-lg text-slate-900">Total</span>
                <span className="font-bold text-2xl text-slate-900">
                  {product.isFree ? "FREE" : `₹${product.price.toFixed(2)}`}
                </span>
              </div>

              <Button
                onClick={handleCompleteOrder}
                disabled={loading}
                className="w-full h-12 text-base font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-md transition-all active:scale-[0.98] hover:shadow-lg"
              >
                {loading ? (
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                ) : product.isFree ? (
                  "Complete Free Order"
                ) : (
                  `Pay ₹${product.price.toFixed(2)}`
                )}
              </Button>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5" /> SSL Secure Checkout
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
