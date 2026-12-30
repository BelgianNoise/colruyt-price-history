import { getExternalAuthProviderId } from "@/lib/login";
import { getStoreCookie, setStoreCookie } from "@/lib/store-cookie";
import { isEnabledStore } from "@/lib/stores";
import { getSelectedStoreId, saveSelectedStoreId } from "@/lib/users";

// The store of the account replaces the one in the cookie. An account without a store
// gets the one in the cookie. A user who is new here is added, with or without a store.
export async function POST(request: Request) {
  const externalAuthProviderId = await getExternalAuthProviderId(request);
  if (!externalAuthProviderId) {
    return Response.json({ error: "not logged in" }, { status: 401 });
  }
  const inCookie = await getStoreCookie();
  const inAccount = await getSelectedStoreId(externalAuthProviderId);
  const changed = inAccount !== null && inAccount !== inCookie;
  if (changed) {
    await setStoreCookie(inAccount);
  } else if (!inAccount) {
    const isEnabled = inCookie && (await isEnabledStore(inCookie));
    await saveSelectedStoreId(
      externalAuthProviderId,
      isEnabled ? inCookie : null,
    );
  }
  return Response.json({ changed });
}
