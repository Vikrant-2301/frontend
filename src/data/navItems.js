// src/data/navItems.js
import {
  Users,
  LayoutDashboard,
  BookOpen,
  FileText,
  Award,
  BadgeCheck,
  User,
  Shield,
  FileUp,
  Package,
  Trophy,
  Megaphone,
} from "lucide-react";

export const adminNavItems = [
  { title: "Home", view: "home", icon: LayoutDashboard },
  { title: "Users", view: "users", icon: Users },
  { title: "Registrations", view: "registrations", icon: BadgeCheck },
  { title: "Competitions", view: "competitions", icon: Trophy },
  { title: "Notifications", view: "notifications", icon: Megaphone },
  { title: "Courses", view: "courses", icon: BookOpen },
  { title: "Certificates", view: "certifications", icon: Award },
];

export const userNavItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile", href: "/dashboard/profile", icon: User },
  { title: "My Products", href: "/dashboard/products", icon: Package },
  { title: "My Submissions", href: "/dashboard/submissions", icon: FileUp },
  { title: "Settings", href: "/dashboard/settings", icon: Shield },
];