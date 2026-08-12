"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "@/components/products/ProductData";
import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Loader2, ShieldCheck, Download, CheckCircle,
  ArrowLeft, Sparkles, ShoppingBag, CreditCard,
  ArrowRight, Lock, Zap, RefreshCw, ChevronRight, Trash2, Plus
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import axios from "axios";
import Link from "next/link";

const CONTAINER = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

export default function CheckoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { cart, removeFromCart, clearCart, cartCount } = useCart();

  const productId = Array.isArray(id) ? id[0] : id;
  const singleProduct = products.find((p) => String(p.id) === String(productId));

  // Determine items to checkout: if cart has items, use cart; otherwise fallback to single product if matched
  const checkoutItems = useMemo(() => {
    if (cart && cart.length > 0) {
      return cart;
    }
    if (singleProduct) {
      return [singleProduct];
    }
    return [];
  }, [cart, singleProduct]);

  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please log in to complete your order.");
      sessionStorage.setItem("redirectAfterLogin", `/checkout/${productId || "cart"}`);
      router.push("/auth/login");
    }
  }, [authLoading, user, router, productId]);

  const { checkProfileAndRedirect } = useProfileCheck();
  useEffect(() => {
    if (!authLoading && user) {
      checkProfileAndRedirect("proceed to checkout");
    }
  }, [authLoading, user]);

  const totalAmount = useMemo(() => {
    return checkoutItems.reduce(
      (sum, item) => sum + (item.isFree ? 0 : item.price || 0),
      0
    );
  }, [checkoutItems]);

  const isAllFree = useMemo(() => {
    return checkoutItems.length > 0 && checkoutItems.every((item) => item.isFree);
  }, [checkoutItems]);

  // ── Empty state ──────────────────────────────────────────────────────────────
  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center pt-28 pb-16">
        <div className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4">
          <ShoppingBag className="w-7 h-7 text-slate-400" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your Checkout Cart is Empty</h2>
        <p className="text-slate-500 text-sm mb-6 max-w-sm text-center">
          You don't have any resources queued for checkout. Add items to your cart to proceed.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Explore Catalog
        </Link>
      </div>
    );
  }

  // ── Auth loading ───────────────────────────────────────────────────────────
  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center pt-28">
        <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
      </div>
    );
  }

  // ── Order handler ──────────────────────────────────────────────────────────
  const handleCompleteOrder = async () => {
    setLoading(true);
    try {
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
      const token = localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken");
      
      // Process all items in checkout order
      const primaryItem = checkoutItems[0];
      const res = await axios.post(
        `${API_BASE_URL}/orders/create`,
        {
          courseId: primaryItem.id,
          orderBy: user.userId || user._id,
          orderValue: totalAmount,
          orderStatus: isAllFree ? "free_acquired" : "paid",
          itemsCount: checkoutItems.length,
          itemIds: checkoutItems.map((item) => item.id),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setOrderDetails(res.data);
      await new Promise((resolve) => setTimeout(resolve, 600));
      clearCart();
      setOrderComplete(true);
      toast.success("Order confirmed! All resources added to your library.");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ══ SUCCESS VIEW ════════════════════════════════════════════════════════════
  if (orderComplete) {
    const currentDate = new Date().toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const displayOrderId = orderDetails?.orderId || `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    return (
      <div className="bg-slate-50 text-slate-900 min-h-screen font-sans selection:bg-blue-600" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="pt-[104px] pb-20">
          <div className={CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              
              {/* Left Column */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-6">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Order Confirmed!
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-3">
                  Thank you, <span className="text-slate-400 font-normal">{user.firstName || "there"}!</span>
                </h1>
                <p className="text-slate-600 text-sm leading-relaxed mb-8">
                  Your digital resources are added to your library and ready to download immediately.
                </p>

                {/* Order Details Card */}
                <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm mb-7">
                  {[
                    { label: "Order ID", value: displayOrderId, mono: true },
                    { label: "Date", value: currentDate },
                    { label: "Total Paid", value: isAllFree ? "Free" : `₹${totalAmount.toFixed(2)}` },
                    { label: "Resources Acquired", value: `${checkoutItems.length} Resource${checkoutItems.length > 1 ? "s" : ""}` },
                  ].map(({ label, value, mono }) => (
                    <div key={label}>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                      <p className={`text-xs font-semibold text-slate-900 ${mono ? "font-mono text-blue-600" : ""}`}>{value}</p>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/dashboard/products" className="flex-1">
                    <button
                      className="w-full h-11 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider rounded-xl text-white transition-all shadow-sm hover:bg-blue-700"
                      style={{ background: "#1d4ed8" }}
                    >
                      <Download className="w-4 h-4" /> Download Assets in Library
                    </button>
                  </Link>
                  <Link href="/products" className="flex-1">
                    <button className="w-full h-11 flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 transition-all shadow-sm">
                      Browse More Resources
                    </button>
                  </Link>
                </div>
              </motion.div>

              {/* Right Column — Purchased Products List */}
              <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Acquired Resources</h3>
                  <div className="space-y-3">
                    {checkoutItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <img src={item.images?.[0]} alt={item.name} className="w-14 h-12 rounded-lg object-cover bg-slate-200" />
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider block">{item.category}</span>
                          <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                          <p className="text-xs text-slate-600 font-medium">{item.isFree ? "FREE" : `₹${item.price.toFixed(2)}`}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm">
                    <span className="text-xs text-slate-500 font-medium">Total Paid</span>
                    <span className="text-lg font-bold text-slate-900">{isAllFree ? "FREE" : `₹${totalAmount.toFixed(2)}`}</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    );
  }

  // ══ CHECKOUT FORM (MULTI-ITEM CAPABLE) ══════════════════════════════════════
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen font-sans selection:bg-blue-600" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* TOP CLEARANCE SO FLOATING NAVBAR AT TOP-4 NEVER OVERLAPS */}
      <div className="pt-[104px] pb-16">
        <div className={CONTAINER}>

          {/* Seamless Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-5">
            <Link href="/products" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5 text-slate-400" /> Resources
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <span className="text-slate-900 font-semibold">Checkout ({checkoutItems.length} Items)</span>
          </div>

          {/* Header */}
          <div className="mb-6">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-700 mb-1 block">Secure Checkout</span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Complete Your Order</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* ── LEFT: Form Steps ───────────────────────────────────────────── */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Step 1: Account */}
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    1
                  </div>
                  <h2 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Account Information</h2>
                  <span className="ml-auto text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Verified Profile
                  </span>
                </div>
                
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">First Name</Label>
                      <Input
                        value={user.firstName || ""}
                        disabled
                        className="bg-slate-50 border-slate-200 text-slate-800 font-medium rounded-xl h-10 text-xs disabled:opacity-90"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Last Name</Label>
                      <Input
                        value={user.lastName || ""}
                        disabled
                        className="bg-slate-50 border-slate-200 text-slate-800 font-medium rounded-xl h-10 text-xs disabled:opacity-90"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</Label>
                    <Input
                      value={user.email}
                      disabled
                      className="bg-slate-50 border-slate-200 text-slate-800 font-medium rounded-xl h-10 text-xs disabled:opacity-90"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Order receipt & digital download tokens will be sent to this email.</p>
                  </div>
                </div>
              </div>

              {/* Step 2: Payment */}
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    2
                  </div>
                  <h2 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">Payment Method</h2>
                </div>

                <div className="p-5">
                  {isAllFree ? (
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0 text-emerald-600">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-emerald-800 text-xs uppercase tracking-wider">100% Free Resources Selection</p>
                        <p className="text-xs text-emerald-700 mt-0.5">No credit card required. Click below to acquire all selected resources into your library.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-500">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <p className="text-slate-600 text-xs">Razorpay 256-bit SSL encrypted payment gateway will initialize when you proceed.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: Lock, label: "256-Bit SSL Encrypted" },
                  { icon: Zap, label: "Instant Digital Access" },
                  { icon: RefreshCw, label: "Lifetime Updates Included" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                    <Icon className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                    <span className="text-[10px] text-slate-600 font-medium leading-tight">{label}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* ── RIGHT: Multi-Item Order Summary ─────────────────────────────── */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <h3 className="font-bold text-slate-900 text-sm">Order Summary</h3>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                    {checkoutItems.length} Item{checkoutItems.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* Items List */}
                <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar mb-4">
                  {checkoutItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 group">
                      <img src={item.images?.[0]} alt={item.name} className="w-12 h-10 rounded-lg object-cover bg-slate-200 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider block">{item.category}</span>
                        <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                        <p className="text-[11px] text-slate-600 font-semibold">{item.isFree ? <span className="text-emerald-600">FREE</span> : `₹${item.price.toFixed(2)}`}</p>
                      </div>
                      {checkoutItems.length > 1 && (
                        <button
                          onClick={(e) => removeFromCart(item.id, e)}
                          className="p-1.5 text-slate-400 hover:text-red-600 transition-colors flex-shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Summary Breakdown */}
                <div className="space-y-2 py-3 border-t border-b border-slate-100 mb-4 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-slate-800">{isAllFree ? "₹0.00" : `₹${totalAmount.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Processing Fee</span>
                    <span className="font-medium text-slate-800">₹0.00</span>
                  </div>
                  {isAllFree && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Promotional Discount</span>
                      <span>100% OFF</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-5">
                  <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">Total Amount</span>
                  <span className={`text-xl font-bold ${isAllFree ? "text-emerald-600" : "text-slate-900"}`}>
                    {isAllFree ? "FREE" : `₹${totalAmount.toFixed(2)}`}
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleCompleteOrder}
                  disabled={loading}
                  className="w-full h-11 flex items-center justify-center gap-2 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all duration-200 shadow-sm hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: "#1d4ed8" }}
                >
                  {loading ? (
                    <Loader2 className="animate-spin w-4 h-4" />
                  ) : isAllFree ? (
                    <>
                      <Download className="w-4 h-4" /> Acquire All Resources Free →
                    </>
                  ) : (
                    `Pay ₹${totalAmount.toFixed(2)} Now →`
                  )}
                </button>

                <p className="text-center text-[10px] text-slate-400 mt-3 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" /> 256-Bit SSL Encrypted Transaction
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
