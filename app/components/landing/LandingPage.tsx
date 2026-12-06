import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  ChevronDown,
  FileText,
  Gauge,
  History,
  Mail,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { PublicFooter } from "@/app/components/public/PublicFooter";
import { PublicHeader } from "@/app/components/public/PublicHeader";
import { RunCompsForm, type RunCompsInitialValues } from "@/app/components/RunCompsForm";
import { siteInfo } from "@/app/legal/siteInfo";
import { getPublicPlans } from "@/app/pricing/getPublicPlans";
import { planPresentation } from "@/app/plans/data/plans";
import { RunCompsResults } from "@/app/components/RunCompsResults";
import { sampleReport } from "./sampleReport";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Search,
    title: "Search a property",
    text: "Enter the street address with city, state and ZIP, plus your repair estimate and target profit.",
  },
  {
    icon: TrendingUp,
    title: "Get comps & ARV",
    text: "We pull nearby comparable sales, weight them by distance, size and age, and estimate the after-repair value.",
  },
  {
    icon: Calculator,
    title: "Get your MAO",
    text: "See your maximum allowable offer: (ARV × 70%) − repairs − profit, with a confidence score for the result.",
  },
];

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BarChart3,
    title: "Weighted comparable sales",
    text: "Recent nearby sales scored by distance, square footage and age, so the closest matches count the most.",
  },
  {
    icon: TrendingUp,
    title: "ARV range",
    text: "Low, median and high after-repair value estimates instead of a single unexplained number.",
  },
  {
    icon: Calculator,
    title: "Instant MAO",
    text: "Maximum allowable offer calculated from the 70% rule using your own repair and profit assumptions.",
  },
  {
    icon: ShieldCheck,
    title: "Confidence score",
    text: "Know when to trust the numbers and when the area has too few sales and needs a manual check.",
  },
  {
    icon: History,
    title: "Saved history",
    text: "Every property you run is saved to your account so you can revisit past deals at any time.",
  },
  {
    icon: Gauge,
    title: "Usage dashboard",
    text: "Track runs used and remaining in your monthly period and see when your limit resets.",
  },
];

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "What is CompSmooth?",
    answer:
      "CompSmooth is a web app that analyzes a property for you. Enter an address and it returns comparable sales (comps), an after-repair value (ARV) range, a confidence score and your maximum allowable offer (MAO).",
  },
  {
    question: "Who is it for?",
    answer:
      "Real estate investors, wholesalers and flippers who need to underwrite deals quickly and consistently before making an offer.",
  },
  {
    question: "How does billing work?",
    answer:
      "You can start on the free plan. Paid plans are monthly subscriptions in USD that renew automatically each month until cancelled. Payments are processed securely by Paddle, our Merchant of Record, which also handles applicable taxes.",
  },
  {
    question: "Can I cancel, and do you offer refunds?",
    answer: `Yes. You can cancel any time and keep access until the end of the period you've paid for. New paid subscriptions come with a ${siteInfo.refundWindowDays}-day money-back guarantee from the initial purchase date: email ${siteInfo.contactEmail} or contact Paddle buyer support, and the refund is processed by Paddle.`,
    link: { href: "/refund", label: "See our Refund Policy for details." },
  },
];

export async function LandingPage({ initialValues }: { initialValues?: RunCompsInitialValues }) {
  const plans = await getPublicPlans();

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fa] text-[#172033]">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#e4e8ed] bg-white">
          <div className="mx-auto grid w-full max-w-[1150px] grid-cols-1 items-center gap-8 px-5 py-12 lg:grid-cols-[1fr_520px] lg:py-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
                {siteInfo.productName}
              </p>
              <h1 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-tight text-[#18212f] sm:text-[38px]">
                Comps, ARV and your maximum allowable offer in seconds
              </h1>
              <p className="mt-4 max-w-[540px] text-[15px] leading-[1.65] text-[#687382]">
                {siteInfo.productName} finds comparable sales for any residential address, estimates the
                after-repair value (ARV) and calculates your maximum allowable offer (MAO), so real estate
                investors and wholesalers can underwrite deals without spreadsheets.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  className="flex h-10 items-center gap-1.5 rounded-[5px] bg-[#c96a00] px-5 text-[14px] font-semibold text-white transition hover:bg-[#b75f00]"
                >
                  Get started
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/login"
                  className="flex h-10 items-center rounded-[5px] border border-[#dce2e8] bg-white px-5 text-[14px] font-semibold text-[#263241] transition hover:border-[#c96a00] hover:text-[#c96a00]"
                >
                  Log in
                </Link>
                <a
                  href="#sample-report"
                  className="flex h-10 items-center gap-1.5 px-2 text-[14px] font-semibold text-[#c96a00] hover:underline"
                >
                  <FileText size={14} />
                  View sample report
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[#687382]">
                {["Free plan available", "Cancel any time", "Secure checkout by Paddle"].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#c96a00]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* The real search UI: visible to everyone, running comps asks logged-out visitors to log in. */}
            <div id="try-it" className="min-w-0">
              <RunCompsForm initialValues={initialValues} />
            </div>
          </div>
        </section>

        {/* Sample report: real output UI with illustrative data, viewable without an account */}
        <section id="sample-report" className="scroll-mt-16 border-b border-[#e4e8ed]">
          <div className="mx-auto w-full max-w-[900px] px-5 py-14">
            <SectionHeading eyebrow="Sample report" title="See exactly what you get for every property" />
            <p className="mx-auto mt-3 max-w-[620px] text-center text-[13px] leading-[1.6] text-[#687382]">
              An example run with $45,000 in repairs and a $25,000 target profit: ARV range, weighted comparable
              sales, a confidence score and the resulting maximum allowable offer.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-[#dce2e8] bg-[#dce2e8] sm:grid-cols-4">
              {[
                { label: "Median ARV", value: "$285,000" },
                { label: "ARV × 70%", value: "$199,500" },
                { label: "Repairs + profit", value: "− $70,000" },
                { label: "Max allowable offer", value: "$129,500", highlighted: true },
              ].map(({ label, value, highlighted }) => (
                <div key={label} className={`px-4 py-3 ${highlighted ? "bg-[#fffaf3]" : "bg-white"}`}>
                  <p className="text-[11px] font-medium text-[#9099a6]">{label}</p>
                  <p className={`mt-1 text-[17px] font-semibold ${highlighted ? "text-[#c46d00]" : "text-[#18212f]"}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="min-w-0 overflow-x-auto">
              <RunCompsResults result={sampleReport} />
            </div>

            <p className="mt-3 text-center text-[11px] text-[#9099a6]">
              Sample data for illustration only: the subject and comparable addresses are fictional.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-16">
          <div className="mx-auto w-full max-w-[1150px] px-5 py-14">
            <SectionHeading eyebrow="How it works" title="From address to offer in three steps" />

            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className="rounded-[6px] border border-[#dce2e8] bg-white p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#fff4e8] text-[#c96a00]">
                      <Icon size={15} />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9099a6]">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-semibold text-[#18212f]">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#687382]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-16 border-y border-[#e4e8ed] bg-white">
          <div className="mx-auto w-full max-w-[1150px] px-5 py-14">
            <SectionHeading eyebrow="Features" title="Everything you need to underwrite a deal" />

            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-[#fff4e8] text-[#c96a00]">
                    <Icon size={15} />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#18212f]">{title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#687382]">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-[520px] rounded-[5px] border border-dashed border-[#e3c9a6] bg-[#fffaf3] px-4 py-3 text-center font-mono text-[13px] text-[#7a4a10]">
              MAO = (ARV × 70%) − Repairs − Profit
            </div>
          </div>
        </section>

        {/* Pricing preview */}
        <section id="pricing" className="scroll-mt-16">
          <div className="mx-auto w-full max-w-[1150px] px-5 py-14">
            <SectionHeading eyebrow="Pricing" title="Start free, upgrade when you need more runs" />

            {plans && plans.length > 0 && (
              <div className="mx-auto mt-8 grid max-w-[820px] grid-cols-1 gap-4 sm:grid-cols-2">
                {plans.map((plan) => {
                  const price = plan.price.trim();
                  const isNumericPrice = price !== "" && !isNaN(Number(price));

                  return (
                    <div key={plan.id} className="rounded-[6px] border border-[#dce2e8] bg-white p-5">
                      <p className="text-[11px] font-medium tracking-[0.05em] text-[#c96a00]">
                        {planPresentation[plan.plan]?.eyebrow}
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <h3 className="text-[18px] font-bold text-[#172033]">{plan.plan} Tier</h3>
                        <p className="text-[18px] font-bold text-[#111827]">
                          {isNumericPrice ? `$${price}` : price}
                          {isNumericPrice && (
                            <span className="ml-0.5 text-[12px] font-normal text-[#52627d]">/month</span>
                          )}
                        </p>
                      </div>
                      <p className="mt-2 text-[13px] text-[#687382]">
                        {plan.monthly_request_limit.toLocaleString()} comp runs per month
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#c96a00] hover:underline"
              >
                See full pricing and plan details
                <ArrowRight size={13} />
              </Link>
              <p className="mt-2 text-[12px] text-[#9099a6]">
                Prices in USD, billed monthly. Payments are processed securely by Paddle, our Merchant of Record.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 border-t border-[#e4e8ed] bg-white">
          <div className="mx-auto w-full max-w-[760px] px-5 py-14">
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />

            <div className="mt-8 divide-y divide-[#edf0f3] rounded-[6px] border border-[#dce2e8]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-4 py-3.5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14px] font-medium text-[#263241]">
                    {faq.question}
                    <ChevronDown
                      size={15}
                      className="shrink-0 text-[#9099a6] transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[#687382]">
                    {faq.answer}
                    {faq.link && (
                      <>
                        {" "}
                        <Link href={faq.link.href} className="font-medium text-[#c96a00] hover:underline">
                          {faq.link.label}
                        </Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#9099a6]">
              <Mail size={12} />
              More questions? Email{" "}
              <a href={`mailto:${siteInfo.contactEmail}`} className="font-medium text-[#c96a00] hover:underline">
                {siteInfo.contactEmail}
              </a>
            </p>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#18212f]">
          <div className="mx-auto flex w-full max-w-[1150px] flex-col items-start gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Target size={20} className="shrink-0 text-[#f0a347]" />
              <p className="text-[16px] font-semibold text-white">Know your number before you make the offer.</p>
            </div>
            <Link
              href="/signup"
              className="flex h-10 items-center gap-1.5 rounded-[5px] bg-[#c96a00] px-5 text-[14px] font-semibold text-white transition hover:bg-[#b75f00]"
            >
              Get started
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">{eyebrow}</p>
      <h2 className="mt-1 text-[24px] font-semibold tracking-tight text-[#18212f]">{title}</h2>
    </div>
  );
}
