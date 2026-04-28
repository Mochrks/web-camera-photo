"use client";

import { AnimatePresence, motion } from "framer-motion";
import DashboardComponent from "./components/dashboard";
import FilterComponent from "./components/filter";
import UserComponent from "./components/user";
import PromoComponent from "./components/promo";
import FrameComponent from "./components/frame";
import PricingComponent from "./components/pricing";
import CMSLayout from "./cms-layout";
import SettingsComponent from "./components/settings";

import { CmsUIProps } from "@/types/components/cms";
import { usePathname } from "next/navigation";

/**
 * CMSUI Component - Refactored to use CMSLayout
 * Removes duplicated Sidebar and Header code.
 */
export const CmsUI = ({ activeSection: propActiveSection, isClient }: CmsUIProps) => {
  const pathname = usePathname();
  const activeSection = propActiveSection || pathname.split("/").pop() || "dashboard";

  if (!isClient) return null;

  return (
    <CMSLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeSection === "dashboard" && <DashboardComponent />}
          {activeSection === "pricing" && <PricingComponent />}
          {activeSection === "filter" && <FilterComponent />}
          {activeSection === "frame" && <FrameComponent />}
          {activeSection === "users" && <UserComponent />}
          {activeSection === "promo" && <PromoComponent />}
          {activeSection === "settings" && <SettingsComponent />}
        </motion.div>
      </AnimatePresence>
    </CMSLayout>
  );
};
