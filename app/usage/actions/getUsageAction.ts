"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";

import { requireAccessToken } from "@/app/helpers/requireSession";
import { UsageResponse } from "../types/usage.types";
import { customFetch } from "@/app/helpers/customFetch";

async function getUsageActionImpl(): Promise<UsageResponse> {
    const token = `Bearer ${await requireAccessToken()}`
    const apiUrl = `${process.env.BACK_END_URL}/api/users/plan`;
    console.log(apiUrl,'usage url')

    const response = await customFetch(apiUrl, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            'Authorization': token,

        },
        credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new ActionError(
            data?.message || "Failed to fetch usage data."
        );
    }

    return data;
}

export async function getUsageAction(...args: Parameters<typeof getUsageActionImpl>) {
  return toActionResult(() => getUsageActionImpl(...args));
}
