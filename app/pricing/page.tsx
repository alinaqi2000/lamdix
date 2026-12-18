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
  "Simple fixed-price AI service packages — chatbot setup, support automation, and monthly care plans. Secure checkout by CREEM.",
  "/pricing"
);

const pricingFaq = [
  { q: "Are these really fixed prices?", a: "Yes. The price on this page is the price you pay at checkout for the package described. If you ask for anything beyond the listed scope, we quote it in writing first — you never pay for work you did not approve." },
  { q: "Can I cancel a monthly plan anytime?", a: "Yes. Email contact@lamdix.com and cancellation stops future renewals; service continues through the end of the current paid month. Details are in the refund policy." },
  { q: "What if I need something bigger or custom?", a: "Custom applications, integrations, and larger systems are scoped and quoted in writing before any payment. These packages stay small on purpose — if yours is a custom case, just contact us." },
  { q: "Do you guarantee rankings, revenue, or accuracy?", a: "No. We commit to the defined deliverables in each package and honest reporting. Business outcomes depend on your market, content, adoption, and factors no vendor controls." },
];

function ProductCard({ p }: { p: (typeof products)[number] }) {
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
        <span className="eyebrow" style={{ fontSize: 11 }}>{p.delivery}{p.kind === "monthly" ? " · cancel anytime" : ""}</span>
        {p.service && (
          <Link href={`/services/${p.service.slug}`} className="link-arrow" style={{ fontSize: 14 }}>
            {p.service.label} <Icon icon="ArrowRightSolid" size={13} />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function Pricing() {
  const setups = products.filter((p) => p.kind === "one-time");
  const monthly = products.filter((p) => p.kind === "monthly");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Lamdix", href: "/" }, { label: "Pricing" }]}
        title={<>Simple packages. <em className="serif-em">Fixed prices.</em></>}
        lede="Small, clearly defined AI services with the price on the page. Checkout is handled securely online, and monthly plans can be cancelled anytime."
        icon="Cart1Solid"
        cta={{ label: "Ask a question first", href: "/contact" }}
      />

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">One-time setup</p>
          <h2 className="h2">Get it built <em className="serif-em">and launched.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          {setups.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">Monthly plans</p>
          <h2 className="h2">Keep it sharp, <em className="serif-em">cancel anytime.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          {monthly.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <p style={{ color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.7, maxWidth: 720, marginTop: 24 }}>
          Need something beyond these packages — a custom application, integration, or larger system?
          Custom work is scoped and quoted in writing before any payment.{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>Tell us what you need</Link>.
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
                Payment is processed by CREEM as merchant of record. CREEM collects the payment,
                applicable taxes, and issues the receipt; the statement descriptor may reference CREEM.
                Lamdix does not store card numbers on this website.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Exact price before payment</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                The checkout page shows the exact product and price before you pay — the same names
                and prices listed on this page. No hidden fees, nothing added later without your
                written approval.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Cancellation &amp; refunds</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                Monthly plans cancel anytime with an email. Setup packages can be refunded before
                work begins. Read the{" "}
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
        <div className="wrap"><CtaBand title={<>Pick a package. <em className="serif-em">We&apos;ll take it from there.</em></>} text="Questions before you buy? Send us a message — we answer honestly, including when a smaller or simpler path is the right one." /></div>
      </section>
    </>
  );
}
