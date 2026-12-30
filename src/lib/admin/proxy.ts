import { clerkMiddleware } from "@clerk/nextjs/server";
import { LOGIN_PATH } from "@/lib/site";

// Only reads who is logged in, requireAdmin() checks the role.
export const adminProxy = clerkMiddleware({ signInUrl: LOGIN_PATH });
