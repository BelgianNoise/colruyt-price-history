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
  showOnMap: boolean; // false: only a small dot on the map
};

export async function readStores(): Promise<Store[]> {
  return query<Store>(`
    SELECT s.place_id AS id, coalesce(settings.display_name, s.name) AS name, s.street, s.postal_code AS "postalCode", s.city, s.latitude, s.longitude, s.enabled,
           coalesce(settings.show_on_map, false) AS "showOnMap"
    FROM scraper.store s
    LEFT JOIN site.store_settings settings ON settings.place_id = s.place_id
    ORDER BY name`);
}

export async function getStores(): Promise<Store[]> {
  "use cache";
  cacheLife("prices");
  return readStores();
}

export async function getEnabledStores(): Promise<Store[]> {
  return (await getStores()).filter((store) => store.enabled);
}

export async function getEnabledStore(id: string): Promise<Store | null> {
  return (await getEnabledStores()).find((store) => store.id === id) ?? null;
}

export async function getStoreOrDefault(id: string): Promise<Store> {
  const enabled = await getEnabledStores();
  const store =
    enabled.find((s) => s.id === id) ??
    enabled.find((s) => s.id === DEFAULT_STORE_ID);
  if (!store) throw new Error(`Store ${DEFAULT_STORE_ID} is not enabled`);
  return store;
}
