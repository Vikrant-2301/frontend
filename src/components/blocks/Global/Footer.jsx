"use client";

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

export default function Footer() {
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
          {/* Social Media Links */}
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
            />
            <Button className="bg-primary hover:bg-primary-dark text-white">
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
