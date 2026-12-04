export function formatCurrency(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(date: string | null | undefined) {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function daysBetween(from: Date, to: Date) {
  return Math.ceil((to.getTime() - from.getTime()) / 86_400_000);
}

/** Days left until the current monthly period (started at `periodStart`) resets. */
export function daysUntilReset(periodStart: string) {
  const start = new Date(periodStart);

  if (Number.isNaN(start.getTime())) return null;

  const next = new Date(start);
  const now = new Date();

  while (next <= now) {
    next.setMonth(next.getMonth() + 1);
  }

  return { days: Math.max(daysBetween(now, next), 0), resetDate: next };
}
