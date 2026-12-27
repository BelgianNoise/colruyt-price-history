import { getStores } from "@/lib/stores";

export async function GET() {
  return Response.json(await getStores());
}
