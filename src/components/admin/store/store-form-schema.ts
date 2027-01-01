import { z } from "zod";
import { requiredText } from "@/lib/schema-helpers";

export const storeSchema = z.object({
  name: requiredText,
  displayName: z.string().trim(), // empty: the site shows the name
  street: requiredText,
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{4}$/),
  city: requiredText,
  latitude: z.coerce.number<number>().min(49).max(52), // around Belgium
  longitude: z.coerce.number<number>().min(2).max(7),
  notes: z.string().trim(),
  showOnMap: z.boolean(),
});

export type StoreValues = z.infer<typeof storeSchema>;
