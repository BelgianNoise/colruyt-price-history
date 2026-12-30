"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLoginPanel } from "@/components/account/use-login-panel";
import type { Store } from "@/lib/stores";

type UserData = {
  preferredStore: Store | null;
  savePreferredStoreId: (storeId: string) => Promise<boolean>;
  favouriteProductIds: string[];
  addFavourite: (productId: string) => void;
  removeFavourite: (productId: string) => void;
};

const UserDataContext = createContext<UserData>({
  preferredStore: null,
  savePreferredStoreId: async () => false,
  favouriteProductIds: [],
  addFavourite: () => {},
  removeFavourite: () => {},
});

export function UserDataProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isSignedIn, getToken } = useAuth();
  const openLoginPanel = useLoginPanel();
  const [preferredStore, setPreferredStore] = useState<Store | null>(null);
  const [favouriteProductIds, setFavouriteProductIds] = useState<string[]>([]);
  const lastSave = useRef(Promise.resolve());

  useEffect(() => {
    if (!isSignedIn) return;
    async function load() {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (!response.ok) return;
      const user = await response.json();
      setPreferredStore(user.preferredStore);
      setFavouriteProductIds((ids) => [...ids, ...user.favouriteProductIds]);
      if (user.storeChanged) router.refresh();
    }
    // Without the store of the account, the one in the cookie still works.
    lastSave.current = load().catch(() => {});
    return () => {
      setPreferredStore(null);
      setFavouriteProductIds([]);
    };
  }, [isSignedIn, getToken, router]);

  // Also without an account: then only in the cookie.
  async function savePreferredStoreId(storeId: string) {
    try {
      const response = await fetch("/api/store", {
        method: "POST",
        headers: isSignedIn
          ? { Authorization: `Bearer ${await getToken()}` }
          : {},
        body: JSON.stringify({ storeId }),
      });
      if (response.ok && isSignedIn) setPreferredStore(await response.json());
      return response.ok;
    } catch {
      return false;
    }
  }

  async function sendFavourite(productId: string, method: "PUT" | "DELETE") {
    try {
      const response = await fetch(`/api/favourites/${productId}`, {
        method,
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  // Shown immediately. Saved one at a time, so that the last click wins.
  function addFavourite(productId: string) {
    if (!isSignedIn) return openLoginPanel();
    setFavouriteProductIds((ids) => [productId, ...ids]);
    lastSave.current = lastSave.current.then(async () => {
      const isSaved = await sendFavourite(productId, "PUT");
      if (isSaved) return;
      setFavouriteProductIds((ids) => ids.filter((id) => id !== productId));
    });
  }

  function removeFavourite(productId: string) {
    setFavouriteProductIds((ids) => ids.filter((id) => id !== productId));
    lastSave.current = lastSave.current.then(async () => {
      const isSaved = await sendFavourite(productId, "DELETE");
      if (isSaved) return;
      setFavouriteProductIds((ids) => [productId, ...ids]);
    });
  }

  return (
    <UserDataContext
      value={{
        preferredStore,
        savePreferredStoreId,
        favouriteProductIds,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </UserDataContext>
  );
}

export function useUserData() {
  return useContext(UserDataContext);
}
