"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";

import { auth } from "@/app/auth";
import { customFetch } from "@/app/helpers/customFetch";

import type {
  ProfileResponse,
  UpdateProfilePayload,
} from "../types/profile.types";

const profilePath = "/api/users/profile";
const updateProfilePath = "/profile";

function getProfileUrl() {
  return `${process.env.BACK_END_URL}${profilePath}`;
}

async function getAuthorizationHeader() {
  const session = await auth();

  if (!session?.accessToken) {
    throw new ActionError("Authentication token is required");
  }

  return `Bearer ${session.accessToken}`;
}

async function getErrorMessage(response: Response) {
  const data = await response.json().catch(() => null);

  return data?.message || "Something went wrong. Please try again.";
}

async function getProfileActionImpl(): Promise<ProfileResponse> {
  const response = await customFetch(getProfileUrl(), {
    method: "GET",
    headers: {
      Authorization: await getAuthorizationHeader(),
    },
    credentials: "include",
  });

  if (!response.ok) {
    throw new ActionError(await getErrorMessage(response));
  }

  return response.json();
}

async function updateProfileActionImpl(
  payload: UpdateProfilePayload
): Promise<ProfileResponse> {
  const name = payload.name.trim();
  if (!name) {
    throw new ActionError("Name is required.");
  }

  const response = await customFetch(`${process.env.BACK_END_URL}${updateProfilePath}`, {
    method: "PATCH",
    headers: {
      Authorization: await getAuthorizationHeader(),
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new ActionError(await getErrorMessage(response));
  }

  return response.json();
}

export async function getProfileAction(...args: Parameters<typeof getProfileActionImpl>) {
  return toActionResult(() => getProfileActionImpl(...args));
}

export async function updateProfileAction(...args: Parameters<typeof updateProfileActionImpl>) {
  return toActionResult(() => updateProfileActionImpl(...args));
}
