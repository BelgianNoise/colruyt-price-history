"use client";

import { useLayoutEffect } from "react";

export function AdminTheme({ fontClassName }: { fontClassName: string }) {
  useLayoutEffect(() => {
    document.documentElement.classList.add("dark");
    document.body.classList.add(fontClassName);
    return () => {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove(fontClassName);
    };
  }, [fontClassName]);
  return null;
}
