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
import { Loader2, Download, ExternalLink, ShoppingBag } from "lucide-react";
import Link from "next/link";
import axios from "axios";

const MyProductsPanel = () => {
  const { user } = useAuth();
  const [purchased, setPurchased] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      setLoading(true);
      try {
        const API_BASE_URL =
          process.env.NEXT_PUBLIC_API_BASE_URL ||
          "http://localhost:8000/api/v1";
        const token =
          localStorage.getItem("jwtToken") ||
          sessionStorage.getItem("jwtToken");

        // 1. Get orders from DB
        const { data: orders } = await axios.get(
          `${API_BASE_URL}/orders/my-orders`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // 2. Map the stored "courseId" (which is the product ID string) to the full product details
        const uniqueProductIds = [...new Set(orders.map((o) => o.courseId))];

        const purchasedProducts = uniqueProductIds
          .map((id) => products.find((p) => p.id === id))
          .filter(Boolean);

        setPurchased(purchasedProducts);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin h-8 w-8 text-slate-400" />
      </div>
    );

  return (
    <Card className="shadow-sm border-gray-200">
      <CardHeader>
        <CardTitle>My Library</CardTitle>
        <CardDescription>
          Digital assets and resources you have acquired.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {purchased.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchased.map((product) => (
              <div
                key={product.id}
                className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 bg-white flex flex-col"
              >
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3
                    className="font-bold text-gray-900 line-clamp-1"
                    title={product.name}
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 mb-4">
                    {product.category}
                  </p>

                  <div className="mt-auto">
                    <a
                      href={product.buyNow}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button className="w-full bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 border-blue-200">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 rounded-xl bg-slate-50/50">
            <div className="bg-white p-4 rounded-full shadow-sm mb-4">
              <ShoppingBag className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              Your library is empty
            </h3>
            <p className="text-slate-500 max-w-sm text-center mt-2 mb-6">
              It looks like you haven't acquired any resources yet. Check out
              our collection of brushes, textures, and more.
            </p>
            <Link href="/products">
              <Button className="bg-slate-900 text-white hover:bg-slate-800">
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
