import type { Metadata } from "next";

import {
  ContactEmail,
  LegalDocument,
  LegalList,
  LegalSection,
} from "@/app/components/public/LegalDocument";
import { siteInfo } from "@/app/legal/siteInfo";

export const metadata: Metadata = {
  title: "Refund Policy | CompSmooth",
  description:
    "CompSmooth refund policy: 14-day money-back guarantee on new paid subscriptions, processed by Paddle, our Merchant of Record.",
  alternates: { canonical: "/refund" },
  openGraph: { type: "website", siteName: "CompSmooth", url: "/refund", title: "Refund Policy | CompSmooth" },
};

const { productName, refundWindowDays, operatorDescription } = siteInfo;

export default function RefundPolicyPage() {
  return (
    <LegalDocument
      title="Refund Policy"
      intro={
        <p>
          We want you to be happy with {productName}. This policy explains when you can get a refund for a paid
          subscription and how to cancel. {productName} is operated by {operatorDescription}. All payments and
          refunds are processed by Paddle.com, our Merchant of Record.
        </p>
      }
    >
      <LegalSection title={`1. ${refundWindowDays}-day money-back guarantee`}>
        <p>
          Every new paid subscription includes a {refundWindowDays}-day money-back guarantee. If you are not
          satisfied, you can request a full refund within {refundWindowDays} days of the initial purchase date, no
          questions asked. This also applies to renewal payments: you can request a refund within {refundWindowDays}{" "}
          days of any renewal charge if you did not mean to renew.
        </p>
      </LegalSection>

      <LegalSection title="2. How to request a refund">
        <p>
          Our orders are processed by Paddle.com, our Merchant of Record, which handles refunds on our behalf. To
          request a refund, either:
        </p>
        <LegalList
          items={[
            <>email us at <ContactEmail /> with the email address on your account and your order number; or</>,
            <>
              contact Paddle buyer support directly through the link in your receipt email, or at{" "}
              <a href="https://paddle.net" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c96a00] hover:underline">
                paddle.net
              </a>
              .
            </>,
          ]}
        />
        <p>
          All refunds are processed by Paddle in accordance with{" "}
          <a href="https://www.paddle.com/legal/invoiced-consumer-terms" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c96a00] hover:underline">
            Paddle&apos;s Buyer Terms
          </a>
          .
        </p>
        <p>
          Approved refunds go back to your original payment method. Depending on your bank or card provider, it can
          take 5 to 10 business days for the money to appear.
        </p>
      </LegalSection>

      <LegalSection title="3. Cancelling your subscription">
        <p>
          You can cancel at any time. When you cancel, your subscription will not renew, and you keep access to your
          paid plan until the end of the period you have already paid for. Cancelling on its own does not trigger a
          refund; request one as described above if you are within the refund window.
        </p>
      </LegalSection>

      <LegalSection title="4. After the refund window">
        <p>
          After {refundWindowDays} days, payments are generally non-refundable and we do not give partial refunds for
          unused time or unused requests. We may still make exceptions, for example if a technical problem on our side
          stopped you from using the Service. If something went wrong, please get in touch.
        </p>
      </LegalSection>

      <LegalSection title="5. Your statutory rights">
        <p>
          This policy does not affect any rights you have under the consumer laws of your country, including any
          statutory right to cancel.
        </p>
      </LegalSection>

      <LegalSection title="6. Contact">
        <p>
          Questions about refunds or billing? Email <ContactEmail />.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
