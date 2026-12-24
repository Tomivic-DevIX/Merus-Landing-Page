"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Leaves the footer off pages that stand on their own, like Get the app. */
export function FooterGate({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "";
  if (path.endsWith("/get-app")) return null;
  return children;
}
