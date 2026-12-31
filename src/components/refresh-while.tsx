"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const SECONDS = 5;

// Reads the page again every few seconds, as long as the condition is true.
export function RefreshWhile({ condition }: { condition: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!condition) return;
    const timer = setInterval(() => {
      if (!document.hidden) router.refresh();
    }, SECONDS * 1000);
    return () => clearInterval(timer);
  }, [condition, router]);
  return null;
}
