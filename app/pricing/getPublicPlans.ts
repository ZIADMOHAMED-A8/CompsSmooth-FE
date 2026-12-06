import type { Plan } from "@/app/plans/types/plan.types";

/** The plans endpoint is public, so this needs no session. Cached for an hour. */
export async function getPublicPlans(): Promise<Plan[] | null> {
  try {
    const response = await fetch(`${process.env.BACK_END_URL}/api/plans`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data?.data?.plans ?? null;
  } catch {
    return null;
  }
}
