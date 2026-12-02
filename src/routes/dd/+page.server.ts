import type { ServerLoadEvent } from '@sveltejs/kit';
import { getStorageJSON } from '$lib/server/storage';
import type { PriceChange, PriceChangeDocFormat } from '$lib/models/price-change';

export interface DDLoadResults {
  dd: PriceChange[];
}

export async function load(
  event: ServerLoadEvent<object, Omit<unknown, never>>,
): Promise<DDLoadResults> {
  try {
    const fileJson = await getStorageJSON<PriceChangeDocFormat>('drastische-dalers', 'dd.json');
    if (new Date(fileJson.date).getTime() < new Date().getTime() - 24 * 60 * 60 * 1000) {
      return { dd: [] };
    }
    return { dd: fileJson.data };
  } catch (e) {
    console.error('An error occured', e);
    return { dd: [] };
  }
}
