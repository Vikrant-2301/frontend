"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/components/products/ProductData";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const product = products.find((prod) => prod.id === parseInt(id));

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="my-20 px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg"
        />
        <div>
          <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-bold mb-6">{product.price}</p>
          <Link href={product.buyNow}>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition w-full">
              Buy Now
            </button>
          </Link>
          <Link href="/shop">
            <button className="bg-gray-500 text-white px-6 py-3 mt-4 rounded-lg hover:bg-gray-600 transition w-full">
              Back to Products
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
