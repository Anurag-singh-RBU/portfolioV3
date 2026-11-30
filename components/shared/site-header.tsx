"use client";

import { HeaderActions } from "@/components/shared/header-actions";
import { siteNavigationItems, isNavigationItemActive } from "@/components/shared/site-navigation";
import { navigationConfig } from "@/config/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { revealOnMount } from "@/lib/motion";
import { useSyncExternalStore } from "react";
import styles from "./site-header.module.css";

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHashSnapshot() {
  return window.location.hash;
}

function getHashServerSnapshot() {
  return "";
}

export function SiteHeader() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getHashServerSnapshot,
  );

  return (
    <header className="pointer-events-none sticky top-3 z-40 mx-auto -mb-11 flex h-11 w-full max-w-(--frame-max-w) items-center justify-between gap-4 px-6 sm:top-4">
      <motion.nav
        {...revealOnMount({ y: -10 })}
        aria-label={navigationConfig.label}
        className="pointer-events-auto flex items-center gap-2"
      >
        <div className="hidden items-center gap-1.5 md:flex">
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
            className="mx-0.5 size-4 shrink-0 text-muted-foreground/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="3" cy="4" r="1.25" fill="currentColor" stroke="none" />
            <path d="M7.5 4H13M3 9v3h5" />
            <circle
              cx="12.5"
              cy="12"
              r="1.25"
              className="fill-primary/70"
              stroke="none"
            />
          </svg>
          {siteNavigationItems.filter((item) => item.id !== "home").map((item) => {
            const active = isNavigationItemActive(item, pathname, hash);
            return (
              <Link
                key={item.id}
                href={item.href}
                data-active={active}
                className={cn(styles.tab, item.id === "about" && styles.accent)}
                onClick={() => {
                  if (item.href.startsWith("/#")) {
                    window.location.hash = item.href.slice(2);
                  }
                }}
              >
                <span className={styles.label}>{item.label}</span>
                <span aria-hidden="true" className={styles.tile}>
                  <item.Icon className="text-foreground" />
                </span>
              </Link>
            );
          })}
        </div>
      </motion.nav>
      <HeaderActions />
    </header>
  );
}
