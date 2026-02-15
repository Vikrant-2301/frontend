"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

// --- Data ---
const pastCompetitions = [
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/competitions/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/competitions/architopia",
  },
];

const featured = [
  {
    title: "ARCHITOPIA 2.0: Dream Dwelling",
    href: "/competitions/architopia-2", // Linked to registration page
    isComingSoon: true, // New property
  },
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/featured/socialhub",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/featured/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/featured/architopia",
  },
];

const more = [
  { title: "Certificate", href: "/competitions/get-certificate" },
  { title: "Gallery", href: "/gallery" },
  { title: "Career", href: "/career" },
  { title: "Susty", href: "/susty" },
];

// --- NavigationItems Component ---
export function NavigationItems() {
  // UPDATED: Changed status to reflect that submissions are closed and voting is next.
  const competitionStatus = {
    isUpcoming: false,
    isLiveSoon: false,
    isLive: false,
    isVotingSoon: true, // New Status
  };

  const currentCompetition = {
    title: "Student Project Awards 2025",
    href: "/competitions/student-project-awards-2025",
    ...competitionStatus,
  };

  // New Competition Item
  const architopia2 = {
    title: "ARCHITOPIA 2.0: Dream Dwelling",
    href: "/competitions/architopia-2",
    isComingSoon: true,
  };

  return (
    <div className="relative">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link href="/" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Home
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/about" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                About
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/blog" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Blog
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/products" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Resources
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/voting" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Voting
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Competition</NavigationMenuTrigger>
            <NavigationMenuContent className="  bg-gray-100/[0.99] p-4 md:w-[450px] lg:w-[550px] rounded-lg shadow-md">
              <div className="grid gap-4">
                <div>
                  <ul className="space-y-2">
                    {/* New Architopia 2.0 Item - MOVED TO TOP */}
                    <ListItem
                      key={architopia2.title}
                      title={architopia2.title}
                      href={architopia2.href}
                      isComingSoon={architopia2.isComingSoon}
                    />
                    {/* Existing Current Competition */}
                    <ListItem
                      key={currentCompetition.title}
                      title={currentCompetition.title}
                      href={currentCompetition.href}
                      isUpcoming={currentCompetition.isUpcoming}
                      isLiveSoon={currentCompetition.isLiveSoon}
                      isLive={currentCompetition.isLive}
                      isVotingSoon={currentCompetition.isVotingSoon}
                    />
                  </ul>
                </div>
                <hr className="border-gray-200" />
                <div>
                  <ul className="space-y-2">
                    {pastCompetitions.map((competition) => (
                      <ListItem
                        key={competition.title}
                        title={competition.title}
                        href={competition.href}
                      />
                    ))}
                  </ul>
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Featured</NavigationMenuTrigger>
            <NavigationMenuContent className="  bg-gray-100/[0.99] p-4 md:w-[400px] lg:w-[500px] rounded-lg shadow-md">
              <ul className="grid gap-3">
                {featured.map((item) => (
                  <ListItem
                    key={item.title}
                    title={item.title}
                    href={item.href}
                    isComingSoon={item.isComingSoon}
                  />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/tools" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Tools
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>More</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid   bg-gray-100/[0.99] gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-3">
                  <Link href="/gallery" legacyBehavior passHref>
                    <NavigationMenuLink
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-cover bg-center bg-no-repeat p-6 no-underline outline-none focus:shadow-md"
                      style={{
                        backgroundImage: 'url("/assets/ui/explore.svg")',
                      }}
                    >
                      <div className="mb-2 mt-4 text-lg font-medium text-white drop-shadow">
                        Explore
                      </div>
                      <p className="text-sm leading-tight text-white drop-shadow">
                        Discover our visual archive.
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <ListItem
                  href="/competitions/get-certificate"
                  title="Certificate"
                >
                  Download your certificate.
                </ListItem>
                <ListItem href="/gallery" title="Gallery">
                  Project highlights and visuals.
                </ListItem>
                <ListItem href="/career" title="Career">
                  Join our creative team.
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/contact" passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Contact
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

// --- ListItem Component (Updated with Voting badge) ---
const ListItem = React.forwardRef(function ListItem(props, ref) {
  const {
    className,
    title,
    href,
    isUpcoming,
    isLiveSoon,
    isLive,
    isVotingSoon,
    isComingSoon, // Added Prop
    children,
    ...rest
  } = props;

  const getBadge = () => {
    if (isLive) {
      return (
        <span className="ml-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
          </span>
          Live
        </span>
      );
    }
    if (isVotingSoon) {
      return (
        <span className="ml-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
          Voting Soon
        </span>
      );
    }
    if (isLiveSoon) {
      return (
        <span className="ml-2 bg-yellow-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
          Live Soon
        </span>
      );
    }
    if (isUpcoming) {
      return (
        <span className="ml-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
          Upcoming
        </span>
      );
    }
    // NEW: Badge for Coming Soon
    if (isComingSoon) {
      return (
        <span className="ml-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
          Coming Soon
        </span>
      );
    }
    return null;
  };

  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          href={href}
          className={cn(
            "block select-none rounded-md p-3 leading-tight no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...rest}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium leading-snug">{title}</div>
              {children && (
                <p className="text-sm text-muted-foreground mt-1">{children}</p>
              )}
            </div>
            {getBadge()}
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default NavigationItems;
