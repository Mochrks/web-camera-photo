import { Home, Sparkles, LayoutGrid, Users, Tag, Settings } from "lucide-react";
import { NavItem } from "@/types/components/cms";

export const navItems: NavItem[] = [
  { name: "Dashboard", icon: Home, key: "dashboard" },
  { name: "Filters & Tones", icon: Sparkles, key: "filter" },
  { name: "Photo Frames", icon: LayoutGrid, key: "frame" },
  { name: "User Management", icon: Users, key: "users" },
  { name: "Promotions", icon: Tag, key: "promo" },
  { name: "Profile Settings", icon: Settings, key: "settings" },
];
