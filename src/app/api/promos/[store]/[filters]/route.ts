import { fromFiltersSegment } from "@/lib/product-filters";
import { getPromos } from "@/lib/promos";

// The promos among the products in the body.
export async function POST(
  request: Request,
  { params }: RouteContext<"/api/promos/[store]/[filters]">,
) {
  const { store, filters } = await params;
  const { productIds } = await request.json();
  return Response.json(
    await getPromos(store, fromFiltersSegment(filters), productIds),
  );
}
