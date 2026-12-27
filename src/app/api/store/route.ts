import { cookies } from "next/headers";
import { STORE_COOKIE } from "@/lib/site";
import { getEnabledStores } from "@/lib/stores";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Set by the server, because Safari deletes cookies set by scripts after a week.
export async function POST(request: Request) {
  const { storeId } = await request.json().catch(() => ({}));
  const enabled = await getEnabledStores();
  if (!enabled.some((store) => store.id === storeId)) {
    return Response.json({ error: "unknown store" }, { status: 400 });
  }
  (await cookies()).set(STORE_COOKIE, storeId, {
    maxAge: ONE_YEAR,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return new Response(null, { status: 204 });
}
