// src/components/admin/modals/ViewAuthorModal.jsx
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, ExternalLink, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { Label } from "@/components/ui/label";

function ViewAuthorModal({ isOpen, onClose, author, loading }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Author Profile</DialogTitle>
        </DialogHeader>
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="animate-spin h-8 w-8" />
          </div>
        ) : author ? (
          // --- FIX: Made this div scrollable ---
          <div className="py-4 space-y-6 overflow-y-auto flex-grow pr-2">
            {/* Profile Header */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={
                    author.image || `https://avatar.vercel.sh/${author.name}`
                  }
                  alt={author.name}
                />
                <AvatarFallback>
                  {author.name ? author.name.charAt(0) : "A"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-bold">{author.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Joined: {format(new Date(author.createdAt), "PPP")}
                </p>
              </div>
            </div>

            {/* Bio Section */}
            <div>
              <Label htmlFor="author-bio" className="text-base font-semibold">
                Biography
              </Label>
              <div
                id="author-bio"
                className="mt-2 text-sm text-gray-700 bg-gray-50 p-3 rounded-md border"
              >
                {author.description || "No description provided."}
              </div>
            </div>

            {/* Social Links Section */}
            {(author.socials?.facebook || author.socials?.twitter || author.socials?.instagram || author.socials?.linkedin) && (
              <div>
                <Label className="text-base font-semibold">
                  Social Links
                </Label>
                <div className="flex gap-4 mt-2">
                  {author.socials.facebook && (
                    <a href={author.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">
                      <Facebook className="h-5 w-5" />
                    </a>
                  )}
                  {author.socials.twitter && (
                    <a href={author.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400">
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {author.socials.instagram && (
                    <a href={author.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-600">
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                  {author.socials.linkedin && (
                    <a href={author.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Articles Section */}
            <div>
              <h4 className="font-semibold text-base mb-2">
                Articles by this Author ({author.articles?.length || 0})
              </h4>
              <div className="space-y-2 border rounded-md p-2 bg-gray-50">
                {author.articles && author.articles.length > 0 ? (
                  author.articles.map((article) => (
                    <div
                      key={article._id}
                      className="flex justify-between items-center bg-white p-2 rounded-md border shadow-sm"
                    >
                      <span className="text-sm font-medium truncate pr-4">
                        {article.title}
                      </span>
                      <Link href={`/blog/${article.slug}`} target="_blank">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-500 hover:text-blue-600"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 p-4 text-center">
                    No articles found for this author.
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : null}
        <DialogFooter className="flex-shrink-0">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ViewAuthorModal;
