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
    title: "Student Project Awards 2025",
    href: "/competitions/student-project-awards-2025",
  },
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
    isLive: true,
    date: "Closing: Aug 16, 2026", // Added Date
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
  { title: "Jury Panel", href: "/jury-panel" },
];

// --- NavigationItems Component ---
export function NavigationItems() {

  // New Competition Item
  const architopia2 = {
    title: "ARCHITOPIA 2.0: Dream Dwelling",
    href: "/competitions/architopia-2",
    isLive: true,
    date: "Closing: Aug 16, 2026",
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
            <NavigationMenuTrigger className="bg-transparent hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent text-[15px] tracking-tight">Competition</NavigationMenuTrigger>
            <NavigationMenuContent className="-left-24 md:-left-48 p-4 rounded-[26px] shadow-[0_24px_48px_rgba(0,0,0,0.08)] border border-white/60 bg-white/95 backdrop-blur-[40px] backdrop-saturate-[1.8] md:w-[450px] lg:w-[500px]">
              <div className="grid gap-4 w-full">
                <div>
                  <ul className="space-y-2">
                    {/* New Architopia 2.0 Item - MOVED TO TOP */}
                    <ListItem
                      key={architopia2.title}
                      title={architopia2.title}
                      href={architopia2.href}
                      isLive={architopia2.isLive}
                      date={architopia2.date}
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
            <NavigationMenuTrigger className="bg-transparent hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent text-[15px] tracking-tight">Featured</NavigationMenuTrigger>
            <NavigationMenuContent className="-left-16 md:-left-32 p-4 rounded-[26px] shadow-[0_24px_48px_rgba(0,0,0,0.08)] border border-white/60 bg-white/95 backdrop-blur-[40px] backdrop-saturate-[1.8] md:w-[400px] lg:w-[450px]">
              <ul className="grid gap-3 w-full">
                {featured.map((item) => (
                  <ListItem
                    key={item.title}
                    title={item.title}
                    href={item.href}
                    isLive={item.isLive}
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
            <NavigationMenuTrigger className="bg-transparent hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent text-[15px] tracking-tight">More</NavigationMenuTrigger>
            <NavigationMenuContent className="-right-12 md:right-0 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.08)] rounded-[26px] border border-white/60 bg-white/95 backdrop-blur-[40px] backdrop-saturate-[1.8] w-[350px] md:w-[400px] lg:w-[450px]">
              <ul className="grid gap-3 w-full grid-cols-2">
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
                <ListItem href="/jury-panel" title="Jury Panel">
                  Apply to be a juror.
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
    isComingSoon,
    date, // Added Prop
    children,
    ...rest
  } = props;

  const getBadge = () => {
    if (isLive) {
      return (
        <span className="ml-2 bg-red-50 text-red-600 border border-red-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
          </span>
          Live
        </span>
      );
    }
    if (isVotingSoon) {
      return (
        <span className="ml-2 bg-amber-50 text-amber-600 border border-amber-200 shadow-sm text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
          Voting Ending Soon
        </span>
      );
    }
    if (isLiveSoon) {
      return (
        <span className="ml-2 bg-yellow-50 text-yellow-600 border border-yellow-200 shadow-sm text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
          Live Soon
        </span>
      );
    }
    if (isUpcoming) {
      return (
        <span className="ml-2 bg-blue-50 text-blue-600 border border-blue-200 shadow-sm text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
          Upcoming
        </span>
      );
    }
    if (isComingSoon) {
      return (
        <span className="ml-2 bg-slate-100 text-slate-600 border border-slate-200 shadow-sm text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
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
            "group block select-none rounded-xl p-3.5 leading-tight no-underline outline-none transition-all duration-300 hover:bg-blue-50/50 hover:shadow-sm focus:bg-blue-50/50",
            className,
          )}
          {...rest}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-[600] leading-snug text-slate-900 group-hover:text-blue-900 transition-colors">
                {title}
              </div>
              {children && (
                <p className="text-[13px] text-slate-500 mt-1.5 font-light leading-relaxed group-hover:text-slate-700 transition-colors">
                  {children}
                </p>
              )}
            </div>
            {getBadge()}
          </div>
          {/* Display Date if available */}
          {date && (
            <div className="mt-2 text-[10px] font-semibold text-slate-400 group-hover:text-blue-400/80 uppercase tracking-widest transition-colors">
              {date}
            </div>
          )}
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default NavigationItems;
