"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { SiteNavigation } from "@/components/site-navigation";

export function CurrentSiteNavigation() {
  return <SiteNavigation currentPage={useSelectedLayoutSegment()} />;
}
