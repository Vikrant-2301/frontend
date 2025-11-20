"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toggleFavoriteBlog } from "@/hooks/api";
import { Bookmark, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";

export const SaveButton = ({ postId }) => {
  const { user, loading: authLoading } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Set initial save state from the user object
    if (user && user.savedBlogPosts) {
      setIsSaved(user.savedBlogPosts.includes(postId));
    }
  }, [user, postId]);

  const handleToggleSave = async () => {
    if (authLoading) return toast("Loading user data...");
    if (!user) return toast.error("Please log in to save posts.");
    if (isLoading) return;

    setIsLoading(true);
    const wasSaved = isSaved;

    // Optimistic UI update
    setIsSaved(!wasSaved);

    try {
      await toggleFavoriteBlog(postId);
      toast.success(
        wasSaved ? "Removed from favorites" : "Saved to favorites!"
      );
    } catch (err) {
      // Revert on failure
      setIsSaved(wasSaved);
      toast.error("Failed to update favorites. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggleSave}
      disabled={isLoading || authLoading}
      title={isSaved ? "Remove from favorites" : "Save to favorites"}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Bookmark
          className={`h-4 w-4 ${
            isSaved ? "fill-current text-blue-600" : "text-gray-500"
          }`}
        />
      )}
    </Button>
  );
};
