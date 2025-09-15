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
} from "lucide-react";

export const adminNavItems = [
  { title: "Home", view: "home", icon: LayoutDashboard },
  { title: "Users", view: "users", icon: Users },
  { title: "Courses", view: "courses", icon: BookOpen },
  { title: "Posts", view: "posts", icon: FileText },
  { title: "Certificates", view: "certifications", icon: Award },
  { title: "Registrations", view: "registrations", icon: BadgeCheck },
];

export const userNavItems = [
  { title: "Profile", view: "profile", icon: User },
  { title: "Security", view: "security", icon: Shield },
  { title: "My Submissions", view: "submission", icon: FileUp },
  { title: "My Products", view: "products", icon: Package },
];