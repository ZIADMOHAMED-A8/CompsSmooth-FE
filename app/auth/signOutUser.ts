"use client";

import { signOut } from "next-auth/react";
import { clearOtpSessionAction } from "./otpActions";

/**
 * Signs out and clears every auth cookie. NextAuth deletes the session cookie (which holds the
 * access token and the user's email); the OTP-flow cookie is cleared too so no verification state
 * outlives the session.
 */
export async function signOutUser() {
  await clearOtpSessionAction().catch(() => undefined);
  await signOut({ redirectTo: "/login" });
}
