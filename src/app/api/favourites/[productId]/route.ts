import { addFavourite, removeFavourite } from "@/lib/favourites";
import { getExternalAuthProviderId } from "@/lib/login";

type Context = RouteContext<"/api/favourites/[productId]">;

export async function PUT(request: Request, { params }: Context) {
  return change(request, (await params).productId, addFavourite);
}

export async function DELETE(request: Request, { params }: Context) {
  return change(request, (await params).productId, removeFavourite);
}

async function change(
  request: Request,
  productId: string,
  save: typeof addFavourite,
) {
  const externalAuthProviderId = await getExternalAuthProviderId(request);
  if (!externalAuthProviderId) {
    return Response.json({ error: "not logged in" }, { status: 401 });
  }
  await save(externalAuthProviderId, productId);
  return new Response(null, { status: 204 });
}
