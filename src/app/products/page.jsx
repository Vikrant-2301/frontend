"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/products/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch your real products from API if needed
    import("@/components/products/ProductData").then((module) => {
      setProducts(module.products);
    });
  }, []);

  return (
    <div className="min-h-screen px-6 pt-20 pb-12 bg-gray-100">
      <h1 className="text-4xl sm:text-5xl font-bold text-center mb-12">
        Our Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12 justify-items-center">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
