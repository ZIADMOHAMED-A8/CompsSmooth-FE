"use server";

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
    throw new Error("Authentication token is required");
  }

  return `Bearer ${session.accessToken}`;
}

async function getErrorMessage(response: Response) {
  const data = await response.json().catch(() => null);

  return data?.message || "Something went wrong. Please try again.";
}

export async function getProfileAction(): Promise<ProfileResponse> {
  const response = await customFetch(getProfileUrl(), {
    method: "GET",
    headers: {
      Authorization: await getAuthorizationHeader(),
    },
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
}

export async function updateProfileAction(
  payload: UpdateProfilePayload
): Promise<ProfileResponse> {
  const name = payload.name.trim();
  if (!name) {
    throw new Error("Name is required.");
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
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
}
