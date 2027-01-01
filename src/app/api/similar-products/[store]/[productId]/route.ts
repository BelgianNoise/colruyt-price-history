import { getSimilarProducts } from "@/lib/similar-products";

const MAX_PRODUCTS = 8;
const CACHE = "public, max-age=900, s-maxage=900"; // 15 minutes, like the prices

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/similar-products/[store]/[productId]">,
) {
  const { store, productId } = await params;
  return Response.json(
    await getSimilarProducts(store, productId, MAX_PRODUCTS),
    { headers: { "Cache-Control": CACHE } },
  );
}
