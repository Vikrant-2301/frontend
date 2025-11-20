"use client";

import React, { useState, useEffect } from "react";
import { fetchUserFavorites } from "@/hooks/api"; // Import the new hook
import { Loader2, Book, Wrench, Package, ExternalLink } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import Image from "next/image"; // Use Next.js Image

const BlogFavoriteCard = ({ post }) => {
  if (!post) return null;
  return (
    <Link href={`/blog/${post.slug}`} className="block group">
      <div className="flex gap-4 p-4 border rounded-xl hover:shadow-md transition-all bg-white items-start">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          {post.featuredImage && (
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
            />
          )}
        </div>
        <div>
          <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            By {post.author?.name || "DiscoverArch Team"} •{" "}
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </Link>
  );
};

const MyFavoritesPanel = () => {
  const [favorites, setFavorites] = useState({
    savedBlogPosts: [],
    savedTools: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const data = await fetchUserFavorites();
        setFavorites(data);
      } catch (error) {
        console.error("Failed to load favorites", error);
      } finally {
        setLoading(false);
      }
    };
    loadFavorites();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <Card className="shadow-sm border-gray-200">
      <CardHeader>
        <CardTitle>My Favorites</CardTitle>
        <CardDescription>Your curated collection of resources.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="blog" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="blog">
              <Book className="w-4 h-4 mr-2" /> Articles (
              {favorites.savedBlogPosts.length})
            </TabsTrigger>
            <TabsTrigger value="tools" disabled>
              <Wrench className="w-4 h-4 mr-2" /> Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="blog" className="space-y-4">
            {favorites.savedBlogPosts.length > 0 ? (
              favorites.savedBlogPosts.map((post) => (
                <BlogFavoriteCard key={post._id} post={post} />
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <p>No saved articles yet.</p>
                <Link
                  href="/blog"
                  className="text-blue-600 text-sm hover:underline mt-2 inline-block"
                >
                  Explore Blog
                </Link>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default MyFavoritesPanel;
