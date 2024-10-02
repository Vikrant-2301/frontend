import React from "react";
import ProductList from "@/components/products/ProductList";

const ProductsPage = () => {
  return (
    <div className="container mx-auto">
      <h3 className="text-4xl text-center sm:text-5xl font-bold mt-20 mb-4">
        Our Products
      </h3>
      <ProductList />
    </div>
  );
};

export default ProductsPage;
