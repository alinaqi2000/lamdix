import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/lib/pricing";
import { site } from "@/lib/site";
import { Icon, IconBox } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata(
  "Pricing",
  "Lamdix Chatbot plans — an embeddable AI chat widget, prompt controls, and conversation review. Secure checkout by Polar.",
  "/pricing"
);

const pricingFaq = [
  { q: "Is Lamdix a service or software?", a: "Lamdix Chatbot is software. You subscribe to a plan, configure the assistant in the portal, embed one script on your website, and review conversations yourself." },
  { q: "Are these monthly subscriptions?", a: "Yes. Each plan is billed monthly and can be cancelled anytime by email. Details are in the refund policy." },
  { q: "What exactly do I get?", a: "Portal access, one chatbot workspace, an embeddable widget script, prompt controls, allowed-origin settings, and a conversation inbox. Higher plans add multi-site setup, priority support, and setup review." },
  { q: "Do you train the chatbot on my website automatically?", a: "No. The assistant answers from the system prompt and user prompt template you configure. You control the facts it should use." },
  { q: "Can the chatbot replace my support team?", a: "It is best for first-line questions and repetitive answers. Keep a clear path to a human for sensitive, account-specific, or high-stakes requests." },
];

function ProductCard({ p }: { p: (typeof products)[number] }) {
  const cta = p.checkoutUrl ? (
    <a href={p.checkoutUrl} className="btn btn-teal" style={{ textAlign: "center" }} target="_blank" rel="noopener noreferrer">
      Subscribe <Icon icon="ArrowRightSolid" size={14} />
    </a>
  ) : (
    <Link href="/contact" className="btn btn-teal" style={{ textAlign: "center" }}>
      Get started <Icon icon="ArrowRightSolid" size={14} />
    </Link>
  );

  return (
    <div className="p-card p-edge" style={{ padding: "clamp(24px,3vw,36px)", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <IconBox icon={p.icon} size={20} />
        <h3 className="h3" style={{ margin: 0, fontSize: 20 }}>{p.name}</h3>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span className="h2" style={{ margin: 0, fontSize: "clamp(34px,3.5vw,46px)" }}>{p.price}</span>
        <span style={{ color: "var(--paper-dim)", fontSize: 14 }}>{p.unit}</span>
      </div>
      <p style={{ color: "var(--paper-dim)", fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>{p.tagline}</p>
      <ul className="checklist" style={{ fontSize: 14 }}>
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <div style={{ marginTop: "auto", paddingTop: 8, display: "flex", flexDirection: "column", gap: 10 }}>
        <span className="eyebrow" style={{ fontSize: 11 }}>{p.delivery} · cancel anytime</span>
        {cta}
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Lamdix", href: "/" }, { label: "Pricing" }]}
        title={<>Simple pricing. <em className="serif-em">Cancel anytime.</em></>}
        lede="Lamdix Chatbot is a monthly SaaS subscription. Pick a plan, get portal access, configure your assistant, and embed the widget on your site."
        icon="Cart1Solid"
        cta={{ label: "See how it works", href: "/process" }}
      />

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">Monthly plans</p>
          <h2 className="h2">Choose your <em className="serif-em">workspace.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <p style={{ color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.7, maxWidth: 720, marginTop: 24 }}>
          Not sure which plan fits? Send us a message and we will help you choose.{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>Contact us</Link>.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="p-card p-edge" style={{ padding: "clamp(26px,4vw,48px)" }}>
          <p className="eyebrow">How payment works</p>
          <h2 className="h2" style={{ marginBottom: 18 }}>Clear before <em className="serif-em">you pay.</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Secure checkout</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                Payment is processed by Polar as merchant of record. Polar collects the payment,
                applicable taxes, and issues the receipt; the statement descriptor may reference Polar.
                Lamdix does not store card numbers on this website.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Exact price before payment</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                The checkout page shows the exact product and price before you pay — the same names
                and prices listed on this page. No hidden fees, nothing added later without your
                approval.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Cancellation &amp; refunds</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                Monthly plans cancel anytime with an email. Cancellation stops future renewals and
                access continues through the end of the current paid month. Read the{" "}
                <Link href="/refund-policy" style={{ textDecoration: "underline" }}>refund policy</Link>
                {" "}or email <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Pricing questions</p>
            <h2 className="h2">Asked, <em className="serif-em">answered.</em></h2>
          </div>
          {pricingFaq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <div style={{ marginTop: 34, display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/terms" className="link-arrow">Terms of Service <Icon icon="ArrowRightSolid" size={14} /></Link>
            <Link href="/refund-policy" className="link-arrow">Refund Policy <Icon icon="ArrowRightSolid" size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="section arc-sec arc-r" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaBand title={<>Pick a plan. <em className="serif-em">We&apos;ll get you set up.</em></>} text="Questions before you subscribe? Send us a message — we answer honestly and help you choose the right plan." /></div>
      </section>
    </>
  );
}
