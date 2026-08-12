"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Check } from "lucide-react";

// ─── Star rendering ───────────────────────────────────────────────────────────
const Stars = ({ rating = 0 }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => {
      const filled = i < Math.floor(rating);
      const half = !filled && i < rating;
      return (
        <svg key={i} className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none">
          <defs>
            <linearGradient id={`star-grad-${i}-${Math.round(rating * 10)}`} x1="0" x2="1" y1="0" y2="0">
              <stop offset={half ? "50%" : filled ? "100%" : "0%"} stopColor="#f59e0b" />
              <stop offset={half ? "50%" : filled ? "100%" : "0%"} stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <path
            d="M10 1.5l2.39 5.26 5.61.47-4.18 3.76 1.32 5.52L10 13.77l-5.14 2.74 1.32-5.52L2 7.23l5.61-.47z"
            fill={filled ? "#f59e0b" : half ? `url(#star-grad-${i}-${Math.round(rating * 10)})` : "#e2e8f0"}
          />
        </svg>
      );
    })}
  </div>
);

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();

  const {
    id = "default-id",
    images = [],
    name = "Product Name",
    description = "",
    price = 0,
    isFree = false,
    label,
    labelColor,
    category = "Uncategorized",
    rating = 4.5,
    reviewCount,
    reviews = [],
    avgRating,
  } = product;

  const displayRating = parseFloat(avgRating || rating || 0);
  const displayReviewCount = reviewCount || reviews.length || 0;
  const shortDesc = description.length > 70 ? description.slice(0, 70) + "…" : description;
  const inCart = isInCart(id);

  return (
    <Link
      href={`/products/${id}`}
      className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/8 transition-all duration-300"
      aria-label={`View ${name}`}
    >
      {/* ── Image ─────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-slate-100 aspect-[4/3]">
        {images.length > 0 ? (
          <img
            src={images[0]}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-slate-300 text-5xl font-light">✦</span>
          </div>
        )}

        {/* Category chip */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-black/60 text-white/90 backdrop-blur-sm rounded-md">
          {category}
        </span>

        {/* Free badge */}
        {isFree && (
          <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-emerald-600 text-white rounded-md shadow-sm">
            Free
          </span>
        )}

        {/* Non-free label */}
        {!isFree && label && (
          <span className={`absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white rounded-md shadow-sm ${labelColor || "bg-blue-600"}`}>
            {label}
          </span>
        )}
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1.5 group-hover:text-blue-700 transition-colors line-clamp-2">
          {name}
        </h3>

        <p className="text-[12px] text-slate-400 leading-relaxed mb-3 line-clamp-2 flex-grow">
          {shortDesc}
        </p>

        {/* Rating row */}
        <div className="flex items-center gap-2 mb-4">
          <Stars rating={displayRating} />
          <span className="text-[11px] text-slate-500 font-medium">
            {displayRating.toFixed(1)}
            {displayReviewCount > 0 && (
              <span className="text-slate-400"> ({displayReviewCount})</span>
            )}
          </span>
        </div>

        {/* Price row with divider */}
        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            {isFree ? (
              <>
                <span className="text-slate-400 line-through text-xs">₹{price.toFixed(2)}</span>
                <span className="text-emerald-600 font-bold text-base">FREE</span>
              </>
            ) : (
              <span className="text-slate-900 font-bold text-base">₹{price.toFixed(2)}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => addToCart(product, e)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                inCart
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700"
              }`}
              title={inCart ? "In Cart" : "Add to Cart"}
            >
              {inCart ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <ShoppingBag className="w-3.5 h-3.5" />}
              <span>{inCart ? "Added" : "Add"}</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
