export interface PlanPresentation {
  eyebrow: string;
  description: string;
  features: string[];
  badge?: string;
}

/** Rows for the plan comparison table, keyed by plan tier. `true`/`false` render as check / dash. */
export const planComparison: {
  label: string;
  values: Record<string, string | boolean>;
}[] = [
  {
    label: "Team seats",
    values: { FREE: "1", PRO: "5", ENTERPRISE: "Unlimited" },
  },
  {
    label: "Comparable sales data",
    values: { FREE: "Public history", PRO: "Live multi-source", ENTERPRISE: "Direct MLS feeds" },
  },
  {
    label: "ARV, confidence & MAO",
    values: { FREE: true, PRO: true, ENTERPRISE: true },
  },
  {
    label: "Structured exports",
    values: { FREE: false, PRO: true, ENTERPRISE: true },
  },
  {
    label: "Webhook alerts",
    values: { FREE: false, PRO: true, ENTERPRISE: true },
  },
  {
    label: "Custom valuation models",
    values: { FREE: false, PRO: false, ENTERPRISE: true },
  },
  {
    label: "Dedicated support",
    values: { FREE: false, PRO: false, ENTERPRISE: true },
  },
];

export const planFaqs: { question: string; answer: string }[] = [
  {
    question: "What counts as a request?",
    answer:
      "Each time you run the comp model on a property counts as one request against your monthly limit.",
  },
  {
    question: "When does my usage reset?",
    answer:
      "Usage resets at the start of each monthly billing period. You can see the exact date on the Usage page.",
  },
  {
    question: "Can I upgrade in the middle of a period?",
    answer:
      "Yes. Upgrades go through instant checkout and your new limit is available as soon as payment completes.",
  },
  {
    question: "Do you offer custom plans?",
    answer:
      "Enterprise plans are tailored to your volume and data needs. Email us and we'll put together a quote.",
  },
];

export const planPresentation: Record<
  string,
  PlanPresentation
> = {
  FREE: {
    eyebrow: "EXPLORATORY",

    description:
      "Engineered for solo researchers and independent appraisers conducting ad-hoc residential valuations.",

    features: [
      "Basic property lookup",
      "Single workspace seat",
      "Public historical comps only",
    ],
  },

  PRO: {
    eyebrow: "STANDARD PRODUCTION",

    description:
      "Full-spectrum multi-source reconciliation for growing real-estate investment desks and proptech platforms.",

    features: [
      "Zillow / Redfin / Realtor live sync",
      "Structured export: CSV, GeoJSON, Parquet",
      "Sub-second compute clusters",
      "Real-time webhook alert triggers",
      "5 concurrent team seats",
    ],

    
  },

  ENTERPRISE: {
    eyebrow: "INSTITUTIONAL SCALE",

    description:
      "Direct MLS feeds, custom automated valuation algorithms, and institutional SLA for nationwide REITs.",

    features: [
      "Raw RESO Web API & MLS ingest",
      "Custom Valuation Models (AVM)",
      "Isolated dedicated egress rate limits",
      "Dedicated Cadastral Support",
      "Unlimited team seats",
    ],

    badge: "MAX ACCELERATION",
  },
};