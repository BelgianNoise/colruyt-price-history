import { getExternalAuthProviderId } from "@/lib/login";
import { setStoreCookie } from "@/lib/store-cookie";
import { getEnabledStore } from "@/lib/stores";
import { saveSelectedStoreId } from "@/lib/users";

export async function POST(request: Request) {
  const { storeId } = await request.json().catch(() => ({}));
  const store = await getEnabledStore(storeId);
  if (!store) {
    return Response.json({ error: "unknown store" }, { status: 400 });
  }
  const externalAuthProviderId = await getExternalAuthProviderId(request);
  if (externalAuthProviderId) {
    await saveSelectedStoreId(externalAuthProviderId, store.id);
  }
  await setStoreCookie(store.id);
  return Response.json(store);
}
