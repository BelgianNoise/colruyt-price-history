import type { ServerLoadEvent } from '@sveltejs/kit';
import { getStorageJSON } from '$lib/server/storage';
import type { PP, PPDocFormat } from '$lib/models/pp';

export interface VVLoadResults {
  pp: PP[];
}

export async function load(
  event: ServerLoadEvent<object, Omit<unknown, never>>,
): Promise<VVLoadResults> {
  try {
    const fileJson = await getStorageJSON<PPDocFormat>('prettige-prijzen', 'pp-changes.json');
    if (new Date(fileJson.date).getTime() < new Date().getTime() - 24 * 60 * 60 * 1000) {
      return { pp: [] };
    }
    return { pp: fileJson.data };
  } catch (e) {
    console.error('An error occured', e);
    return { pp: [] };
  }
}
