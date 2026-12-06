"use server";
import { toActionResult, ActionError } from "@/app/helpers/actionResult";

import { requireAccessToken } from "@/app/helpers/requireSession";
import { Plan } from "../types/plan.types";
import { customFetch } from "@/app/helpers/customFetch";

const apiUrl = `${process.env.BACK_END_URL}/api/users/plan`;

export interface CurrentPlanResponse {
    data?: {
        plan?: Plan;
    };
}

async function getCurrentPlanImpl(): Promise<CurrentPlanResponse> {
    const token = `Bearer ${await requireAccessToken()}`
   
    const response = await customFetch(apiUrl, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            'Authorization': token,
        },
        cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new ActionError(
            data?.message || "Failed to fetch your current plan."
        );
    }

    return data;
}

export async function getCurrentPlan(...args: Parameters<typeof getCurrentPlanImpl>) {
  return toActionResult(() => getCurrentPlanImpl(...args));
}
