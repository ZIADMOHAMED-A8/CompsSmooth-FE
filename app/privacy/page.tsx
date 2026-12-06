import type { Metadata } from "next";

import {
  ContactEmail,
  LegalDocument,
  LegalList,
  LegalSection,
} from "@/app/components/public/LegalDocument";
import { siteInfo } from "@/app/legal/siteInfo";

export const metadata: Metadata = {
  title: "Privacy Notice | CompSmooth",
  description:
    "How CompSmooth, operated by Ziad Mohamed, collects, uses and protects your personal data. Payments are processed by Paddle.",
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", siteName: "CompSmooth", url: "/privacy", title: "Privacy Notice | CompSmooth" },
};

const { productName, operatorDescription, websiteUrl } = siteInfo;

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Notice"
      intro={
        <>
          <p>
            This Privacy Notice explains how {operatorDescription} (&quot;we&quot;, &quot;us&quot;) collects, uses
            and protects personal data when you visit {websiteUrl} or use {productName} (the &quot;Service&quot;).
          </p>
          <p>
            <strong>Data controller:</strong> {operatorDescription}. Contact: <ContactEmail />. Payments are processed
            by Paddle.com, our Merchant of Record and payment processor.
          </p>
        </>
      }
    >
      <LegalSection title="1. Data we collect">
        <LegalList
          items={[
            <><strong>Account data:</strong> your name, email address and password (stored in hashed form), and email verification codes.</>,
            <><strong>Service data:</strong> the property addresses you search, the comp runs you perform and their results, and your usage against your plan limits.</>,
            <><strong>Billing data:</strong> your plan, subscription status and transaction records. Card and payment details are collected and processed by our payment provider, Paddle, and are never stored by us.</>,
            <><strong>Technical data:</strong> IP address, browser type, device information and logs generated when you use the Service.</>,
            <><strong>Communications:</strong> messages you send us, for example support requests.</>,
          ]}
        />
      </LegalSection>

      <LegalSection title="2. How we use your data">
        <LegalList
          items={[
            "to create and secure your account, including verifying your email and keeping you signed in;",
            "to provide the Service, run comps, and track usage against your plan;",
            "to process subscriptions and payments, and handle refunds, through Paddle;",
            "to send service messages, such as verification codes, receipts and important account notices;",
            "to keep the Service secure, prevent abuse and fix problems;",
            "to understand how the Service is used so we can improve it;",
            "to meet our legal, tax and accounting obligations.",
          ]}
        />
        <p>
          Where data protection laws such as the GDPR apply, we rely on these legal bases: performing our contract
          with you, our legitimate interests in running and securing the Service, compliance with legal obligations,
          and your consent where we ask for it. We do not sell your personal data and do not use it for third-party
          advertising.
        </p>
      </LegalSection>

      <LegalSection title="3. Who we share data with">
        <LegalList
          items={[
            <><strong>Paddle</strong>, our Merchant of Record, which processes payments, taxes, invoices and refunds. Paddle handles your payment data under its own{" "}
              <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c96a00] hover:underline">privacy policy</a>.</>,
            <><strong>Service providers</strong> that host our infrastructure, send our emails and supply property data, acting on our instructions.</>,
            <><strong>Authorities or other parties</strong> when the law requires it, or to protect our rights, users or the public.</>,
            <><strong>A buyer or successor</strong> if our business is sold or reorganised, subject to this notice.</>,
          ]}
        />
        <p>
          Some of these providers may process data outside your country. Where required, we use appropriate safeguards
          such as standard contractual clauses.
        </p>
      </LegalSection>

      <LegalSection title="4. Cookies">
        <p>
          We use strictly necessary cookies to keep you signed in and to secure the email verification process. We do
          not use advertising cookies. Paddle may set its own cookies during checkout to process your payment and
          prevent fraud.
        </p>
      </LegalSection>

      <LegalSection title="5. How long we keep data">
        <p>
          We keep account and service data while your account is active. After you close your account we delete or
          anonymise it within a reasonable period, except where we must keep records (such as transaction records) to
          meet legal, tax or accounting requirements.
        </p>
      </LegalSection>

      <LegalSection title="6. Security">
        <p>
          We use reasonable technical and organisational measures to protect your data, including encrypted
          connections and hashed passwords. No system is completely secure, so please use a strong, unique password.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>
          Depending on where you live, you may have the right to access, correct, delete or export your personal
          data, to object to or restrict certain processing, and to withdraw consent. To use any of these rights,
          email <ContactEmail />. You may also complain to your local data protection authority.
        </p>
      </LegalSection>

      <LegalSection title="8. Children">
        <p>The Service is intended for professionals and is not directed at anyone under 18.</p>
      </LegalSection>

      <LegalSection title="9. Changes to this notice">
        <p>
          We may update this notice from time to time. We will post the new version here and update the date above,
          and tell you about significant changes.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <p>
          For privacy questions or requests, email <ContactEmail />.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
