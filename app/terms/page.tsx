import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terms of Service",
  "Terms governing Lamdix Chatbot subscriptions, portal use, acceptable use, cancellations, and customer responsibilities.",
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
          These terms govern use of this website and subscriptions to Lamdix
          Chatbot. By subscribing or using the portal, you agree to these terms.
          Last reviewed: December 2026.
        </p>

        <h2>The product</h2>
        <p>
          Lamdix Chatbot is a monthly software subscription. It gives you a portal
          where you configure an AI assistant, embed it on your website with a
          script tag, and review visitor conversations. It is self-service software
          with email support — not a done-for-you service.
        </p>

        <h2>Subscriptions, orders &amp; payment</h2>
        <p>
          Plans are billed monthly at the price shown on the pricing page. Payment
          is processed by Polar as merchant of record. Polar collects the payment,
          applicable taxes, and issues the receipt; the statement descriptor may
          reference Polar. The exact product and price are displayed before
          payment. Lamdix does not store card numbers on this website.
        </p>
        <p>
          Portal access is provisioned manually after payment is confirmed. You are
          responsible for keeping your login credentials secure and for the activity
          under your account.
        </p>

        <h2>No guaranteed outcomes</h2>
        <p>
          The assistant answers from the prompts and instructions you configure. We
          do not guarantee rankings, revenue, conversion rates, answer accuracy,
          support deflection, or any other business outcome. Results depend on your
          prompts, content, traffic, and factors outside our control.
        </p>

        <h2>Customer responsibilities</h2>
        <p>
          You are responsible for the accuracy of the information you put in prompts,
          the websites where you install the widget, and the legal basis for any
          data you collect through chat. You are also responsible for reviewing
          assistant output and maintaining a path for visitors to reach a human
          when needed.
        </p>

        <h2>Acceptable use</h2>
        <p>You may not use Lamdix Chatbot or its output to create, distribute, or operate anything that is:</p>
        <ul className="checklist">
          <li>sexually explicit, pornographic, or otherwise not safe for work (NSFW);</li>
          <li>unlawful, fraudulent, deceptive, misleading, defamatory, harassing, threatening, or discriminatory;</li>
          <li>designed to infringe intellectual-property, privacy, publicity, or data-protection rights;</li>
          <li>a deepfake, impersonation, or undisclosed automated voice intended to pass as a human;</li>
          <li>spam, unsolicited outreach, or contact without a lawful basis, required consent, and working opt-outs;</li>
          <li>intended to evade platform, payment, security, safety, or moderation controls;</li>
          <li>used to collect sensitive personal data, health information, financial credentials, or other regulated data through chat.</li>
        </ul>
        <p>
          AI systems can produce incomplete or incorrect output. You are responsible
          for reviewing answers that matter and for complying with the laws that
          apply to your use of automated chat, including disclosure and consent
          requirements. We may refuse, suspend, or terminate access that violates
          this policy or creates material legal or safety risk.
        </p>

        <h2>AI-generated output &amp; automation</h2>
        <p>
          The assistant can make mistakes. We provide prompt controls, conversation
          review, and safety settings, but no AI system is error-free. Human review
          remains required where accuracy, consent, money, safety, or legal
          obligations matter.
        </p>

        <h2>Cancellation &amp; refunds</h2>
        <p>
          Cancellation and refund rights are described in the{" "}
          <Link href="/refund-policy" style={{ textDecoration: "underline" }}>Refund Policy</Link>.
          Monthly plans cancel anytime by email; access continues through the end
          of the current paid month.
        </p>

        <h2>Intellectual property</h2>
        <p>
          Lamdix Chatbot, the portal, the widget script, and related documentation
          remain Lamdix property. You retain ownership of your prompts, website
          content, and conversation data. You grant Lamdix the limited right to
          process that data to provide the service.
        </p>

        <h2>Privacy &amp; confidentiality</h2>
        <p>
          Website inquiries and portal data are handled as described in the{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.
          Non-public information shared with support is used to provide the service
          and is not published or sold.
        </p>

        <h2>Changes &amp; contact</h2>
        <p>
          We may update these terms when the product, law, or payment operations
          change. The version published on this page applies to subscriptions from
          its review date unless a written agreement says otherwise. Questions,
          cancellation requests, billing questions, and support requests:{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>
      </div>
    </>
  );
}
