/**
 * Business details shown on the public pricing and legal pages.
 * Paddle checks that these match the details on your Paddle account, so keep
 * them accurate (legal name especially) before submitting the site for review.
 */
export const siteInfo = {
  productName: "CompSmooth",
  /** The legal name of the business or individual selling the service. */
  legalName: "Ziad Mohamed",
  /** How the operator is described on legal pages and in the footer. */
  operatorDescription: "Ziad Mohamed, operating as CompSmooth",
  websiteUrl: "https://compsmooth.site",
  contactEmail: "info@compsmooth.site",
  /** e.g. "England and Wales" or "the State of Delaware, USA". Leave empty to use generic wording. */
  governingLaw: "the Arab Republic of Egypt",
  /** Number of days after a purchase in which a full refund can be requested. */
  refundWindowDays: 14,
  legalLastUpdated: "December 6, 2026",
} as const;

export const publicPages = [
  { label: "Pricing", href: "/pricing" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Refund Policy", href: "/refund" },
] as const;
