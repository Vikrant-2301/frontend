"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/components/products/ProductData";
import { FaShareAlt, FaCopy } from "react-icons/fa"; // Import icons for share and copy

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((prod) => prod.id === parseInt(id));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [copySuccess, setCopySuccess] = useState(""); // State to track copy success

  if (!product) {
    return <div>Product not found</div>;
  }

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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess("Link copied to clipboard!");
      setTimeout(() => setCopySuccess(""), 3000); // Reset success message after 3 seconds
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const getRecommendedProducts = (currentProductId, products) => {
    // Filter out the current product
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
          />
          <button
            onClick={handlePreviousImage}
            className="absolute left-0 top-1/2 text-white p-2 rounded-full transform -translate-y-1/2 hover:bg-gray-400"
          >
            {"<"}
          </button>
          <button
            onClick={handleNextImage}
            className="absolute right-0 top-1/2  text-white p-2 rounded-full transform -translate-y-1/2 hover:bg-gray-400"
          >
            {">"}
          </button>
        </div>

        <div>
          <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-bold mb-6">₹{product.price}</p>
          <Link href={product.buyNow}>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition w-full">
              Buy Now
            </button>
          </Link>
          <Link href="/products">
            <button className="bg-gray-500 text-white px-6 py-3 mt-4 rounded-lg hover:bg-gray-600 transition w-full">
              Back to Products
            </button>
          </Link>

          <div className="mt-4 flex space-x-4">
            <button
              onClick={handleShare}
              className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              <FaShareAlt />
              <span>Share</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              <FaCopy />
              <span>Copy Link</span>
            </button>
          </div>

          {copySuccess && <p className="text-green-500 mt-2">{copySuccess}</p>}
        </div>
      </div>

      <div className="flex space-x-4 mt-4 justify-start">
        {product.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Thumbnail ${index}`}
            className={`w-16 h-16 object-cover rounded-lg cursor-pointer ${
              currentImageIndex === index ? "border-4 border-blue-500" : ""
            }`}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>

      {/* You may also like section */}
      <h2 className="text-xl font-bold mt-10 text-center">You may also like</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {recommendedProducts.map((recommendedProduct) => (
          <div key={recommendedProduct.id} className="recommended-product">
            <Link href={`/products/${recommendedProduct.id}`}>
              <img
                src={recommendedProduct.images[0]}
                alt={recommendedProduct.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <h3 className="mt-2">
                <span className="text-lg font-semibold">
                  {recommendedProduct.name}
                </span>
              </h3>

              <p className="text-xl font-bold mt-2">
                ₹{recommendedProduct.price}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
