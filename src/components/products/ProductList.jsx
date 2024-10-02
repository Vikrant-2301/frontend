import React from "react";
import ProductCard from "./ProductCard";

// Dummy product data
const products = [
  {
    name: "Architecture Student Kit",
    image:
      "https://learnarchitecture.online/cdn/shop/products/kVemdp6A1s_360x.png?v=1692435407",
    price: 199.99,
    description:
      "A stylish and sophisticated timepiece for the modern individual.",
    link: "https://google.com",
    label: "NEW", // Custom label text
    labelColor: "bg-green-500", // Custom label color
    isFree: true, // Set to true for this product
  },
  {
    name: "300+ Vector Cutout Pack",
    image:
      "https://learnarchitecture.online/cdn/shop/products/puOrt4gmGv_360x.jpg?v=1670265837",
    price: 99.99,
    description:
      "Protect your eyes from sun in style with these fashionable sunglasses.",
    link: "https://facebook.com",
    label: "LIMITED", // Custom label text
    labelColor: "bg-blue", // Custom label color
    isFree: false, // Set to false for this product
  },
  {
    name: "Architectural Component Pack",
    image:
      "https://learnarchitecture.online/cdn/shop/products/Hlvb07oIaW_360x.png?v=1689419645",
    price: 49.99,
    description: "Essential components for your architectural designs.",
    link: "https://example.com",
    label: null, // No label to display
    isFree: true, // Mark this product as free
  },
  {
    name: "Architectural Diagrams eBook",
    image:
      "https://learnarchitecture.online/cdn/shop/products/SW5mwryF6O_360x.jpg?v=1670265812",
    price: 79.99,
    description: "A versatile backpack for work or play.",
    link: "https://example.com",
    label: "SALE", // Custom label text
    labelColor: "bg-red-500", // Custom label color
    isFree: false, // Set to false for this product
  },
  // Add more products as needed
];

const ProductList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 mb-10">
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
