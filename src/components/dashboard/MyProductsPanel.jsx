"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { products } from "@/components/products/ProductData";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import { Loader2, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

const MyProductsPanel = () => {
  const { user } = useAuth();
  const [purchased, setPurchased] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = () => {
      if (!user?.userId) return;
      setLoading(true);
      try {
        // Simulating API call by checking localStorage
        const allOrders = JSON.parse(
          localStorage.getItem("userOrders") || "{}"
        );
        const userOrders = allOrders[user.userId] || [];
        const purchasedProducts = userOrders
          .map((order) => products.find((p) => p.id === order.productId))
          .filter(Boolean);
        setPurchased(purchasedProducts);
      } catch (error) {
        toast.error("Could not fetch your purchased products.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading)
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );

  return (
    <Card className="shadow-sm border-gray-200">
      <CardHeader>
        <CardTitle>My Products & Resources</CardTitle>
        <CardDescription>
          Access and download all the digital assets you've acquired.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {purchased.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchased.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-md mb-4"
                  />
                  <h3 className="font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                <a
                  href={product.buyNow}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    <Download className="mr-2 h-4 w-4" />
                    Download Now
                  </Button>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">
              You haven't acquired any resources yet.
            </p>
            <Link href="/products">
              <Button variant="link" className="mt-2 text-blue-600">
                Explore Resources <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MyProductsPanel;
