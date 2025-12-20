// src/components/dashboard/app-sidebar.jsx
"use client";

import { LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";

export function AppSidebar({ navItems, currentView, setCurrentView }) {
  const { logout } = useAuth();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:justify-center"
        >
          <Image
            src="/assets/ui/logo_gify.gif"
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
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.view}>
              <SidebarMenuButton
                onClick={() => setCurrentView(item.view)}
                isActive={currentView === item.view}
                tooltip={item.title}
              >
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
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
