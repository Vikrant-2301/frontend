"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import toast from "react-hot-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email to subscribe.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Subscription failed");
      }

      toast({
        title: "Subscribed successfully!",
        description: "Thanks for subscribing to DiscoverArch.",
      });
      setEmail("");
    } catch (error) {
      toast({
        title: "Subscription failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & Description */}
        <div>
          <Image
            src="/assets/ui/discoverarch.svg"
            alt="Discover Arch"
            width={150}
            height={50}
          />
          <p className="mt-4 text-sm text-gray-400">
            We empower architecture enthusiasts to explore innovative designs,
            foster sustainable solutions, and shape the built environment.
          </p>
          <div className="mt-4 flex space-x-4 text-xl">
            <Link
              href="https://wa.me/+919877909808"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <FaWhatsapp />
            </Link>
            <Link
              href="https://instagram.com/discoverarch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://www.linkedin.com/company/discoverarch/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <FaLinkedinIn />
            </Link>
            <Link
              href="https://www.youtube.com/@discoverarch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <FaYoutube />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/competitions/socialhub" className="hover:text-white">
                Competitions
              </Link>
            </li>
            <li>
              <Link href="/featured/archiveda" className="hover:text-white">
                Featured
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white">
                Resources
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold text-white">
            Subscribe to our Newsletter
          </h2>
          <div className="mt-4 flex space-x-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 text-gray-300 border-gray-600 focus:ring-2 focus:ring-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            <Button
              className="bg-primary hover:bg-primary-dark text-white flex items-center justify-center"
              onClick={handleSubscribe}
              disabled={loading}
            >
              {loading ? (
                <svg
                  className="w-5 h-5 mr-2 text-white animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : null}
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p>
          &copy; {new Date().getFullYear()} DiscoverArch. All Rights Reserved.
        </p>
        <div className="flex space-x-4">
          <Link href="/terms-conditions" className="hover:text-white">
            Terms & Conditions
          </Link>
          <Link href="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/refund-policy" className="hover:text-white">
            Refund Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
