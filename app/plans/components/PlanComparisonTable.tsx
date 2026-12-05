import { Check, Minus } from "lucide-react";

import { planComparison } from "../data/plans";

export function PlanComparisonTable({
  plans,
}: {
  plans: { tier: string; limit: number }[];
}) {
  if (plans.length === 0) return null;

  return (
    <section className="overflow-hidden rounded-[7px] border border-[#dce2ea] bg-white">
      <div className="border-b border-[#e6e9ed] px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Compare
        </p>
        <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
          Everything in each plan
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="bg-[#fafbfc]">
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9099a6]">
                Feature
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.tier}
                  className="px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-[#263241]"
                >
                  {plan.tier}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf0f3]">
            <tr>
              <td className="px-4 py-3 text-[12px] text-[#4f5b69]">Monthly requests</td>
              {plans.map((plan) => (
                <td key={plan.tier} className="px-4 py-3 text-center text-[12px] font-semibold text-[#18212f]">
                  {plan.limit.toLocaleString()}
                </td>
              ))}
            </tr>

            {planComparison.map((row) => (
              <tr key={row.label}>
                <td className="px-4 py-3 text-[12px] text-[#4f5b69]">{row.label}</td>
                {plans.map((plan) => {
                  const value = row.values[plan.tier];

                  return (
                    <td key={plan.tier} className="px-4 py-3 text-center text-[12px] text-[#263241]">
                      {value === true ? (
                        <Check size={14} className="mx-auto text-[#178848]" aria-label="Included" />
                      ) : value === false || value === undefined ? (
                        <Minus size={14} className="mx-auto text-[#c6ced8]" aria-label="Not included" />
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
