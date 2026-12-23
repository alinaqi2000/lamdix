import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy",
  "How Lamdix collects, uses, shares, retains, and protects personal information across inquiries, subscriptions, and the chatbot portal.",
  "/privacy"
);

export default function Privacy() {
  return (
    <>
      <header className="page-head wrap">
        <p className="crumb"><Link href="/">Lamdix</Link> / Privacy Policy</p>
        <h1 className="display">Privacy <em className="serif-em">policy.</em></h1>
      </header>
      <div className="wrap prose" style={{ paddingBottom: 140 }}>
        <p>
          This policy explains how Lamdix handles personal information submitted
          through this website, received when you subscribe to Lamdix Chatbot, or
          processed inside the chatbot portal. Last reviewed: December 2026.
        </p>

        <h2>Information we collect</h2>
        <p>
          When you use the contact form or email us, we collect the information you
          provide: your name, email address, company, selected product area, plan
          interest, website details, and any files or information you choose to
          send later. If you subscribe, we also process account, billing,
          subscription, portal-configuration, and support information needed to
          operate Lamdix Chatbot.
        </p>
        <p>
          If you purchase through online checkout, Polar acts as merchant of
          record and processes the payment, tax, order, and receipt information.
          Lamdix receives the order and fulfillment information needed to provide
          portal access; we do not receive or store full card numbers.
        </p>

        <h2>How we use information</h2>
        <ul className="checklist">
          <li>responding to inquiries and operating the subscription relationship;</li>
          <li>providing, supporting, and documenting the Lamdix Chatbot product;</li>
          <li>processing cancellations, refunds, receipts, and customer-support requests;</li>
          <li>protecting the website, email systems, accounts, and services from misuse;</li>
          <li>meeting legal, tax, accounting, and payment-compliance obligations.</li>
        </ul>
        <p>
          We do not sell personal information, share it with advertisers, or use it
          to build advertising profiles.
        </p>

        <h2>Technical data</h2>
        <p>
          The site is hosted on Vercel, which processes standard technical data such
          as IP address, browser, device, and request logs to serve pages and keep
          the site secure. Contact-form submissions are delivered by email through
          our mailbox provider, Spacemail. If enabled, Cloudflare Turnstile verifies
          an anti-spam token. No analytics or advertising trackers are used on this
          site.
        </p>

        <h2>Service providers</h2>
        <p>
          Personal information is shared only with providers that help us operate:
          hosting, email delivery, spam protection, payment processing, tax and
          receipt generation, project delivery, and customer support. Depending on
          the service path, these providers may include Vercel, Supabase, Spacemail,
          Cloudflare, and Polar. Providers are expected to use the information only
          for the service they provide and under confidentiality or contractual
          data-protection obligations.
        </p>

        <h2>Retention</h2>
        <p>
          Inquiry emails are kept while they are useful to the conversation and for
          a reasonable period afterward. Customer, invoice, tax, refund, and payment
          records are kept for the period required for operations, accounting,
          dispute handling, and legal compliance. We delete or de-identify
          information when it is no longer needed, unless law or a legitimate
          dispute requires longer retention.
        </p>

        <h2>Your choices &amp; rights</h2>
        <p>
          You may request access, correction, export, or deletion of personal
          information you have sent us by emailing{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
          We may need to verify the request and retain limited records where law,
          tax, fraud prevention, or dispute handling requires it. Your exact rights
          depend on the jurisdiction that applies to you; this policy does not limit
          them.
        </p>

        <h2>International processing</h2>
        <p>
          Our service providers may process information in countries other than
          yours. Where required, cross-border processing is handled using the
          safeguards provided by those vendors and applicable law.
        </p>

        <h2>Security</h2>
        <p>
          We use least-privilege access, server-side secrets, encrypted transport,
          anti-spam controls, and limited retention practices appropriate to this
          website and our service operations. No internet system can be guaranteed
          secure, but suspected misuse or unauthorized access can be reported to{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>

        <h2>Changes &amp; contact</h2>
        <p>
          If this policy changes materially, this page will be updated. Privacy,
          access, correction, deletion, billing-data, and support questions:{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>
      </div>
    </>
  );
}
