import { LucideIcon } from "lucide-react";

export interface NavItem {
  key: string;
  name: string;
  icon: LucideIcon;
}

export interface CMSUIProps {
  isClient: boolean;
  activeSection: string;
  setActiveSection: (section: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  navItems: NavItem[];
  handleLogout: () => void;
}
