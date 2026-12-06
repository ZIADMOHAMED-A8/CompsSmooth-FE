"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";

import { requireAccessToken } from "../helpers/requireSession";
import type {
  RunCompsRequest,
  RunCompsResponse,
} from "../types/runComps.types";
import { customFetch } from "../helpers/customFetch";

async function runCompsActionImpl(
  payload: RunCompsRequest
): Promise<RunCompsResponse> {
  const apiUrl = `${process.env.BACK_END_URL}/api/property`;
  // Server-side guard: running comps requires a signed-in user (401 otherwise).
  const token = `Bearer ${await requireAccessToken("Please log in to run comps.")}`
  const response = await customFetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      'Authorization': token,
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ActionError(
      data?.message || "Failed to run comps."
    );
  }

  return data.data;
}

export async function runCompsAction(...args: Parameters<typeof runCompsActionImpl>) {
  return toActionResult(() => runCompsActionImpl(...args));
}
