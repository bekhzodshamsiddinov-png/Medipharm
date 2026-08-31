"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Subtle, performance-friendly page transition. Keying on the pathname
 * remounts the subtree so the fade/reveal animation replays on navigation,
 * without any heavy animation library.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-page-in">
      {children}
    </div>
  );
}
