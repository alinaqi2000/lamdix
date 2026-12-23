import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Refund Policy",
  "How cancellations, refunds, subscription endings, duplicate payments, and refund requests work for Lamdix Chatbot.",
  "/refund-policy"
);

export default function RefundPolicy() {
  return (
    <>
      <header className="page-head wrap">
        <p className="crumb"><Link href="/">Lamdix</Link> / Refund Policy</p>
        <h1 className="display">Refund <em className="serif-em">policy.</em></h1>
      </header>
      <div className="wrap prose" style={{ paddingBottom: 140 }}>
        <p>
          This policy explains cancellation and refund handling for Lamdix Chatbot,
          a monthly software subscription. Polar acts as merchant of record for
          checkout, taxes, and receipts. Last reviewed: December 2026.
        </p>

        <h2>Subscriptions</h2>
        <p>
          Lamdix Chatbot plans are billed monthly. You can cancel anytime by email.
          Cancellation stops future renewals, and access continues through the end
          of the current paid month. Partial-period refunds are not automatic unless
          required by law or confirmed by Lamdix in writing.
        </p>

        <h2>First-time refunds</h2>
        <p>
          If you are not satisfied with Lamdix Chatbot, email us within 14 days of
          the first payment and we will refund that first payment in full, provided
          the subscription has not been used for a paid service beyond normal setup.
          After the first payment, renewals are non-refundable except where required
          by law.
        </p>

        <h2>Duplicate or incorrect payments</h2>
        <p>
          Duplicate charges and payments made in error should be reported as soon
          as possible. Verified duplicate or erroneous charges are refunded to the
          original payment method.
        </p>

        <h2>How to request a refund or cancellation</h2>
        <p>
          Email <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>{" "}
          with the subject &quot;Refund request&quot; or &quot;Cancellation request&quot;.
          Include the purchaser&apos;s name, email address, order or invoice number,
          purchase date, amount, and the reason for the request. Customers who
          purchased through Polar can also use the order link in their Polar
          receipt or customer portal to review subscription status.
        </p>

        <h2>Processing</h2>
        <p>
          Approved refunds are returned through the original payment method where
          technically possible. After a refund is processed, payment providers
          typically take 5–10 business days to show the credit, though timing varies
          by method and region. If a purchase was made through Polar and a merchant
          response remains unresolved for more than 7 days, Polar support can also
          be contacted through the receipt or order portal.
        </p>

        <h2>Statutory rights</h2>
        <p>
          This policy does not limit a right that cannot lawfully be excluded or
          waived. Questions about this policy:{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>
      </div>
    </>
  );
}
