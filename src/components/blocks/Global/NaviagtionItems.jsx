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

const currentCompetitions = [
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
  },
];

const pastCompetitions = [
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
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/featured/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/featured/architopia",
  },
];

export function NavigationItems() {
  return (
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
          <Link href="/products" passHref legacyBehavior>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Resources
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Competition</NavigationMenuTrigger>
          <NavigationMenuContent className="bg-white p-4 md:w-[450px] lg:w-[550px] rounded-lg shadow-md">
            <div className="grid gap-4">
              <div>
                <ul className="space-y-2">
                  {currentCompetitions.map((competition) => (
                    <ListItem
                      key={competition.title}
                      title={competition.title}
                      href={competition.href}
                      isLive
                    />
                  ))}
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
          <NavigationMenuContent className="bg-white p-4 md:w-[400px] lg:w-[500px] rounded-lg shadow-md">
            <ul className="grid gap-3">
              {featured.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  href={item.href}
                />
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/competitions/get-certificate" passHref legacyBehavior>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Certificate
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/gallery" passHref legacyBehavior>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Gallery
            </NavigationMenuLink>
          </Link>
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
  );
}

const ListItem = React.forwardRef(function ListItem(props, ref) {
  const { className, title, href, isLive, ...rest } = props;
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          href={href}
          className={cn(
            "block select-none rounded-lg p-3 text-sm font-medium transition-all hover:bg-gray-100 focus:bg-gray-200",
            className
          )}
          {...rest}
        >
          <div className="flex items-center justify-between">
            <span>{title}</span>
            {isLive && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                LIVE
              </span>
            )}
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});

export default NavigationItems;
