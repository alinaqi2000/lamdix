import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Hero3DLoader } from "@/components/Hero3DLoader";
import { SystemPanel } from "@/components/SystemPanel";
import { Reveal } from "@/components/Reveal";
import { IndustriesCarousel } from "@/components/IndustriesCarousel";
import { CtaBand } from "@/components/CtaBand";
import { Icon, IconBox } from "@/components/Icon";
import { services } from "@/lib/services";
import { serviceExtras } from "@/lib/serviceExtras";
import { articles } from "@/lib/articles";
import { images } from "@/lib/images";
import { homeJsonLd } from "@/lib/schema";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = pageMetadata(
  "Lamdix Chatbot — AI chat widget for your website",
  "Lamdix Chatbot is a monthly SaaS subscription: an embeddable AI chat widget, prompt controls, and a conversation inbox — powered by Supabase.",
  "/"
);

const faqs = [
  { q: "What is Lamdix Chatbot?", a: "A monthly software subscription that gives you an embeddable AI chat widget for your website, a portal to configure it, and an inbox to review visitor conversations." },
  { q: "Do I need to change my codebase?", a: "No. You paste one script tag before the closing body tag. The widget loads from our CDN-style script and talks to the Lamdix backend with your token." },
  { q: "How does the assistant know what to say?", a: "You write the system prompt and user prompt template in the portal. The assistant answers from those instructions — it does not scrape your site or train on your content automatically." },
  { q: "Can I cancel anytime?", a: "Yes. Plans are monthly and cancel by email. Access continues through the end of the current paid month. See the refund policy for details." },
];

const principles = [
  { icon: "Code1Solid", t: "You control the prompts", p: "The assistant sounds like your brand because you write the instructions — not because a model guessed them." },
  { icon: "Shield2CheckSolid", t: "Scoped by design", p: "Token auth, allowed origins, pause controls, and rate limits keep the widget limited to the sites you approve." },
  { icon: "User4Solid", t: "Human review built in", p: "Every conversation is stored so you can read transcripts, spot gaps, and keep a path to a human." },
  { icon: "Locked1Solid", t: "No lock-in", p: "Remove the script tag and the widget is gone. Your prompts and conversation data stay exportable through the portal." },
];

const marquee = ["Chat Widget", "Prompt Studio", "Conversation Inbox", "Origin Security", "Embeddable Script", "Allowed Origins", "Monthly Plans"];

const jsonLd = homeJsonLd();

const bentoImgs = ["coderDesk", "circuitMacro", "headsetDim", "cableNetwork"] as const;

export default function Home() {
  const featured = articles.slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero">
        <Hero3DLoader />
        <div className="hero-legibility" aria-hidden="true" />
        <div className="wrap hero-grid" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-copy">
            <div className="hero-mark" aria-hidden="true">
              <svg viewBox="0 0 277 289" focusable="false">
                <path d="M29 0H80C109 0 126 15 138 42L157 96L54 272H0L110 96L96 59Q92 29 70 29H29Z" fill="#f4f1ea" />
                <path d="M165 114L211 234C222 259 245 240 242 223C240 211 234 204 224 202C256 195 282 223 277 249C273 278 238 289 210 278C190 273 181 256 175 240L139 167Z" fill="#26c9bb" />
              </svg>
            </div>
            <p className="eyebrow">Lamdix Chatbot — monthly SaaS</p>
            <h1 className="display">
              <span className="hero-line">Your website,</span>{" "}
              <span className="hero-line"><em className="serif-em">always answering.</em></span>
            </h1>
            <p className="lede">
              Lamdix gives you an embeddable AI chat widget, a portal to tune the
              assistant, and an inbox to review every conversation — one script tag,
              no codebase changes.
            </p>
            <div className="hero-actions">
              <Link href="/pricing" className="btn btn-teal">See pricing</Link>
              <Link href="/process" className="link-arrow">How it works <Icon icon="ArrowRightSolid" size={14} /></Link>
            </div>
            <div className="hero-bottom">
              <span className="scroll-hint">Scroll</span>
            </div>
          </div>
          <div className="sys-strip">
            <Link href="/services/chat-widget" className="sys-seg"><IconBox icon="ChatBubble2Solid" size={16} /><span><b>Chat Widget</b><span>One script tag</span></span></Link>
            <Link href="/services/prompt-studio" className="sys-seg"><IconBox icon="Gear1Solid" size={16} /><span><b>Prompt Studio</b><span>Behavior controls</span></span></Link>
            <Link href="/services/conversation-inbox" className="sys-seg"><IconBox icon="Headphone1Solid" size={16} /><span><b>Inbox</b><span>Review chats</span></span></Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span className="marquee-item" key={i}><IconBox icon={serviceExtras[services[i % services.length].slug].icon} size={15} />{m}</span>
          ))}
        </div>
      </div>

      <section className="section" id="capabilities">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">What&apos;s included</p>
              <h2 className="h2">One product, <em className="serif-em">four controls.</em></h2>
            </div>
          </Reveal>
          <div className="bento">
            {services.map((s, i) => {
              const cls = i < 2 ? (i === 0 ? "bento-big" : "bento-med") : "bento-sm";
              return (
                <Link href={`/services/${s.slug}`} key={s.slug} className={`bento-cell p-card p-edge ${cls}`}>
                  <span className="tint-img">
                    <Image src={images[bentoImgs[i % bentoImgs.length]].file} alt="" fill sizes="(max-width:860px) 100vw, 50vw" />
                  </span>
                  <IconBox icon={serviceExtras[s.slug].icon} />
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.short.split("—")[0]}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section arc-sec arc-r" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">The product model</p>
              <h2 className="h2">Three layers, <em className="serif-em">one widget.</em></h2>
              <p className="lede" style={{ marginTop: 20 }}>
                The embed, the assistant, and the inbox work together — small pieces
                that stay easy to reason about and safe to deploy.
              </p>
            </div>
          </Reveal>
          <SystemPanel />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Industries</p>
              <h2 className="h2">Built for <em className="serif-em">your world.</em></h2>
            </div>
          </Reveal>
        </div>
        <IndustriesCarousel />
      </section>

      <section className="section arc-sec arc-l" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Principles</p>
              <h2 className="h2">How the <em className="serif-em">product works.</em></h2>
            </div>
          </Reveal>
          <div className="prin-grid">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06} className="prin p-card p-edge">
                <IconBox icon={p.icon} />
                <h3 className="h3">{p.t}</h3>
                <p>{p.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Insights</p>
              <h2 className="h2">Notes on <em className="serif-em">chat &amp; AI.</em></h2>
            </div>
          </Reveal>
          <div className="insight-grid">
            {featured.map((a) => (
              <Link className="insight-card p-card" key={a.slug} href={`/insights/${a.slug}`} style={{ paddingTop: 0, borderTop: "none" }}>
                <span style={{ position: "relative", aspectRatio: "16/9", display: "block" }}>
                  <Image src={images[a.cover].file} alt="" fill sizes="(max-width:900px) 100vw, 33vw" style={{ objectFit: "cover", filter: "saturate(0.6) brightness(0.7)" }} />
                </span>
                <span style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
                  <span className="insight-meta"><time dateTime={a.date}>{fmtDate(a.date)}</time></span>
                  <h3 className="h3">{a.title}</h3>
                  <p>{a.description}</p>
                  <span className="link-arrow">Read <Icon icon="ArrowRightSolid" size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 48 }}>
            <Link href="/insights" className="link-arrow">All insights <Icon icon="ArrowRightSolid" size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="section faq" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Questions</p>
              <h2 className="h2">Asked, <em className="serif-em">answered.</em></h2>
            </div>
          </Reveal>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section arc-sec arc-r" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaBand /></div>
      </section>
    </>
  );
}
