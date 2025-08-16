"use client";

import { ArrowRight, Star, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

// A small, reusable component for rendering star ratings.
const StarRating = ({ rating = 0, reviewCount }) => (
  <div className="flex items-center gap-2">
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.round(rating)
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
    {reviewCount && (
      <span className="text-xs text-gray-500">({reviewCount} reviews)</span>
    )}
  </div>
);

const ProductCard = ({ product }) => {
  // Set default values to prevent errors if product data is incomplete
  const {
    id = "default-id",
    images = [],
    name = "Product Name Unavailable",
    description = "No description available.",
    price = 0,
    isFree = false,
    label,
    labelColor = "bg-blue-500",
    category = "Uncategorized",
    rating = 4.5,
    reviewCount = 120,
  } = product;

  // Truncate description for a consistent layout
  const displayDescription =
    description.length > 80 ? description.slice(0, 80) + "..." : description;

  return (
    <Link
      href={`/products/${id}`}
      // The "group" class enables parent-hover effects on child elements
      className="group flex h-full max-w-sm flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
      aria-label={`View details for ${name}`}
    >
      {/* --- Image Section --- */}
      <div className="relative overflow-hidden">
        {images.length > 0 ? (
          <img
            className="h-60 w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            src={images[0]}
            alt={name}
          />
        ) : (
          // A cleaner fallback placeholder
          <div className="flex h-60 w-full items-center justify-center bg-gray-100">
            <ImageIcon className="h-16 w-16 text-gray-400" />
          </div>
        )}
        {label && (
          <div
            className={`absolute top-0 right-0 m-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${labelColor}`}
          >
            {label}
          </div>
        )}
      </div>

      {/* --- Content Section --- */}
      <div className="flex flex-grow flex-col p-5">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          {category}
        </span>
        <h3 className="text-lg font-bold text-gray-800">{name}</h3>

        {/* Added a star rating for social proof and authenticity */}
        <div className="my-2">
          <StarRating rating={rating} reviewCount={reviewCount} />
        </div>

        <p className="mt-2 flex-grow text-sm text-gray-600">
          {displayDescription}
        </p>
      </div>

      {/* --- Footer & Action Section --- */}
      <div className="mt-auto flex items-center justify-between border-t border-gray-200 p-5">
        <div className="flex flex-col">
          {isFree ? (
            // A more robust way to handle the "FREE" layout
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-normal text-gray-500 line-through">
                ₹{price.toFixed(2)}
              </span>
              <span className="text-xl font-bold text-green-600">FREE</span>
            </div>
          ) : (
            <span className="text-xl font-bold text-gray-800">
              ₹{price.toFixed(2)}
            </span>
          )}
        </div>

        {/* A subtle, clear call-to-action that enhances on hover */}
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700">
          View Details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
