import { LucideIcon } from "lucide-react";

export interface NavItem {
  key: string;
  name: string;
  icon: LucideIcon;
}

export interface CmsUIProps {
  isClient: boolean;
  activeSection?: string;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
  navItems?: NavItem[];
  handleLogout?: () => void;
  user?: any;
}
