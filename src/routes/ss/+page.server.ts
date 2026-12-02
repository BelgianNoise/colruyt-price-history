import type { ServerLoadEvent } from '@sveltejs/kit';
import { getStorageJSON } from '$lib/server/storage';
import type { PriceChange, PriceChangeDocFormat } from '$lib/models/price-change';

export interface SSLoadResults {
  ss: PriceChange[];
}

export async function load(
  event: ServerLoadEvent<object, Omit<unknown, never>>,
): Promise<SSLoadResults> {
  try {
    const fileJson = await getStorageJSON<PriceChangeDocFormat>('sterkste-stijgers', 'ss.json');
    if (new Date(fileJson.date).getTime() < new Date().getTime() - 24 * 60 * 60 * 1000) {
      return { ss: [] };
    }
    return { ss: fileJson.data };
  } catch (e) {
    console.error('An error occured', e);
    return { ss: [] };
  }
}
