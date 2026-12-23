import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { IconBox } from "@/components/Icon";

export const metadata: Metadata = pageMetadata(
  "Contact — Get started",
  "Get in touch with Lamdix. Tell us about your website and the questions visitors ask — we reply from contact@lamdix.com.",
  "/contact"
);

const steps = [
  { icon: "FileMultipleSolid", t: "You write", p: "Tell us about your website, the questions visitors ask, and the plan you are considering." },
  { icon: "Books2Solid", t: "We read", p: "Every inquiry is read by the people who run the product — not screened by a form handler." },
  { icon: "ChatBubble2Solid", t: "We reply", p: "We respond from contact@lamdix.com — usually with questions before answers, and honestly when the product is not the right fit." },
];

export default function Contact() {
  return (
    <>
      <header className="page-head wrap">
        <p className="crumb"><Link href="/">Lamdix</Link> / Contact</p>
        <h1 className="display">The next move is <em className="serif-em">yours.</em></h1>
      </header>
      <div className="wrap contact-grid" style={{ paddingBottom: 140 }}>
        <div className="contact-left">
          <p className="lede">
            Tell us about your website and the questions visitors ask. We read every
            inquiry ourselves and reply from a real inbox.
          </p>
          <a className="contact-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 20 }}>
            {steps.map((s, i) => (
              <div key={s.t} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <IconBox icon={s.icon} />
                <div>
                  <h2 className="h3" style={{ fontSize: 17, marginBottom: 4 }}>
                    <span className="step-num" style={{ marginRight: 8 }}>{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </h2>
                  <p style={{ color: "var(--paper-dim)", fontSize: 14, maxWidth: 420 }}>{s.p}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.7, marginTop: 28, maxWidth: 460 }}>
            Customer support, billing, cancellation, and refund questions are handled at{" "}
            <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
            Include your receipt or order details when writing about an existing purchase.
          </p>
        </div>
        <div className="contact-right p-card p-edge">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
