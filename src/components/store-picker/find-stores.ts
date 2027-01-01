import type { Store } from "@/lib/stores";

export type Position = { latitude: number; longitude: number };

const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/-/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();

function rank(store: Store, search: string): number {
  if (store.id === search) return 0;
  if (plain(store.name).startsWith(search)) return 0;
  if (plain(store.name).includes(search)) return 1;
  if (plain(`${store.postalCode} ${store.city}`).includes(search)) return 2;
  if (plain(store.street).includes(search)) return 3;
  return Infinity;
}

export function findStores<S extends Store>(stores: S[], text: string): S[] {
  const search = plain(text);
  if (!search) return stores;
  return stores
    .map((store) => ({ store, rank: rank(store, search) }))
    .filter((match) => match.rank !== Infinity)
    .sort((a, b) => a.rank - b.rank)
    .map((match) => match.store);
}

const KM_PER_DEGREE = 111.2;

export function distanceInKm(from: Position, to: Position): number {
  const northSouth = to.latitude - from.latitude;
  const eastWest =
    (to.longitude - from.longitude) *
    Math.cos((from.latitude * Math.PI) / 180);
  return Math.hypot(northSouth, eastWest) * KM_PER_DEGREE;
}

export function sortByDistance(stores: Store[], from: Position): Store[] {
  return stores.toSorted(
    (a, b) => distanceInKm(from, a) - distanceInKm(from, b),
  );
}
