"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag, X, Trash2, ArrowRight, CheckCircle,
  Sparkles, Lock, ShieldCheck, Download, Plus, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, cartCount, removeFromCart, clearCart } = useCart();
  const router = useRouter();

  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.isFree ? 0 : item.price || 0),
    0
  );

  const isAllFree = cart.length > 0 && cart.every((item) => item.isFree);

  const handleProceedToCheckout = () => {
    onClose();
    if (cart.length === 1) {
      router.push(`/checkout/${cart[0].id}`);
    } else {
      router.push("/checkout/cart");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl z-[101] flex flex-col font-sans"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-600/20 text-blue-600 flex items-center justify-center font-bold">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">Your Cart</h2>
                  <p className="text-xs text-slate-400">
                    {cartCount === 0 ? "Cart is empty" : `${cartCount} resource${cartCount > 1 ? "s" : ""} selected`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cartCount > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-semibold text-slate-400 hover:text-red-600 transition-colors px-2 py-1 rounded-md hover:bg-red-50"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 custom-scrollbar">
              {cartCount > 0 ? (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-200 transition-all group"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-16 h-14 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0">
                      <img
                        src={item.images?.[0] || "/assets/placeholder.jpg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {item.isFree && (
                        <span className="absolute top-0.5 left-0.5 px-1 py-0.2 bg-emerald-600 text-white text-[8px] font-bold uppercase rounded">
                          Free
                        </span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 block">
                        {item.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 truncate leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-xs font-bold text-slate-800 mt-1">
                        {item.isFree ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${item.price.toFixed(2)}`}
                      </p>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={(e) => removeFromCart(item.id, e)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all flex-shrink-0"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-slate-400" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">Your cart is empty</h3>
                  <p className="text-xs text-slate-400 max-w-xs mb-6 leading-relaxed">
                    Explore our curated collection of architectural brushes, textures, vector packs, and bylaws.
                  </p>
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-sm"
                  >
                    Browse Collection <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout CTA */}
            {cartCount > 0 && (
              <div className="p-5 border-t border-slate-200/80 bg-white space-y-4">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Items Count</span>
                    <span className="font-semibold text-slate-900">{cartCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Processing Fee</span>
                    <span className="font-semibold text-slate-900">₹0.00</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-sm">
                    <span className="font-bold text-slate-900">Total Price</span>
                    <span className={`font-bold ${isAllFree ? "text-emerald-600 text-base" : "text-slate-900 text-lg"}`}>
                      {isAllFree ? "FREE" : `₹${totalPrice.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 px-5 rounded-xl font-bold text-xs sm:text-sm text-white uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md hover:bg-blue-700 active:scale-[0.99] flex items-center justify-center gap-2"
                  style={{ background: "#1d4ed8" }}
                >
                  <ArrowRight className="w-4 h-4" /> Proceed to Checkout · {isAllFree ? "FREE" : `₹${totalPrice.toFixed(2)}`}
                </button>

                <p className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3 text-slate-400" /> 256-Bit SSL Encrypted Checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
