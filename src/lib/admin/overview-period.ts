import { z } from "zod";

export const OVERVIEW_PERIODS = ["30-days", "all"] as const;
export type OverviewPeriod = (typeof OVERVIEW_PERIODS)[number];

export const overviewPeriodSchema = z.enum(OVERVIEW_PERIODS).catch("30-days");
