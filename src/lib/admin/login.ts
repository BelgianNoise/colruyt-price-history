import "server-only";
import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";

declare global {
  interface CustomJwtSessionClaims {
    metadata?: { role?: "admin" };
  }
}

// Not only in the layout: a layout doesn't run again when you go to another page.
export async function requireAdmin() {
  const { sessionClaims } = await auth.protect();
  // Without the key, Clerk accepts a login that anyone can make up.
  if (!process.env.CLERK_SECRET_KEY) notFound();
  if (sessionClaims.metadata?.role !== "admin") notFound();
}
