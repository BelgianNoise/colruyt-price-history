import "server-only";
import { verifyToken } from "@clerk/nextjs/server";

// null: not logged in. Throws if the token is not valid.
export async function getExternalAuthProviderId(
  request: Request,
): Promise<string | null> {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  const { sub } = await verifyToken(token, {
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  return sub;
}
