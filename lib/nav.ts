import {
  LucideIcon,
  Mountain,
  Compass,
  BookOpen,
  Mail,
  Home,
  Sparkles,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "outline";
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/* ============================= */
/* Primary Navigation Structure  */
/* ============================= */

export const primaryNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "Destinations",
    href: "/destinations",
    icon: Mountain,
  },
  {
    label: "Experiences",
    href: "/experiences",
    icon: Sparkles,
  },
  {
    label: "Journal",
    href: "/journal",
    icon: BookOpen,
  },
  {
    label: "Plan Your Ascent",
    href: "/plan",
    icon: Compass,
    variant: "primary",
  },
];

/* ============================= */
/* Secondary / Utility Links     */
/* ============================= */

export const secondaryNav: NavItem[] = [
  {
    label: "Contact",
    href: "/contact",
    icon: Mail,
  },
];

/* ============================= */
/* Mobile Navigation Groups      */
/* ============================= */

export const mobileNavGroups: NavGroup[] = [
  {
    title: "Explore",
    items: primaryNav,
  },
  {
    title: "Support",
    items: secondaryNav,
  },
];
