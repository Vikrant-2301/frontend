"use client";
import { Download } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { FaInfoCircle } from "react-icons/fa"; // Import the info circle icon
import { Lens } from "../ui/lens";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const handleButtonClick = () => {
    // Redirect to the product link
    window.location.href = `/products/${product.id.toString()}`; // Ensure product.link is defined
  };

  return (
    <Link
      href={`/products/${product.id.toString()}`}
      className={`max-w-sm rounded-lg overflow-hidden shadow-lg transition-all duration-300 ${
        isHovered ? "shadow-xl transform -translate-y-1" : ""
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        {product.images ? (
          <Lens zoomFactor={1.5} lensSize={170}>
            <img
              className="w-full h-64 object-cover"
              src={product.images[0]}
              alt={product.name}
            />
          </Lens>
        ) : (
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
            <FaInfoCircle className="text-gray-400 text-4xl" />
          </div>
        )}
        {product.label && (
          <div
            className={`absolute top-0 right-0 text-white px-2 py-1 m-2 rounded-md text-sm font-bold ${product.labelColor}`}
          >
            {product.label}
          </div>
        )}
        {isHovered && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 transition-opacity"
            onClick={handleButtonClick}
          >
            <button
              className="bg-blue-500 hover:bg-green-500 text-white font-bold py-2 px-6 rounded focus:outline-none transition duration-300 ease-in-out flex items-center"
              aria-label="Get"
            >
              <Download className="mr-2" />
              Get
            </button>
          </div>
        )}
      </div>
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">
          {product.name || "Product Name Unavailable"}
        </div>
        <p className="text-gray-700 text-base">
          {product.description
            ? product.description.length > 100
              ? product.description.slice(0, 100) + "..."
              : product.description
            : "No description available"}
        </p>
      </div>
      <div className="px-6 pt-4 pb-2 flex justify-between items-center">
        {product.isFree ? (
          <>
            <span className="text-xl font-normal text-gray-900 line-through">
              ₹{product.price ? product.price.toFixed(2) : "Price Unavailable"}
            </span>
            <span className="text-xl font-bold text-gray-900 -ml-24">FREE</span>
          </>
        ) : (
          <span className="text-xl font-bold text-gray-900">
            ₹{product.price ? product.price.toFixed(2) : "Price Unavailable"}
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
