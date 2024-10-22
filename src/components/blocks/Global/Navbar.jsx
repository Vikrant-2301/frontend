import Image from "next/image";
import Link from "next/link";
import { NavigationItems } from "./NaviagtionItems";

function Navbar() {
  return (
    <nav className="flex items-center justify-center">
      <div className=" flex justify-between items-center fixed top-0 z-50 w-[85%] bg-[#f9fcff] rounded-full mt-2 px-4 ">
        <div className="flex space-x-8">
          <Link href="/" className=" flex items-center " id="logo">
            <Image
              src={"/assets/ui/logo_gif.gif"} // Changed from .png to .gif
              alt="logo"
              className="p-1.5"
              width={50}
              height={50}
            />
            <p className="font-semibold"> DiscoverArch</p>
          </Link>
          {/* Navigation Menu  */}
          <NavigationItems />
        </div>

        <div className="hidden space-x-2 lg:block">
          <Link href="/login">
            <button
              type="button"
              className="rounded-full px-3 py-2 text-sm font-semibold text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Log In
            </button>
          </Link>
          <Link href="/signup">
            <button
              type="button"
              className="rounded-full bg-blue-900 px-3 py-2 text-sm font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Sign Up
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
