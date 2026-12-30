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
  if (sessionClaims.metadata?.role !== "admin") notFound();
}
