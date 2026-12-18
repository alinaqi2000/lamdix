import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Refund Policy",
  "How cancellations, refunds, subscription endings, duplicate payments, and refund requests work for Lamdix digital services.",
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
          This policy explains cancellation and refund handling for digital services
          purchased from Lamdix. A written proposal, statement of work, or checkout
          listing can provide more specific terms; those terms control for that
          purchase. Last reviewed: December 2026.
        </p>

        <h2>Before work begins</h2>
        <p>
          You may cancel a fixed-scope purchase before work begins for a refund of
          the amount paid for the unstarted work. Work begins when discovery,
          planning, development, configuration, or another agreed service activity
          has started — not merely when a proposal is discussed.
        </p>

        <h2>After work begins</h2>
        <p>
          Custom digital services are performed progressively. Amounts for work
          already performed, delivered milestones, incurred third-party costs, and
          completed deliverables are not refundable. Any unused prepaid amount for
          work not yet performed may be refunded after cancellation, less amounts
          properly due under the written scope.
        </p>

        <h2>Subscriptions &amp; retainers</h2>
        <p>
          Ongoing services may be cancelled at any time. Unless a written agreement
          says otherwise, cancellation stops future renewals and service continues
          through the end of the current paid period. Partial-period refunds are
          not automatic, except where required by law or stated in the written
          agreement.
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
          purchased through CREEM can also use the order link in their CREEM
          receipt or customer portal to review subscription status.
        </p>

        <h2>Processing</h2>
        <p>
          Approved refunds are returned through the original payment method where
          technically possible. After a refund is processed, payment providers
          typically take 5–10 business days to show the credit, though timing varies
          by method and region. If a purchase was made through CREEM and a merchant
          response remains unresolved for more than 7 days, CREEM support can also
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
