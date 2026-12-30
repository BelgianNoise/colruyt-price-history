import "server-only";
import { cookies } from "next/headers";
import { STORE_COOKIE } from "@/lib/site";

const ONE_YEAR = 60 * 60 * 24 * 365;

export async function getStoreCookie() {
  return (await cookies()).get(STORE_COOKIE)?.value;
}

// Set by the server, because Safari deletes cookies set by scripts after a week.
export async function setStoreCookie(storeId: string) {
  (await cookies()).set(STORE_COOKIE, storeId, {
    maxAge: ONE_YEAR,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}
