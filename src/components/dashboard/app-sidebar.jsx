// src/components/dashboard/app-sidebar.jsx
"use client";

import { useAuth } from "@/hooks/useAuth";
import { LogOut } from "lucide-react";
import { NavItems } from "@/components/dashboard/nav-projects";
import { adminNavItems } from "@/data/navItems";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import Image from "next/image";

export function AppSidebar({ currentView, setCurrentView }) {
  const { user, logout } = useAuth();
  const navItems = user?.role === "admin" ? adminNavItems : [];
  const userInitials = (
    user?.firstName?.charAt(0) ||
    user?.email?.charAt(0) ||
    "A"
  ).toUpperCase();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:justify-center"
        >
          <Image
            src="/assets/ui/logo_gif.gif"
            alt="Logo"
            width={32}
            height={32}
            unoptimized
          />
          <span className="font-bold text-lg group-data-[collapsible=icon]:hidden">
            DiscoverArch
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <NavItems
          items={navItems}
          currentView={currentView}
          setCurrentView={setCurrentView}
        />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Logout" onClick={logout}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
