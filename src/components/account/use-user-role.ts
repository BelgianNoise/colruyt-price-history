"use client";

import { useAuth } from "@clerk/nextjs";

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

// Only to show or hide something, requireAdmin() protects the admin pages.
export function useUserRole(): UserRole {
  const { sessionClaims } = useAuth();
  return sessionClaims?.metadata?.role === "admin"
    ? UserRole.ADMIN
    : UserRole.USER;
}
