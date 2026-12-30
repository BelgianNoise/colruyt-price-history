import { getFavouriteProductIds } from "@/lib/favourites";
import { getExternalAuthProviderId } from "@/lib/login";
import { DEFAULT_STORE_ID } from "@/lib/site";
import { getStoreCookie, setStoreCookie } from "@/lib/store-cookie";
import { getStoreOrDefault } from "@/lib/stores";
import { getSelectedStoreId, saveSelectedStoreId } from "@/lib/users";

// The store of the account replaces the one in the cookie. An account without a store
// gets the one in the cookie. A user who is new here is added, with or without a store.
export async function POST(request: Request) {
  const externalAuthProviderId = await getExternalAuthProviderId(request);
  if (!externalAuthProviderId) {
    return Response.json({ error: "not logged in" }, { status: 401 });
  }
  const inCookie = await getStoreCookie();
  const [inAccount, favouriteProductIds] = await Promise.all([
    getSelectedStoreId(externalAuthProviderId),
    getFavouriteProductIds(externalAuthProviderId),
  ]);
  const preferredStore = await getStoreOrDefault(
    inAccount ?? inCookie ?? DEFAULT_STORE_ID,
  );
  const storeChanged = inAccount !== null && inAccount !== inCookie;
  if (storeChanged) {
    await setStoreCookie(inAccount);
  } else if (!inAccount) {
    const isSelected = preferredStore.id === inCookie;
    await saveSelectedStoreId(
      externalAuthProviderId,
      isSelected ? inCookie : null,
    );
  }
  return Response.json({ preferredStore, storeChanged, favouriteProductIds });
}
