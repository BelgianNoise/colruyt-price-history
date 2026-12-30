"use client";

import { SignIn } from "@clerk/nextjs";

export function LoginForm() {
  return <SignIn routing="hash" withSignUp />;
}
