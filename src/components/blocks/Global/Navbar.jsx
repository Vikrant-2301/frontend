import Image from "next/image";
import Link from "next/link";
import { NavigationItems } from "./NaviagtionItems";

import MobileNav from "@/components/MobileNav/page";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Resources", href: "/products" },
  {
    title: "Competition",
    subItems: [
      {
        title: "ARCHIVEDA: Design Beyond Books",
        href: "/competitions/archiveda",
      },
      {
        title: "ARCHITOPIA: Architect's Dream House",
        href: "/competitions/architopia",
      },
    ],
  },
  {
    title: "Featured",
    subItems: [
      {
        title: "ARCHIVEDA: Design Beyond Books",
        href: "/featured/archiveda",
      },
      {
        title: "ARCHITOPIA: Architect's Dream House",
        href: "/featured/architopia",
      },
    ],
  },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];

function Navbar() {
  return (
    <nav className="flex items-center justify-center">
      <div
        className="flex justify-between items-center fixed top-0 z-50 w-[85%] bg-[#f9fcff] rounded-full mt-2 px-4 
         shadow-lg shadow-black-200/40 transition-all duration-300"
      >
        <div className="flex space-x-8">
          <Link href="/" className="flex items-center" id="logo">
            <Image
              src={"/assets/ui/logo_gif.gif"}
              alt="logo"
              className="p-1.5"
              width={50}
              height={50}
              priority
            />
            <p className="font-semibold"> DiscoverArch</p>
          </Link>
        </div>

        {/* Hide on Mobile & Tablet, Show on Larger Screens */}
        <div className="hidden lg:block">
          <NavigationItems />
        </div>

        {/* Hide on Mobile & Tablet, Show on Larger Screens */}
        <div className="hidden lg:flex space-x-2">
          <Link href="/auth/login">
            <button
              type="button"
              className="rounded-full px-3 py-2 text-sm font-semibold text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Log In
            </button>
          </Link>
          <Link href="/auth/signup">
            <button
              type="button"
              className="rounded-full bg-blue-900 px-3 py-2 text-sm font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Sign Up
            </button>
          </Link>
        </div>

        {/* Mobile & Tablet View */}
        <div className="lg:hidden flex justify-center items-center">
          <MobileNav />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
