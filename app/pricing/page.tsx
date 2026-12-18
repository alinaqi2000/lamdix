import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { budgetRanges } from "@/lib/pricing";
import { services } from "@/lib/services";
import { serviceExtras } from "@/lib/serviceExtras";
import { site } from "@/lib/site";
import { Icon, IconBox } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata(
  "Pricing",
  "Transparent budget guidance for Lamdix custom software, applied AI, voice, support operations, and product engineering engagements.",
  "/pricing"
);

const factors = [
  { icon: "Share1Solid", t: "Systems & integrations", p: "How many products, APIs, data sources, helpdesks, CRMs, telephony providers, and legacy systems must connect." },
  { icon: "Shield2CheckSolid", t: "Risk & compliance", p: "Consent, recording, privacy, security, evaluation depth, and the review cadence required before launch." },
  { icon: "Gears3Solid", t: "Automation scope", p: "What an agent may read, write, or act on — and where human review or handoff must be engineered in." },
  { icon: "Headphone1Solid", t: "Operating coverage", p: "Whether the work ends at handover or continues into support, maintenance, monitoring, and iterative operations." },
];

const pricingFaq = [
  { q: "Why is there no single package price?", a: "Because Lamdix sells scoped digital services, not a one-size-fits-all software license. The budget bands are public so expectations are clear; the exact scope and price are always confirmed in writing before payment." },
  { q: "Can I buy a fixed-scope service online?", a: "When a fixed-scope service is offered through online checkout, the exact product description and price are shown before payment. Custom projects are quoted first rather than presented as fixed-price products." },
  { q: "Do you guarantee rankings, revenue, accuracy, or call volume?", a: "No. We commit to defined deliverables, evaluation discipline, and honest reporting. Business outcomes depend on your market, data, implementation, adoption, and factors outside any vendor's control." },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Lamdix", href: "/" }, { label: "Pricing" }]}
        title={<>Pricing without <em className="serif-em">mystery.</em></>}
        lede="Every engagement is scoped and priced in writing before work begins. The bands below are the same budget ranges shown in our inquiry form — public guidance, not a quote."
        icon="Calculator1Solid"
        cta={{ label: "Discuss your scope", href: "/contact" }}
      />

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">What you can buy</p>
          <h2 className="h2">Scoped digital <em className="serif-em">services.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18 }}>
          {services.map((svc) => (
            <Link key={svc.slug} href={`/services/${svc.slug}`} className="p-card p-edge" style={{ padding: 22, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <IconBox icon={serviceExtras[svc.slug].icon} size={18} />
              <span>
                <span className="h3" style={{ display: "block", fontSize: 17, marginBottom: 6 }}>{svc.title}</span>
                <span style={{ display: "block", color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.6 }}>{svc.short}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">Budget guidance</p>
          <h2 className="h2">Know the shape <em className="serif-em">before you write.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 18 }}>
          {budgetRanges.map((b) => (
            <div key={b.value} className="p-card p-edge" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="eyebrow" style={{ color: "var(--paper-dim)", fontSize: 11 }}>{b.title}</span>
              <h3 className="h3" style={{ fontSize: "clamp(24px,2.5vw,34px)", margin: 0 }}>{b.label}</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.65, margin: 0 }}>{b.fit}</p>
            </div>
          ))}
        </div>
        <p style={{ color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.7, maxWidth: 760, marginTop: 26 }}>
          These are budget bands, not advertised package prices or a substitute for a written quote.
          A scoped engagement can fall outside them when the work requires it; if it does, the reason
          and price are stated before you are asked to pay.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="section-head" style={{ marginBottom: 34 }}>
          <p className="eyebrow">What changes cost</p>
          <h2 className="h2">The honest <em className="serif-em">variables.</em></h2>
        </div>
        <div className="prin-grid">
          {factors.map((f) => (
            <div key={f.t} className="prin p-card p-edge">
              <IconBox icon={f.icon} />
              <h3 className="h3">{f.t}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          <div className="p-card p-edge" style={{ padding: "clamp(24px,3vw,38px)" }}>
            <p className="eyebrow">Performed by our team</p>
            <h2 className="h3" style={{ margin: "12px 0 18px" }}>Professional services</h2>
            <ul className="checklist">
              <li>Discovery, architecture, delivery planning, and written scope</li>
              <li>Design, engineering, integration, evaluation, QA, and documentation</li>
              <li>Handover, operating guidance, and agreed ongoing support</li>
            </ul>
          </div>
          <div className="p-card p-edge" style={{ padding: "clamp(24px,3vw,38px)" }}>
            <p className="eyebrow">Configured in the deliverable</p>
            <h2 className="h3" style={{ margin: "12px 0 18px" }}>Software &amp; automation</h2>
            <ul className="checklist">
              <li>Applications, APIs, integrations, monitoring, and deployment pipelines</li>
              <li>Retrieval assistants, chatbots, voice workflows, and scoped tool agents</li>
              <li>Human-review, escalation, logging, and quality-control paths</li>
            </ul>
          </div>
        </div>
        <p style={{ color: "var(--paper-dim)", fontSize: 13.5, lineHeight: 1.7, maxWidth: 820, marginTop: 22 }}>
          AI and automation features are configured deliverables inside a scoped service — not a promise
          that output will be error-free or that a business outcome is guaranteed. Access, disclosure,
          human handoff, and review requirements are defined before launch.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="p-card p-edge" style={{ padding: "clamp(26px,4vw,48px)" }}>
          <p className="eyebrow">Payment terms</p>
          <h2 className="h2" style={{ marginBottom: 18 }}>Clear before <em className="serif-em">you pay.</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Written quote first</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                Scope, deliverables, assumptions, payment schedule, and cancellation terms are stated
                before work starts. Changes are re-priced in writing before they are performed.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Secure checkout when offered</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                When online checkout is offered for a fixed-scope digital service, payment is processed
                by CREEM as merchant of record. CREEM collects payment, applicable taxes, and issues
                the receipt; the statement descriptor may reference CREEM. Lamdix does not store
                card numbers on this website.
              </p>
            </div>
            <div>
              <h3 className="h3" style={{ fontSize: 17 }}>Cancellation &amp; refunds</h3>
              <p style={{ color: "var(--paper-dim)", fontSize: 14, lineHeight: 1.7 }}>
                Cancellation and refund handling is public and specific. Read the{" "}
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
        <div className="wrap"><CtaBand title={<>Bring the scope. <em className="serif-em">We&apos;ll price it plainly.</em></>} text="Tell us what needs to exist, what it must connect to, and what success means. We will respond with honest next steps — including when a smaller or simpler path is the right one." /></div>
      </section>
    </>
  );
}
