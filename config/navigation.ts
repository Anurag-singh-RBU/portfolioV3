import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View source on GitHub (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "about", label: "About", href: "/#about", icon: "home", order: 1 },
  { id: "projects", label: "Projects", href: "/#projects", icon: "folder", order: 2 },
  { id: "experience", label: "Experience", href: "/#experience", icon: "stack", order: 3 },
];
