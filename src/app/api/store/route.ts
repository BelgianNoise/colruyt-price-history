import { getExternalAuthProviderId } from "@/lib/login";
import { setStoreCookie } from "@/lib/store-cookie";
import { isEnabledStore } from "@/lib/stores";
import { saveSelectedStoreId } from "@/lib/users";

export async function POST(request: Request) {
  const { storeId } = await request.json().catch(() => ({}));
  if (!(await isEnabledStore(storeId))) {
    return Response.json({ error: "unknown store" }, { status: 400 });
  }
  const externalAuthProviderId = await getExternalAuthProviderId(request);
  if (externalAuthProviderId) {
    await saveSelectedStoreId(externalAuthProviderId, storeId);
  }
  await setStoreCookie(storeId);
  return new Response(null, { status: 204 });
}
