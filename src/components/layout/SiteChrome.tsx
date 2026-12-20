"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "@/lib/i18n/config";

/** Hide the site navbar, footer, and extras on distraction-free routes. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = stripLocalePrefix(usePathname() || "/");
  if (pathname === "/links") return null;
  return children;
}
