import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { deleteUser } from "@/lib/users";

export async function POST(request: NextRequest) {
  const event = await verifyWebhook(request).catch(() => null);
  if (!event) {
    return Response.json({ error: "invalid signature" }, { status: 400 });
  }
  if (event.type === "user.deleted" && event.data.id) {
    await deleteUser(event.data.id);
  }
  return new Response(null, { status: 204 });
}
