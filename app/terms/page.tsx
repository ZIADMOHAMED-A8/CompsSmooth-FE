import type { Metadata } from "next";
import Link from "next/link";

import {
  ContactEmail,
  LegalDocument,
  LegalList,
  LegalSection,
} from "@/app/components/public/LegalDocument";
import { siteInfo } from "@/app/legal/siteInfo";

export const metadata: Metadata = {
  title: "Terms of Service | CompSmooth",
  description: "The terms that govern your use of CompSmooth.",
};

const { productName, legalName, websiteUrl, governingLaw } = siteInfo;

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Service"
      intro={
        <>
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your access to and use of {productName}, the
            property comparable-sales and valuation service available at {websiteUrl} (the
            &quot;Service&quot;), operated by {legalName} (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;).
          </p>
          <p>
            By creating an account or using the Service you agree to these Terms. If you are using the Service on
            behalf of a company, you confirm you have authority to bind that company to these Terms.
          </p>
        </>
      }
    >
      <LegalSection title="1. The Service">
        <p>
          {productName} helps real-estate professionals find comparable sales for a property and produces estimates
          such as after-repair value (ARV), a confidence score and a maximum allowable offer (MAO). Features and
          monthly request limits depend on the plan you choose, as described on our{" "}
          <Link href="/pricing" className="font-medium text-[#c96a00] hover:underline">
            pricing page
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Accounts">
        <LegalList
          items={[
            "You must be at least 18 years old and provide accurate information when you sign up.",
            "You are responsible for keeping your login details secure and for all activity under your account.",
            "Tell us promptly if you believe your account has been accessed without your permission.",
          ]}
        />
      </LegalSection>

      <LegalSection title="3. Plans, payments and renewals">
        <p>
          We offer a free plan and paid subscription plans. Our order process is conducted by our online reseller
          Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service
          inquiries and handles returns.
        </p>
        <LegalList
          items={[
            "Paid plans are billed in advance on a recurring basis (for example monthly) until you cancel.",
            "Prices are shown on our pricing page. Applicable taxes are calculated and collected by Paddle at checkout.",
            "You can cancel at any time. Cancellation stops future renewals; you keep access to your paid plan until the end of the period you have already paid for.",
            "We may change our prices. Any change applies from your next billing period, and we will tell you in advance.",
            "Unused requests do not roll over to the next billing period.",
          ]}
        />
        <p>
          Refunds are covered by our{" "}
          <Link href="/refund-policy" className="font-medium text-[#c96a00] hover:underline">
            Refund Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="4. Acceptable use">
        <p>You agree not to:</p>
        <LegalList
          items={[
            "use the Service for anything unlawful, fraudulent or discriminatory, including in breach of fair-housing or consumer-protection laws;",
            "resell, sublicense or redistribute the Service or its data in bulk without our written permission;",
            "scrape, reverse engineer or try to get around usage limits, security or access controls;",
            "share your account with people outside the seats included in your plan;",
            "interfere with or overload the Service or its infrastructure.",
          ]}
        />
      </LegalSection>

      <LegalSection title="5. Estimates are not appraisals">
        <p>
          Valuations, comparable sales and other outputs are automated estimates based on data from third-party and
          public sources, which may be incomplete, delayed or inaccurate. They are provided for information only and
          are not a formal appraisal, or financial, legal or investment advice. You are responsible for your own
          decisions and should verify important information independently.
        </p>
      </LegalSection>

      <LegalSection title="6. Intellectual property">
        <p>
          We own the Service, including its software, design and models. We grant you a limited, non-exclusive,
          non-transferable right to use the Service for your own business purposes while your account is active.
          You keep ownership of the information you submit, and you allow us to use it to provide and improve the
          Service.
        </p>
      </LegalSection>

      <LegalSection title="7. Availability and changes">
        <p>
          We work to keep the Service available but do not guarantee it will be uninterrupted or error-free. We may
          add, change or remove features. If we make a change that materially reduces a paid plan, we will tell you
          in advance.
        </p>
      </LegalSection>

      <LegalSection title="8. Suspension and termination">
        <p>
          You may close your account at any time by contacting us. We may suspend or close your account if you
          materially breach these Terms or if required by law. Where reasonable we will warn you first.
        </p>
      </LegalSection>

      <LegalSection title="9. Disclaimers and limitation of liability">
        <p>
          To the fullest extent permitted by law, the Service is provided &quot;as is&quot; and &quot;as
          available&quot; without warranties of any kind. We are not liable for indirect, incidental or
          consequential losses, or for lost profits, revenue or data. Our total liability for any claim relating to
          the Service is limited to the amount you paid us in the 12 months before the claim arose. Nothing in these
          Terms limits liability that cannot be limited by law, or your statutory rights as a consumer.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to these Terms">
        <p>
          We may update these Terms from time to time. We will post the new version on this page and update the date
          above, and for material changes we will notify you by email or in the app. Continuing to use the Service
          after a change means you accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection title="11. Governing law">
        <p>
          These Terms are governed by the laws of{" "}
          {governingLaw || `the country in which ${legalName} is established`}, without regard to conflict-of-law
          rules, except where the law of your place of residence gives you protections that cannot be waived.
        </p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>
          Questions about these Terms? Email us at <ContactEmail />.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
