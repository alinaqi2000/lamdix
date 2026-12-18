import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terms of Service",
  "Terms governing Lamdix digital services, online checkout, acceptable use, cancellations, and customer responsibilities.",
  "/terms"
);

export default function Terms() {
  return (
    <>
      <header className="page-head wrap">
        <p className="crumb"><Link href="/">Lamdix</Link> / Terms of Service</p>
        <h1 className="display">Terms of <em className="serif-em">service.</em></h1>
      </header>
      <div className="wrap prose" style={{ paddingBottom: 140 }}>
        <p>
          These terms govern use of this website and purchases of digital services
          from Lamdix. A written proposal, statement of work, or order confirmation
          may add to these terms; if the documents conflict, the signed or accepted
          written scope controls for that engagement. Last reviewed: December 2026.
        </p>

        <h2>The services</h2>
        <p>
          Lamdix provides custom digital services including software development,
          applied AI systems, voice AI and calling workflows, customer-support
          operations, cloud engineering, integrations, and related maintenance.
          Unless a written agreement says otherwise, these are professional services
          and configured deliverables — not access to a self-service SaaS product.
        </p>

        <h2>Quotes, orders &amp; payment</h2>
        <p>
          Fixed-scope work is priced in a written quote, proposal, checkout listing,
          or order confirmation before work begins. The written scope states the
          deliverables, assumptions, price, payment schedule, and any recurring
          service period. Scope changes are priced and approved before they are
          performed.
        </p>
        <p>
          Where online checkout is offered, payment is processed by CREEM as merchant
          of record. CREEM collects the payment, applicable taxes, and issues the
          receipt; the statement descriptor may reference CREEM. The exact product
          description and price are displayed before payment. Lamdix does not store card numbers on this website.
        </p>

        <h2>No guaranteed outcomes</h2>
        <p>
          We commit to defined deliverables and professional standards, not to
          guaranteed rankings, revenue, conversion rates, accuracy percentages,
          call volumes, or other business outcomes. Results depend on market
          conditions, data quality, implementation, adoption, and factors outside
          our control.
        </p>

        <h2>Customer responsibilities</h2>
        <p>
          You are responsible for providing accurate information, timely access,
          required approvals, and lawful rights to the data, content, systems,
          contact lists, and telephony numbers you ask us to use. You are also
          responsible for reviewing customer-facing output, configurations, and
          operational rules before relying on them.
        </p>

        <h2>Acceptable use</h2>
        <p>You may not use our services or deliverables to create, distribute, or operate anything that is:</p>
        <ul className="checklist">
          <li>sexually explicit, pornographic, or otherwise not safe for work (NSFW);</li>
          <li>unlawful, fraudulent, deceptive, misleading, defamatory, harassing, threatening, or discriminatory;</li>
          <li>designed to infringe intellectual-property, privacy, publicity, or data-protection rights;</li>
          <li>a deepfake, impersonation, or undisclosed automated voice intended to pass as a human;</li>
          <li>spam, unsolicited robocalling, or outreach without a lawful basis, required consent, and working opt-outs;</li>
          <li>intended to evade platform, payment, security, safety, or moderation controls.</li>
        </ul>
        <p>
          Automated calling, recording, messaging, and AI disclosure rules differ by
          jurisdiction. You are responsible for the legal use of the systems in your
          market. We may refuse, suspend, or stop work that violates this policy or
          creates material legal or safety risk.
        </p>

        <h2>AI-generated output &amp; automation</h2>
        <p>
          AI systems can produce incomplete, incorrect, or unexpected output. We
          design grounding, guardrails, logging, evaluation, and human-handoff paths
          appropriate to the agreed scope, but no AI system is error-free. Human
          review remains required where accuracy, consent, money, safety, or legal
          obligations matter.
        </p>

        <h2>Cancellation &amp; refunds</h2>
        <p>
          Cancellation and refund rights are described in the{" "}
          <Link href="/refund-policy" style={{ textDecoration: "underline" }}>Refund Policy</Link>.
          If a written agreement or checkout listing gives you additional rights,
          those rights apply.
        </p>

        <h2>Intellectual property</h2>
        <p>
          Unless a written agreement says otherwise, final custom deliverables are
          assigned to the customer after full payment, excluding pre-existing tools,
          reusable know-how, open-source components, third-party services, and
          materials that remain governed by their own licenses.
        </p>

        <h2>Privacy &amp; confidentiality</h2>
        <p>
          Website inquiries are handled as described in the{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.
          Non-public project information shared during an engagement is used to
          deliver that engagement and is not published or sold.
        </p>

        <h2>Changes &amp; contact</h2>
        <p>
          We may update these terms when the services, law, or payment operations
          change. The version published on this page applies to new purchases from
          its review date unless a written agreement says otherwise. Questions,
          cancellation requests, billing questions, and support requests:{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>
      </div>
    </>
  );
}
