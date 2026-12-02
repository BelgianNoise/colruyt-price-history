// Public files written by colruyt-products-scraper, see its README ("Public data").
// Layout: <folder>/<place-id>/<file>
const STORAGE_BASE_URL = 'https://s3.nasaj.be/colruyt-data';

// Colruyt store the site shows.
const PLACE_ID = '605';

export type StorageFolder = 'drastische-dalers' | 'sterkste-stijgers' | 'prettige-prijzen';

export async function getStorageJSON<T>(folder: StorageFolder, file: string): Promise<T> {
  const url = `${STORAGE_BASE_URL}/${folder}/${PLACE_ID}/${file}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Fetching ${url} failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}
