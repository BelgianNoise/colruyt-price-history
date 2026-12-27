import type { NextRequest } from "next/server";
import { cutOutProduct } from "@/lib/cutout";

// Only Colruyt's own servers, so nobody can use this route to download something else.
const PHOTO_URL = /^https:\/\/\w+\.colruytgroup\.com\//;
const CACHE = "public, max-age=2592000, s-maxage=2592000"; // 30 days

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("photo") ?? "";
  if (!PHOTO_URL.test(url)) return new Response(null, { status: 404 });

  const photo = await fetch(url);
  if (!photo.ok) return new Response(null, { status: 404 });

  const cutout = await cutOutProduct(await photo.arrayBuffer());
  return new Response(cutout, {
    headers: { "Content-Type": "image/webp", "Cache-Control": CACHE },
  });
}
