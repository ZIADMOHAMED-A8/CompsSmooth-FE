"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";

import { auth } from "@/app/auth";
import { clearOtpFlow, readOtpFlow, saveOtpFlow, type OtpPurpose } from "@/app/otpAuth";

async function post<T>(path: string, body: Record<string, string>): Promise<T> {
  const response = await fetch(`${process.env.BACK_END_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const fallback = response.status === 400 ? "That verification code is invalid or has expired. Request a new code and try again."
      : response.status === 401 ? "Your verification session has expired. Please verify your email again."
      : response.status === 403 ? "This verification code does not match this email and request."
      : response.status === 429 ? "Please wait before requesting another verification code."
      : "Something went wrong. Please try again.";
    throw new ActionError(result?.message || fallback, response.status);
  }
  return result as T;
}

async function requestOtpActionImpl(email: string, purpose: OtpPurpose) {
  const response = await post<{ success: boolean; data: { expiresAt: string } }>("/api/otp/request", { email, purpose });
  const resendAt = new Date(Date.now() + 60_000).toISOString();
  const flow = { email, purpose, expiresAt: response.data.expiresAt, resendAt };
  await saveOtpFlow(flow);
  return { ...response, data: { ...response.data, resendAt } };
}

async function verifyOtpActionImpl(email: string, purpose: OtpPurpose, otp: string) {
  const flow = await readOtpFlow();
  if (!flow || flow.email !== email || flow.purpose !== purpose) {
    throw new ActionError("This verification request has expired. Request a new code to continue.");
  }
  const response = await post<{ success: boolean; data: { verificationToken: string } }>("/api/otp/verify", { email, purpose, otp });
  await saveOtpFlow({ ...flow, verificationToken: response.data.verificationToken });
  return { success: response.success, data: { verified: true } };
}

async function getOtpSessionActionImpl(purpose: OtpPurpose) {
  const flow = await readOtpFlow();
  if (!flow || flow.purpose !== purpose) return null;
  return {
    email: flow.email,
    purpose: flow.purpose,
    expiresAt: flow.expiresAt,
    resendAt: flow.resendAt,
    verified: !!flow.verificationToken,
  };
}

async function clearOtpSessionActionImpl() {
  await clearOtpFlow();
}

async function resetPasswordActionImpl(email: string, password: string) {
  const flow = await readOtpFlow();
  if (!flow?.verificationToken || flow.email !== email || flow.purpose !== "PASSWORD_RESET") {
    throw new ActionError("Your verification session has expired. Please verify your email again.");
  }
  const result = await post("/api/users/reset-password", { email, password, verificationToken: flow.verificationToken });
  await clearOtpFlow();
  return result;
}

/** Email of the signed-in user, read from the HttpOnly NextAuth session cookie. */
async function getSignedInEmail() {
  const session = await auth();
  const email = session?.user?.email;
  if (!session?.accessToken || !email) {
    throw new ActionError("Your session has expired. Please sign in again.");
  }
  return email;
}

/** Sends a password-change code to the signed-in user's email. The browser never supplies the address. */
async function requestAccountPasswordOtpActionImpl() {
  const email = await getSignedInEmail();
  const response = await requestOtpActionImpl(email, "PASSWORD_RESET");
  return { ...response, data: { ...response.data, email } };
}

/** Like getOtpSessionAction, but ignores a leftover flow that belongs to a different account. */
async function getAccountOtpSessionActionImpl() {
  const flow = await getOtpSessionActionImpl("PASSWORD_RESET");
  if (!flow) return null;
  const session = await auth();
  return flow.email === session?.user?.email ? flow : null;
}

export async function requestOtpAction(...args: Parameters<typeof requestOtpActionImpl>) {
  return toActionResult(() => requestOtpActionImpl(...args));
}

export async function verifyOtpAction(...args: Parameters<typeof verifyOtpActionImpl>) {
  return toActionResult(() => verifyOtpActionImpl(...args));
}

export async function getOtpSessionAction(...args: Parameters<typeof getOtpSessionActionImpl>) {
  return toActionResult(() => getOtpSessionActionImpl(...args));
}

export async function clearOtpSessionAction(...args: Parameters<typeof clearOtpSessionActionImpl>) {
  return toActionResult(() => clearOtpSessionActionImpl(...args));
}

export async function resetPasswordAction(...args: Parameters<typeof resetPasswordActionImpl>) {
  return toActionResult(() => resetPasswordActionImpl(...args));
}

export async function requestAccountPasswordOtpAction(...args: Parameters<typeof requestAccountPasswordOtpActionImpl>) {
  return toActionResult(() => requestAccountPasswordOtpActionImpl(...args));
}

export async function getAccountOtpSessionAction(...args: Parameters<typeof getAccountOtpSessionActionImpl>) {
  return toActionResult(() => getAccountOtpSessionActionImpl(...args));
}
