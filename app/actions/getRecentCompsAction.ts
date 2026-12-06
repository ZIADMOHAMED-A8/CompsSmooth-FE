"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";
import { requireAccessToken } from "../helpers/requireSession";
import {
    GetRecentCompsParams,
    RecentCompsResponse,
} from "../types/recentComps.types";
import { customFetch } from "../helpers/customFetch";

async function getRecentCompsActionImpl({
    page = 1,
    limit = 20,
}: GetRecentCompsParams = {}): Promise<RecentCompsResponse> {
    const token = `Bearer ${await requireAccessToken()}`
    const searchParams = new URLSearchParams({
        page: String(page),
        limit: String(limit),
    });

    const apiUrl = `${process.env.BACK_END_URL}/api/properties?${searchParams.toString()}`;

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
            data?.message || "Failed to fetch recent comps."
        );
    }

    return data;
}

export async function getRecentCompsAction(...args: Parameters<typeof getRecentCompsActionImpl>) {
  return toActionResult(() => getRecentCompsActionImpl(...args));
}
