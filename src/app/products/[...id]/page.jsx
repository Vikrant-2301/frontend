"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { products } from "@/components/products/ProductData";
import {
  FaRegHeart,
  FaHeart,
  FaStar,
  FaStarHalf,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLink,
  FaWhatsapp,
  FaThumbsUp,
} from "react-icons/fa";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((prod) => String(prod.id) === String(id));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [copySuccess, setCopySuccess] = useState(""); // State to track copy success
  const [wishlist, setWishlist] = useState(false); // Wishlist state
  const [starRating, setStarRating] = useState([]); // Cache the stars for performance

  // Check if the product exists, else show a message
  if (!product) {
    return (
      <div className="text-center my-10">
        <p>Sorry, this product is not available. Please try again later.</p>
        <Link href="/products">
          <button className="mt-4 bg-blue-500 text-white px-6 py-2 rounded">
            Go Back to Products
          </button>
        </Link>
      </div>
    );
  }

  // Handle star rating rendering
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalf key="half" className="text-yellow-400" />);
    }
    return stars;
  };

  useEffect(() => {
    setStarRating(renderStars(product.avgRating || 4.5)); // Cache the star rating
  }, [product.avgRating]);

  // Handle image navigation
  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === product.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? product.images.length - 1 : prevIndex - 1
    );
  };

  // Handle sharing functionality
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href, // Share current page URL
        });
        console.log("Shared successfully");
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      console.error("Share API not supported on this device.");
    }
  };

  // Handle copy link functionality
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess("Link copied to clipboard!");
      setTimeout(() => setCopySuccess(""), 3000); // Reset success message after 3 seconds
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const encodedUrl = encodeURIComponent(window.location.href);
  const encodedText = encodeURIComponent(
    `Check out this amazing product: ${product.name}\n${product.description}\n`
  );
  const encodedImage = encodeURIComponent(product.images[0]); // First image of the product

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    window.open(url, "_blank");
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;
    window.open(url, "_blank");
  };

  const shareOnWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodedText}${encodedUrl}`;
    window.open(url, "_blank");
  };

  const shareOnInstagram = () => {
    alert(
      "Instagram does not support direct web sharing. Please copy the link and share manually."
    );
  };

  // Handle wishlist functionality with localStorage
  useEffect(() => {
    const savedWishlist = localStorage.getItem(`wishlist-${product.id}`);
    if (savedWishlist) {
      setWishlist(true);
    }
  }, [product.id]);

  const toggleWishlist = () => {
    setWishlist(!wishlist);
    localStorage.setItem(`wishlist-${product.id}`, !wishlist);
  };

  // Get recommended products
  const getRecommendedProducts = (currentProductId, products) => {
    return products
      .filter((product) => product.id !== currentProductId)
      .slice(0, 3);
  };

  const recommendedProducts = getRecommendedProducts(product.id, products);

  return (
    <div className="my-24 px-8 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="relative">
          <img
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
            loading="lazy"
          />
          {/* Wishlist Button */}
          <button
            onClick={toggleWishlist}
            className="absolute top-4 right-4 sm:top-4 sm:right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 z-10"
            aria-label={wishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            {wishlist ? (
              <FaHeart className="text-red-500 text-xl" />
            ) : (
              <FaRegHeart className="text-gray-400 text-xl" />
            )}
          </button>
          {/* Image Navigation */}
          <button
            onClick={handlePreviousImage}
            className="absolute left-0 top-1/2 text-white p-2 rounded-full transform -translate-y-1/2 hover:bg-gray-400"
          >
            {"<"}
          </button>
          <button
            onClick={handleNextImage}
            className="absolute right-0 top-1/2 text-white p-2 rounded-full transform -translate-y-1/2 hover:bg-gray-400"
          >
            {">"}
          </button>
        </div>

        <div className="relative">
          <div className="mb-2">
            <h1 className="text-3xl font-bold">{product.name}</h1>
          </div>

          {/* Price Section */}
          <div className="text-xl font-bold mb-6">
            <span className="text-gray-900 line-through mr-2">
              ₹{product.price ? product.price.toFixed(2) : "Price Unavailable"}
            </span>

            {product.isFree ? (
              <>
                <span className="text-green-600">FREE</span>
                {product.price > 0 && (
                  <span className="text-sm text-red-600 ml-2">
                    ({Math.round((product.price / product.price) * 100)}% OFF)
                  </span>
                )}
              </>
            ) : product.discountPrice ? (
              <>
                <span className="text-red-600">
                  ₹{product.discountPrice.toFixed(2)}
                </span>
                <span className="text-sm text-red-600 ml-2">
                  (
                  {Math.round(
                    ((product.price - product.discountPrice) / product.price) *
                      100
                  )}
                  % OFF)
                </span>
              </>
            ) : (
              <span className="text-gray-900">
                ₹
                {product.price ? product.price.toFixed(2) : "Price Unavailable"}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-4">{product.description}</p>

          {/* Product Features */}
          <h3 className="font-semibold">Features</h3>
          <ul className="list-disc list-inside text-gray-600 mb-6">
            {product.features.map((feature, index) => (
              <li key={`feature-${index}`}>{feature}</li>
            ))}
          </ul>

          <Link href={product.buyNow}>
            <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors">
              Buy Now
            </button>
          </Link>

          <div className="flex items-center space-x-4 pt-4">
            <div className="flex space-x-2">
              <button
                onClick={shareOnFacebook}
                aria-label="Share on Facebook"
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
              >
                <FaFacebookF />
              </button>
              <button
                onClick={shareOnTwitter}
                aria-label="Share on Twitter"
                className="p-2 bg-sky-500 text-white rounded-full hover:bg-sky-600"
              >
                <FaTwitter />
              </button>
              <button
                onClick={shareOnWhatsApp}
                aria-label="Share on WhatsApp"
                className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600"
              >
                <FaWhatsapp />
              </button>
              <button
                onClick={shareOnInstagram}
                aria-label="Share on Instagram"
                className="p-2 bg-pink-600 text-white rounded-full hover:bg-pink-700"
              >
                <FaInstagram />
              </button>
            </div>
            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              <FaLink />
              <span>{copySuccess ? "Copied!" : "Copy Link"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product Thumbnails for image navigation */}
      <div className="flex space-x-4 mt-4 justify-start flex-wrap">
        {product.images.map((image, index) => (
          <img
            key={`thumbnail-${index}`}
            src={image}
            alt={`Thumbnail ${index}`}
            className={`w-16 h-16 object-cover rounded-lg cursor-pointer ${
              currentImageIndex === index ? "border-4 border-blue-500" : ""
            }`}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>

      {/* Customer Reviews Section */}
      <div className="mt-10 px-8">
        <h2 className="text-xl font-bold text-center mb-6">Customer Reviews</h2>

        {/* Overall Rating */}
        <div className="flex justify-center items-center mb-8 space-x-2">
          <div className="text-3xl font-bold text-yellow-500">
            {product.avgRating || "4.5"}
          </div>
          <div className="flex space-x-1">{starRating}</div>
          <div className="text-sm text-gray-500">
            ({product.reviews.length} Reviews)
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-6">
          {product.reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 border border-gray-200 rounded-lg shadow-md"
            >
              <p className="font-semibold">{review.name}</p>
              <div className="flex space-x-2 mb-2">
                <div className="flex space-x-1">
                  {renderStars(review.rating)}
                </div>
              </div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Products Section */}
      <div className="mt-16">
        <h2 className="text-xl font-bold text-center mb-6">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recommendedProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="h-full"
            >
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow flex flex-col h-full">
                {/* Image Section */}
                <div className="relative w-full h-64">
                  {product.images ? (
                    <img
                      src={product.images}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-t-lg"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <FaInfoCircle className="text-gray-400 text-4xl" />
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="px-6 py-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>

                  {/* Description with flex-grow to push price section to bottom */}
                  <p className="text-gray-500 mb-4 flex-grow">
                    {product.description
                      ? product.description.length > 100
                        ? `${product.description.substring(0, 100)}...`
                        : product.description
                      : "No description available"}
                  </p>
                </div>

                {/* Price Section (Aligned to Bottom) */}
                <div className="px-6 pt-4 pb-4 mt-auto flex justify-between items-center border-t">
                  {product.isFree ? (
                    <>
                      <span className="text-xl font-normal text-gray-900 line-through">
                        ₹
                        {product.price
                          ? product.price.toFixed(2)
                          : "Price Unavailable"}
                      </span>
                      <span className="text-xl font-bold text-gray-900 -ml-24">
                        FREE
                      </span>
                    </>
                  ) : (
                    <span className="text-xl font-bold text-gray-900">
                      ₹
                      {product.price
                        ? product.price.toFixed(2)
                        : "Price Unavailable"}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
