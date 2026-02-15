"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { motion } from "framer-motion";
import Loader from "@/components/blocks/Global/loader";
import { useRouter, usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const NAVBAR_HEIGHT = "80px";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const { user, loading, setUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // This effect protects the dashboard routes and redirects admins to admin dashboard
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace("/auth/login");
      } else if (user.role === "admin") {
        // If user is an admin, redirect to admin dashboard
        router.replace("/admin/dashboard");
      }
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <Loader />;
  }

  return (
    <div className="pt-[80px]">
      <div className="flex flex-row items-start gap-0 w-full">
        <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-[80px] h-[calc(100vh-80px)] dropdown-scrollbar overflow-y-auto">
          <DashboardSidebar user={user} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-gray-600 font-semibold p-2 rounded-md hover:bg-gray-200"
            >
              <Menu size={20} />
              Dashboard Menu
            </button>
          </div>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}