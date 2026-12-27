import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";
import { DEFAULT_STORE_ID } from "@/lib/site";

export type Store = {
  id: string;
  name: string;
  street: string;
  postalCode: string;
  city: string;
  latitude: number;
  longitude: number;
  enabled: boolean; // false: we don't scrape this store
};

export async function getStores(): Promise<Store[]> {
  "use cache";
  cacheLife("prices");
  return query<Store>(`
    SELECT place_id AS id, name, street, postal_code AS "postalCode", city, latitude, longitude, enabled
    FROM scraper.store
    ORDER BY name`);
}

export async function getEnabledStores(): Promise<Store[]> {
  return (await getStores()).filter((store) => store.enabled);
}

export async function getStoreOrDefault(id: string): Promise<Store> {
  const enabled = await getEnabledStores();
  const store =
    enabled.find((s) => s.id === id) ??
    enabled.find((s) => s.id === DEFAULT_STORE_ID);
  if (!store) throw new Error(`Store ${DEFAULT_STORE_ID} is not enabled`);
  return store;
}
